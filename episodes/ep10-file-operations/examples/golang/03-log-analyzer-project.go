// Episode 10: File Operations - Golang Examples
// ตัวอย่างที่ 3: Log Analyzer Project (โปรเจกต์วิเคราะห์ Log Files)

package main

import (
	"bufio"
	"encoding/csv"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"time"
)

// LogEntry โครงสร้างข้อมูล log entry
type LogEntry struct {
	Timestamp time.Time `json:"timestamp"`
	Level     string    `json:"level"`
	Message   string    `json:"message"`
	Source    string    `json:"source,omitempty"`
	IP        string    `json:"ip,omitempty"`
	UserAgent string    `json:"userAgent,omitempty"`
}

// LogStats สถิติการวิเคราะห์ log
type LogStats struct {
	TotalEntries    int                    `json:"totalEntries"`
	LevelCounts     map[string]int         `json:"levelCounts"`
	IPCounts        map[string]int         `json:"ipCounts"`
	HourlyCounts    map[string]int         `json:"hourlyCounts"`
	ErrorMessages   []string               `json:"errorMessages"`
	TopIPs          []IPCount              `json:"topIPs"`
	TimeRange       TimeRange              `json:"timeRange"`
	ProcessingTime  string                 `json:"processingTime"`
}

// IPCount สำหรับเรียงลำดับ IP
type IPCount struct {
	IP    string `json:"ip"`
	Count int    `json:"count"`
}

// TimeRange ช่วงเวลาของ log
type TimeRange struct {
	Start time.Time `json:"start"`
	End   time.Time `json:"end"`
}

// LogAnalyzer คลาสสำหรับวิเคราะห์ log
type LogAnalyzer struct {
	logPatterns map[string]*regexp.Regexp
	stats       LogStats
	entries     []LogEntry
}

// NewLogAnalyzer สร้าง LogAnalyzer ใหม่
func NewLogAnalyzer() *LogAnalyzer {
	analyzer := &LogAnalyzer{
		logPatterns: make(map[string]*regexp.Regexp),
		stats: LogStats{
			LevelCounts:  make(map[string]int),
			IPCounts:     make(map[string]int),
			HourlyCounts: make(map[string]int),
		},
	}

	// กำหนด regex patterns สำหรับ log formats ต่างๆ
	analyzer.logPatterns["apache"] = regexp.MustCompile(`^(\S+) \S+ \S+ \[([^\]]+)\] "([^"]*)" (\d+) (\d+) "([^"]*)" "([^"]*)"`)
	analyzer.logPatterns["nginx"] = regexp.MustCompile(`^(\S+) - - \[([^\]]+)\] "([^"]*)" (\d+) (\d+) "([^"]*)" "([^"]*)"`)
	analyzer.logPatterns["application"] = regexp.MustCompile(`^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}) \[(\w+)\] (.+)`)
	analyzer.logPatterns["syslog"] = regexp.MustCompile(`^(\w{3} \d{1,2} \d{2}:\d{2}:\d{2}) (\S+) (\S+): (.+)`)

	return analyzer
}

// parseLogLine แปลงบรรทัด log เป็น LogEntry
func (la *LogAnalyzer) parseLogLine(line string) (*LogEntry, error) {
	line = strings.TrimSpace(line)
	if line == "" {
		return nil, fmt.Errorf("empty line")
	}

	// ลองแต่ละ pattern
	for format, pattern := range la.logPatterns {
		matches := pattern.FindStringSubmatch(line)
		if matches != nil {
			return la.parseByFormat(format, matches, line)
		}
	}

	// ถ้าไม่ตรงกับ pattern ใดๆ ให้สร้าง entry พื้นฐาน
	return &LogEntry{
		Timestamp: time.Now(),
		Level:     "UNKNOWN",
		Message:   line,
	}, nil
}

