# Exercise 1: Basic File Operations (Golang)

## 📝 คำอธิบายแบบฝึกหัด

ในแบบฝึกหัดนี้ คุณจะได้ฝึกการทำงานกับไฟล์พื้นฐานใน Golang โดยใช้ standard library packages ต่างๆ

## 🎯 วัตถุประสงค์

- เรียนรู้การอ่านและเขียนไฟล์ด้วย Golang
- ฝึกการใช้ defer สำหรับจัดการ resources
- เข้าใจการจัดการข้อผิดพลาด
- ฝึกการทำงานกับ os, io, และ filepath packages

## 📋 โจทย์

### โจทย์ที่ 1: File Statistics Analyzer
สร้างฟังก์ชัน `analyzeFile(filename string)` ที่:
- อ่านไฟล์และวิเคราะห์เนื้อหา
- นับจำนวนบรรทัด คำ ตัวอักษร และไบต์
- หาคำที่ยาวที่สุดและสั้นที่สุด
- แสดงสถิติในรูปแบบที่อ่านง่าย

```go
// ตัวอย่างการใช้งาน
analyzeFile("sample.txt")
// Output:
// 📊 สถิติไฟล์ sample.txt
// ขนาดไฟล์: 1024 bytes
// จำนวนบรรทัด: 15
// จำนวนคำ: 120
// จำนวนตัวอักษร: 800
// คำที่ยาวที่สุด: "โปรแกรมมิ่ง" (12 ตัวอักษร)
// คำที่สั้นที่สุด: "ใน" (2 ตัวอักษร)
```

### โจทย์ที่ 2: CSV Data Manager
สร้าง struct `CSVManager` ที่:
- อ่านและเขียนไฟล์ CSV
- เพิ่ม แก้ไข และลบข้อมูล
- ค้นหาข้อมูลตามเงื่อนไข
- สร้างรายงานสรุป

```go
// ตัวอย่างการใช้งาน
manager := NewCSVManager("employees.csv")
manager.AddRecord([]string{"สมชาย", "วิศวกร", "50000"})
manager.AddRecord([]string{"สมหญิง", "นักบัญชี", "45000"})
records := manager.Search("วิศวกร")
manager.GenerateReport("salary_report.txt")
```

### โจทย์ที่ 3: Log File Monitor
สร้างฟังก์ชัน `monitorLogFile(filename string, keywords []string)` ที่:
- อ่านไฟล์ log และค้นหาคำสำคัญ
- นับจำนวนครั้งที่พบแต่ละคำสำคัญ
- แยกประเภท log (INFO, WARNING, ERROR)
- สร้างสรุปรายงานการตรวจสอบ

```go
// ตัวอย่างการใช้งาน
keywords := []string{"error", "failed", "timeout"}
monitorLogFile("application.log", keywords)
// สร้างรายงานการตรวจสอบ log
```

### โจทย์ที่ 4: File Synchronizer
สร้าง struct `FileSyncer` ที่:
- เปรียบเทียบไฟล์ในสองโฟลเดอร์
- หาไฟล์ที่แตกต่างกัน (ใหม่, เก่า, เปลี่ยนแปลง)
- ซิงค์ไฟล์ระหว่างโฟลเดอร์
- สร้างรายงานการซิงค์

```go
// ตัวอย่างการใช้งาน
syncer := NewFileSyncer("./source", "./backup")
syncer.Compare()
syncer.Sync()
syncer.GenerateReport("sync_report.txt")
```

### โจทย์ที่ 5: Configuration File Manager
สร้าง struct `ConfigManager` ที่:
- อ่านและเขียนไฟล์ config ในรูปแบบ JSON
- รองรับการตั้งค่าแบบ nested
- มีระบบ validation สำหรับค่า config
- สำรองและกู้คืนการตั้งค่า

```go
// ตัวอย่างการใช้งาน
config := NewConfigManager("app.json")
config.Set("database.host", "localhost")
config.Set("database.port", 5432)
config.Save()

host := config.Get("database.host").(string)
port := config.Get("database.port").(int)
```

