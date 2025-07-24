// เทคนิคการ Debug ใน Go

package main

import (
	"fmt"
	"log"
	"os"
	"runtime"
	"time"
)

// 1. Print Debugging พื้นฐาน
func calculateTotal(items []Item) float64 {
	fmt.Printf("🔍 Debug: รายการสินค้าที่ได้รับ: %+v\n", items)
	fmt.Printf("🔍 Debug: จำนวนสินค้า: %d\n", len(items))
	
	total := 0.0
	for i, item := range items {
		fmt.Printf("🔍 Debug: กำลังประมวลผลสินค้าที่ %d: %+v\n", i, item)
		
		total += item.Price
		fmt.Printf("🔍 Debug: ยอดรวมปัจจุบัน: %.2f\n", total)
	}
	
	fmt.Printf("🔍 Debug: ยอดรวมสุดท้าย: %.2f\n", total)
	return total
}

// 2. Struct สำหรับทดสอบ
type Item struct {
	Name  string
	Price float64
}

type User struct {
	ID    int
	Name  string
	Email string
	Age   int
}

// 3. การใช้ log package
func processUserData(user User) error {
	log.Println("🔧 เริ่มประมวลผลข้อมูลผู้ใช้")
	log.Printf("🔧 ข้อมูลที่ได้รับ: %+v\n", user)
	
	// ตรวจสอบข้อมูลพื้นฐาน
	if user.Name == "" {
		log.Println("⚠️ ไม่มีชื่อผู้ใช้")
		return fmt.Errorf("user name is required")
	}
	
	if user.Email == "" {
		log.Println("⚠️ ไม่มีอีเมลผู้ใช้")
		return fmt.Errorf("user email is required")
	}
	
	if user.Age < 0 {
		log.Printf("❌ อายุไม่ถูกต้อง: %d\n", user.Age)
		return fmt.Errorf("invalid age: %d", user.Age)
	}
	
	log.Printf("✅ ประมวลผลข้อมูลสำเร็จ: %s\n", user.Name)
	return nil
}

// 4. การสร้าง Debug Logger
type DebugLogger struct {
	enabled bool
	prefix  string
}

func NewDebugLogger(enabled bool, prefix string) *DebugLogger {
	return &DebugLogger{
		enabled: enabled,
		prefix:  prefix,
	}
}

func (d *DebugLogger) Log(format string, args ...interface{}) {
	if d.enabled {
		timestamp := time.Now().Format("15:04:05.000")
		message := fmt.Sprintf(format, args...)
		fmt.Printf("[%s] %s %s\n", timestamp, d.prefix, message)
	}
}

func (d *DebugLogger) Error(format string, args ...interface{}) {
	if d.enabled {
		timestamp := time.Now().Format("15:04:05.000")
		message := fmt.Sprintf(format, args...)
		fmt.Printf("[%s] %s ❌ %s\n", timestamp, d.prefix, message)
	}
}

func (d *DebugLogger) Success(format string, args ...interface{}) {
	if d.enabled {
		timestamp := time.Now().Format("15:04:05.000")
		message := fmt.Sprintf(format, args...)
		fmt.Printf("[%s] %s ✅ %s\n", timestamp, d.prefix, message)
	}
}

// 5. การ Debug Memory และ Goroutines
func debugSystemInfo() {
	var m runtime.MemStats
	runtime.ReadMemStats(&m)
	
	fmt.Println("🧠 === System Information ===")
	fmt.Printf("🧠 Number of Goroutines: %d\n", runtime.NumGoroutine())
	fmt.Printf("🧠 Memory Allocated: %d KB\n", m.Alloc/1024)
	fmt.Printf("🧠 Total Allocations: %d KB\n", m.TotalAlloc/1024)
	fmt.Printf("🧠 System Memory: %d KB\n", m.Sys/1024)
	fmt.Printf("🧠 GC Cycles: %d\n", m.NumGC)
}

// 6. การ Debug Function Calls
func debugFunctionCalls() {
	debug := NewDebugLogger(true, "FUNC")
	
	debug.Log("เริ่มต้น debugFunctionCalls")
	
	add := func(a, b int) int {
		debug.Log("เรียกใช้ add(%d, %d)", a, b)
		result := a + b
		debug.Log("add ส่งคืน: %d", result)
		return result
	}
	
	multiply := func(x, y int) int {
		debug.Log("เรียกใช้ multiply(%d, %d)", x, y)
		result := x * y
		debug.Log("multiply ส่งคืน: %d", result)
		return result
	}
	
	sum := add(5, 3)
	product := multiply(sum, 2)
	
	debug.Success("ผลลัพธ์สุดท้าย: %d", product)
}

