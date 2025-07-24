# Control Structures ใน Golang

## บทนำ (Introduction)

Control Structures ใน Go (Golang) มีความเรียบง่ายและมีประสิทธิภาพ Go ออกแบบมาให้มีไวยากรณ์ที่ชัดเจนและไม่ซับซ้อน โดยเน้นความเร็วในการคอมไพล์และการทำงาน Control Structures ใน Go จะช่วยให้เราควบคุมการทำงานของโปรแกรมได้อย่างมีประสิทธิภาพ

## 1. Conditional Statements (คำสั่งเงื่อนไข)

### 1.1 if Statement

```go
if condition {
    // โค้ดที่จะทำงานเมื่อเงื่อนไขเป็นจริง
}
```
**ตัวอย่าง:**
```go
package main

import "fmt"

func main() {
    age := 18
    
    if age >= 18 {
        fmt.Println("คุณสามารถออกเสียงเลือกตั้งได้")
    }
}
```
### 1.2 if-else Statement

```go
if condition {
    // โค้ดเมื่อเงื่อนไขเป็นจริง
} else {
    // โค้ดเมื่อเงื่อนไขเป็นเท็จ
}
```
**ตัวอย่าง:**
```go
score := 75

if score >= 80 {
    fmt.Println("เกรด A")
} else {
    fmt.Println("เกรด B หรือต่ำกว่า")
}
```
### 1.3 else if Statement

```go
if condition1 {
    // โค้ดสำหรับเงื่อนไขที่ 1
} else if condition2 {
    // โค้ดสำหรับเงื่อนไขที่ 2
} else {
    // โค้ดเมื่อไม่มีเงื่อนไขไหนเป็นจริง
}
```
**ตัวอย่าง:**
```go
score := 85

if score >= 90 {
    fmt.Println("เกรด A+")
} else if score >= 80 {
    fmt.Println("เกรด A")
} else if score >= 70 {
    fmt.Println("เกรด B")
} else if score >= 60 {
    fmt.Println("เกรด C")
} else {
    fmt.Println("เกรด F")
}
```
### 1.4 if with Short Statement

Go มีคุณสมบัติพิเศษคือสามารถประกาศตัวแปรใน if statement ได้

```go
if variable := expression; condition {
    // ใช้ variable ได้ในขอบเขตนี้
}
```
**ตัวอย่าง:**
```go
if age := getAge(); age >= 18 {
    fmt.Printf("อายุ %d ปี สามารถออกเสียงได้\n", age)
} else {
    fmt.Printf("อายุ %d ปี ยังไม่สามารถออกเสียงได้\n", age)
}
// ตัวแปร age จะใช้ได้เฉพาะใน if-else block นี้เท่านั้น
```
### 1.5 switch Statement

```go
switch expression {
case value1:
    // โค้ดสำหรับ value1
case value2:
    // โค้ดสำหรับ value2
default:
    // โค้ดเมื่อไม่ตรงกับ case ไหน
}
```
**ตัวอย่าง:**
```go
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
```
### 1.6 switch without Expression

```go
// switch โดยไม่มี expression (เหมือน if-else if)
switch {
case condition1:
    // โค้ด
case condition2:
    // โค้ด
default:
    // โค้ด
}
```
**ตัวอย่าง:**
```go
score := 85

switch {
case score >= 90:
    fmt.Println("เกรด A+")
case score >= 80:
    fmt.Println("เกรด A")
case score >= 70:
    fmt.Println("เกรด B")
case score >= 60:
    fmt.Println("เกรด C")
default:
    fmt.Println("เกรด F")
}
```
## 2. Loops (การวนซ้ำ)

Go มี loop เพียงแค่ `for` loop เท่านั้น แต่สามารถใช้ในหลายรูปแบบ

### 2.1 Basic for Loop

```go
for initialization; condition; increment {
    // โค้ดที่จะทำซ้ำ
}
```
**ตัวอย่าง:**
```go
// นับจาก 1 ถึง 5
for i := 1; i <= 5; i++ {
    fmt.Printf("รอบที่ %d\n", i)
}

// วนลูปผ่าน slice
fruits := []string{"แอปเปิ้ล", "กล้วย", "ส้ม"}
for i := 0; i < len(fruits); i++ {
    fmt.Println(fruits[i])
}
```
### 2.2 for as while Loop

