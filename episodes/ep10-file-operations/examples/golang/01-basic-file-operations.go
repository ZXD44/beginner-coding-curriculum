// Episode 10: File Operations - Golang Examples
// ตัวอย่างที่ 1: การทำงานกับไฟล์พื้นฐาน

package main

import (
	"bufio"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"
)

// readFileExample ตัวอย่างการอ่านไฟล์
func readFileExample() {
	fmt.Println("=== การอ่านไฟล์ ===")

	// อ่านไฟล์ทั้งหมด
	content, err := os.ReadFile("sample.txt")
	if err != nil {
		if os.IsNotExist(err) {
			fmt.Println("ไฟล์ไม่พบ - สร้างไฟล์ตัวอย่าง")
			createSampleFile()
		} else {
			fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
		}
		return
	}

	fmt.Println("เนื้อหาไฟล์:")
	fmt.Println(string(content))
}

// writeFileExample ตัวอย่างการเขียนไฟล์
func writeFileExample() {
	fmt.Println("\n=== การเขียนไฟล์ ===")

	content := fmt.Sprintf(`สวัสดีครับ! นี่คือไฟล์ที่สร้างด้วย Golang
วันที่: %s
เวลา: %s

ข้อมูลตัวอย่าง:
- บรรทัดที่ 1
- บรรทัดที่ 2
- บรรทัดที่ 3`,
		time.Now().Format("02/01/2006"),
		time.Now().Format("15:04:05"))

	err := os.WriteFile("output.txt", []byte(content), 0644)
	if err != nil {
		fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
		return
	}

	fmt.Println("เขียนไฟล์ output.txt สำเร็จ!")
}

// appendFileExample ตัวอย่างการเพิ่มข้อมูลในไฟล์
func appendFileExample() {
	fmt.Println("\n=== การเพิ่มข้อมูลในไฟล์ ===")

	// เปิดไฟล์ในโหมด append
	file, err := os.OpenFile("output.txt", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0644)
	if err != nil {
		fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
		return
	}
	defer file.Close()

	additionalContent := fmt.Sprintf(`

--- เพิ่มข้อมูลใหม่ ---
เพิ่มเมื่อ: %s
ข้อมูลเพิ่มเติม: นี่คือข้อมูลที่เพิ่มเข้าไป`,
		time.Now().Format("02/01/2006 15:04:05"))

	_, err = file.WriteString(additionalContent)
	if err != nil {
		fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
		return
	}

	fmt.Println("เพิ่มข้อมูลในไฟล์ output.txt สำเร็จ!")
}

// readFileLineByLine ตัวอย่างการอ่านไฟล์ทีละบรรทัด
func readFileLineByLine() {
	fmt.Println("\n=== การอ่านไฟล์ทีละบรรทัด ===")

	file, err := os.Open("output.txt")
	if err != nil {
		fmt.Printf("ไฟล์ output.txt ไม่พบ: %v\n", err)
		return
	}
	defer file.Close()

	scanner := bufio.NewScanner(file)
	lineNumber := 1

	for scanner.Scan() {
		line := scanner.Text()
		fmt.Printf("บรรทัดที่ %d: %s\n", lineNumber, line)
		lineNumber++
	}

	if err := scanner.Err(); err != nil {
		fmt.Printf("เกิดข้อผิดพลาดในการอ่าน: %v\n", err)
	}
}

// createSampleFile สร้างไฟล์ตัวอย่าง
func createSampleFile() {
	sampleContent := fmt.Sprintf(`นี่คือไฟล์ตัวอย่าง
สร้างขึ้นเพื่อการทดสอบ

เนื้อหาตัวอย่าง:
1. Golang File Operations
2. การอ่านและเขียนไฟล์
3. การจัดการข้อผิดพลาด

สร้างเมื่อ: %s`, time.Now().Format("02/01/2006 15:04:05"))

	err := os.WriteFile("sample.txt", []byte(sampleContent), 0644)
	if err != nil {
		fmt.Printf("ไม่สามารถสร้างไฟล์ตัวอย่างได้: %v\n", err)
		return
	}

	fmt.Println("สร้างไฟล์ sample.txt สำเร็จ!")
}

