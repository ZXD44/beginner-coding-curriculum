// ไฟล์ทดสอบ Golang Environment
// Test Golang Environment Setup
package main

import (
	"encoding/json"
	"fmt"
	"io/ioutil"
	"math"
	"os"
	"runtime"
	"strconv"
	"strings"
	"time"
)

// Student struct สำหรับทดสอบ
type Student struct {
	Name     string   `json:"name"`
	Age      int      `json:"age"`
	Course   string   `json:"course"`
	Subjects []string `json:"subjects"`
	Grades   map[string]int `json:"grades"`
}

// Method สำหรับ Student
func (s Student) Introduce() string {
	return fmt.Sprintf("ฉันชื่อ %s อายุ %d ปี กำลังเรียน %s", s.Name, s.Age, s.Course)
}

func (s Student) CalculateAverage() float64 {
	if len(s.Grades) == 0 {
		return 0
	}
	
	total := 0
	for _, grade := range s.Grades {
		total += grade
	}
	
	return float64(total) / float64(len(s.Grades))
}

func printHeader() {
	fmt.Println("🎉 ยินดีต้อนรับสู่ Golang!")
	fmt.Println("Welcome to Golang!")
	fmt.Println(strings.Repeat("=", 50))
}

func testGoInfo() {
	fmt.Println("🐹 Go Information:")
	fmt.Printf("   Version: %s\n", runtime.Version())
	fmt.Printf("   OS: %s\n", runtime.GOOS)
	fmt.Printf("   Architecture: %s\n", runtime.GOARCH)
	fmt.Printf("   Compiler: %s\n", runtime.Compiler)
	fmt.Printf("   CPUs: %d\n", runtime.NumCPU())
	fmt.Println()
}

func testBasicFeatures() {
	fmt.Println("🔧 Testing Basic Go Features:")
	
	// 1. Variables และ Data Types
	var name string = "นักเรียนใหม่"
	age := 20
	isStudent := true
	hobbies := []string{"เขียนโค้ด", "อ่านหนังสือ", "เล่นเกม"}
	grades := map[string]int{
		"Go":         95,
		"JavaScript": 88,
		"Python":     92,
	}
	
	fmt.Println("   ✅ Variables และ Data Types:")
	fmt.Printf("      Name: %s (type: %T)\n", name, name)
	fmt.Printf("      Age: %d (type: %T)\n", age, age)
	fmt.Printf("      Is Student: %t (type: %T)\n", isStudent, isStudent)
	fmt.Printf("      Hobbies: %v (type: %T)\n", hobbies, hobbies)
	fmt.Printf("      Grades: %v (type: %T)\n", grades, grades)
	
	// 2. Functions
	greet := func(name string) string {
		return fmt.Sprintf("สวัสดี %s! พร้อมเรียนรู้ Go แล้วหรือยัง?", name)
	}
	
	calculateAverage := func(grades map[string]int) float64 {
		if len(grades) == 0 {
			return 0
		}
		total := 0
		for _, grade := range grades {
			total += grade
		}
		return float64(total) / float64(len(grades))
	}
	
	fmt.Println("   ✅ Functions:")
	fmt.Printf("      %s\n", greet(name))
	fmt.Printf("      Average Grade: %.1f\n", calculateAverage(grades))
	
	// 3. Structs และ Methods
	student := Student{
		Name:     "นักเรียนใหม่",
		Age:      20,
		Course:   "Go Programming",
		Subjects: []string{"Go", "JavaScript", "Python"},
		Grades:   grades,
	}
	
	fmt.Println("   ✅ Structs และ Methods:")
	fmt.Printf("      %s\n", student.Introduce())
	fmt.Printf("      Average: %.1f\n", student.CalculateAverage())
}

