package cmd

import (
	"fmt"
	"os"
	"path/filepath"

	"github.com/fatih/color"
	"github.com/spf13/cobra"
)

var (
	fileName    string
	fileContent string
	createDir   bool
)

var createCmd = &cobra.Command{
	Use:   "create",
	Short: "สร้างไฟล์หรือโฟลเดอร์ใหม่",
	Long: `สร้างไฟล์หรือโฟลเดอร์ใหม่พร้อมเนื้อหาที่ระบุ

ตัวอย่าง:
  filemanager create --file "example.txt" --content "Hello World"
  filemanager create --file "script.go" --content "package main"
  filemanager create --dir --file "new-folder"`,
	Run: func(cmd *cobra.Command, args []string) {
		if fileName == "" {
			color.Red("❌ Error: ต้องระบุชื่อไฟล์หรือโฟลเดอร์ด้วย --file")
			os.Exit(1)
		}

		if createDir {
			if err := createDirectory(fileName); err != nil {
				color.Red("❌ Error: %v", err)
				os.Exit(1)
			}
		} else {
			if err := createFile(fileName, fileContent); err != nil {
				color.Red("❌ Error: %v", err)
				os.Exit(1)
			}
		}
	},
}

func createFile(filename, content string) error {
	// ตรวจสอบว่าไฟล์มีอยู่แล้วหรือไม่
	if _, err := os.Stat(filename); err == nil {
		color.Yellow("⚠️  Warning: ไฟล์ '%s' มีอยู่แล้ว", filename)
		fmt.Print("ต้องการเขียนทับหรือไม่? (y/N): ")
		
		var response string
		fmt.Scanln(&response)
		
		if response != "y" && response != "Y" && response != "yes" {
			color.Blue("ℹ️  ยกเลิกการสร้างไฟล์")
			return nil
		}
	}

	// สร้างโฟลเดอร์หากไม่มี
	dir := filepath.Dir(filename)
	if dir != "." {
		if err := os.MkdirAll(dir, 0755); err != nil {
			return fmt.Errorf("cannot create directory '%s': %v", dir, err)
		}
	}

	// สร้างไฟล์
	file, err := os.Create(filename)
	if err != nil {
		return fmt.Errorf("cannot create file '%s': %v", filename, err)
	}
	defer file.Close()

	// เขียนเนื้อหา
	if content != "" {
		if _, err := file.WriteString(content); err != nil {
			return fmt.Errorf("cannot write content to file '%s': %v", filename, err)
		}
	}

	// แสดงผลสำเร็จ
	absPath, _ := filepath.Abs(filename)
	color.Green("✅ สร้างไฟล์สำเร็จ: %s", absPath)
	
	if content != "" {
		color.Blue("📝 เนื้อหา: %d characters", len(content))
	}

	return nil
}

func createDirectory(dirname string) error {
	// ตรวจสอบว่าโฟลเดอร์มีอยู่แล้วหรือไม่
	if _, err := os.Stat(dirname); err == nil {
		return fmt.Errorf("directory '%s' already exists", dirname)
	}

	// สร้างโฟลเดอร์
	if err := os.MkdirAll(dirname, 0755); err != nil {
		return fmt.Errorf("cannot create directory '%s': %v", dirname, err)
	}

	// แสดงผลสำเร็จ
	absPath, _ := filepath.Abs(dirname)
	color.Green("✅ สร้างโฟลเดอร์สำเร็จ: %s", absPath)

	return nil
}

func init() {
	rootCmd.AddCommand(createCmd)

	// เพิ่ม flags
	createCmd.Flags().StringVarP(&fileName, "file", "f", "", "ชื่อไฟล์หรือโฟลเดอร์ที่ต้องการสร้าง (required)")
	createCmd.Flags().StringVarP(&fileContent, "content", "c", "", "เนื้อหาที่ต้องการใส่ในไฟล์")
	createCmd.Flags().BoolVarP(&createDir, "dir", "d", false, "สร้างโฟลเดอร์แทนไฟล์")
	
	// ทำให้ --file เป็น required
	createCmd.MarkFlagRequired("file")
}