// getFileInfo ดูข้อมูลไฟล์
func getFileInfo(filename string) {
	fmt.Printf("\n=== ข้อมูลไฟล์ %s ===\n", filename)

	info, err := os.Stat(filename)
	if err != nil {
		if os.IsNotExist(err) {
			fmt.Printf("ไฟล์ %s ไม่พบ\n", filename)
		} else {
			fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
		}
		return
	}

	fmt.Printf("ขนาดไฟล์: %d bytes\n", info.Size())
	fmt.Printf("แก้ไขล่าสุด: %s\n", info.ModTime().Format("02/01/2006 15:04:05"))
	fmt.Printf("เป็นไฟล์: %v\n", !info.IsDir())
	fmt.Printf("เป็นโฟลเดอร์: %v\n", info.IsDir())

	// ถ้าเป็นไฟล์ text ให้นับบรรทัดและคำ
	ext := filepath.Ext(filename)
	if ext == ".txt" || ext == ".go" || ext == ".md" {
		countFileStats(filename)
	}
}

// countFileStats นับสถิติไฟล์
func countFileStats(filename string) {
	content, err := os.ReadFile(filename)
	if err != nil {
		fmt.Println("ไม่สามารถอ่านเนื้อหาได้")
		return
	}

	text := string(content)
	lines := len(strings.Split(text, "\n"))
	words := len(strings.Fields(text))
	chars := len(text)

	fmt.Printf("จำนวนบรรทัด: %d\n", lines)
	fmt.Printf("จำนวนคำ: %d\n", words)
	fmt.Printf("จำนวนตัวอักษร: %d\n", chars)
}

// copyFile คัดลอกไฟล์
func copyFile(source, destination string) {
	fmt.Printf("\n=== คัดลอกไฟล์ %s ไป %s ===\n", source, destination)

	// อ่านไฟล์ต้นฉบับ
	content, err := os.ReadFile(source)
	if err != nil {
		if os.IsNotExist(err) {
			fmt.Printf("ไฟล์ %s ไม่พบ\n", source)
		} else {
			fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
		}
		return
	}

	// เขียนไฟล์ปลายทาง
	err = os.WriteFile(destination, content, 0644)
	if err != nil {
		fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
		return
	}

	fmt.Println("คัดลอกไฟล์สำเร็จ!")
}

// listFilesInDirectory แสดงรายการไฟล์ในโฟลเดอร์
func listFilesInDirectory(directory string) {
	fmt.Printf("\n=== รายการไฟล์ในโฟลเดอร์ %s ===\n", directory)

	entries, err := os.ReadDir(directory)
	if err != nil {
		fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
		return
	}

	if len(entries) == 0 {
		fmt.Println("ไม่มีไฟล์ในโฟลเดอร์นี้")
		return
	}

	// แยกโฟลเดอร์และไฟล์
	var folders []os.DirEntry
	var files []os.DirEntry

	for _, entry := range entries {
		if entry.IsDir() {
			folders = append(folders, entry)
		} else {
			files = append(files, entry)
		}
	}

	// แสดงโฟลเดอร์
	if len(folders) > 0 {
		fmt.Println("📁 โฟลเดอร์:")
		for _, folder := range folders {
			fmt.Printf("   📁 %s/\n", folder.Name())
		}
	}

	// แสดงไฟล์
	if len(files) > 0 {
		fmt.Println("📄 ไฟล์:")
		for _, file := range files {
			info, err := file.Info()
			if err == nil {
				size := formatFileSize(info.Size())
				modified := info.ModTime().Format("02/01/2006")
				fmt.Printf("   📄 %s (%s, แก้ไข: %s)\n", file.Name(), size, modified)
			} else {
				fmt.Printf("   📄 %s (ไม่สามารถดูข้อมูลได้)\n", file.Name())
			}
		}
	}

	fmt.Printf("\nรวม: %d โฟลเดอร์, %d ไฟล์\n", len(folders), len(files))
}