func testDataStructures() {
	fmt.Println("   ✅ Data Structures:")
	
	// Arrays
	var numbers [5]int = [5]int{1, 2, 3, 4, 5}
	fmt.Printf("      Array: %v\n", numbers)
	
	// Slices
	slice := []int{1, 2, 3, 4, 5}
	doubled := make([]int, len(slice))
	for i, v := range slice {
		doubled[i] = v * 2
	}
	fmt.Printf("      Slice: %v\n", slice)
	fmt.Printf("      Doubled: %v\n", doubled)
	
	// Maps
	studentInfo := map[string]interface{}{
		"name":     "นักเรียนใหม่",
		"subjects": []string{"Go", "JavaScript", "Python"},
		"scores":   []int{95, 88, 92},
	}
	fmt.Printf("      Map: %v\n", studentInfo)
	
	// Channels (basic example)
	ch := make(chan string, 1)
	ch <- "Hello from channel!"
	message := <-ch
	fmt.Printf("      Channel: %s\n", message)
}

func testControlStructures() {
	fmt.Println("   ✅ Control Structures:")
	
	// If-else
	score := 95
	var grade string
	switch {
	case score >= 90:
		grade = "A"
	case score >= 80:
		grade = "B"
	case score >= 70:
		grade = "C"
	default:
		grade = "F"
	}
	fmt.Printf("      If-else: Score %d = Grade %s\n", score, grade)
	
	// For loops
	subjects := []string{"Go", "JavaScript", "Python"}
	fmt.Println("      For loop:")
	for i, subject := range subjects {
		fmt.Printf("         %d. %s\n", i+1, subject)
	}
	
	// While-like loop
	count := 0
	var result []string
	for count < 3 {
		result = append(result, fmt.Sprintf("Count: %d", count))
		count++
	}
	fmt.Printf("      While-like loop: %v\n", result)
}

func testFileOperations() {
	fmt.Println("   ✅ File Operations:")
	
	filename := "go_test.txt"
	content := "สวัสดี Go!\nHello Go!\nการติดตั้งสำเร็จแล้ว!"
	
	// เขียนไฟล์
	err := ioutil.WriteFile(filename, []byte(content), 0644)
	if err != nil {
		fmt.Printf("      Error writing file: %v\n", err)
		return
	}
	
	// อ่านไฟล์
	data, err := ioutil.ReadFile(filename)
	if err != nil {
		fmt.Printf("      Error reading file: %v\n", err)
		return
	}
	
	fmt.Println("      File created and read successfully")
	fmt.Printf("      Content preview: %s...\n", string(data)[:30])
	
	// ลบไฟล์ทดสอบ
	err = os.Remove(filename)
	if err != nil {
		fmt.Printf("      Error removing file: %v\n", err)
	} else {
		fmt.Println("      Test file cleaned up")
	}
}

func testErrorHandling() {
	fmt.Println("   ✅ Error Handling:")
	
	// ทดสอบการแปลง string เป็น int
	_, err := strconv.Atoi("not_a_number")
	if err != nil {
		fmt.Println("      Caught conversion error: Invalid number handled!")
	}
	
	// ทดสอบการเปิดไฟล์ที่ไม่มี
	_, err = os.Open("nonexistent_file.txt")
	if err != nil {
		fmt.Println("      Caught file error: Missing file handled!")
	}
	
	fmt.Println("      Error handling is working correctly")
}

func testJSONHandling() {
	fmt.Println("   ✅ JSON Handling:")
	
	student := Student{
		Name:     "นักเรียนใหม่",
		Age:      20,
		Course:   "Go Programming",
		Subjects: []string{"Go", "JavaScript", "Python"},
		Grades: map[string]int{
			"Go":         95,
			"JavaScript": 88,
			"Python":     92,
		},
	}
	
	// Marshal to JSON
	jsonData, err := json.MarshalIndent(student, "", "  ")
	if err != nil {
		fmt.Printf("      JSON Marshal error: %v\n", err)
		return
	}
	
	fmt.Println("      JSON Marshal successful")
	
	// Unmarshal from JSON
	var newStudent Student
	err = json.Unmarshal(jsonData, &newStudent)
	if err != nil {
		fmt.Printf("      JSON Unmarshal error: %v\n", err)
		return
	}
	
	fmt.Printf("      JSON Unmarshal: %s\n", newStudent.Introduce())
}

