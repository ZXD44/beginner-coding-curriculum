# 🐹 Golang Cheat Sheet

> สรุปคำสั่งและ syntax ที่ใช้บ่อยใน Go สำหรับมือใหม่

---

## 📦 ตัวแปร (Variables)

### การประกาศตัวแปร
```go
package main

import "fmt"

func main() {
    // วิธีที่ 1: var keyword
    var name string = "สมชาย"
    var age int = 25
    var height float64 = 175.5
    var isStudent bool = true
    
    // วิธีที่ 2: short declaration (:=)
    firstName := "จอห์น"
    lastName := "สมิธ"
    fullName := firstName + " " + lastName
    
    // วิธีที่ 3: ประกาศหลายตัวแปร
    var (
        city    string = "กรุงเทพ"
        country string = "ไทย"
        zipCode int    = 10100
    )
    
    // Zero values (ค่าเริ่มต้น)
    var defaultInt int        // 0
    var defaultString string  // ""
    var defaultBool bool      // false
    
    fmt.Println(name, age, height, isStudent)
    fmt.Println(fullName)
    fmt.Println(city, country, zipCode)
    fmt.Println(defaultInt, defaultString, defaultBool)
}
```

### ชนิดข้อมูล (Data Types)
```go
package main

import "fmt"

func main() {
    // String
    text := "สวัสดีโลก"
    multiline := `ข้อความ
หลายบรรทัด`
    
    // Numbers
    var integer int = 42
    var int8Val int8 = 127
    var int16Val int16 = 32767
    var int32Val int32 = 2147483647
    var int64Val int64 = 9223372036854775807
    
    var uintVal uint = 42
    var float32Val float32 = 3.14
    var float64Val float64 = 3.141592653589793
    
    // Boolean
    isTrue := true
    isFalse := false
    
    // Array (ขนาดคงที่)
    var numbers [5]int = [5]int{1, 2, 3, 4, 5}
    fruits := [3]string{"แอปเปิ้ล", "กล้วย", "ส้ม"}
    
    // Slice (ขนาดเปลี่ยนได้)
    var dynamicNumbers []int = []int{1, 2, 3, 4, 5}
    colors := []string{"แดง", "เขียว", "น้ำเงิน"}
    
    // Map (เหมือน Dictionary)
    person := map[string]interface{}{
        "name": "สมชาย",
        "age":  25,
        "city": "กรุงเทพ",
    }
    
    fmt.Println(text, multiline)
    fmt.Println(integer, float64Val)
    fmt.Println(isTrue, isFalse)
    fmt.Println(numbers, fruits)
    fmt.Println(dynamicNumbers, colors)
    fmt.Println(person)
}
```

---

## 🖨️ การแสดงผล (Output)

### fmt Package
```go
package main

import "fmt"

func main() {
    name := "สมชาย"
    age := 25
    score := 85.67
    
    // Print functions
    fmt.Print("สวัสดี")           // ไม่ขึ้นบรรทัดใหม่
    fmt.Println("โลก!")          // ขึ้นบรรทัดใหม่
    
    // Printf (formatted print)
    fmt.Printf("ชื่อ: %s, อายุ: %d ปี\n", name, age)
    fmt.Printf("คะแนน: %.2f\n", score)
    
    // Sprintf (return string)
    message := fmt.Sprintf("ชื่อ: %s, อายุ: %d", name, age)
    fmt.Println(message)
    
    // Format verbs
    fmt.Printf("String: %s\n", "text")
    fmt.Printf("Integer: %d\n", 42)
    fmt.Printf("Float: %f\n", 3.14)
    fmt.Printf("Boolean: %t\n", true)
    fmt.Printf("Type: %T\n", age)
    fmt.Printf("Value: %v\n", person) // ค่าทั่วไป
}
```

---

## ⚡ ตัวดำเนินการ (Operators)

