# Golang Cheat Sheet

## ตัวแปรและชนิดข้อมูล

### การประกาศตัวแปร
```go
package main

import "fmt"

func main() {
    // การประกาศแบบเต็ม
    var name string = "สมชาย"
    var age int = 25
    var height float64 = 175.5
    var isStudent bool = true
    
    // การประกาศแบบสั้น
    city := "กรุงเทพ"
    score := 85.5
    
    // การประกาศหลายตัวพร้อมกัน
    var x, y, z int = 1, 2, 3
    a, b, c := "hello", 42, true
    
    // Zero values
    var defaultInt int       // 0
    var defaultString string // ""
    var defaultBool bool     // false
}
```
### ชนิดข้อมูลพื้นฐาน
```go
// Integers
var int8Var int8 = 127
var int16Var int16 = 32767
var int32Var int32 = 2147483647
var int64Var int64 = 9223372036854775807
var intVar int = 42

// Unsigned integers
var uint8Var uint8 = 255
var uint16Var uint16 = 65535
var uint32Var uint32 = 4294967295
var uint64Var uint64 = 18446744073709551615
var uintVar uint = 42

// Floating point
var float32Var float32 = 3.14
var float64Var float64 = 3.141592653589793

// String
var message string = "สวัสดีชาวโลก"
var multiLine string = `ข้อความ
หลายบรรทัด`

// Boolean
var isActive bool = true
var isComplete bool = false

// Rune (Unicode character)
var runeVar rune = 'ก'

// Byte
var byteVar byte = 65 // ASCII 'A'
```
## Arrays และ Slices

### Arrays (ขนาดคงที่)
```go
// การประกาศ array
var numbers [5]int = [5]int{1, 2, 3, 4, 5}
fruits := [3]string{"apple", "banana", "orange"}
auto := [...]int{1, 2, 3, 4} // ขนาดอัตโนมัติ

// การเข้าถึงข้อมูล
fmt.Println(numbers[0])    // 1
numbers[1] = 10           // เปลี่ยนค่า

// ความยาว
fmt.Println(len(numbers)) // 5
```
### Slices (ขนาดยืดหยุ่น)
```go
// การสร้าง slice
var slice1 []int
slice2 := []int{1, 2, 3, 4, 5}
slice3 := make([]int, 5)      // ขนาด 5, ค่าเริ่มต้น 0
slice4 := make([]int, 3, 10)  // ขนาด 3, capacity 10

// การเพิ่มข้อมูล
slice2 = append(slice2, 6, 7, 8)

// Slicing
subSlice := slice2[1:4]  // index 1-3
fromStart := slice2[:3]  // index 0-2
toEnd := slice2[2:]      // index 2 ถึงจบ
copy := slice2[:]        // ทั้งหมด

// การคัดลอก
newSlice := make([]int, len(slice2))
copy(newSlice, slice2)
```
## Maps (Dictionary)

```go
// การสร้าง map
var ages map[string]int
ages = make(map[string]int)

// การสร้างพร้อมข้อมูล
person := map[string]interface{}{
    "name": "สมชาย",
    "age":  25,
    "city": "กรุงเทพ",
}

// การเพิ่ม/แก้ไขข้อมูล
ages["สมชาย"] = 25
ages["สมหญิง"] = 30

// การเข้าถึงข้อมูล
age := ages["สมชาย"]
age, exists := ages["สมศักดิ์"] // ตรวจสอบว่ามีหรือไม่

// การลบข้อมูล
delete(ages, "สมชาย")

// การวนลูป
for name, age := range ages {
    fmt.Printf("%s: %d ปี\n", name, age)
}
```
## โครงสร้างควบคุม