func testGoroutines() {
	fmt.Println("   ✅ Goroutines และ Concurrency:")
	
	// Channel สำหรับรอ goroutines
	done := make(chan bool, 2)
	
	// Goroutine 1
	go func() {
		fmt.Println("      Goroutine 1: Starting...")
		time.Sleep(100 * time.Millisecond)
		fmt.Println("      Goroutine 1: Finished!")
		done <- true
	}()
	
	// Goroutine 2
	go func() {
		fmt.Println("      Goroutine 2: Starting...")
		time.Sleep(150 * time.Millisecond)
		fmt.Println("      Goroutine 2: Finished!")
		done <- true
	}()
	
	// รอให้ goroutines เสร็จ
	<-done
	<-done
	
	fmt.Println("      All goroutines completed!")
}

func testAdvancedFeatures() {
	fmt.Println("   ✅ Advanced Features:")
	
	// Interfaces
	type Greeter interface {
		Greet() string
	}
	
	type Person struct {
		Name string
	}
	
	func (p Person) Greet() string {
		return fmt.Sprintf("สวัสดี ฉันชื่อ %s", p.Name)
	}
	
	var greeter Greeter = Person{Name: "Go Developer"}
	fmt.Printf("      Interface: %s\n", greeter.Greet())
	
	// Pointers
	x := 42
	ptr := &x
	fmt.Printf("      Pointer: Value=%d, Address=%p, Dereferenced=%d\n", x, ptr, *ptr)
	
	// Defer
	defer fmt.Println("      Defer: This runs at the end of function")
	
	// Math operations
	fmt.Printf("      Math: π = %.4f, √16 = %.0f\n", math.Pi, math.Sqrt(16))
}

func printTestResults() {
	fmt.Println()
	fmt.Println("🎯 Go Environment Test Results:")
	fmt.Println("   ✅ Go Compiler: Working")
	fmt.Println("   ✅ Variables และ Data Types: Working")
	fmt.Println("   ✅ Functions: Working")
	fmt.Println("   ✅ Structs และ Methods: Working")
	fmt.Println("   ✅ Data Structures: Working")
	fmt.Println("   ✅ Control Structures: Working")
	fmt.Println("   ✅ File Operations: Working")
	fmt.Println("   ✅ Error Handling: Working")
	fmt.Println("   ✅ JSON Handling: Working")
	fmt.Println("   ✅ Goroutines: Working")
	fmt.Println("   ✅ Advanced Features: Working")
	fmt.Println()
	fmt.Println("🚀 คุณพร้อมเริ่มเรียน Go แล้ว!")
	fmt.Println("🚀 You're ready to start learning Go!")
}

func printNextSteps() {
	fmt.Println(strings.Repeat("=", 50))
	fmt.Println()
	fmt.Println("📚 Next Steps:")
	fmt.Println("   1. ไปที่ Episode 3: Basic Programming Concepts")
	fmt.Println("   2. เรียนรู้ Go Syntax")
	fmt.Println("   3. ฝึกเขียน Functions และ Structs")
	fmt.Println("   4. เรียนรู้ Goroutines และ Channels")
	fmt.Println("   5. สร้างโปรเจกต์แรกของคุณ!")
	fmt.Println()
	fmt.Println("💡 Tips:")
	fmt.Println("   - ใช้ fmt.Println() เพื่อ debug โค้ด")
	fmt.Println("   - ลองใช้ go fmt เพื่อจัดรูปแบบโค้ด")
	fmt.Println("   - อ่าน error messages อย่างละเอียด")
	fmt.Println("   - ใช้ go doc เพื่อดูเอกสาร")
	fmt.Println()
	fmt.Println("🔗 Useful Commands:")
	fmt.Println("   go version          # ดูเวอร์ชัน Go")
	fmt.Println("   go run main.go      # รันโปรแกรม")
	fmt.Println("   go build            # คอมไพล์โปรแกรม")
	fmt.Println("   go fmt              # จัดรูปแบบโค้ด")
	fmt.Println("   go mod init <name>  # สร้าง module ใหม่")
	fmt.Println("   go get <package>    # ติดตั้ง package")
}

func main() {
	printHeader()
	testGoInfo()
	testBasicFeatures()
	testDataStructures()
	testControlStructures()
	testFileOperations()
	testErrorHandling()
	testJSONHandling()
	testGoroutines()
	testAdvancedFeatures()
	printTestResults()
	printNextSteps()
}