// parseByFormat แปลงตาม format ที่ระบุ
func (la *LogAnalyzer) parseByFormat(format string, matches []string, originalLine string) (*LogEntry, error) {
	entry := &LogEntry{}

	switch format {
	case "apache", "nginx":
		if len(matches) >= 8 {
			entry.IP = matches[1]
			
			// แปลงเวลา
			timeStr := matches[2]
			timestamp, err := time.Parse("02/Jan/2006:15:04:05 -0700", timeStr)
			if err != nil {
				timestamp = time.Now()
			}
			entry.Timestamp = timestamp
			
			entry.Message = matches[3]
			entry.UserAgent = matches[7]
			
			// กำหนด level จาก status code
			if len(matches) >= 5 {
				statusCode := matches[4]
				if strings.HasPrefix(statusCode, "4") || strings.HasPrefix(statusCode, "5") {
					entry.Level = "ERROR"
				} else {
					entry.Level = "INFO"
				}
			}
		}

	case "application":
		if len(matches) >= 4 {
			// แปลงเวลา
			timestamp, err := time.Parse("2006-01-02 15:04:05", matches[1])
			if err != nil {
				timestamp = time.Now()
			}
			entry.Timestamp = timestamp
			
			entry.Level = strings.ToUpper(matches[2])
			entry.Message = matches[3]
		}

	case "syslog":
		if len(matches) >= 5 {
			// แปลงเวลา (syslog ไม่มีปี)
			currentYear := time.Now().Year()
			timeStr := fmt.Sprintf("%d %s", currentYear, matches[1])
			timestamp, err := time.Parse("2006 Jan 2 15:04:05", timeStr)
			if err != nil {
				timestamp = time.Now()
			}
			entry.Timestamp = timestamp
			
			entry.Source = matches[2]
			entry.Level = "INFO"
			entry.Message = matches[4]
		}
	}

	// ถ้าไม่สามารถแปลงได้ ให้ใช้ข้อมูลพื้นฐาน
	if entry.Timestamp.IsZero() {
		entry.Timestamp = time.Now()
	}
	if entry.Level == "" {
		entry.Level = "INFO"
	}
	if entry.Message == "" {
		entry.Message = originalLine
	}

	return entry, nil
}

// analyzeLogFile วิเคราะห์ไฟล์ log
func (la *LogAnalyzer) analyzeLogFile(filename string) error {
	fmt.Printf("🔍 วิเคราะห์ไฟล์ log: %s\n", filename)
	
	startTime := time.Now()

	file, err := os.Open(filename)
	if err != nil {
		return fmt.Errorf("ไม่สามารถเปิดไฟล์ได้: %v", err)
	}
	defer file.Close()

	scanner := bufio.NewScanner(file)
	lineNumber := 0

	for scanner.Scan() {
		lineNumber++
		line := scanner.Text()

		entry, err := la.parseLogLine(line)
		if err != nil {
			continue // ข้าม line ที่แปลงไม่ได้
		}

		la.entries = append(la.entries, *entry)
		la.updateStats(*entry)

		// แสดงความคืบหน้าทุก 1000 บรรทัด
		if lineNumber%1000 == 0 {
			fmt.Printf("   ประมวลผลแล้ว %d บรรทัด...\n", lineNumber)
		}
	}

	if err := scanner.Err(); err != nil {
		return fmt.Errorf("เกิดข้อผิดพลาดในการอ่าน: %v", err)
	}

	// คำนวณเวลาที่ใช้
	processingTime := time.Since(startTime)
	la.stats.ProcessingTime = processingTime.String()

	// คำนวณสถิติเพิ่มเติม
	la.calculateAdditionalStats()

	fmt.Printf("✅ วิเคราะห์เสร็จสิ้น: %d บรรทัด ใช้เวลา %v\n", 
		lineNumber, processingTime)

	return nil
}

// updateStats อัพเดทสถิติ
func (la *LogAnalyzer) updateStats(entry LogEntry) {
	la.stats.TotalEntries++

	// นับตาม level
	la.stats.LevelCounts[entry.Level]++

	// นับตาม IP
	if entry.IP != "" {
		la.stats.IPCounts[entry.IP]++
	}

	// นับตามชั่วโมง
	hour := entry.Timestamp.Format("2006-01-02 15")
	la.stats.HourlyCounts[hour]++

	// เก็บข้อความ error
	if entry.Level == "ERROR" && len(la.stats.ErrorMessages) < 100 {
		la.stats.ErrorMessages = append(la.stats.ErrorMessages, entry.Message)
	}
}

