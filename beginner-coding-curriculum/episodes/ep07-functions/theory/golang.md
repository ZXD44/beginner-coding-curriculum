# Golang Functions - ฟังก์ชันใน Go

## ฟังก์ชันคืออะไร?

ฟังก์ชัน (Function) คือกลุ่มของโค้ดที่ทำงานเฉพาะอย่างหนึ่ง เราสามารถเรียกใช้ฟังก์ชันได้หลายครั้งโดยไม่ต้องเขียนโค้ดซ้ำ

**ประโยชน์ของฟังก์ชัน:**
- ลดการเขียนโค้ดซ้ำ (DRY - Don't Repeat Yourself)
- ทำให้โค้ดเป็นระเบียบและอ่านง่าย
- ง่ายต่อการแก้ไขและดูแล
- สามารถทดสอบได้ง่าย

## การสร้างฟังก์ชัน

### ไวยากรณ์พื้นฐาน

```go
func functionName() {
    // โค้ดที่ต้องการทำงาน
}
```
### ตัวอย่างฟังก์ชันง่ายๆ

```go
package main

import "fmt"

func sayHello() {
    fmt.Println("สวัสดี!")
}

func main() {
    sayHello() // แสดงผล: สวัสดี!
}
```
### ฟังก์ชันที่มีหลายบรรทัด

```go
func introduceMyself() {
    fmt.Println("สวัสดีครับ!")
    fmt.Println("ผมชื่อ Go")
    fmt.Println("ยินดีที่ได้รู้จัก")
}

func main() {
    introduceMyself()
    // แสดงผล:
    // สวัสดีครับ!
    // ผมชื่อ Go
    // ยินดีที่ได้รู้จัก
}
```
## Parameters และ Arguments

### Parameters คืออะไร?
Parameters คือตัวแปรที่เราประกาศในฟังก์ชันเพื่อรับค่าจากภายนอก

### Arguments คืออะไร?
Arguments คือค่าจริงที่เราส่งเข้าไปในฟังก์ชันตอนเรียกใช้

```go
// name เป็น parameter (ต้องระบุ type)
func sayHelloTo(name string) {
    fmt.Printf("สวัสดี %s!\n", name)
}

func main() {
    // "สมชาย" เป็น argument
    sayHelloTo("สมชาย") // แสดงผล: สวัสดี สมชาย!
}
```
### หลาย Parameters

```go
func introduce(name string, age int, city string) {
    fmt.Printf("ฉันชื่อ %s\n", name)
    fmt.Printf("อายุ %d ปี\n", age)
    fmt.Printf("อยู่ที่ %s\n", city)
}

func main() {
    introduce("สมหญิง", 25, "กรุงเทพ")
    // แสดงผล:
    // ฉันชื่อ สมหญิง
    // อายุ 25 ปี
    // อยู่ที่ กรุงเทพ
}
```
### Parameters ที่มี Type เดียวกัน

```go
// สามารถเขียนแบบสั้นได้
func add(a, b int) int {
    return a + b
}

// เหมือนกับ
func addLong(a int, b int) int {
    return a + b
}
```
### Variadic Functions (รับ parameters จำนวนไม่จำกัด)

```go
func sumAll(numbers ...int) int {
    total := 0
    for _, num := range numbers {
        total += num
    }
    return total
}

func main() {
    fmt.Println(sumAll(1, 2, 3))        // 6
    fmt.Println(sumAll(1, 2, 3, 4, 5))  // 15
    
    // ส่ง slice
    nums := []int{10, 20, 30}
    fmt.Println(sumAll(nums...))  // 60
}
```
## Return Values

Go สามารถ return หลายค่าได้ ซึ่งเป็นจุดเด่นของภาษา

### Return ค่าเดียว

```go
func add(a, b int) int {
    return a + b
}

func main() {
    result := add(5, 3)
    fmt.Println(result) // แสดงผล: 8
    
    // ใช้ได้เลย
    fmt.Println(add(10, 20)) // แสดงผล: 30
}
```
### Return หลายค่า

```go
func getNameAndAge() (string, int) {
    return "สมชาย", 30
}

func main() {
    name, age := getNameAndAge()
    fmt.Printf("%s อายุ %d ปี\n", name, age) // สมชาย อายุ 30 ปี
}
```
### Named Return Values

```go
func divide(a, b float64) (result float64, err error) {
    if b == 0 {
        err = fmt.Errorf("ไม่สามารถหารด้วย 0 ได้")
        return // return result, err (ค่าเริ่มต้น)
    }
    result = a / b
    return // return result, err
}

func main() {
    result, err := divide(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("ผลลัพธ์: %.2f\n", result)
    }
}
```
### การจัดการ Error

```go
import (
    "errors"
    "fmt"
)

func sqrt(x float64) (float64, error) {
    if x < 0 {
        return 0, errors.New("ไม่สามารถหาค่า square root ของเลขลบได้")
    }
    // จำลองการคำนวณ
    return x * 0.5, nil
}

func main() {
    result, err := sqrt(16)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("Square root: %.2f\n", result)
    }
}
```
## Scope (ขอบเขตของตัวแปร)

### Local Scope

```go
func myFunction() {
    localVar := "ฉันอยู่ในฟังก์ชัน"
    fmt.Println(localVar) // ใช้ได้
}

func main() {
    myFunction()
    // fmt.Println(localVar) // Error! ไม่สามารถเข้าถึงได้
}
```
### Package-level Variables (Global)

```go
package main

import "fmt"

var globalVar = "ฉันเป็น global"

func showGlobal() {
    fmt.Println(globalVar) // เข้าถึงได้
}

func main() {
    showGlobal()           // แสดงผล: ฉันเป็น global
    fmt.Println(globalVar) // แสดงผล: ฉันเป็น global
}
```
### Block Scope

```go
func testScope() {
    x := 10
    
    if true {
        y := 20
        fmt.Println(x) // เข้าถึงได้
        fmt.Println(y) // เข้าถึงได้
    }
    
    fmt.Println(x) // เข้าถึงได้
    // fmt.Println(y) // Error! ไม่สามารถเข้าถึงได้
}
```
## Function Types และ Higher-Order Functions

### Function เป็น Type

```go
// ประกาศ function type
type MathOperation func(int, int) int

func add(a, b int) int {
    return a + b
}

func multiply(a, b int) int {
    return a * b
}

func main() {
    var op MathOperation
    
    op = add
    fmt.Println(op(5, 3)) // 8
    
    op = multiply
    fmt.Println(op(5, 3)) // 15
}
```
### Function เป็น Parameter

```go
func applyOperation(a, b int, operation func(int, int) int) int {
    return operation(a, b)
}

func add(a, b int) int {
    return a + b
}

func subtract(a, b int) int {
    return a - b
}

func main() {
    result1 := applyOperation(10, 5, add)
    result2 := applyOperation(10, 5, subtract)
    
    fmt.Println(result1) // 15
    fmt.Println(result2) // 5
}
```
### Anonymous Functions

```go
func main() {
    // Anonymous function
    result := func(a, b int) int {
        return a * b
    }(5, 3)
    
    fmt.Println(result) // 15
    
    // เก็บใน variable
    multiply := func(a, b int) int {
        return a * b
    }
    
    fmt.Println(multiply(4, 6)) // 24
}
```
## Closures

```go
func counter() func() int {
    count := 0
    return func() int {
        count++
        return count
    }
}

func main() {
    c1 := counter()
    c2 := counter()
    
    fmt.Println(c1()) // 1
    fmt.Println(c1()) // 2
    fmt.Println(c2()) // 1
    fmt.Println(c1()) // 3
}
```
## Methods

Methods คือฟังก์ชันที่เชื่อมโยงกับ type เฉพาะ

```go
type Person struct {
    Name string
    Age  int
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

func main() {
    person := Person{Name: "สมชาย", Age: 25}
    
    person.Greet()        // สวัสดี ฉันชื่อ สมชาย อายุ 25 ปี
    person.HaveBirthday() // สมชาย มีอายุเพิ่มขึ้นเป็น 26 ปี
    person.Greet()        // สวัสดี ฉันชื่อ สมชาย อายุ 26 ปี
}
```
## Defer Statement

`defer` ใช้เพื่อเลื่อนการทำงานของฟังก์ชันไปทำหลังจากฟังก์ชันปัจจุบันจบ

```go
import (
    "fmt"
    "os"
)

func readFile(filename string) {
    fmt.Println("เปิดไฟล์:", filename)
    
    defer fmt.Println("ปิดไฟล์:", filename) // จะทำงานสุดท้าย
    
    fmt.Println("อ่านไฟล์:", filename)
    fmt.Println("ประมวลผลข้อมูล")
    
    // defer จะทำงานก่อน return
}

func main() {
    readFile("data.txt")
    // แสดงผล:
    // เปิดไฟล์: data.txt
    // อ่านไฟล์: data.txt
    // ประมวลผลข้อมูล
    // ปิดไฟล์: data.txt
}
```
### หลาย Defer (LIFO - Last In First Out)

```go
func multipleDeferExample() {
    defer fmt.Println("1")
    defer fmt.Println("2")
    defer fmt.Println("3")
    
    fmt.Println("ฟังก์ชันทำงาน")
}

func main() {
    multipleDeferExample()
    // แสดงผล:
    // ฟังก์ชันทำงาน
    // 3
    // 2
    // 1
}
```
## Panic และ Recover

### Panic

```go
func divide(a, b float64) float64 {
    if b == 0 {
        panic("ไม่สามารถหารด้วย 0 ได้!")
    }
    return a / b
}

func main() {
    fmt.Println(divide(10, 2)) // 5
    fmt.Println(divide(10, 0)) // panic!
    fmt.Println("บรรทัดนี้จะไม่ทำงาน")
}
```
### Recover

```go
func safeDivide(a, b float64) (result float64, err error) {
    defer func() {
        if r := recover(); r != nil {
            err = fmt.Errorf("เกิดข้อผิดพลาด: %v", r)
        }
    }()
    
    if b == 0 {
        panic("หารด้วย 0")
    }
    
    result = a / b
    return
}

func main() {
    result, err := safeDivide(10, 0)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("ผลลัพธ์: %.2f\n", result)
    }
}
```
## Best Practices

### 1. ตั้งชื่อฟังก์ชันให้ชัดเจน

```go
// ไม่ดี
func calc(x, y int) int {
    return x + y
}

// ดี
func calculateSum(firstNumber, secondNumber int) int {
    return firstNumber + secondNumber
}
```
### 2. ใช้ Error Handling

```go
// ดี - จัดการ error
func readConfig(filename string) (Config, error) {
    if filename == "" {
        return Config{}, errors.New("filename ไม่สามารถเป็นค่าว่างได้")
    }
    
    // อ่านไฟล์...
    return config, nil
}
```
### 3. ฟังก์ชันควรทำงานเดียว

```go
// ไม่ดี - ทำหลายอย่าง
func processUserAndSendEmail(user User) error {
    // validate user
    // save to database  
    // send email
    // log activity
    return nil
}

// ดี - แยกเป็นฟังก์ชันย่อย
func validateUser(user User) error { /* ... */ return nil }
func saveUser(user User) error { /* ... */ return nil }
func sendWelcomeEmail(user User) error { /* ... */ return nil }
func logUserActivity(user User) error { /* ... */ return nil }
```
### 4. ใช้ Context สำหรับ Long-running Functions

```go
import (
    "context"
    "time"
)

func longRunningTask(ctx context.Context) error {
    for i := 0; i < 100; i++ {
        select {
        case <-ctx.Done():
            return ctx.Err() // ถูกยกเลิก
        default:
            // ทำงานต่อ
            time.Sleep(100 * time.Millisecond)
        }
    }
    return nil
}
```
## สรุป

ฟังก์ชันใน Go มีคุณสมบัติพิเศษหลายอย่าง:
- **Multiple Return Values** - ส่งกลับหลายค่าได้
- **Named Returns** - ตั้งชื่อค่าที่ return
- **Variadic Functions** - รับ parameters จำนวนไม่จำกัด
- **First-class Functions** - ฟังก์ชันเป็น type
- **Methods** - ฟังก์ชันที่เชื่อมกับ type
- **Defer** - เลื่อนการทำงาน
- **Panic/Recover** - จัดการข้อผิดพลาด

การเข้าใจฟังก์ชันจะช่วยให้คุณเขียนโปรแกรม Go ได้อย่างมีประสิทธิภาพ!