## 🔧 เริ่มต้นทำแบบฝึกหัด

### 1. สร้างโครงการ Go

```bash
mkdir golang-file-operations
cd golang-file-operations
go mod init file-operations-exercise
```

### 2. สร้างไฟล์ตัวอย่าง

สร้างไฟล์ `sample.txt`:
```
นี่คือไฟล์ตัวอย่างสำหรับการทดสอบ
การทำงานกับไฟล์ในภาษา Golang

Golang เป็นภาษาโปรแกรมมิ่งที่มีประสิทธิภาพสูง
ในการจัดการไฟล์และข้อมูล

ไฟล์นี้ใช้สำหรับทดสอบการนับคำและตัวอักษร
รวมถึงการวิเคราะห์เนื้อหาต่างๆ

บรรทัดสุดท้าย
```

สร้างไฟล์ `application.log`:
```
2024-01-21 10:30:15 [INFO] Application started successfully
2024-01-21 10:30:16 [INFO] Database connection established
2024-01-21 10:31:22 [WARNING] High memory usage detected: 85%
2024-01-21 10:32:45 [ERROR] Failed to connect to external API: timeout
2024-01-21 10:33:12 [INFO] User authentication successful
2024-01-21 10:34:33 [ERROR] Database query failed: connection lost
2024-01-21 10:35:44 [INFO] Background job processing completed
2024-01-21 10:36:55 [WARNING] Disk space running low: 15% remaining
2024-01-21 10:37:11 [INFO] System backup completed successfully
2024-01-21 10:38:22 [ERROR] Network timeout error occurred
```

### 3. สร้างไฟล์ `main.go`