// calculateAdditionalStats คำนวณสถิติเพิ่มเติม
func (la *LogAnalyzer) calculateAdditionalStats() {
	// หาช่วงเวลา
	if len(la.entries) > 0 {
		la.stats.TimeRange.Start = la.entries[0].Timestamp
		la.stats.TimeRange.End = la.entries[0].Timestamp

		for _, entry := range la.entries {
			if entry.Timestamp.Before(la.stats.TimeRange.Start) {
				la.stats.TimeRange.Start = entry.Timestamp
			}
			if entry.Timestamp.After(la.stats.TimeRange.End) {
				la.stats.TimeRange.End = entry.Timestamp
			}
		}
	}

	// หา Top IPs
	type ipCount struct {
		ip    string
		count int
	}

	var ipCounts []ipCount
	for ip, count := range la.stats.IPCounts {
		ipCounts = append(ipCounts, ipCount{ip: ip, count: count})
	}

	// เรียงลำดับตามจำนวน
	sort.Slice(ipCounts, func(i, j int) bool {
		return ipCounts[i].count > ipCounts[j].count
	})

	// เก็บ top 10
	maxTop := 10
	if len(ipCounts) < maxTop {
		maxTop = len(ipCounts)
	}

	for i := 0; i < maxTop; i++ {
		la.stats.TopIPs = append(la.stats.TopIPs, IPCount{
			IP:    ipCounts[i].ip,
			Count: ipCounts[i].count,
		})
	}
}

// generateReport สร้างรายงาน
func (la *LogAnalyzer) generateReport(format string) error {
	fmt.Printf("\n📄 สร้างรายงานรูปแบบ: %s\n", format)

	switch format {
	case "json":
		return la.generateJSONReport()
	case "csv":
		return la.generateCSVReport()
	case "text":
		return la.generateTextReport()
	default:
		return fmt.Errorf("รูปแบบไม่รองรับ: %s", format)
	}
}

// generateJSONReport สร้างรายงาน JSON
func (la *LogAnalyzer) generateJSONReport() error {
	filename := "log_analysis_report.json"

	jsonData, err := json.MarshalIndent(la.stats, "", "  ")
	if err != nil {
		return fmt.Errorf("ไม่สามารถสร้าง JSON ได้: %v", err)
	}

	err = os.WriteFile(filename, jsonData, 0644)
	if err != nil {
		return fmt.Errorf("ไม่สามารถเขียนไฟล์ได้: %v", err)
	}

	fmt.Printf("✅ สร้างรายงาน JSON: %s\n", filename)
	return nil
}

// generateCSVReport สร้างรายงาน CSV
func (la *LogAnalyzer) generateCSVReport() error {
	filename := "log_analysis_report.csv"

	file, err := os.Create(filename)
	if err != nil {
		return fmt.Errorf("ไม่สามารถสร้างไฟล์ได้: %v", err)
	}
	defer file.Close()

	writer := csv.NewWriter(file)
	defer writer.Flush()

	// เขียน header
	headers := []string{"Timestamp", "Level", "Message", "IP", "Source"}
	writer.Write(headers)

	// เขียนข้อมูล
	for _, entry := range la.entries {
		record := []string{
			entry.Timestamp.Format("2006-01-02 15:04:05"),
			entry.Level,
			entry.Message,
			entry.IP,
			entry.Source,
		}
		writer.Write(record)
	}

	fmt.Printf("✅ สร้างรายงาน CSV: %s\n", filename)
	return nil
}