### ตัวดำเนินการทางคณิตศาสตร์
```go
package main

import "fmt"

func main() {
    a := 10
    b := 3
    
    fmt.Println(a + b)  // 13 (บวก)
    fmt.Println(a - b)  // 7  (ลบ)
    fmt.Println(a * b)  // 30 (คูณ)
    fmt.Println(a / b)  // 3  (หาร - integer division)
    fmt.Println(a % b)  // 1  (หารเอาเศษ)
    
    // การเพิ่ม/ลดค่า
    count := 0
    count++        // เพิ่ม 1
    count--        // ลด 1
    count += 5     // เพิ่ม 5
    count -= 2     // ลด 2
    count *= 3     // คูณ 3
    count /= 2     // หาร 2
    
    fmt.Println(count)
}
```

### ตัวดำเนินการเปรียบเทียบ
```go
package main

import "fmt"

func main() {
    x := 5
    y := 3
    
    fmt.Println(x == y)  // false (เท่ากัน)
    fmt.Println(x != y)  // true  (ไม่เท่ากัน)
    fmt.Println(x > y)   // true  (มากกว่า)
    fmt.Println(x < y)   // false (น้อยกว่า)
    fmt.Println(x >= y)  // true  (มากกว่าหรือเท่ากับ)
    fmt.Println(x <= y)  // false (น้อยกว่าหรือเท่ากับ)
}
```

### ตัวดำเนินการทางตรรกะ
```go
package main

import "fmt"

func main() {
    isAdult := true
    hasLicense := false
    
    fmt.Println(isAdult && hasLicense)  // false (และ)
    fmt.Println(isAdult || hasLicense)  // true  (หรือ)
    fmt.Println(!isAdult)               // false (ไม่)
}
```

---

## 🔀 เงื่อนไข (Conditionals)

### if/else Statement
```go
package main

import "fmt"

func main() {
    score := 85
    
    if score >= 80 {
        fmt.Println("เกรด A")
    } else if score >= 70 {
        fmt.Println("เกรด B")
    } else if score >= 60 {
        fmt.Println("เกรด C")
    } else {
        fmt.Println("ไม่ผ่าน")
    }
    
    // if with initialization
    if result := score * 2; result > 100 {
        fmt.Println("คะแนนคูณ 2 มากกว่า 100")
    }
}
```

### switch Statement
```go
package main

import "fmt"

func main() {
    day := "จันทร์"
    
    switch day {
    case "จันทร์":
        fmt.Println("วันแรกของสัปดาห์")
    case "ศุกร์":
        fmt.Println("วันสุดท้ายของสัปดาห์ทำงาน")
    case "เสาร์", "อาทิตย์":
        fmt.Println("วันหยุดสุดสัปดาห์")
    default:
        fmt.Println("วันธรรมดา")
    }
    
    // switch without expression
    score := 85
    switch {
    case score >= 80:
        fmt.Println("เกรด A")
    case score >= 70:
        fmt.Println("เกรด B")
    case score >= 60:
        fmt.Println("เกรด C")
    default:
        fmt.Println("ไม่ผ่าน")
    }
}
```

---

## 🔄 การวนซ้ำ (Loops)

### for Loop
```go
package main

import "fmt"

func main() {
    // for loop แบบพื้นฐาน
    for i := 0; i < 5; i++ {
        fmt.Printf("รอบที่ %d\n", i+1)
    }
    
    // for loop เหมือน while
    count := 0
    for count < 3 {
        fmt.Printf("นับ: %d\n", count)
        count++
    }
    
    // infinite loop
    // for {
    //     fmt.Println("วนซ้ำไม่สิ้นสุด")
    //     break // ใช้ break เพื่อหยุด
    // }
    
    // for range กับ slice
    fruits := []string{"แอปเปิ้ล", "กล้วย", "ส้ม"}
    for i, fruit := range fruits {
        fmt.Printf("%d. %s\n", i+1, fruit)
    }
    
    // for range กับ map
    person := map[string]interface{}{
        "name": "สมชาย",
        "age":  25,
        "city": "กรุงเทพ",
    }
    for key, value := range person {
        fmt.Printf("%s: %v\n", key, value)
    }
    
    // for range เฉพาะ value
    for _, fruit := range fruits {
        fmt.Println("ผลไม้:", fruit)
    }
    
    // Loop control
    for i := 0; i < 10; i++ {
        if i == 3 {
            continue // ข้ามรอบนี้
        }
        if i == 7 {
            break // หยุด loop
        }
        fmt.Println(i)
    }
}
```