// 7. การ Debug Struct และ Slice
func debugDataStructures() {
	fmt.Println("🔍 === Debug Data Structures ===")
	
	// Debug slice
	numbers := []int{1, 2, 3, 4, 5}
	fmt.Printf("🔍 Slice: %v\n", numbers)
	fmt.Printf("🔍 Slice length: %d\n", len(numbers))
	fmt.Printf("🔍 Slice capacity: %d\n", cap(numbers))
	
	// Debug struct
	user := User{
		ID:    1,
		Name:  "สมชาย",
		Email: "somchai@example.com",
		Age:   30,
	}
	
	fmt.Printf("🔍 User struct: %+v\n", user)
	fmt.Printf("🔍 User name: %s\n", user.Name)
	fmt.Printf("🔍 User pointer: %p\n", &user)
	
	// Debug map
	scores := map[string]int{
		"math":    85,
		"english": 92,
		"science": 78,
	}
	
	fmt.Printf("🔍 Map: %v\n", scores)
	for subject, score := range scores {
		fmt.Printf("🔍 %s: %d\n", subject, score)
	}
}

// 8. การ Debug Error Handling
func debugErrorHandling() {
	debug := NewDebugLogger(true, "ERROR")
	
	debug.Log("เริ่มต้น error handling debug")
	
	// ฟังก์ชันที่อาจเกิด error
	riskyOperation := func(input string) error {
		debug.Log("เรียกใช้ riskyOperation('%s')", input)
		
		if input == "" {
			err := fmt.Errorf("input cannot be empty")
			debug.Error("riskyOperation failed: %v", err)
			return err
		}
		
		if input == "fail" {
			err := fmt.Errorf("operation failed for input: %s", input)
			debug.Error("riskyOperation failed: %v", err)
			return err
		}
		
		debug.Success("riskyOperation succeeded for: %s", input)
		return nil
	}
	
	// ทดสอบกับ input ต่างๆ
	inputs := []string{"success", "", "fail", "another-success"}
	
	for _, input := range inputs {
		err := riskyOperation(input)
		if err != nil {
			debug.Error("การดำเนินการล้มเหลว: %v", err)
		} else {
			debug.Success("การดำเนินการสำเร็จ")
		}
	}
}

// 9. การ Debug Concurrency
func debugConcurrency() {
	debug := NewDebugLogger(true, "GOROUTINE")
	
	debug.Log("เริ่มต้น concurrency debug")
	debugSystemInfo()
	
	// สร้าง channel สำหรับสื่อสาร
	done := make(chan bool)
	
	// เริ่ม goroutine
	go func() {
		debug.Log("Goroutine เริ่มทำงาน")
		
		for i := 0; i < 3; i++ {
			debug.Log("Goroutine iteration %d", i+1)
			time.Sleep(100 * time.Millisecond)
		}
		
		debug.Log("Goroutine เสร็จสิ้น")
		done <- true
	}()
	
	debug.Log("รอ goroutine เสร็จสิ้น...")
	<-done
	debug.Success("Goroutine เสร็จสิ้นแล้ว")
	
	debugSystemInfo()
}

// 10. การสร้าง Debug Utility Functions
func debugWithStackTrace() {
	fmt.Println("🔍 === Stack Trace Debug ===")
	
	// แสดง stack trace
	buf := make([]byte, 1024)
	n := runtime.Stack(buf, false)
	fmt.Printf("🔍 Stack trace:\n%s", buf[:n])
}

func debugCallerInfo() {
	fmt.Println("🔍 === Caller Information ===")
	
	// ได้ข้อมูลของ caller
	pc, file, line, ok := runtime.Caller(0)
	if ok {
		fn := runtime.FuncForPC(pc)
		fmt.Printf("🔍 Function: %s\n", fn.Name())
		fmt.Printf("🔍 File: %s\n", file)
		fmt.Printf("🔍 Line: %d\n", line)
	}
}

// 11. Performance Debugging
func performanceDebug() {
	fmt.Println("⏱️ === Performance Debug ===")
	
	// วัดเวลาการทำงาน
	start := time.Now()
	
	// จำลองการทำงานที่ใช้เวลา
	sum := 0
	for i := 0; i < 1000000; i++ {
		sum += i
	}
	
	duration := time.Since(start)
	fmt.Printf("⏱️ การคำนวณใช้เวลา: %v\n", duration)
	fmt.Printf("⏱️ ผลรวม: %d\n", sum)
	
	// วัดเวลาของ function
	measureTime := func(name string, fn func()) {
		start := time.Now()
		fn()
		duration := time.Since(start)
		fmt.Printf("⏱️ %s ใช้เวลา: %v\n", name, duration)
	}
	
	measureTime("Sleep 100ms", func() {
		time.Sleep(100 * time.Millisecond)
	})
}