```go
package main

import (
	"bufio"
	"encoding/csv"
	"encoding/json"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
	"time"
)

// โจทย์ที่ 1: File Statistics Analyzer
func analyzeFile(filename string) error {
	// เขียนโค้ดที่นี่
	return nil
}

// โจทย์ที่ 2: CSV Data Manager
type CSVManager struct {
	filename string
	headers  []string
	records  [][]string
}

func NewCSVManager(filename string) *CSVManager {
	// เขียนโค้ดที่นี่
	return &CSVManager{filename: filename}
}

func (cm *CSVManager) LoadData() error {
	// เขียนโค้ดที่นี่
	return nil
}

func (cm *CSVManager) SaveData() error {
	// เขียนโค้ดที่นี่
	return nil
}

func (cm *CSVManager) AddRecord(record []string) error {
	// เขียนโค้ดที่นี่
	return nil
}

func (cm *CSVManager) Search(keyword string) [][]string {
	// เขียนโค้ดที่นี่
	return nil
}

func (cm *CSVManager) GenerateReport(reportFile string) error {
	// เขียนโค้ดที่นี่
	return nil
}

// โจทย์ที่ 3: Log File Monitor
func monitorLogFile(filename string, keywords []string) error {
	// เขียนโค้ดที่นี่
	return nil
}

// โจทย์ที่ 4: File Synchronizer
type FileSyncer struct {
	sourceDir string
	targetDir string
	report    []string
}

func NewFileSyncer(sourceDir, targetDir string) *FileSyncer {
	// เขียนโค้ดที่นี่
	return &FileSyncer{
		sourceDir: sourceDir,
		targetDir: targetDir,
	}
}

func (fs *FileSyncer) Compare() error {
	// เขียนโค้ดที่นี่
	return nil
}

func (fs *FileSyncer) Sync() error {
	// เขียนโค้ดที่นี่
	return nil
}

func (fs *FileSyncer) GenerateReport(reportFile string) error {
	// เขียนโค้ดที่นี่
	return nil
}

// โจทย์ที่ 5: Configuration File Manager
type ConfigManager struct {
	filename string
	config   map[string]interface{}
}

func NewConfigManager(filename string) *ConfigManager {
	// เขียนโค้ดที่นี่
	return &ConfigManager{
		filename: filename,
		config:   make(map[string]interface{}),
	}
}

func (cm *ConfigManager) Load() error {
	// เขียนโค้ดที่นี่
	return nil
}

func (cm *ConfigManager) Save() error {
	// เขียนโค้ดที่นี่
	return nil
}

func (cm *ConfigManager) Get(key string) interface{} {
	// เขียนโค้ดที่นี่
	return nil
}

func (cm *ConfigManager) Set(key string, value interface{}) {
	// เขียนโค้ดที่นี่
}

// ฟังก์ชันช่วย
func formatFileSize(bytes int64) string {
	const unit = 1024
	if bytes < unit {
		return fmt.Sprintf("%d B", bytes)
	}
	div, exp := int64(unit), 0
	for n := bytes / unit; n >= unit; n /= unit {
		div *= unit
		exp++
	}
	return fmt.Sprintf("%.1f %cB", float64(bytes)/float64(div), "KMGTPE"[exp])
}

// ฟังก์ชันทดสอบ
func runTests() {
	fmt.Println("🧪 ทดสอบแบบฝึกหัด File Operations")
	fmt.Println("=====================================")

	// ทดสอบโจทย์ที่ 1
	fmt.Println("\n📊 ทดสอบ File Statistics Analyzer:")
	if err := analyzeFile("sample.txt"); err != nil {
		fmt.Printf("Error: %v\n", err)
	}

	// ทดสอบโจทย์ที่ 2
	fmt.Println("\n📊 ทดสอบ CSV Data Manager:")
	manager := NewCSVManager("employees.csv")
	manager.AddRecord([]string{"สมชาย", "วิศวกร", "50000"})
	manager.AddRecord([]string{"สมหญิง", "นักบัญชี", "45000"})
	manager.GenerateReport("salary_report.txt")

	// ทดสอบโจทย์ที่ 3
	fmt.Println("\n📋 ทดสอบ Log File Monitor:")
	keywords := []string{"error", "failed", "timeout"}
	if err := monitorLogFile("application.log", keywords); err != nil {
		fmt.Printf("Error: %v\n", err)
	}

	// ทดสอบโจทย์ที่ 4
	fmt.Println("\n🔄 ทดสอบ File Synchronizer:")
	syncer := NewFileSyncer(".", "./backup")
	syncer.Compare()
	syncer.Sync()
	syncer.GenerateReport("sync_report.txt")

	// ทดสอบโจทย์ที่ 5
	fmt.Println("\n⚙️ ทดสอบ Configuration Manager:")
	config := NewConfigManager("app.json")
	config.Set("database.host", "localhost")
	config.Set("database.port", 5432)
	config.Save()
	fmt.Printf("Database host: %v\n", config.Get("database.host"))
}

func main() {
	runTests()
}
```

## ✅ เฉลย

<details>
<summary>คลิกเพื่อดูเฉลย</summary>

