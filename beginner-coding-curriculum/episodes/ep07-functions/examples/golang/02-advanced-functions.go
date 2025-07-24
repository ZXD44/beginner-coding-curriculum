// ตัวอย่างที่ 2: ฟังก์ชันขั้นสูง
// Advanced Functions in Go

package main

import (
	"fmt"
	"time"
)

// Global variable
var globalMessage = "ฉันเป็น global variable"

// 1. ทดสอบ Scope
func testScope() {
	localMessage := "ฉันเป็น local variable"
	
	fmt.Println(globalMessage) // เข้าถึงได้
	fmt.Println(localMessage)  // เข้าถึงได้
}

// 2. Function type
type MathOperation func(int, int) int

func addNumbers(a, b int) int {
	return a + b
}

func multiplyNumbers(a, b int) int {
	return a * b
}

// 3. Higher-order function - รับฟังก์ชันเป็น parameter
func applyOperation(a, b int, operation MathOperation) int {
	return operation(a, b)
}

// 4. ฟังก์ชันที่ส่งฟังก์ชันกลับมา
func createMultiplier(factor int) func(int) int {
	return func(x int) int {
		return x * factor
	}
}

// 5. Closure example
func createCounter(start int) func() int {
	count := start
	return func() int {
		count++
		return count
	}
}

// 6. Struct และ Methods
type Person struct {
	Name string
	Age  int
	City string
}

// Method สำหรับ Person
func (p Person) Greet() {
	fmt.Printf("สวัสดี ฉันชื่อ %s อายุ %d ปี\n", p.Name, p.Age)
}

// Method ที่แก้ไขค่า (pointer receiver)
func (p *Person) HaveBirthday() {
	p.Age++
	fmt.Printf("%s มีอายุเพิ่มขึ้นเป็น %d ปี\n", p.Name, p.Age)
}

func (p Person) GetInfo() string {
	return fmt.Sprintf("%s อายุ %d ปี อยู่ที่ %s", p.Name, p.Age, p.City)
}

// 7. Interface
type Greeter interface {
	Greet()
}

type Dog struct {
	Name string
}

func (d Dog) Greet() {
	fmt.Printf("โฮ่ง! ฉันชื่อ %s\n", d.Name)
}

type Cat struct {
	Name string
}

func (c Cat) Greet() {
	fmt.Printf("เหมียว! ฉันชื่อ %s\n", c.Name)
}

// ฟังก์ชันที่รับ interface
func makeGreeting(g Greeter) {
	g.Greet()
}

// 8. Defer example
func deferExample() {
	fmt.Println("เริ่มต้นฟังก์ชัน")
	
	defer fmt.Println("สิ่งที่ 1 (จะทำงานสุดท้าย)")
	defer fmt.Println("สิ่งที่ 2 (จะทำงานก่อนสิ่งที่ 1)")
	defer fmt.Println("สิ่งที่ 3 (จะทำงานก่อนสิ่งที่ 2)")
	
	fmt.Println("กลางฟังก์ชัน")
	fmt.Println("จบฟังก์ชัน")
}

// 9. Error handling
func safeDivide(a, b float64) (float64, error) {
	if b == 0 {
		return 0, fmt.Errorf("ไม่สามารถหารด้วย 0 ได้")
	}
	return a / b, nil
}

// 10. Panic และ Recover
func riskyFunction() {
	defer func() {
		if r := recover(); r != nil {
			fmt.Printf("กู้คืนจาก panic: %v\n", r)
		}
	}()
	
	fmt.Println("ก่อน panic")
	panic("เกิดข้อผิดพลาด!")
	fmt.Println("หลัง panic (จะไม่ทำงาน)")
}

// 11. Anonymous function
func anonymousExample() {
	// Anonymous function
	result := func(a, b int) int {
		return a * b
	}(5, 3)
	
	fmt.Printf("ผลลัพธ์ anonymous function: %d\n", result)
	
	// เก็บใน variable
	multiply := func(a, b int) int {
		return a * b
	}
	
	fmt.Printf("multiply(4, 6) = %d\n", multiply(4, 6))
}