// 12. การ Debug แบบ Conditional
func conditionalDebug() {
	// ตรวจสอบ environment variable
	debugMode := os.Getenv("DEBUG") == "true"
	
	debug := NewDebugLogger(debugMode, "CONDITIONAL")
	
	debug.Log("Debug mode is enabled")
	debug.Log("Processing some data...")
	
	if debugMode {
		fmt.Println("🔧 Additional debug information:")
		debugSystemInfo()
	}
	
	debug.Success("Conditional debug completed")
}

func main() {
	fmt.Println("=== Go Debugging Techniques ===")
	
	// ตั้งค่า log format
	log.SetFlags(log.LstdFlags | log.Lshortfile)
	
	// 1. Print Debugging
	fmt.Println("\n1. Print Debugging")
	items := []Item{
		{"หนังสือ", 250.0},
		{"ปากกา", 50.0},
		{"สมุด", 80.0},
	}
	total := calculateTotal(items)
	fmt.Printf("ยอดรวมทั้งหมด: %.2f\n", total)
	
	// 2. Log Package
	fmt.Println("\n2. Log Package")
	users := []User{
		{1, "สมชาย", "somchai@example.com", 25},
		{2, "", "jane@example.com", 30},
		{3, "บ๊อบ", "", 35},
	}
	
	for _, user := range users {
		err := processUserData(user)
		if err != nil {
			log.Printf("❌ User processing failed: %v", err)
		}
	}
	
	// 3. Debug Logger
	fmt.Println("\n3. Debug Logger")
	debugFunctionCalls()
	
	// 4. Data Structures Debug
	fmt.Println("\n4. Data Structures Debug")
	debugDataStructures()
	
	// 5. Error Handling Debug
	fmt.Println("\n5. Error Handling Debug")
	debugErrorHandling()
	
	// 6. System Information
	fmt.Println("\n6. System Information")
	debugSystemInfo()
	
	// 7. Concurrency Debug
	fmt.Println("\n7. Concurrency Debug")
	debugConcurrency()
	
	// 8. Stack Trace
	fmt.Println("\n8. Stack Trace")
	debugWithStackTrace()
	
	// 9. Caller Information
	fmt.Println("\n9. Caller Information")
	debugCallerInfo()
	
	// 10. Performance Debug
	fmt.Println("\n10. Performance Debug")
	performanceDebug()
	
	// 11. Conditional Debug
	fmt.Println("\n11. Conditional Debug")
	conditionalDebug()
	
	fmt.Println("\n=== สรุปเทคนิคการ Debug ===")
	fmt.Println(`
🔧 เทคนิคการ Debug ใน Go:

1. Print Debugging
   - ใช้ fmt.Printf() เพื่อแสดงค่าตัวแปร
   - ใช้ %+v เพื่อแสดง struct แบบละเอียด

2. Log Package
   - ใช้ log.Println() และ log.Printf()
   - ตั้งค่า log flags ด้วย log.SetFlags()

3. Debug Logger
   - สร้าง custom logger ที่สามารถเปิด/ปิดได้
   - เพิ่ม timestamp และ prefix

4. Runtime Package
   - ใช้ runtime.Stack() เพื่อดู stack trace
   - ใช้ runtime.Caller() เพื่อดูข้อมูล caller
   - ใช้ runtime.MemStats เพื่อดู memory usage

5. Performance Debugging
   - ใช้ time.Now() และ time.Since() วัดเวลา
   - สร้าง benchmark functions

6. Concurrency Debugging
   - ใช้ runtime.NumGoroutine() ดูจำนวน goroutines
   - ใช้ channels เพื่อสื่อสารระหว่าง goroutines

7. Conditional Debugging
   - ใช้ environment variables
   - สร้าง debug flags

💡 Tips:
- ใช้ Delve debugger สำหรับ advanced debugging
- ใช้ go test -v เพื่อ verbose testing
- ใช้ go run -race เพื่อตรวจสอบ race conditions
- ใช้ pprof สำหรับ profiling
- ใช้ go vet เพื่อตรวจสอบโค้ด
`)
}