---

## ⚡ ฟังก์ชัน (Functions)

### การประกาศฟังก์ชัน
```go
package main

import "fmt"

// ฟังก์ชันพื้นฐาน
func greet(name string) string {
    return "สวัสดี " + name
}

// ฟังก์ชันหลายพารามิเตอร์
func add(a, b int) int {
    return a + b
}

// ฟังก์ชันคืนหลายค่า
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, fmt.Errorf("ไม่สามารถหารด้วย 0 ได้")
    }
    return a / b, nil
}

// ฟังก์ชันกับ named return values
func calculate(a, b int) (sum, product int) {
    sum = a + b
    product = a * b
    return // return sum, product
}

// Variadic function (รับพารามิเตอร์ไม่จำกัด)
func sumAll(numbers ...int) int {
    total := 0
    for _, num := range numbers {
        total += num
    }
    return total
}

func main() {
    fmt.Println(greet("สมชาย"))                    // "สวัสดี สมชาย"
    fmt.Println(add(5, 3))                         // 8
    
    result, err := divide(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Println("ผลลัพธ์:", result)              // 5
    }
    
    s, p := calculate(4, 6)
    fmt.Printf("ผลรวม: %d, ผลคูณ: %d\n", s, p)      // ผลรวม: 10, ผลคูณ: 24
    
    fmt.Println(sumAll(1, 2, 3, 4, 5))            // 15
}
```

---

## 📋 Slice Operations

### การทำงานกับ Slice
```go
package main

import "fmt"

func main() {
    // สร้าง slice
    var numbers []int
    fruits := []string{"แอปเปิ้ล", "กล้วย"}
    
    // append - เพิ่มข้อมูล
    numbers = append(numbers, 1, 2, 3)
    fruits = append(fruits, "ส้ม", "มะม่วง")
    
    fmt.Println(numbers)  // [1 2 3]
    fmt.Println(fruits)   // [แอปเปิ้ล กล้วย ส้ม มะม่วง]
    
    // len และ cap
    fmt.Printf("ความยาว: %d, ความจุ: %d\n", len(fruits), cap(fruits))
    
    // slicing
    fmt.Println(fruits[1:3])    // [กล้วย ส้ม]
    fmt.Println(fruits[:2])     // [แอปเปิ้ล กล้วย]
    fmt.Println(fruits[2:])     // [ส้ม มะม่วง]
    
    // make - สร้าง slice ด้วยขนาดที่กำหนด
    scores := make([]int, 3, 5)  // length=3, capacity=5
    scores[0] = 85
    scores[1] = 90
    scores[2] = 78
    
    fmt.Println(scores)          // [85 90 78]
    
    // copy slice
    original := []int{1, 2, 3}
    copied := make([]int, len(original))
    copy(copied, original)
    
    fmt.Println(original)        // [1 2 3]
    fmt.Println(copied)          // [1 2 3]
}
```

---

## 🏷️ Map Operations

### การทำงานกับ Map
```go
package main

import "fmt"

func main() {
    // สร้าง map
    var ages map[string]int
    ages = make(map[string]int)
    
    // หรือสร้างพร้อมข้อมูล
    student := map[string]interface{}{
        "name":   "สมชาย",
        "age":    20,
        "grades": []int{85, 90, 78},
    }
    
    // เพิ่ม/แก้ไขข้อมูล
    ages["สมชาย"] = 25
    ages["สมหญิง"] = 23
    student["school"] = "มหาวิทยาลัยX"
    
    // เข้าถึงข้อมูล
    fmt.Println(ages["สมชาย"])      // 25
    fmt.Println(student["name"])    // สมชาย
    
    // ตรวจสอบว่า key มีอยู่หรือไม่
    age, exists := ages["สมศักดิ์"]
    if exists {
        fmt.Printf("อายุของสมศักดิ์: %d\n", age)
    } else {
        fmt.Println("ไม่พบข้อมูลสมศักดิ์")
    }
    
    // ลบข้อมูล
    delete(ages, "สมหญิง")
    
    // วนซ้ำใน map
    for name, age := range ages {
        fmt.Printf("%s อายุ %d ปี\n", name, age)
    }
    
    fmt.Printf("จำนวนคน: %d\n", len(ages))
}
```