```go
for condition {
    // โค้ดที่จะทำซ้ำ
}
```
**ตัวอย่าง:**
```go
count := 1

for count <= 5 {
    fmt.Printf("นับ: %d\n", count)
    count++ // สำคัญ! ต้องอัพเดทตัวแปรไม่งั้นจะเป็น infinite loop
}
```
### 2.3 Infinite Loop

```go
for {
    // โค้ดที่จะทำซ้ำไม่สิ้นสุด
    // ใช้ break เพื่อออกจาก loop
}
```
**ตัวอย่าง:**
```go
counter := 0
for {
    fmt.Printf("รอบที่ %d\n", counter)
    counter++
    
    if counter >= 5 {
        break // ออกจาก loop
    }
}
```
### 2.4 for range Loop

ใช้สำหรับวนลูปผ่าน collections (slice, array, map, channel, string)

```go
// สำหรับ slice/array
for index, value := range collection {
    // ใช้ index และ value
}

// ถ้าไม่ต้องการ index
for _, value := range collection {
    // ใช้แค่ value
}

// ถ้าต้องการแค่ index
for index := range collection {
    // ใช้แค่ index
}
```
**ตัวอย่าง:**
```go
// วนลูปผ่าน slice
numbers := []int{1, 2, 3, 4, 5}

for index, value := range numbers {
    fmt.Printf("Index: %d, Value: %d\n", index, value)
}

// วนลูปผ่าน map
person := map[string]interface{}{
    "name": "สมชาย",
    "age":  25,
    "city": "กรุงเทพ",
}

for key, value := range person {
    fmt.Printf("%s: %v\n", key, value)
}

// วนลูปผ่าน string
text := "Hello"
for index, char := range text {
    fmt.Printf("Index: %d, Char: %c\n", index, char)
}
```
## 3. Loop Control (การควบคุม Loop)

### 3.1 break Statement

ใช้เพื่อออกจาก loop ทันที

```go
for i := 1; i <= 10; i++ {
    if i == 5 {
        break // ออกจาก loop เมื่อ i เท่ากับ 5
    }
    fmt.Println(i)
}
// จะพิมพ์: 1, 2, 3, 4
```
### 3.2 continue Statement

ใช้เพื่อข้ามรอบปัจจุบันและไปรอบถัดไป

```go
for i := 1; i <= 5; i++ {
    if i == 3 {
        continue // ข้ามรอบที่ i เท่ากับ 3
    }
    fmt.Println(i)
}
// จะพิมพ์: 1, 2, 4, 5
```
### 3.3 Labels (การใช้ป้ายกำกับ)

ใช้สำหรับควบคุม nested loops

```go
outer:
for i := 1; i <= 3; i++ {
    for j := 1; j <= 3; j++ {
        if i == 2 && j == 2 {
            break outer // ออกจาก outer loop
        }
        fmt.Printf("i=%d, j=%d\n", i, j)
    }
}
```
## 4. Nested Structures (โครงสร้างซ้อน)

### 4.1 Nested if Statements

```go
weather := "แดด"
temperature := 35

if weather == "แดด" {
    if temperature > 30 {
        fmt.Println("อากาศร้อนมาก ควรอยู่ในร่ม")
    } else {
        fmt.Println("อากาศดี เหมาะสำหรับออกไปข้างนอก")
    }
} else if weather == "ฝน" {
    fmt.Println("ควรพกร่ม")
}
```
### 4.2 Nested Loops

```go
// สร้างตารางคูณ
for i := 1; i <= 3; i++ {
    for j := 1; j <= 3; j++ {
        fmt.Printf("%d x %d = %d\n", i, j, i*j)
    }
    fmt.Println("---") // แยกแต่ละชุด
}
```
## 5. Practical Examples (ตัวอย่างการใช้งานจริง)

### 5.1 Input Validation