// generateTextReport สร้างรายงานข้อความ
func (la *LogAnalyzer) generateTextReport() error {
	filename := "log_analysis_report.txt"

	file, err := os.Create(filename)
	if err != nil {
		return fmt.Errorf("ไม่สามารถสร้างไฟล์ได้: %v", err)
	}
	defer file.Close()

	// เขียนรายงาน
	fmt.Fprintf(file, "Log Analysis Report\n")
	fmt.Fprintf(file, "==================\n\n")
	
	fmt.Fprintf(file, "📊 สรุปสถิติ\n")
	fmt.Fprintf(file, "จำนวน log entries ทั้งหมด: %d\n", la.stats.TotalEntries)
	fmt.Fprintf(file, "ช่วงเวลา: %s ถึง %s\n", 
		la.stats.TimeRange.Start.Format("2006-01-02 15:04:05"),
		la.stats.TimeRange.End.Format("2006-01-02 15:04:05"))
	fmt.Fprintf(file, "เวลาที่ใช้ในการประมวลผล: %s\n\n", la.stats.ProcessingTime)

	// สถิติตาม Level
	fmt.Fprintf(file, "📈 สถิติตาม Log Level\n")
	for level, count := range la.stats.LevelCounts {
		percentage := float64(count) / float64(la.stats.TotalEntries) * 100
		fmt.Fprintf(file, "  %s: %d (%.1f%%)\n", level, count, percentage)
	}
	fmt.Fprintf(file, "\n")

	// Top IPs
	if len(la.stats.TopIPs) > 0 {
		fmt.Fprintf(file, "🌐 Top IP Addresses\n")
		for i, ipCount := range la.stats.TopIPs {
			fmt.Fprintf(file, "  %d. %s: %d requests\n", i+1, ipCount.IP, ipCount.Count)
		}
		fmt.Fprintf(file, "\n")
	}

	// Error Messages
	if len(la.stats.ErrorMessages) > 0 {
		fmt.Fprintf(file, "❌ Error Messages (ตัวอย่าง)\n")
		maxErrors := 10
		if len(la.stats.ErrorMessages) < maxErrors {
			maxErrors = len(la.stats.ErrorMessages)
		}
		for i := 0; i < maxErrors; i++ {
			fmt.Fprintf(file, "  %d. %s\n", i+1, la.stats.ErrorMessages[i])
		}
	}

	fmt.Printf("✅ สร้างรายงานข้อความ: %s\n", filename)
	return nil
}

// displaySummary แสดงสรุปผลลัพธ์
func (la *LogAnalyzer) displaySummary() {
	fmt.Println("\n" + strings.Repeat("=", 50))
	fmt.Println("📊 สรุปผลการวิเคราะห์ Log")
	fmt.Println(strings.Repeat("=", 50))

	fmt.Printf("จำนวน log entries: %d\n", la.stats.TotalEntries)
	
	if !la.stats.TimeRange.Start.IsZero() {
		fmt.Printf("ช่วงเวลา: %s ถึง %s\n", 
			la.stats.TimeRange.Start.Format("2006-01-02 15:04:05"),
			la.stats.TimeRange.End.Format("2006-01-02 15:04:05"))
	}

	fmt.Printf("เวลาที่ใช้: %s\n\n", la.stats.ProcessingTime)

	// แสดงสถิติตาม Level
	fmt.Println("📈 สถิติตาม Log Level:")
	for level, count := range la.stats.LevelCounts {
		percentage := float64(count) / float64(la.stats.TotalEntries) * 100
		fmt.Printf("  %s: %d (%.1f%%)\n", level, count, percentage)
	}

	// แสดง Top IPs
	if len(la.stats.TopIPs) > 0 {
		fmt.Println("\n🌐 Top 5 IP Addresses:")
		maxShow := 5
		if len(la.stats.TopIPs) < maxShow {
			maxShow = len(la.stats.TopIPs)
		}
		for i := 0; i < maxShow; i++ {
			fmt.Printf("  %d. %s: %d requests\n", 
				i+1, la.stats.TopIPs[i].IP, la.stats.TopIPs[i].Count)
		}
	}

	// แสดงจำนวน Error
	if len(la.stats.ErrorMessages) > 0 {
		fmt.Printf("\n❌ พบ Error Messages: %d รายการ\n", len(la.stats.ErrorMessages))
	}
}

