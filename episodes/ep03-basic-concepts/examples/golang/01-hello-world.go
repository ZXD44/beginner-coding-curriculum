// ตัวอย่างที่ 1: Hello World - โปรแกรมแรกของทุกคน
// Example 1: Hello World - Everyone's first program
package main

import (
	"fmt"
	"runtime"
	"strings"
	"time"
)

func main() {
	// การแสดงข้อความพื้นฐาน
	fmt.Println("🎉 ยินดีต้อนรับสู่ Golang!")
	fmt.Println("🎉 Welcome to Golang!")

	// การแสดงข้อความหลายบรรทัด
	fmt.Println(strings.Repeat("=", 40))
	fmt.Println("นี่คือโปรแกรม Go แรกของคุณ!")
	fmt.Println("This is your first Go program!")
	fmt.Println(strings.Repeat("=", 40))

	// การใช้ตัวแปรเก็บข้อความ
	greeting := "สวัสดีโลก!"
	englishGreeting := "Hello World!"

	fmt.Println(greeting)
	fmt.Println(englishGreeting)

	// การรวมข้อความ (String Concatenation)
	name := "นักเรียนใหม่"
	message := "สวัสดี " + name + "!"
	fmt.Println(message)

	// การใช้ fmt.Sprintf สำหรับจัดรูปแบบ
	modernMessage := fmt.Sprintf("สวัสดี %s! ยินดีต้อนรับสู่การเขียนโปรแกรม", name)
	fmt.Println(modernMessage)

	// การแสดงข้อมูลประเภทต่างๆ
	fmt.Println("ข้อความ:", "Hello")
	fmt.Println("ตัวเลข:", 42)
	fmt.Println("ทศนิยม:", 3.14)
	fmt.Println("ค่าความจริง:", true)

	// การแสดงข้อมูลด้วย Printf (formatted output)
	age := 25
	score := 95.5
	fmt.Printf("ชื่อ: %s, อายุ: %d, คะแนน: %.1f\n", name, age, score)

	// การแสดงวันที่และเวลาปัจจุบัน
	currentTime := time.Now()
	fmt.Printf("วันที่และเวลาปัจจุบัน: %s\n", currentTime.Format("2006-01-02 15:04:05"))

	// การแสดงข้อมูลระบบ
	fmt.Printf("Go version: %s\n", runtime.Version())
	fmt.Printf("OS: %s\n", runtime.GOOS)
	fmt.Printf("Architecture: %s\n", runtime.GOARCH)
	fmt.Printf("CPUs: %d\n", runtime.NumCPU())

	// การใช้ slice (array แบบ dynamic)
	hobbies := []string{"เขียนโค้ด", "อ่านหนังสือ", "เล่นเกม"}
	fmt.Printf("งานอดิเรก: %v\n", hobbies)

	// การใช้ map (dictionary)
	goInfo := map[string]interface{}{
		"ชื่อ":        "Go",
		"ปีที่สร้าง":   2009,
		"ผู้สร้าง":     "Google",
		"ใช้สำหรับ":    "Backend Development",
	}
	fmt.Printf("ข้อมูล Go: %v\n", goInfo)

	// การแสดงข้อมูลในรูปแบบตาราง
	fmt.Println("\n📊 ข้อมูล Go:")
	fmt.Println(strings.Repeat("-", 30))
	fmt.Printf("%-15s %-15s\n", "หัวข้อ", "ข้อมูล")
	fmt.Println(strings.Repeat("-", 30))
	fmt.Printf("%-15s %-15s\n", "ชื่อ", "Go")
	fmt.Printf("%-15s %-15s\n", "ปีที่สร้าง", "2009")
	fmt.Printf("%-15s %-15s\n", "ผู้สร้าง", "Google")
	fmt.Printf("%-15s %-15s\n", "ใช้สำหรับ", "Backend")
	fmt.Println(strings.Repeat("-", 30))

	// การใช้ ASCII Art
	goArt := `
    🐹 Go Programming 🐹
    
      ____       
     / ___| ___  
    | |  _ / _ \ 
    | |_| | (_) |
     \____|\___/ 
                 
`
	fmt.Println(goArt)

	// การแสดงข้อมูลสี (ANSI colors)
	const (
		ColorRed    = "\033[31m"
		ColorGreen  = "\033[32m"
		ColorYellow = "\033[33m"
		ColorBlue   = "\033[34m"
		ColorPurple = "\033[35m"
		ColorCyan   = "\033[36m"
		ColorWhite  = "\033[37m"
		ColorReset  = "\033[0m"
	)

	fmt.Printf("%s✅ สีเขียว: สำเร็จ!%s\n", ColorGreen, ColorReset)
	fmt.Printf("%s❌ สีแดง: ข้อผิดพลาด!%s\n", ColorRed, ColorReset)
	fmt.Printf("%s⚠️ สีเหลือง: คำเตือน!%s\n", ColorYellow, ColorReset)
	fmt.Printf("%sℹ️ สีน้ำเงิน: ข้อมูล%s\n", ColorBlue, ColorReset)

	// การแสดงความคืบหน้า (Progress Bar)
	fmt.Println("\n⏳ กำลังโหลด...")
	for i := 0; i <= 10; i++ {
		progress := strings.Repeat("█", i) + strings.Repeat("░", 10-i)
		percentage := i * 10
		fmt.Printf("\r[%s] %d%%", progress, percentage)
		time.Sleep(100 * time.Millisecond)
	}
	fmt.Println()

	// การใช้ struct (โครงสร้างข้อมูล)
	type Person struct {
		Name string
		Age  int
		City string
	}

	person := Person{
		Name: "นักเรียนใหม่",
		Age:  20,
		City: "กรุงเทพฯ",
	}

	fmt.Printf("\n👤 ข้อมูลบุคคล: %+v\n", person)

	// การใช้ method กับ struct
	fmt.Printf("👤 แนะนำตัว: %s\n", person.introduce())

	// การใช้ goroutine (concurrency) - ตัวอย่างง่ายๆ
	fmt.Println("\n🚀 ทดสอบ Goroutine:")
	
	// Channel สำหรับรอ goroutine
	done := make(chan bool)
	
	go func() {
		for i := 1; i <= 3; i++ {
			fmt.Printf("   Goroutine: %d\n", i)
			time.Sleep(200 * time.Millisecond)
		}
		done <- true
	}()
	
	// รอให้ goroutine เสร็จ
	<-done

	fmt.Println("\n🎯 คุณได้รันโปรแกรม Go แรกสำเร็จแล้ว!")
	fmt.Println("🎯 You've successfully run your first Go program!")

	// ข้อมูลเพิ่มเติมสำหรับการเรียนรู้
	fmt.Println("\n📚 เคล็ดลับ Go:")
	tips := []string{
		"ใช้ gofmt เพื่อจัดรูปแบบโค้ด",
		"ใช้ go doc เพื่อดูเอกสาร",
		"ใช้ go build เพื่อคอมไพล์",
		"ใช้ go run เพื่อรันโดยตรง",
		"เรียนรู้ goroutines สำหรับ concurrency",
	}

	for i, tip := range tips {
		fmt.Printf("   %d. %s\n", i+1, tip)
	}

	fmt.Println("\n💡 ลองพิมพ์ 'go version' เพื่อดูเวอร์ชัน Go!")
	fmt.Println("💡 ลองพิมพ์ 'go help' เพื่อดูคำสั่งที่ใช้ได้!")
}