// 12. Timer decorator
func timeFunction(name string, fn func()) {
	start := time.Now()
	fn()
	duration := time.Since(start)
	fmt.Printf("ฟังก์ชัน %s ใช้เวลา %v\n", name, duration)
}

func slowFunction() {
	time.Sleep(100 * time.Millisecond)
	fmt.Println("ฟังก์ชันช้าทำงานเสร็จ")
}

func main() {
	fmt.Println("=== Scope (ขอบเขตตัวแปร) ===")
	
	testScope()
	fmt.Println(globalMessage) // เข้าถึงได้
	// fmt.Println(localMessage) // Error! ไม่สามารถเข้าถึงได้
	
	fmt.Println("\n=== Function Types ===")
	
	var op MathOperation
	
	op = addNumbers
	fmt.Printf("addNumbers(5, 3) = %d\n", op(5, 3))
	
	op = multiplyNumbers
	fmt.Printf("multiplyNumbers(5, 3) = %d\n", op(5, 3))
	
	fmt.Println("\n=== Higher-Order Functions ===")
	
	result1 := applyOperation(10, 5, addNumbers)
	result2 := applyOperation(10, 5, multiplyNumbers)
	
	fmt.Printf("applyOperation(10, 5, add) = %d\n", result1)
	fmt.Printf("applyOperation(10, 5, multiply) = %d\n", result2)
	
	fmt.Println("\n=== Function ที่ส่งฟังก์ชันกลับมา ===")
	
	multiplyBy3 := createMultiplier(3)
	multiplyBy5 := createMultiplier(5)
	
	fmt.Printf("multiplyBy3(4) = %d\n", multiplyBy3(4))
	fmt.Printf("multiplyBy5(6) = %d\n", multiplyBy5(6))
	
	fmt.Println("\n=== Closures ===")
	
	counter1 := createCounter(0)
	counter2 := createCounter(10)
	
	fmt.Printf("Counter 1: %d\n", counter1()) // 1
	fmt.Printf("Counter 1: %d\n", counter1()) // 2
	fmt.Printf("Counter 2: %d\n", counter2()) // 11
	fmt.Printf("Counter 1: %d\n", counter1()) // 3
	
	fmt.Println("\n=== Methods ===")
	
	person := Person{Name: "สมชาย", Age: 25, City: "กรุงเทพ"}
	
	person.Greet()
	fmt.Println(person.GetInfo())
	person.HaveBirthday()
	person.Greet()
	
	fmt.Println("\n=== Interfaces ===")
	
	dog := Dog{Name: "บัดดี้"}
	cat := Cat{Name: "วิสกี้"}
	
	makeGreeting(dog)
	makeGreeting(cat)
	makeGreeting(person) // Person ก็ implement Greeter interface
	
	// Slice ของ interface
	greeters := []Greeter{dog, cat, person}
	fmt.Println("\nทุกคนทักทาย:")
	for _, greeter := range greeters {
		greeter.Greet()
	}
	
	fmt.Println("\n=== Defer ===")
	
	deferExample()
	
	fmt.Println("\n=== Error Handling ===")
	
	result, err := safeDivide(10, 2)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	} else {
		fmt.Printf("10 ÷ 2 = %.2f\n", result)
	}
	
	result, err = safeDivide(10, 0)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	} else {
		fmt.Printf("ผลลัพธ์: %.2f\n", result)
	}
	
	fmt.Println("\n=== Panic และ Recover ===")
	
	riskyFunction()
	fmt.Println("โปรแกรมยังทำงานต่อได้")
	
	fmt.Println("\n=== Anonymous Functions ===")
	
	anonymousExample()
	
	fmt.Println("\n=== Function Timer ===")
	
	timeFunction("slowFunction", slowFunction)
	
	timeFunction("quickCalculation", func() {
		sum := 0
		for i := 0; i < 1000000; i++ {
			sum += i
		}
		fmt.Printf("ผลรวม: %d\n", sum)
	})
}