---

## 📝 String Operations

### การจัดการ String
```go
package main

import (
    "fmt"
    "strings"
    "strconv"
)

func main() {
    text := "  สวัสดีโลก Go  "
    
    // strings package
    fmt.Println(strings.TrimSpace(text))        // "สวัสดีโลก Go"
    fmt.Println(strings.ToUpper(text))          // "  สวัสดีโลก GO  "
    fmt.Println(strings.ToLower(text))          // "  สวัสดีโลก go  "
    fmt.Println(strings.Title(text))            // "  สวัสดีโลก Go  "
    
    // การค้นหา
    fmt.Println(strings.Contains(text, "Go"))   // true
    fmt.Println(strings.Index(text, "Go"))      // 14
    fmt.Println(strings.Count(text, "ส"))       // 2
    
    // การแทนที่
    newText := strings.Replace(text, "Go", "Golang", -1)
    fmt.Println(newText)
    
    // การแบ่ง
    words := strings.Split("แอปเปิ้ล,กล้วย,ส้ม", ",")
    fmt.Println(words)                          // [แอปเปิ้ล กล้วย ส้ม]
    
    // การรวม
    joined := strings.Join(words, " - ")
    fmt.Println(joined)                         // "แอปเปิ้ล - กล้วย - ส้ม"
    
    // การแปลงชนิดข้อมูล
    numStr := "123"
    num, err := strconv.Atoi(numStr)
    if err == nil {
        fmt.Printf("ตัวเลข: %d\n", num)         // 123
    }
    
    floatStr := "3.14"
    floatNum, err := strconv.ParseFloat(floatStr, 64)
    if err == nil {
        fmt.Printf("ทศนิยม: %f\n", floatNum)    // 3.14
    }
    
    // แปลงจากตัวเลขเป็น string
    str := strconv.Itoa(456)
    fmt.Printf("String: %s\n", str)            // "456"
}
```

---

*อัปเดตล่าสุด: มกราคม 2025*  
*เวอร์ชัน: Go 1.21*

> 💡 **เคล็ดลับ**: Go เน้นความเรียบง่ายและประสิทธิภาพ เรียนรู้ convention และใช้ gofmt เพื่อจัดรูปแบบโค้ด!-
--

## 📁 File Operations

### การอ่านและเขียนไฟล์
```go
package main

import (
    "fmt"
    "io/ioutil"
    "os"
)

func main() {
    // เขียนไฟล์
    content := "สวัสดีโลก\nGo เป็นภาษาที่ดี"
    err := ioutil.WriteFile("example.txt", []byte(content), 0644)
    if err != nil {
        fmt.Println("Error writing file:", err)
        return
    }
    
    // อ่านไฟล์
    data, err := ioutil.ReadFile("example.txt")
    if err != nil {
        fmt.Println("Error reading file:", err)
        return
    }
    fmt.Println("File content:", string(data))
    
    // ตรวจสอบว่าไฟล์มีอยู่หรือไม่
    if _, err := os.Stat("example.txt"); os.IsNotExist(err) {
        fmt.Println("ไฟล์ไม่มีอยู่")
    } else {
        fmt.Println("ไฟล์มีอยู่")
    }
    
    // ลบไฟล์
    err = os.Remove("example.txt")
    if err != nil {
        fmt.Println("Error removing file:", err)
    }
}
```

---

## 🔧 Error Handling