```go
package main

import (
    "fmt"
    "errors"
)

func validateAge(age int) (string, error) {
    switch {
    case age < 0:
        return "", errors.New("อายุไม่สามารถเป็นลบได้")
    case age > 150:
        return "", errors.New("อายุไม่สามารถมากกว่า 150 ปี")
    case age >= 18:
        return "ผู้ใหญ่", nil
    default:
        return "เด็ก", nil
    }
}

func main() {
    ages := []int{25, -5, 200, 15}
    
    for _, age := range ages {
        if result, err := validateAge(age); err != nil {
            fmt.Printf("อายุ %d: %v\n", age, err)
        } else {
            fmt.Printf("อายุ %d: %s\n", age, result)
        }
    }
}
```
### 5.2 Menu System

```go
package main

import (
    "fmt"
    "bufio"
    "os"
    "strings"
)

func showMenu() {
    scanner := bufio.NewScanner(os.Stdin)
    
    for {
        fmt.Println("\n=== เมนูหลัก ===")
        fmt.Println("1. ดูข้อมูลส่วนตัว")
        fmt.Println("2. แก้ไขข้อมูล")
        fmt.Println("3. ออกจากระบบ")
        fmt.Print("เลือกเมนู (1-3): ")
        
        scanner.Scan()
        choice := strings.TrimSpace(scanner.Text())
        
        switch choice {
        case "1":
            fmt.Println("แสดงข้อมูลส่วนตัว...")
        case "2":
            fmt.Println("แก้ไขข้อมูล...")
        case "3":
            fmt.Println("ออกจากระบบ")
            return
        default:
            fmt.Println("กรุณาเลือกเมนู 1-3 เท่านั้น")
        }
    }
}

func main() {
    showMenu()
}
```
### 5.3 Data Processing

```go
package main

import "fmt"

func main() {
    numbers := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
    var evenNumbers, oddNumbers []int
    
    for _, number := range numbers {
        if number%2 == 0 {
            evenNumbers = append(evenNumbers, number)
        } else {
            oddNumbers = append(oddNumbers, number)
        }
    }
    
    fmt.Printf("เลขคู่: %v\n", evenNumbers)
    fmt.Printf("เลขคี่: %v\n", oddNumbers)
}
```
### 5.4 Pattern Printing

```go
package main

import (
    "fmt"
    "strings"
)

func printTriangle(height int) {
    for i := 1; i <= height; i++ {
        // พิมพ์ช่องว่าง
        spaces := strings.Repeat(" ", height-i)
        // พิมพ์ดาว
        stars := strings.Repeat("*", 2*i-1)
        fmt.Printf("%s%s\n", spaces, stars)
    }
}

func main() {
    printTriangle(5)
}
```
## 6. Advanced Features (คุณสมบัติขั้นสูง)

### 6.1 Type Switch

```go
func processValue(value interface{}) {
    switch v := value.(type) {
    case int:
        fmt.Printf("Integer: %d\n", v)
    case string:
        fmt.Printf("String: %s\n", v)
    case bool:
        fmt.Printf("Boolean: %t\n", v)
    default:
        fmt.Printf("Unknown type: %T\n", v)
    }
}

func main() {
    processValue(42)
    processValue("Hello")
    processValue(true)
    processValue(3.14)
}
```
### 6.2 Multiple Assignment in for Loop

```go
// สลับค่าใน slice
numbers := []int{1, 2, 3, 4, 5}

for i, j := 0, len(numbers)-1; i < j; i, j = i+1, j-1 {
    numbers[i], numbers[j] = numbers[j], numbers[i]
}

fmt.Println(numbers) // [5 4 3 2 1]
```
### 6.3 Channel Range (Advanced)

```go
package main

import "fmt"

func main() {
    ch := make(chan int, 3)
    
    // ส่งข้อมูลเข้า channel
    ch <- 1
    ch <- 2
    ch <- 3
    close(ch) // ปิด channel
    
    // อ่านข้อมูลจาก channel ด้วย range
    for value := range ch {
        fmt.Println(value)
    }
}
```
## 7. Best Practices (แนวปฏิบัติที่ดี)

### 7.1 ใช้ Short Variable Declaration