// Method สำหรับ struct Person
func (p Person) introduce() string {
	return fmt.Sprintf("ฉันชื่อ %s อายุ %d ปี อยู่ที่ %s", p.Name, p.Age, p.City)
}

// ฟังก์ชันตัวอย่างเพิ่มเติม
func demonstrateBasicTypes() {
	fmt.Println("\n📚 ตัวอย่างชนิดข้อมูลพื้นฐาน:")
	
	// ตัวแปรประเภทต่างๆ
	var (
		text    string  = "Hello Go"
		number  int     = 42
		decimal float64 = 3.14159
		flag    bool    = true
	)
	
	fmt.Printf("String: %s (type: %T)\n", text, text)
	fmt.Printf("Integer: %d (type: %T)\n", number, number)
	fmt.Printf("Float: %.2f (type: %T)\n", decimal, decimal)
	fmt.Printf("Boolean: %t (type: %T)\n", flag, flag)
}

// ฟังก์ชันตัวอย่างการใช้ slice และ map
func demonstrateCollections() {
	fmt.Println("\n📚 ตัวอย่าง Collections:")
	
	// Slice
	numbers := []int{1, 2, 3, 4, 5}
	fmt.Printf("Slice: %v\n", numbers)
	
	// เพิ่มข้อมูลใน slice
	numbers = append(numbers, 6, 7, 8)
	fmt.Printf("After append: %v\n", numbers)
	
	// Map
	grades := map[string]int{
		"Go":         95,
		"JavaScript": 88,
		"Python":     92,
	}
	fmt.Printf("Map: %v\n", grades)
	
	// เพิ่มข้อมูลใน map
	grades["Java"] = 85
	fmt.Printf("After adding Java: %v\n", grades)
}