### การจัดการ Error
```go
package main

import (
    "errors"
    "fmt"
)

// สร้าง custom error
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("ไม่สามารถหารด้วย 0 ได้")
    }
    return a / b, nil
}

// Error type ที่กำหนดเอง
type ValidationError struct {
    Field   string
    Message string
}

func (e ValidationError) Error() string {
    return fmt.Sprintf("Validation error in %s: %s", e.Field, e.Message)
}

func validateAge(age int) error {
    if age < 0 {
        return ValidationError{
            Field:   "age",
            Message: "อายุต้องไม่ติดลบ",
        }
    }
    if age > 150 {
        return ValidationError{
            Field:   "age",
            Message: "อายุต้องไม่เกิน 150 ปี",
        }
    }
    return nil
}

func main() {
    // การใช้งาน error
    result, err := divide(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("ผลลัพธ์: %.2f\n", result)
    }
    
    // การใช้งาน custom error
    if err := validateAge(-5); err != nil {
        fmt.Println("Validation failed:", err)
    }
    
    // panic และ recover
    defer func() {
        if r := recover(); r != nil {
            fmt.Println("Recovered from panic:", r)
        }
    }()
    
    // panic("Something went wrong!")  // จะทำให้โปรแกรมหยุด
}
```

---

## 🏗️ Structs และ Methods

### การสร้าง Struct
```go
package main

import "fmt"

// ประกาศ struct
type Student struct {
    Name   string
    Age    int
    Grades []int
}

// Method สำหรับ struct
func (s Student) GetAverage() float64 {
    if len(s.Grades) == 0 {
        return 0
    }
    
    total := 0
    for _, grade := range s.Grades {
        total += grade
    }
    return float64(total) / float64(len(s.Grades))
}

// Method ที่แก้ไขค่า (pointer receiver)
func (s *Student) AddGrade(grade int) {
    s.Grades = append(s.Grades, grade)
}

// Method สำหรับแสดงข้อมูล
func (s Student) String() string {
    return fmt.Sprintf("นักเรียน: %s, อายุ: %d ปี", s.Name, s.Age)
}

// Embedded struct
type Person struct {
    Name string
    Age  int
}

type Employee struct {
    Person  // embedded
    JobTitle string
    Salary   float64
}

func main() {
    // สร้าง struct instance
    student1 := Student{
        Name:   "สมชาย",
        Age:    20,
        Grades: []int{85, 90},
    }
    
    // เพิ่มคะแนน
    student1.AddGrade(78)
    student1.AddGrade(92)
    
    fmt.Println(student1)                                    // นักเรียน: สมชาย, อายุ: 20 ปี
    fmt.Printf("เกรดเฉลี่ย: %.2f\n", student1.GetAverage()) // เกรดเฉลี่ย: 86.25
    
    // Embedded struct
    emp := Employee{
        Person: Person{
            Name: "สมหญิง",
            Age:  25,
        },
        JobTitle: "โปรแกรมเมอร์",
        Salary:   50000,
    }
    
    fmt.Printf("พนักงาน: %s, ตำแหน่ง: %s\n", emp.Name, emp.JobTitle)
}
```

---

## 🔗 Interfaces

### การใช้ Interface
```go
package main

import "fmt"

// ประกาศ interface
type Shape interface {
    Area() float64
    Perimeter() float64
}

// Struct ที่ implement interface
type Rectangle struct {
    Width  float64
    Height float64
}

func (r Rectangle) Area() float64 {
    return r.Width * r.Height
}

func (r Rectangle) Perimeter() float64 {
    return 2 * (r.Width + r.Height)
}

type Circle struct {
    Radius float64
}

func (c Circle) Area() float64 {
    return 3.14159 * c.Radius * c.Radius
}

func (c Circle) Perimeter() float64 {
    return 2 * 3.14159 * c.Radius
}

// ฟังก์ชันที่รับ interface
func printShapeInfo(s Shape) {
    fmt.Printf("พื้นที่: %.2f, เส้นรอบรูป: %.2f\n", s.Area(), s.Perimeter())
}

// Empty interface
func printAnything(v interface{}) {
    fmt.Printf("ค่า: %v, ชนิด: %T\n", v, v)
}

func main() {
    rect := Rectangle{Width: 10, Height: 5}
    circle := Circle{Radius: 3}
    
    printShapeInfo(rect)   // พื้นที่: 50.00, เส้นรอบรูป: 30.00
    printShapeInfo(circle) // พื้นที่: 28.27, เส้นรอบรูป: 18.85
    
    // Empty interface
    printAnything(42)
    printAnything("สวัสดี")
    printAnything([]int{1, 2, 3})
    
    // Type assertion
    var i interface{} = "สวัสดี"
    str, ok := i.(string)
    if ok {
        fmt.Printf("String value: %s\n", str)
    }
    
    // Type switch
    switch v := i.(type) {
    case string:
        fmt.Printf("String: %s\n", v)
    case int:
        fmt.Printf("Integer: %d\n", v)
    default:
        fmt.Printf("Unknown type: %T\n", v)
    }
}
```