### เงื่อนไข (if/else)
```go
score := 85

if score >= 90 {
    fmt.Println("เกรด A")
} else if score >= 80 {
    fmt.Println("เกรด B")
} else if score >= 70 {
    fmt.Println("เกรด C")
} else {
    fmt.Println("ต้องปรับปรุง")
}

// if กับการประกาศตัวแปร
if age := getAge(); age >= 18 {
    fmt.Println("เป็นผู้ใหญ่")
}
```
### Switch
```go
day := "จันทร์"

switch day {
case "จันทร์":
    fmt.Println("เริ่มต้นสัปดาห์")
case "ศุกร์":
    fmt.Println("สิ้นสุดสัปดาห์")
case "เสาร์", "อาทิตย์":
    fmt.Println("วันหยุด")
default:
    fmt.Println("วันธรรมดา")
}

// Switch โดยไม่มี expression
switch {
case score >= 90:
    fmt.Println("เกรด A")
case score >= 80:
    fmt.Println("เกรด B")
default:
    fmt.Println("ต้องปรับปรุง")
}
```
### ลูป (for)
```go
// For loop พื้นฐาน
for i := 0; i < 5; i++ {
    fmt.Printf("รอบที่ %d\n", i+1)
}

// While loop (ใช้ for)
count := 0
for count < 3 {
    fmt.Printf("Count: %d\n", count)
    count++
}

// Infinite loop
for {
    // ทำงานไม่สิ้นสุด
    break // ใช้ break เพื่อออก
}

// Range loop
fruits := []string{"apple", "banana", "orange"}

// วนลูปด้วย index และ value
for index, fruit := range fruits {
    fmt.Printf("%d: %s\n", index, fruit)
}

// วนลูปเฉพาะ value
for _, fruit := range fruits {
    fmt.Println(fruit)
}

// วนลูปเฉพาะ index
for index := range fruits {
    fmt.Println(index)
}

// วนลูป map
ages := map[string]int{"สมชาย": 25, "สมหญิง": 30}
for name, age := range ages {
    fmt.Printf("%s: %d ปี\n", name, age)
}
```
## ฟังก์ชัน (Functions)

### การประกาศฟังก์ชัน
```go
// ฟังก์ชันพื้นฐาน
func greet(name string) string {
    return fmt.Sprintf("สวัสดี %s", name)
}

// ฟังก์ชันที่มีหลาย parameters
func add(a, b int) int {
    return a + b
}

// ฟังก์ชันที่ return หลายค่า
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, fmt.Errorf("ไม่สามารถหารด้วยศูนย์ได้")
    }
    return a / b, nil
}

// Named return values
func calculate(a, b int) (sum, product int) {
    sum = a + b
    product = a * b
    return // return sum, product
}

// Variadic function
func sum(numbers ...int) int {
    total := 0
    for _, num := range numbers {
        total += num
    }
    return total
}

// การเรียกใช้
func main() {
    fmt.Println(greet("สมชาย"))
    fmt.Println(add(5, 3))
    
    result, err := divide(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Println("Result:", result)
    }
    
    fmt.Println(sum(1, 2, 3, 4, 5))
}
```
## Structs

### การประกาศและใช้งาน
```go
// การประกาศ struct
type Person struct {
    Name string
    Age  int
    City string
}

// การสร้าง instance
func main() {
    // วิธีที่ 1
    var person1 Person
    person1.Name = "สมชาย"
    person1.Age = 25
    person1.City = "กรุงเทพ"
    
    // วิธีที่ 2
    person2 := Person{
        Name: "สมหญิง",
        Age:  30,
        City: "เชียงใหม่",
    }
    
    // วิธีที่ 3
    person3 := Person{"สมศักดิ์", 35, "ขอนแก่น"}
    
    // การเข้าถึงข้อมูล
    fmt.Println(person1.Name)
}
```
### Methods
```go
// Method สำหรับ struct
func (p Person) Introduce() string {
    return fmt.Sprintf("สวัสดี ผมชื่อ %s อายุ %d ปี อาศัยอยู่ที่ %s", 
        p.Name, p.Age, p.City)
}

// Method ที่แก้ไขข้อมูล (pointer receiver)
func (p *Person) HaveBirthday() {
    p.Age++
}

// การใช้งาน
func main() {
    person := Person{"สมชาย", 25, "กรุงเทพ"}
    fmt.Println(person.Introduce())
    
    person.HaveBirthday()
    fmt.Printf("อายุหลังวันเกิด: %d ปี\n", person.Age)
}
```
## Interfaces