```go
package main

import (
	"bufio"
	"encoding/csv"
	"encoding/json"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"time"
)

// โจทย์ที่ 1: File Statistics Analyzer
func analyzeFile(filename string) error {
	file, err := os.Open(filename)
	if err != nil {
		return fmt.Errorf("ไม่สามารถเปิดไฟล์ได้: %v", err)
	}
	defer file.Close()

	// ดูข้อมูลไฟล์
	info, err := file.Stat()
	if err != nil {
		return fmt.Errorf("ไม่สามารถดูข้อมูลไฟล์ได้: %v", err)
	}

	// อ่านเนื้อหา
	content, err := io.ReadAll(file)
	if err != nil {
		return fmt.Errorf("ไม่สามารถอ่านไฟล์ได้: %v", err)
	}

	text := string(content)
	lines := strings.Split(text, "\n")
	words := strings.Fields(text)

	// หาคำที่ยาวที่สุดและสั้นที่สุด
	var longestWord, shortestWord string
	if len(words) > 0 {
		longestWord = words[0]
		shortestWord = words[0]

		for _, word := range words {
			// ลบเครื่องหมายวรรคตอน
			cleanWord := regexp.MustCompile(`[^\p{L}\p{N}]+`).ReplaceAllString(word, "")
			if len(cleanWord) > len(longestWord) {
				longestWord = cleanWord
			}
			if len(cleanWord) < len(shortestWord) && len(cleanWord) > 0 {
				shortestWord = cleanWord
			}
		}
	}

	// แสดงผลลัพธ์
	fmt.Printf("📊 สถิติไฟล์ %s\n", filename)
	fmt.Printf("ขนาดไฟล์: %s\n", formatFileSize(info.Size()))
	fmt.Printf("จำนวนบรรทัด: %d\n", len(lines))
	fmt.Printf("จำนวนคำ: %d\n", len(words))
	fmt.Printf("จำนวนตัวอักษร: %d\n", len(text))
	if longestWord != "" {
		fmt.Printf("คำที่ยาวที่สุด: \"%s\" (%d ตัวอักษร)\n", longestWord, len(longestWord))
	}
	if shortestWord != "" {
		fmt.Printf("คำที่สั้นที่สุด: \"%s\" (%d ตัวอักษร)\n", shortestWord, len(shortestWord))
	}

	return nil
}

// โจทย์ที่ 2: CSV Data Manager
type CSVManager struct {
	filename string
	headers  []string
	records  [][]string
}

func NewCSVManager(filename string) *CSVManager {
	cm := &CSVManager{filename: filename}
	cm.LoadData()
	return cm
}

func (cm *CSVManager) LoadData() error {
	file, err := os.Open(cm.filename)
	if err != nil {
		// ถ้าไฟล์ไม่มี ให้สร้างใหม่
		cm.headers = []string{"ชื่อ", "ตำแหน่ง", "เงินเดือน"}
		cm.records = [][]string{}
		return nil
	}
	defer file.Close()

	reader := csv.NewReader(file)
	records, err := reader.ReadAll()
	if err != nil {
		return err
	}

	if len(records) > 0 {
		cm.headers = records[0]
		cm.records = records[1:]
	}

	return nil
}

func (cm *CSVManager) SaveData() error {
	file, err := os.Create(cm.filename)
	if err != nil {
		return err
	}
	defer file.Close()

	writer := csv.NewWriter(file)
	defer writer.Flush()

	// เขียน headers
	if err := writer.Write(cm.headers); err != nil {
		return err
	}

	// เขียนข้อมูล
	for _, record := range cm.records {
		if err := writer.Write(record); err != nil {
			return err
		}
	}

	return nil
}

func (cm *CSVManager) AddRecord(record []string) error {
	cm.records = append(cm.records, record)
	err := cm.SaveData()
	if err == nil {
		fmt.Printf("เพิ่มข้อมูล: %v\n", record)
	}
	return err
}

func (cm *CSVManager) Search(keyword string) [][]string {
	var results [][]string
	keyword = strings.ToLower(keyword)

	for _, record := range cm.records {
		for _, field := range record {
			if strings.Contains(strings.ToLower(field), keyword) {
				results = append(results, record)
				break
			}
		}
	}

	fmt.Printf("พบ %d รายการที่ตรงกับ \"%s\"\n", len(results), keyword)
	return results
}

func (cm *CSVManager) GenerateReport(reportFile string) error {
	file, err := os.Create(reportFile)
	if err != nil {
		return err
	}
	defer file.Close()

	fmt.Fprintf(file, "รายงานข้อมูลพนักงาน\n")
	fmt.Fprintf(file, "==================\n\n")
	fmt.Fprintf(file, "วันที่: %s\n\n", time.Now().Format("02/01/2006 15:04:05"))

	// คำนวณสถิติ
	totalEmployees := len(cm.records)
	var totalSalary float64
	salaryIndex := -1

	// หา index ของคอลัมน์เงินเดือน
	for i, header := range cm.headers {
		if strings.Contains(strings.ToLower(header), "เงินเดือน") {
			salaryIndex = i
			break
		}
	}

	if salaryIndex != -1 {
		for _, record := range cm.records {
			if salaryIndex < len(record) {
				if salary, err := strconv.ParseFloat(record[salaryIndex], 64); err == nil {
					totalSalary += salary
				}
			}
		}
	}

	fmt.Fprintf(file, "จำนวนพนักงานทั้งหมด: %d คน\n", totalEmployees)
	if salaryIndex != -1 && totalEmployees > 0 {
		avgSalary := totalSalary / float64(totalEmployees)
		fmt.Fprintf(file, "เงินเดือนเฉลี่ย: %.2f บาท\n", avgSalary)
		fmt.Fprintf(file, "เงินเดือนรวม: %.2f บาท\n", totalSalary)
	}

	fmt.Fprintf(file, "\nรายละเอียดพนักงาน:\n")
	fmt.Fprintf(file, strings.Repeat("-", 50)+"\n")

	// แสดงข้อมูลทั้งหมด
	for i, record := range cm.records {
		fmt.Fprintf(file, "%d. ", i+1)
		for j, field := range record {
			if j < len(cm.headers) {
				fmt.Fprintf(file, "%s: %s", cm.headers[j], field)
				if j < len(record)-1 {
					fmt.Fprintf(file, ", ")
				}
			}
		}
		fmt.Fprintf(file, "\n")
	}

	fmt.Printf("สร้างรายงาน %s สำเร็จ\n", reportFile)
	return nil
}

// โจทย์ที่ 3: Log File Monitor
func monitorLogFile(filename string, keywords []string) error {
	file, err := os.Open(filename)
	if err != nil {
		return fmt.Errorf("ไม่สามารถเปิดไฟล์ได้: %v", err)
	}
	defer file.Close()

	scanner := bufio.NewScanner(file)
	
	keywordCounts := make(map[string]int)
	levelCounts := map[string]int{
		"INFO":    0,
		"WARNING": 0,
		"ERROR":   0,
	}
	
	var errorLines []string
	lineNumber := 0

	for scanner.Scan() {
		line := scanner.Text()
		lineNumber++
		lowerLine := strings.ToLower(line)

		// นับคำสำคัญ
		for _, keyword := range keywords {
			if strings.Contains(lowerLine, strings.ToLower(keyword)) {
				keywordCounts[keyword]++
			}
		}

		// นับ log levels
		for level := range levelCounts {
			if strings.Contains(line, "["+level+"]") {
				levelCounts[level]++
				if level == "ERROR" {
					errorLines = append(errorLines, fmt.Sprintf("บรรทัด %d: %s", lineNumber, line))
				}
				break
			}
		}
	}

	if err := scanner.Err(); err != nil {
		return fmt.Errorf("เกิดข้อผิดพลาดในการอ่าน: %v", err)
	}

	// สร้างรายงาน
	reportFile := "log_monitor_report.txt"
	report, err := os.Create(reportFile)
	if err != nil {
		return err
	}
	defer report.Close()

	fmt.Fprintf(report, "รายงานการตรวจสอบ Log File\n")
	fmt.Fprintf(report, "==========================\n\n")
	fmt.Fprintf(report, "ไฟล์: %s\n", filename)
	fmt.Fprintf(report, "วันที่: %s\n\n", time.Now().Format("02/01/2006 15:04:05"))

	fmt.Fprintf(report, "สถิติ Log Levels:\n")
	for level, count := range levelCounts {
		fmt.Fprintf(report, "  %s: %d ครั้ง\n", level, count)
	}

	fmt.Fprintf(report, "\nคำสำคัญที่พบ:\n")
	for _, keyword := range keywords {
		count := keywordCounts[keyword]
		fmt.Fprintf(report, "  \"%s\": %d ครั้ง\n", keyword, count)
	}

	if len(errorLines) > 0 {
		fmt.Fprintf(report, "\nรายการ Error:\n")
		for _, errorLine := range errorLines {
			fmt.Fprintf(report, "  %s\n", errorLine)
		}
	}

	fmt.Printf("ตรวจสอบ log เสร็จสิ้น: %d บรรทัด\n", lineNumber)
	fmt.Printf("สร้างรายงาน: %s\n", reportFile)

	return nil
}

// โจทย์ที่ 4: File Synchronizer
type FileSyncer struct {
	sourceDir string
	targetDir string
	report    []string
}

func NewFileSyncer(sourceDir, targetDir string) *FileSyncer {
	return &FileSyncer{
		sourceDir: sourceDir,
		targetDir: targetDir,
		report:    []string{},
	}
}

func (fs *FileSyncer) Compare() error {
	fs.report = []string{}
	
	// สร้างโฟลเดอร์ปลายทางถ้าไม่มี
	if err := os.MkdirAll(fs.targetDir, 0755); err != nil {
		return err
	}

	// เปรียบเทียบไฟล์
	err := filepath.Walk(fs.sourceDir, func(path string, info os.FileInfo, err error) error {
		if err != nil {
			return err
		}

		if info.IsDir() {
			return nil
		}

		// หา relative path
		relPath, err := filepath.Rel(fs.sourceDir, path)
		if err != nil {
			return err
		}

		targetPath := filepath.Join(fs.targetDir, relPath)

		// ตรวจสอบว่าไฟล์มีอยู่ในปลายทางหรือไม่
		targetInfo, err := os.Stat(targetPath)
		if os.IsNotExist(err) {
			fs.report = append(fs.report, fmt.Sprintf("ไฟล์ใหม่: %s", relPath))
		} else if err == nil {
			// เปรียบเทียบเวลาแก้ไข
			if info.ModTime().After(targetInfo.ModTime()) {
				fs.report = append(fs.report, fmt.Sprintf("ไฟล์เปลี่ยนแปลง: %s", relPath))
			}
		}

		return nil
	})

	fmt.Printf("เปรียบเทียบเสร็จสิ้น: พบความแตกต่าง %d รายการ\n", len(fs.report))
	return err
}

func (fs *FileSyncer) Sync() error {
	syncCount := 0

	err := filepath.Walk(fs.sourceDir, func(path string, info os.FileInfo, err error) error {
		if err != nil {
			return err
		}

		if info.IsDir() {
			return nil
		}

		relPath, err := filepath.Rel(fs.sourceDir, path)
		if err != nil {
			return err
		}

		targetPath := filepath.Join(fs.targetDir, relPath)

		// สร้างโฟลเดอร์ถ้าจำเป็น
		targetDir := filepath.Dir(targetPath)
		if err := os.MkdirAll(targetDir, 0755); err != nil {
			return err
		}

		// คัดลอกไฟล์
		sourceFile, err := os.Open(path)
		if err != nil {
			return err
		}
		defer sourceFile.Close()

		targetFile, err := os.Create(targetPath)
		if err != nil {
			return err
		}
		defer targetFile.Close()

		_, err = io.Copy(targetFile, sourceFile)
		if err != nil {
			return err
		}

		syncCount++
		return nil
	})

	fmt.Printf("ซิงค์เสร็จสิ้น: %d ไฟล์\n", syncCount)
	return err
}

func (fs *FileSyncer) GenerateReport(reportFile string) error {
	file, err := os.Create(reportFile)
	if err != nil {
		return err
	}
	defer file.Close()

	fmt.Fprintf(file, "รายงานการซิงค์ไฟล์\n")
	fmt.Fprintf(file, "==================\n\n")
	fmt.Fprintf(file, "โฟลเดอร์ต้นทาง: %s\n", fs.sourceDir)
	fmt.Fprintf(file, "โฟลเดอร์ปลายทาง: %s\n", fs.targetDir)
	fmt.Fprintf(file, "วันที่: %s\n\n", time.Now().Format("02/01/2006 15:04:05"))

	if len(fs.report) == 0 {
		fmt.Fprintf(file, "ไม่พบความแตกต่าง\n")
	} else {
		fmt.Fprintf(file, "ความแตกต่างที่พบ:\n")
		for _, item := range fs.report {
			fmt.Fprintf(file, "  %s\n", item)
		}
	}

	fmt.Printf("สร้างรายงาน %s สำเร็จ\n", reportFile)
	return nil
}

// โจทย์ที่ 5: Configuration File Manager
type ConfigManager struct {
	filename string
	config   map[string]interface{}
}

func NewConfigManager(filename string) *ConfigManager {
	cm := &ConfigManager{
		filename: filename,
		config:   make(map[string]interface{}),
	}
	cm.Load()
	return cm
}

func (cm *ConfigManager) Load() error {
	file, err := os.Open(cm.filename)
	if err != nil {
		// ถ้าไฟล์ไม่มี ให้สร้างใหม่
		return nil
	}
	defer file.Close()

	decoder := json.NewDecoder(file)
	return decoder.Decode(&cm.config)
}

func (cm *ConfigManager) Save() error {
	file, err := os.Create(cm.filename)
	if err != nil {
		return err
	}
	defer file.Close()

	encoder := json.NewEncoder(file)
	encoder.SetIndent("", "  ")
	err = encoder.Encode(cm.config)
	
	if err == nil {
		fmt.Printf("บันทึกการตั้งค่าลง %s สำเร็จ\n", cm.filename)
	}
	
	return err
}

func (cm *ConfigManager) Get(key string) interface{} {
	keys := strings.Split(key, ".")
	current := cm.config

	for i, k := range keys {
		if i == len(keys)-1 {
			return current[k]
		}
		
		if next, ok := current[k].(map[string]interface{}); ok {
			current = next
		} else {
			return nil
		}
	}
	
	return nil
}

func (cm *ConfigManager) Set(key string, value interface{}) {
	keys := strings.Split(key, ".")
	current := cm.config

	for i, k := range keys {
		if i == len(keys)-1 {
			current[k] = value
		} else {
			if _, ok := current[k]; !ok {
				current[k] = make(map[string]interface{})
			}
			if next, ok := current[k].(map[string]interface{}); ok {
				current = next
			}
		}
	}
}

func formatFileSize(bytes int64) string {
	const unit = 1024
	if bytes < unit {
		return fmt.Sprintf("%d B", bytes)
	}
	div, exp := int64(unit), 0
	for n := bytes / unit; n >= unit; n /= unit {
		div *= unit
		exp++
	}
	return fmt.Sprintf("%.1f %cB", float64(bytes)/float64(div), "KMGTPE"[exp])
}
```

</details>

## 🎯 เป้าหมายการเรียนรู้

หลังจากทำแบบฝึกหัดนี้เสร็จ คุณควรจะ:

- ✅ เข้าใจการใช้ os, io, และ filepath packages
- ✅ สามารถอ่านและเขียนไฟล์ในรูปแบบต่างๆ ได้
- ✅ ใช้ defer สำหรับจัดการ resources ได้ถูกต้อง
- ✅ จัดการข้อผิดพลาดได้อย่างเหมาะสม
- ✅ สร้างแอปพลิเคชันจัดการไฟล์ที่ซับซ้อนได้

## 🚀 ความท้าทายเพิ่มเติม

1. **Concurrent File Processing**: ประมวลผลไฟล์หลายไฟล์พร้อมกัน
2. **File Compression**: บีบอัดและคลายไฟล์ด้วย gzip
3. **File Server**: สร้าง HTTP file server
4. **Database Export**: Export ข้อมูลจาก database เป็นไฟล์
5. **Real-time File Monitoring**: ติดตามการเปลี่ยนแปลงไฟล์แบบ real-time