---

## 🔄 Goroutines และ Channels

### Concurrency พื้นฐาน
```go
package main

import (
    "fmt"
    "sync"
    "time"
)

// ฟังก์ชันที่จะรันใน goroutine
func worker(id int, wg *sync.WaitGroup) {
    defer wg.Done() // เรียกเมื่อฟังก์ชันจบ
    
    fmt.Printf("Worker %d เริ่มทำงาน\n", id)
    time.Sleep(time.Second) // จำลองการทำงาน
    fmt.Printf("Worker %d ทำงานเสร็จ\n", id)
}

// ฟังก์ชันที่ส่งข้อมูลผ่าน channel
func producer(ch chan<- int) {
    for i := 1; i <= 5; i++ {
        fmt.Printf("ส่งข้อมูล: %d\n", i)
        ch <- i
        time.Sleep(500 * time.Millisecond)
    }
    close(ch) // ปิด channel
}

// ฟังก์ชันที่รับข้อมูลจาก channel
func consumer(ch <-chan int) {
    for value := range ch {
        fmt.Printf("รับข้อมูล: %d\n", value)
    }
}

func main() {
    // Goroutines กับ WaitGroup
    var wg sync.WaitGroup
    
    for i := 1; i <= 3; i++ {
        wg.Add(1)
        go worker(i, &wg)
    }
    
    wg.Wait() // รอให้ goroutines ทั้งหมดเสร็จ
    fmt.Println("งานทั้งหมดเสร็จแล้ว")
    
    // Channels
    ch := make(chan int)
    
    go producer(ch)
    consumer(ch)
    
    // Buffered channel
    bufferedCh := make(chan string, 2)
    bufferedCh <- "ข้อความ 1"
    bufferedCh <- "ข้อความ 2"
    
    fmt.Println(<-bufferedCh) // ข้อความ 1
    fmt.Println(<-bufferedCh) // ข้อความ 2
    
    // Select statement
    ch1 := make(chan string)
    ch2 := make(chan string)
    
    go func() {
        time.Sleep(1 * time.Second)
        ch1 <- "จาก channel 1"
    }()
    
    go func() {
        time.Sleep(2 * time.Second)
        ch2 <- "จาก channel 2"
    }()
    
    for i := 0; i < 2; i++ {
        select {
        case msg1 := <-ch1:
            fmt.Println("รับ:", msg1)
        case msg2 := <-ch2:
            fmt.Println("รับ:", msg2)
        case <-time.After(3 * time.Second):
            fmt.Println("Timeout!")
        }
    }
}
```

---

## 📦 Packages และ Modules