// createSampleLogFile สร้างไฟล์ log ตัวอย่าง
func createSampleLogFile() error {
	fmt.Println("🏗️  สร้างไฟล์ log ตัวอย่าง...")

	filename := "sample.log"
	file, err := os.Create(filename)
	if err != nil {
		return err
	}
	defer file.Close()

	// สร้างข้อมูล log ตัวอย่าง
	sampleLogs := []string{
		"2024-01-21 10:30:15 [INFO] Application started successfully",
		"2024-01-21 10:30:16 [INFO] Database connection established",
		"2024-01-21 10:31:22 [WARNING] High memory usage detected: 85%",
		"2024-01-21 10:32:45 [ERROR] Failed to connect to external API: timeout",
		"2024-01-21 10:33:12 [INFO] User login: user123",
		"2024-01-21 10:34:33 [ERROR] Database query failed: table not found",
		"2024-01-21 10:35:44 [INFO] Processing batch job: 1000 records",
		"2024-01-21 10:36:55 [WARNING] Disk space low: 15% remaining",
		"2024-01-21 10:37:11 [INFO] Backup completed successfully",
		"2024-01-21 10:38:22 [ERROR] Authentication failed for user: admin",
		"192.168.1.100 - - [21/Jan/2024:10:39:33 +0700] \"GET /index.html HTTP/1.1\" 200 1234 \"-\" \"Mozilla/5.0\"",
		"192.168.1.101 - - [21/Jan/2024:10:40:44 +0700] \"POST /api/login HTTP/1.1\" 401 567 \"-\" \"curl/7.68.0\"",
		"192.168.1.102 - - [21/Jan/2024:10:41:55 +0700] \"GET /dashboard HTTP/1.1\" 200 2345 \"-\" \"Chrome/96.0\"",
		"192.168.1.100 - - [21/Jan/2024:10:42:11 +0700] \"GET /api/data HTTP/1.1\" 500 123 \"-\" \"Mozilla/5.0\"",
		"2024-01-21 10:43:22 [INFO] Scheduled task completed: cleanup_temp_files",
		"2024-01-21 10:44:33 [ERROR] Memory allocation failed: out of memory",
		"2024-01-21 10:45:44 [INFO] Cache cleared successfully",
		"2024-01-21 10:46:55 [WARNING] SSL certificate expires in 30 days",
		"2024-01-21 10:47:11 [INFO] System health check: all services running",
		"2024-01-21 10:48:22 [ERROR] Network connection lost: retrying...",
	}

	for _, logLine := range sampleLogs {
		_, err := file.WriteString(logLine + "\n")
		if err != nil {
			return err
		}
	}

	fmt.Printf("✅ สร้างไฟล์ log ตัวอย่าง: %s (%d บรรทัด)\n", filename, len(sampleLogs))
	return nil
}

func main() {
	fmt.Println("🚀 Log Analyzer Project")
	fmt.Println("=======================")

	// สร้างไฟล์ log ตัวอย่าง
	err := createSampleLogFile()
	if err != nil {
		fmt.Printf("❌ ไม่สามารถสร้างไฟล์ตัวอย่างได้: %v\n", err)
		return
	}

	// สร้าง analyzer
	analyzer := NewLogAnalyzer()

	// วิเคราะห์ไฟล์ log
	logFile := "sample.log"
	if len(os.Args) > 1 {
		logFile = os.Args[1]
	}

	err = analyzer.analyzeLogFile(logFile)
	if err != nil {
		fmt.Printf("❌ เกิดข้อผิดพลาด: %v\n", err)
		return
	}

	// แสดงสรุปผลลัพธ์
	analyzer.displaySummary()

	// สร้างรายงาน
	fmt.Println("\n📄 สร้างรายงาน...")
	
	err = analyzer.generateReport("json")
	if err != nil {
		fmt.Printf("❌ ไม่สามารถสร้างรายงาน JSON ได้: %v\n", err)
	}

	err = analyzer.generateReport("csv")
	if err != nil {
		fmt.Printf("❌ ไม่สามารถสร้างรายงาน CSV ได้: %v\n", err)
	}

	err = analyzer.generateReport("text")
	if err != nil {
		fmt.Printf("❌ ไม่สามารถสร้างรายงานข้อความได้: %v\n", err)
	}

	fmt.Println("\n✅ Log Analyzer Project เสร็จสิ้น!")
	fmt.Println("\nไฟล์ที่สร้าง:")
	fmt.Println("  📄 log_analysis_report.json - รายงาน JSON")
	fmt.Println("  📄 log_analysis_report.csv - รายงาน CSV")
	fmt.Println("  📄 log_analysis_report.txt - รายงานข้อความ")
	
	fmt.Println("\nวิธีใช้งาน:")
	fmt.Printf("  %s [log_file_path]\n", filepath.Base(os.Args[0]))
	fmt.Println("  ถ้าไม่ระบุไฟล์ จะใช้ sample.log")
}