package cmd

import (
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"time"

	"github.com/fatih/color"
	"github.com/spf13/cobra"
)

var (
	showHidden bool
	longFormat bool
	sortBy     string
)

var listCmd = &cobra.Command{
	Use:   "list [directory]",
	Short: "แสดงรายการไฟล์และโฟลเดอร์",
	Long: `แสดงรายการไฟล์และโฟลเดอร์ในไดเรกทอรีที่ระบุ
หากไม่ระบุไดเรกทอรี จะแสดงไฟล์ในโฟลเดอร์ปัจจุบัน

ตัวอย่าง:
  filemanager list
  filemanager list /home/user/documents
  filemanager list -a -l --sort=size`,
	Args: cobra.MaximumNArgs(1),
	Run: func(cmd *cobra.Command, args []string) {
		dir := "."
		if len(args) > 0 {
			dir = args[0]
		}

		if err := listFiles(dir); err != nil {
			color.Red("❌ Error: %v", err)
			os.Exit(1)
		}
	},
}

type FileInfo struct {
	Name    string
	Size    int64
	Mode    os.FileMode
	ModTime time.Time
	IsDir   bool
}

func listFiles(dir string) error {
	// ตรวจสอบว่าไดเรกทอรีมีอยู่จริง
	if _, err := os.Stat(dir); os.IsNotExist(err) {
		return fmt.Errorf("directory '%s' does not exist", dir)
	}

	// อ่านไฟล์ในไดเรกทอรี
	entries, err := os.ReadDir(dir)
	if err != nil {
		return fmt.Errorf("cannot read directory '%s': %v", dir, err)
	}

	// แปลงเป็น FileInfo struct
	var files []FileInfo
	for _, entry := range entries {
		// ข้าม hidden files ถ้าไม่ได้เปิดใช้งาน
		if !showHidden && strings.HasPrefix(entry.Name(), ".") {
			continue
		}

		info, err := entry.Info()
		if err != nil {
			continue
		}

		files = append(files, FileInfo{
			Name:    entry.Name(),
			Size:    info.Size(),
			Mode:    info.Mode(),
			ModTime: info.ModTime(),
			IsDir:   entry.IsDir(),
		})
	}

	// เรียงลำดับ
	sortFiles(files)

	// แสดงผล
	displayFiles(files, dir)

	return nil
}

func sortFiles(files []FileInfo) {
	switch sortBy {
	case "name":
		sort.Slice(files, func(i, j int) bool {
			return strings.ToLower(files[i].Name) < strings.ToLower(files[j].Name)
		})
	case "size":
		sort.Slice(files, func(i, j int) bool {
			return files[i].Size > files[j].Size
		})
	case "time":
		sort.Slice(files, func(i, j int) bool {
			return files[i].ModTime.After(files[j].ModTime)
		})
	default:
		// เรียงตามชื่อ (default)
		sort.Slice(files, func(i, j int) bool {
			// โฟลเดอร์ขึ้นก่อน
			if files[i].IsDir != files[j].IsDir {
				return files[i].IsDir
			}
			return strings.ToLower(files[i].Name) < strings.ToLower(files[j].Name)
		})
	}
}

func displayFiles(files []FileInfo, dir string) {
	// แสดงหัวข้อ
	absDir, _ := filepath.Abs(dir)
	fmt.Printf("%s %s\n", color.BlueString("📁 Directory:"), color.CyanString(absDir))
	fmt.Printf("%s %d items\n\n", color.YellowString("📊 Total:"), len(files))

	if len(files) == 0 {
		color.Yellow("📭 Directory is empty")
		return
	}

	// แสดงรายการไฟล์
	for _, file := range files {
		if longFormat {
			displayLongFormat(file)
		} else {
			displayShortFormat(file)
		}
	}

	// แสดงสรุป
	displaySummary(files)
}

func displayShortFormat(file FileInfo) {
	var icon, nameColor string

	if file.IsDir {
		icon = "📁"
		nameColor = color.BlueString(file.Name)
	} else {
		icon = getFileIcon(file.Name)
		nameColor = getFileColor(file.Name)
	}

	fmt.Printf("%s %s\n", icon, nameColor)
}

func displayLongFormat(file FileInfo) {
	var icon, nameColor string

	if file.IsDir {
		icon = "📁"
		nameColor = color.BlueString(file.Name)
	} else {
		icon = getFileIcon(file.Name)
		nameColor = getFileColor(file.Name)
	}

	// แสดงข้อมูลแบบละเอียด
	fmt.Printf("%s %-30s %10s %s %s\n",
		icon,
		nameColor,
		formatSize(file.Size),
		file.ModTime.Format("2006-01-02 15:04"),
		file.Mode.String(),
	)
}

func displaySummary(files []FileInfo) {
	var dirCount, fileCount int
	var totalSize int64

	for _, file := range files {
		if file.IsDir {
			dirCount++
		} else {
			fileCount++
			totalSize += file.Size
		}
	}

	fmt.Println()
	fmt.Printf("%s %d directories, %d files\n",
		color.GreenString("📈 Summary:"), dirCount, fileCount)
	fmt.Printf("%s %s\n",
		color.GreenString("💾 Total size:"), formatSize(totalSize))
}

func getFileIcon(filename string) string {
	ext := strings.ToLower(filepath.Ext(filename))
	switch ext {
	case ".txt", ".md", ".readme":
		return "📄"
	case ".go":
		return "🐹"
	case ".js", ".ts":
		return "📜"
	case ".py":
		return "🐍"
	case ".jpg", ".jpeg", ".png", ".gif":
		return "🖼️"
	case ".mp3", ".wav", ".flac":
		return "🎵"
	case ".mp4", ".avi", ".mkv":
		return "🎬"
	case ".zip", ".tar", ".gz":
		return "📦"
	case ".pdf":
		return "📕"
	case ".exe":
		return "⚙️"
	default:
		return "📄"
	}
}

func getFileColor(filename string) string {
	ext := strings.ToLower(filepath.Ext(filename))
	switch ext {
	case ".go":
		return color.CyanString(filename)
	case ".js", ".ts":
		return color.YellowString(filename)
	case ".py":
		return color.GreenString(filename)
	case ".jpg", ".jpeg", ".png", ".gif":
		return color.MagentaString(filename)
	case ".exe":
		return color.RedString(filename)
	default:
		return filename
	}
}

func formatSize(size int64) string {
	const unit = 1024
	if size < unit {
		return fmt.Sprintf("%d B", size)
	}
	div, exp := int64(unit), 0
	for n := size / unit; n >= unit; n /= unit {
		div *= unit
		exp++
	}
	return fmt.Sprintf("%.1f %cB", float64(size)/float64(div), "KMGTPE"[exp])
}

func init() {
	rootCmd.AddCommand(listCmd)

	// เพิ่ม flags
	listCmd.Flags().BoolVarP(&showHidden, "all", "a", false, "แสดงไฟล์ที่ซ่อนอยู่")
	listCmd.Flags().BoolVarP(&longFormat, "long", "l", false, "แสดงข้อมูลแบบละเอียด")
	listCmd.Flags().StringVar(&sortBy, "sort", "", "เรียงลำดับตาม: name, size, time")
}