### การสร้างและใช้ Package
```go
// ไฟล์: math/calculator.go
package math

// ฟังก์ชันที่ export (ขึ้นต้นด้วยตัวพิมพ์ใหญ่)
func Add(a, b int) int {
    return a + b
}

func Subtract(a, b int) int {
    return a - b
}

// ฟังก์ชันที่ไม่ export (ขึ้นต้นด้วยตัวพิมพ์เล็ก)
func multiply(a, b int) int {
    return a * b
}

// ตัวแปรที่ export
var PI = 3.14159

// ไฟล์: main.go
package main

import (
    "fmt"
    "./math" // import local package
    "strings"
    "time"
)

func main() {
    // ใช้ฟังก์ชันจาก package ที่สร้างเอง
    result := math.Add(5, 3)
    fmt.Printf("5 + 3 = %d\n", result)
    
    fmt.Printf("PI = %.5f\n", math.PI)
    
    // ใช้ standard library packages
    now := time.Now()
    fmt.Printf("เวลาปัจจุบัน: %s\n", now.Format("2006-01-02 15:04:05"))
    
    text := "สวัสดีโลก"
    fmt.Printf("ตัวพิมพ์ใหญ่: %s\n", strings.ToUpper(text))
}
```

---

## 💡 เคล็ดลับและแนวปฏิบัติที่ดี

### 1. การตั้งชื่อตัวแปรและฟังก์ชัน
```go
// ดี - ใช้ camelCase
var userName string
var totalPrice float64
var isLoggedIn bool

func calculateTax(price float64) float64 {
    return price * 0.07
}

// ไม่ดี - ไม่ตาม Go convention
var user_name string
var TotalPrice float64
var IsLoggedIn bool
```

### 2. การจัดการ Error
```go
// ดี - ตรวจสอบ error ทันที
file, err := os.Open("data.txt")
if err != nil {
    return err
}
defer file.Close()

// ไม่ดี - ไม่ตรวจสอบ error
file, _ := os.Open("data.txt") // อันตราย!
```

### 3. การใช้ defer
```go
func processFile(filename string) error {
    file, err := os.Open(filename)
    if err != nil {
        return err
    }
    defer file.Close() // จะทำงานเมื่อฟังก์ชันจบ
    
    // ประมวลผลไฟล์...
    return nil
}
```

### 4. การใช้ Pointer อย่างถูกต้อง
```go
// ใช้ pointer เมื่อต้องการแก้ไขค่า
func updateAge(person *Person, newAge int) {
    person.Age = newAge
}

// ใช้ value เมื่อไม่ต้องการแก้ไขค่า
func getFullName(person Person) string {
    return person.FirstName + " " + person.LastName
}
```

---

## 🚀 ตัวอย่างโปรเจคเล็กๆ

### เว็บเซิร์ฟเวอร์ง่ายๆ
```go
package main

import (
    "encoding/json"
    "fmt"
    "log"
    "net/http"
)

type Person struct {
    Name string `json:"name"`
    Age  int    `json:"age"`
    City string `json:"city"`
}

var people []Person

func main() {
    // เพิ่มข้อมูลตัวอย่าง
    people = append(people, Person{Name: "สมชาย", Age: 25, City: "กรุงเทพ"})
    people = append(people, Person{Name: "สมหญิง", Age: 23, City: "เชียงใหม่"})
    
    // Routes
    http.HandleFunc("/", homeHandler)
    http.HandleFunc("/people", peopleHandler)
    http.HandleFunc("/add", addPersonHandler)
    
    fmt.Println("เซิร์ฟเวอร์เริ่มทำงานที่ http://localhost:8080")
    log.Fatal(http.ListenAndServe(":8080", nil))
}

func homeHandler(w http.ResponseWriter, r *http.Request) {
    fmt.Fprintf(w, "สวัสดี! นี่คือเว็บเซิร์ฟเวอร์ Go")
}

func peopleHandler(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(people)
}

func addPersonHandler(w http.ResponseWriter, r *http.Request) {
    if r.Method != "POST" {
        http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
        return
    }
    
    var person Person
    if err := json.NewDecoder(r.Body).Decode(&person); err != nil {
        http.Error(w, "Invalid JSON", http.StatusBadRequest)
        return
    }
    
    people = append(people, person)
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(person)
}
```