// formatFileSize แปลงขนาดไฟล์เป็นรูปแบบที่อ่านง่าย
func formatFileSize(bytes int64) string {
	if bytes == 0 {
		return "0 Bytes"
	}

	const unit = 1024
	sizes := []string{"Bytes", "KB", "MB", "GB", "TB"}

	if bytes < unit {
		return fmt.Sprintf("%d %s", bytes, sizes[0])
	}

	div, exp := int64(unit), 0
	for n := bytes / unit; n >= unit; n /= unit {
		div *= unit
		exp++
	}

	return fmt.Sprintf("%.2f %s", float64(bytes)/float64(div), sizes[exp+1])
}

// safeFileOperation การทำงานกับไฟล์แบบปลอดภัย
func safeFileOperation(filename, operation string) interface{} {
	fmt.Printf("\n=== การทำงานกับไฟล์แบบปลอดภัย: %s ===\n", operation)

	switch operation {
	case "read":
		if _, err := os.Stat(filename); os.IsNotExist(err) {
			fmt.Printf("ไฟล์ %s ไม่พบ\n", filename)
			return nil
		}

		content, err := os.ReadFile(filename)
		if err != nil {
			if os.IsPermission(err) {
				fmt.Printf("ไม่มีสิทธิ์เข้าถึงไฟล์ %s\n", filename)
			} else {
				fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
			}
			return nil
		}

		fmt.Printf("อ่านไฟล์ %s สำเร็จ\n", filename)
		return string(content)

	case "backup":
		if _, err := os.Stat(filename); os.IsNotExist(err) {
			fmt.Printf("ไฟล์ %s ไม่พบ\n", filename)
			return false
		}

		timestamp := time.Now().Format("20060102_150405")
		backupName := fmt.Sprintf("%s.backup_%s", filename, timestamp)

		content, err := os.ReadFile(filename)
		if err != nil {
			fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
			return false
		}

		err = os.WriteFile(backupName, content, 0644)
		if err != nil {
			fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
			return false
		}

		fmt.Printf("สำรองไฟล์เป็น %s สำเร็จ\n", backupName)
		return true

	default:
		fmt.Println("การดำเนินการไม่ถูกต้อง")
		return nil
	}
}

// createDirectory สร้างโฟลเดอร์
func createDirectory(dirName string) {
	fmt.Printf("\n=== สร้างโฟลเดอร์ %s ===\n", dirName)

	err := os.MkdirAll(dirName, 0755)
	if err != nil {
		fmt.Printf("ไม่สามารถสร้างโฟลเดอร์ได้: %v\n", err)
		return
	}

	fmt.Printf("สร้างโฟลเดอร์ %s สำเร็จ\n", dirName)
}

// deleteFile ลบไฟล์
func deleteFile(filename string) {
	fmt.Printf("\n=== ลบไฟล์ %s ===\n", filename)

	// ตรวจสอบว่าไฟล์มีอยู่หรือไม่
	if _, err := os.Stat(filename); os.IsNotExist(err) {
		fmt.Printf("ไฟล์ %s ไม่พบ\n", filename)
		return
	}

	err := os.Remove(filename)
	if err != nil {
		fmt.Printf("ไม่สามารถลบไฟล์ได้: %v\n", err)
		return
	}

	fmt.Printf("ลบไฟล์ %s สำเร็จ\n", filename)
}

func main() {
	fmt.Println("🚀 Golang File Operations Examples")
	fmt.Println("==================================")

	// ทดสอบการอ่านไฟล์
	readFileExample()

	// ทดสอบการเขียนไฟล์
	writeFileExample()

	// ทดสอบการเพิ่มข้อมูล
	appendFileExample()

	// ทดสอบการอ่านทีละบรรทัด
	readFileLineByLine()

	// ดูข้อมูลไฟล์
	getFileInfo("output.txt")

	// คัดลอกไฟล์
	copyFile("output.txt", "output_copy.txt")

	// สร้างโฟลเดอร์
	createDirectory("test_folder")

	// แสดงรายการไฟล์
	listFilesInDirectory(".")

	// ทดสอบการทำงานแบบปลอดภัย
	safeFileOperation("output.txt", "read")
	safeFileOperation("output.txt", "backup")

	fmt.Println("\n✅ เสร็จสิ้นการทดสอบ!")
}