```go
// ดี
if age := getAge(); age >= 18 {
    // ...
}

// ดีกว่า (ถ้าต้องใช้ age นอก if)
age := getAge()
if age >= 18 {
    // ...
}
```
### 7.2 ใช้ switch แทน if-else ยาวๆ

```go
// หลีกเลี่ยง
if grade == "A+" || grade == "A" {
    // ...
} else if grade == "B+" || grade == "B" {
    // ...
} else if grade == "C+" || grade == "C" {
    // ...
}

// ดี
switch grade {
case "A+", "A":
    // ...
case "B+", "B":
    // ...
case "C+", "C":
    // ...
}
```
### 7.3 ใช้ range สำหรับ collections

```go
// ดี
for index, value := range slice {
    // ...
}

// หลีกเลี่ยง
for i := 0; i < len(slice); i++ {
    value := slice[i]
    // ...
}
```
### 7.4 ใช้ blank identifier (_) สำหรับค่าที่ไม่ใช้

```go
// ดี
for _, value := range slice {
    // ใช้แค่ value
}

for index := range slice {
    // ใช้แค่ index
}
```
## 8. Common Mistakes (ข้อผิดพลาดที่พบบ่อย)

### 8.1 ลืมใส่ Curly Braces

```go
// ผิด - Go ต้องมี curly braces เสมอ
if condition
    doSomething() // Compile error

// ถูก
if condition {
    doSomething()
}
```
### 8.2 ใช้ = แทน ==

```go
// ผิด
if x = 5 { // Compile error
    // ...
}

// ถูก
if x == 5 {
    // ...
}
```
### 8.3 Infinite Loops

```go
// ผิด - infinite loop
i := 0
for i < 10 {
    fmt.Println(i)
    // ลืมเพิ่มค่า i
}

// ถูก
i := 0
for i < 10 {
    fmt.Println(i)
    i++ // อย่าลืมเพิ่มค่า
}
```
### 8.4 Variable Scope ใน if Statement

```go
// ผิด
if age := getAge(); age >= 18 {
    // ...
}
fmt.Println(age) // Compile error: age ไม่อยู่ใน scope

// ถูก
age := getAge()
if age >= 18 {
    // ...
}
fmt.Println(age) // OK
```
## 9. Performance Tips (เคล็ดลับประสิทธิภาพ)

### 9.1 ใช้ range แทน index access

```go
// เร็วกว่า
for _, value := range slice {
    process(value)
}

// ช้ากว่า
for i := 0; i < len(slice); i++ {
    process(slice[i])
}
```
### 9.2 หลีกเลี่ยง nested loops ที่ลึกเกินไป

```go
// หลีกเลี่ยง
for i := 0; i < 1000; i++ {
    for j := 0; j < 1000; j++ {
        for k := 0; k < 1000; k++ {
            // O(n³) - ช้ามาก
        }
    }
}

// ดีกว่า - แยกเป็นฟังก์ชัน
func processData(i, j int) {
    for k := 0; k < 1000; k++ {
        // ...
    }
}

for i := 0; i < 1000; i++ {
    for j := 0; j < 1000; j++ {
        processData(i, j)
    }
}
```
### 9.3 ใช้ switch แทน if-else chains

```go
// เร็วกว่า
switch value {
case 1:
    // ...
case 2:
    // ...
case 3:
    // ...
}

// ช้ากว่า
if value == 1 {
    // ...
} else if value == 2 {
    // ...
} else if value == 3 {
    // ...
}
```
## สรุป (Summary)

Control Structures ใน Go ประกอบด้วย:

1. **Conditional Statements**: if, else, else if, switch
2. **Loops**: for (ในรูปแบบต่างๆ), for range
3. **Loop Control**: break, continue, labels
4. **Advanced Features**: type switch, short variable declaration, channel range
5. **Best Practices**: ใช้ range, switch, blank identifier

Go มีไวยากรณ์ที่เรียบง่ายและมีประสิทธิภาพสูง การเรียนรู้ Control Structures ใน Go จะช่วยให้คุณเขียนโปรแกรมที่เร็วและมีประสิทธิภาพได้ ฝึกฝนให้มากๆ เพื่อให้เกิดความชำนาญ!