### CLI Tool สำหรับจัดการ Todo
```go
package main

import (
    "bufio"
    "fmt"
    "os"
    "strconv"
    "strings"
)

type Todo struct {
    ID        int
    Task      string
    Completed bool
}

var todos []Todo
var nextID = 1

func main() {
    scanner := bufio.NewScanner(os.Stdin)
    
    fmt.Println("🗒️  Todo List Manager")
    fmt.Println("คำสั่ง: add, list, complete, delete, quit")
    
    for {
        fmt.Print("\n> ")
        scanner.Scan()
        input := strings.TrimSpace(scanner.Text())
        
        parts := strings.SplitN(input, " ", 2)
        command := parts[0]
        
        switch command {
        case "add":
            if len(parts) < 2 {
                fmt.Println("❌ กรุณาระบุงานที่ต้องการเพิ่ม")
                continue
            }
            addTodo(parts[1])
        case "list":
            listTodos()
        case "complete":
            if len(parts) < 2 {
                fmt.Println("❌ กรุณาระบุ ID ของงาน")
                continue
            }
            id, err := strconv.Atoi(parts[1])
            if err != nil {
                fmt.Println("❌ ID ต้องเป็นตัวเลข")
                continue
            }
            completeTodo(id)
        case "delete":
            if len(parts) < 2 {
                fmt.Println("❌ กรุณาระบุ ID ของงาน")
                continue
            }
            id, err := strconv.Atoi(parts[1])
            if err != nil {
                fmt.Println("❌ ID ต้องเป็นตัวเลข")
                continue
            }
            deleteTodo(id)
        case "quit":
            fmt.Println("👋 ลาก่อน!")
            return
        default:
            fmt.Println("❌ คำสั่งไม่ถูกต้อง")
        }
    }
}

func addTodo(task string) {
    todo := Todo{
        ID:        nextID,
        Task:      task,
        Completed: false,
    }
    todos = append(todos, todo)
    nextID++
    fmt.Printf("✅ เพิ่มงาน: %s\n", task)
}

func listTodos() {
    if len(todos) == 0 {
        fmt.Println("📝 ไม่มีงานในรายการ")
        return
    }
    
    fmt.Println("\n📋 รายการงาน:")
    for _, todo := range todos {
        status := "❌"
        if todo.Completed {
            status = "✅"
        }
        fmt.Printf("%s [%d] %s\n", status, todo.ID, todo.Task)
    }
}

func completeTodo(id int) {
    for i := range todos {
        if todos[i].ID == id {
            todos[i].Completed = true
            fmt.Printf("✅ ทำงานเสร็จ: %s\n", todos[i].Task)
            return
        }
    }
    fmt.Println("❌ ไม่พบงานที่มี ID นี้")
}

func deleteTodo(id int) {
    for i, todo := range todos {
        if todo.ID == id {
            todos = append(todos[:i], todos[i+1:]...)
            fmt.Printf("🗑️  ลบงาน: %s\n", todo.Task)
            return
        }
    }
    fmt.Println("❌ ไม่พบงานที่มี ID นี้")
}
```

---

## 📚 แหล่งเรียนรู้เพิ่มเติม

### เว็บไซต์แนะนำ
- [Go.dev](https://go.dev/) - เว็บไซต์อย่างเป็นทางการ
- [Go by Example](https://gobyexample.com/) - ตัวอย่างโค้ดที่ดี
- [Effective Go](https://golang.org/doc/effective_go.html) - แนวปฏิบัติที่ดี

### เครื่องมือ
- [Go Playground](https://play.golang.org/) - ทดสอบโค้ดออนไลน์
- [pkg.go.dev](https://pkg.go.dev/) - เอกสาร packages
- [gofmt](https://golang.org/cmd/gofmt/) - จัดรูปแบบโค้ด

### คำสั่ง Go ที่ใช้บ่อย
```bash
go run main.go          # รันโปรแกรม
go build               # compile โปรแกรม
go mod init myproject  # สร้าง module ใหม่
go mod tidy           # จัดการ dependencies
go fmt ./...          # จัดรูปแบบโค้ด
go test               # รัน tests
go get package-name   # ติดตั้ง package
```

---

*อัปเดตล่าสุด: มกราคม 2025*  
*เวอร์ชัน: Go 1.21*

> 🐹 **Go Philosophy**: "Don't communicate by sharing memory; share memory by communicating."