```go
// การประกาศ interface
type Speaker interface {
    Speak() string
}

// Struct ที่ implement interface
type Dog struct {
    Name string
}

func (d Dog) Speak() string {
    return "โฮ่ง โฮ่ง"
}

type Cat struct {
    Name string
}

func (c Cat) Speak() string {
    return "เหมียว เหมียว"
}

// ฟังก์ชันที่ใช้ interface
func makeSound(s Speaker) {
    fmt.Printf("%s พูดว่า: %s\n", reflect.TypeOf(s).Name(), s.Speak())
}

func main() {
    dog := Dog{"หมาป่า"}
    cat := Cat{"แมวเหมียว"}
    
    makeSound(dog)
    makeSound(cat)
}
```
## Error Handling

```go
import (
    "errors"
    "fmt"
)

// การสร้าง error
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("ไม่สามารถหารด้วยศูนย์ได้")
    }
    return a / b, nil
}

// Custom error type
type ValidationError struct {
    Field   string
    Message string
}

func (e ValidationError) Error() string {
    return fmt.Sprintf("ข้อผิดพลาดในฟิลด์ %s: %s", e.Field, e.Message)
}

func validateAge(age int) error {
    if age < 0 {
        return ValidationError{
            Field:   "age",
            Message: "อายุต้องไม่น้อยกว่า 0",
        }
    }
    return nil
}

func main() {
    // การจัดการ error
    result, err := divide(10, 0)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Println("Result:", result)
    
    // การตรวจสอบ error type
    if err := validateAge(-5); err != nil {
        if validationErr, ok := err.(ValidationError); ok {
            fmt.Printf("Validation error in %s: %s\n", 
                validationErr.Field, validationErr.Message)
        }
    }
}
```
## Goroutines และ Channels

### Goroutines
```go
import (
    "fmt"
    "time"
)

func sayHello(name string) {
    for i := 0; i < 3; i++ {
        fmt.Printf("สวัสดี %s (%d)\n", name, i+1)
        time.Sleep(100 * time.Millisecond)
    }
}

func main() {
    // เรียกแบบปกติ
    sayHello("สมชาย")
    
    // เรียกแบบ goroutine
    go sayHello("สมหญิง")
    go sayHello("สมศักดิ์")
    
    // รอให้ goroutines ทำงานเสร็จ
    time.Sleep(1 * time.Second)
}
```
### Channels
```go
func main() {
    // สร้าง channel
    messages := make(chan string)
    
    // ส่งข้อมูลใน goroutine
    go func() {
        messages <- "สวัสดี"
        messages <- "จาก"
        messages <- "Goroutine"
    }()
    
    // รับข้อมูล
    for i := 0; i < 3; i++ {
        msg := <-messages
        fmt.Println(msg)
    }
}

// Buffered channel
func bufferedChannelExample() {
    ch := make(chan int, 2) // buffer ขนาด 2
    
    ch <- 1
    ch <- 2
    // ch <- 3 // จะ block เพราะ buffer เต็ม
    
    fmt.Println(<-ch) // 1
    fmt.Println(<-ch) // 2
}

// Channel direction
func sender(ch chan<- string) { // send-only
    ch <- "ข้อความ"
}

func receiver(ch <-chan string) { // receive-only
    msg := <-ch
    fmt.Println(msg)
}
```
## File Operations

### การอ่านไฟล์
```go
import (
    "fmt"
    "io/ioutil"
    "os"
)

func readFile() {
    // อ่านทั้งไฟล์
    content, err := ioutil.ReadFile("file.txt")
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Println(string(content))
    
    // อ่านด้วย os.Open
    file, err := os.Open("file.txt")
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    defer file.Close()
    
    buffer := make([]byte, 1024)
    n, err := file.Read(buffer)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Println(string(buffer[:n]))
}
```
### การเขียนไฟล์
```go
func writeFile() {
    // เขียนทั้งไฟล์
    content := "สวัสดีชาวโลก\nบรรทัดที่ 2"
    err := ioutil.WriteFile("output.txt", []byte(content), 0644)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    
    // เขียนด้วย os.Create
    file, err := os.Create("output2.txt")
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    defer file.Close()
    
    _, err = file.WriteString("Hello World\n")
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
}
```
## JSON Handling

```go
import (
    "encoding/json"
    "fmt"
)

type Person struct {
    Name string `json:"name"`
    Age  int    `json:"age"`
    City string `json:"city"`
}

func jsonExample() {
    // Struct to JSON
    person := Person{
        Name: "สมชาย",
        Age:  25,
        City: "กรุงเทพ",
    }
    
    jsonData, err := json.Marshal(person)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Println(string(jsonData))
    
    // JSON to Struct
    jsonString := `{"name":"สมหญิง","age":30,"city":"เชียงใหม่"}`
    var newPerson Person
    err = json.Unmarshal([]byte(jsonString), &newPerson)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Printf("%+v\n", newPerson)
}
```
## HTTP Client/Server

### HTTP Client
```go
import (
    "fmt"
    "io/ioutil"
    "net/http"
)

func httpClientExample() {
    // GET request
    resp, err := http.Get("https://api.github.com/users/octocat")
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    defer resp.Body.Close()
    
    body, err := ioutil.ReadAll(resp.Body)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    
    fmt.Println(string(body))
}
```
### HTTP Server
```go
import (
    "fmt"
    "net/http"
)

func helloHandler(w http.ResponseWriter, r *http.Request) {
    fmt.Fprintf(w, "สวัสดีจาก Go Server!")
}

func main() {
    http.HandleFunc("/", helloHandler)
    http.HandleFunc("/hello", func(w http.ResponseWriter, r *http.Request) {
        name := r.URL.Query().Get("name")
        if name == "" {
            name = "ผู้เยี่ยมชม"
        }
        fmt.Fprintf(w, "สวัสดี %s!", name)
    })
    
    fmt.Println("Server กำลังทำงานที่ :8080")
    http.ListenAndServe(":8080", nil)
}
```
## เทคนิคที่ควรรู้

### Defer
```go
func deferExample() {
    defer fmt.Println("สุดท้าย")
    defer fmt.Println("กลาง")
    defer fmt.Println("แรก")
    
    fmt.Println("เริ่มต้น")
    // Output: เริ่มต้น, แรก, กลาง, สุดท้าย
}
```
### Panic และ Recover
```go
func panicRecoverExample() {
    defer func() {
        if r := recover(); r != nil {
            fmt.Println("กู้คืนจาก panic:", r)
        }
    }()
    
    fmt.Println("เริ่มต้น")
    panic("เกิดข้อผิดพลาด!")
    fmt.Println("จะไม่ถูกพิมพ์")
}
```
### Type Assertions
```go
func typeAssertionExample() {
    var i interface{} = "hello"
    
    // Type assertion
    s := i.(string)
    fmt.Println(s)
    
    // Safe type assertion
    s, ok := i.(string)
    if ok {
        fmt.Println("เป็น string:", s)
    }
    
    // Type switch
    switch v := i.(type) {
    case string:
        fmt.Printf("เป็น string: %s\n", v)
    case int:
        fmt.Printf("เป็น int: %d\n", v)
    default:
        fmt.Printf("ไม่รู้จักชนิด: %T\n", v)
    }
}
```
## คำสั่งที่ใช้บ่อย

```go
// Package management
go mod init myproject    // สร้าง module ใหม่
go mod tidy             // จัดการ dependencies
go get package-name     // ติดตั้ง package

// Build และ Run
go run main.go          // รันโปรแกรม
go build               // build executable
go build -o myapp      // build ด้วยชื่อที่กำหนด

// Testing
go test               // รัน tests
go test -v            // รัน tests แบบ verbose
go test ./...         // รัน tests ทุก package

// Formatting
go fmt ./...          // format โค้ด
go vet ./...          // ตรวจสอบโค้ด
```
---

*หมายเหตุ: Cheat sheet นี้ครอบคลุมพื้นฐานที่จำเป็นสำหรับการเขียน Golang ควรฝึกฝนและทำความเข้าใจก่อนเรียนขั้นสูงต่อไป*