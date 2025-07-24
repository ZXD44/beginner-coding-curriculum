# Golang: Operators and Expressions

## บทนำ (Introduction)

Operators ใน Go เป็นสัญลักษณ์พิเศษที่ใช้ในการดำเนินการกับข้อมูล Go มี operators ที่คล้ายกับภาษา C และ Java แต่มีความเข้มงวดเรื่อง type safety มากกว่า ทำให้ปลอดภัยจากข้อผิดพลาดหลายประเภท

## 1. Arithmetic Operators (ตัวดำเนินการทางคณิตศาสตร์)

### การบวก (+)
```go
package main

import "fmt"

func main() {
    a := 5
    b := 3
    sum := a + b  // ผลลัพธ์: 8
    fmt.Printf("5 + 3 = %d\n", sum)

    // การบวกกับ string (String Concatenation)
    firstName := "สมชาย"
    lastName := "ใจดี"
    fullName := firstName + " " + lastName
    fmt.Printf("ชื่อเต็ม: %s\n", fullName)
}
```
### การลบ (-)
```go
x := 10
y := 4
difference := x - y  // ผลลัพธ์: 6
fmt.Printf("10 - 4 = %d\n", difference)

score := 100
score -= 15  // เหมือนกับ score = score - 15
fmt.Printf("คะแนนหลังหัก: %d\n", score)  // ผลลัพธ์: 85
```
### การคูณ (*)
```go
length := 5
width := 3
area := length * width  // ผลลัพธ์: 15
fmt.Printf("พื้นที่สี่เหลี่ยม: %d ตารางหน่วย\n", area)

price := 25.50
quantity := 3
total := price * float64(quantity)  // ต้อง cast type
fmt.Printf("ราคารวม: %.2f บาท\n", total)
```
### การหาร (/)
```go
// การหารจำนวนเต็ม (Integer Division)
dividend := 20
divisor := 4
quotient := dividend / divisor  // ผลลัพธ์: 5
fmt.Printf("20 ÷ 4 = %d\n", quotient)

// การหารแบบทศนิยม
floatA := 10.0
floatB := 3.0
floatResult := floatA / floatB  // ผลลัพธ์: 3.3333333333333335
fmt.Printf("10.0 ÷ 3.0 = %.6f\n", floatResult)
```
### การหารเอาเศษ (%)
```go
number := 17
remainder := number % 5  // ผลลัพธ์: 2
fmt.Printf("17 mod 5 = %d\n", remainder)

// ตรวจสอบเลขคู่หรือเลขคี่
num := 8
if num%2 == 0 {
    fmt.Printf("%d เป็นเลขคู่\n", num)
} else {
    fmt.Printf("%d เป็นเลขคี่\n", num)
}
```
### การเพิ่มค่า (++) และการลดค่า (--)
```go
// Go มีเฉพาะ post-increment และ post-decrement เท่านั้น
counter := 5
fmt.Printf("ค่าเดิม: %d\n", counter)  // 5

counter++  // เพิ่มค่า (ไม่สามารถใช้ ++counter ได้)
fmt.Printf("หลัง counter++: %d\n", counter)  // 6

counter--  // ลดค่า (ไม่สามารถใช้ --counter ได้)
fmt.Printf("หลัง counter--: %d\n", counter)  // 5
```
## 2. Comparison Operators (ตัวดำเนินการเปรียบเทียบ)

### เท่ากับ (==) และไม่เท่ากับ (!=)
```go
fmt.Println(5 == 5)    // true
fmt.Println(5 == 3)    // false
fmt.Println(5 != 3)    // true

// การเปรียบเทียบ string
name1 := "Alice"
name2 := "Alice"
fmt.Println(name1 == name2)  // true

// การเปรียบเทียบ array
arr1 := [3]int{1, 2, 3}
arr2 := [3]int{1, 2, 3}
fmt.Println(arr1 == arr2)  // true
```
### มากกว่า (>) และน้อยกว่า (<)
```go
score1 := 85
score2 := 92

fmt.Println(score2 > score1)   // true (92 > 85)
fmt.Println(score1 < score2)   // true (85 < 92)

temperature := 35
if temperature > 30 {
    fmt.Println("อากาศร้อน")
} else if temperature < 20 {
    fmt.Println("อากาศเย็น")
} else {
    fmt.Println("อากาศปกติ")
}
```
### มากกว่าหรือเท่ากับ (>=) และน้อยกว่าหรือเท่ากับ (<=)
```go
minScore := 60
studentScore := 75

if studentScore >= minScore {
    fmt.Println("ผ่านเกณฑ์")
} else {
    fmt.Println("ไม่ผ่านเกณฑ์")
}

age := 18
if age >= 18 && age <= 65 {
    fmt.Println("อายุในช่วงทำงาน")
} else {
    fmt.Println("อายุไม่ในช่วงทำงาน")
}
```
## 3. Logical Operators (ตัวดำเนินการทางตรรกะ)

### AND (&&)
```go
hasLicense := true
hasInsurance := true
age := 25

if hasLicense && hasInsurance && age >= 18 {
    fmt.Println("สามารถขับรถได้")
} else {
    fmt.Println("ไม่สามารถขับรถได้")
}
```
### OR (||)
```go
isWeekend := true
isHoliday := false

if isWeekend || isHoliday {
    fmt.Println("วันหยุด")
} else {
    fmt.Println("วันทำงาน")
}
```
### NOT (!)
```go
isLoggedIn := false
isGuest := !isLoggedIn  // true

fmt.Printf("เข้าสู่ระบบ: %t\n", isLoggedIn)  // false
fmt.Printf("เป็นแขก: %t\n", isGuest)          // true

hasPermission := false
if !hasPermission {
    fmt.Println("ไม่มีสิทธิ์")
}
```
## 4. Assignment Operators (ตัวดำเนินการกำหนดค่า)

### การกำหนดค่าพื้นฐาน (=)
```go
name := "สมชาย"  // short variable declaration
var age int = 25  // explicit declaration
var isStudent bool = true

// Multiple assignment
a, b := 10, 20
fmt.Printf("a=%d, b=%d\n", a, b)

// การสลับค่า
x, y := 100, 200
x, y = y, x
fmt.Printf("หลังสลับ: x=%d, y=%d\n", x, y)
```
### การกำหนดค่าแบบรวม
```go
score := 100

score += 10  // เหมือนกับ score = score + 10
fmt.Printf("คะแนนหลังเพิ่ม: %d\n", score)  // 110

score -= 5   // เหมือนกับ score = score - 5
fmt.Printf("คะแนนหลังลด: %d\n", score)     // 105

score *= 2   // เหมือนกับ score = score * 2
fmt.Printf("คะแนนหลังคูณ: %d\n", score)    // 210

score /= 3   // เหมือนกับ score = score / 3
fmt.Printf("คะแนนหลังหาร: %d\n", score)    // 70

score %= 60  // เหมือนกับ score = score % 60
fmt.Printf("คะแนนหลัง mod: %d\n", score)   // 10
```
## 5. ตัวอย่างการใช้งานจริง

### เครื่องคิดเลขง่าย
```go
package main

import (
    "fmt"
    "errors"
)

func calculator(num1 float64, operator string, num2 float64) (float64, error) {
    switch operator {
    case "+":
        return num1 + num2, nil
    case "-":
        return num1 - num2, nil
    case "*":
        return num1 * num2, nil
    case "/":
        if num2 == 0 {
            return 0, errors.New("ไม่สามารถหารด้วย 0 ได้")
        }
        return num1 / num2, nil
    default:
        return 0, errors.New("ตัวดำเนินการไม่ถูกต้อง")
    }
}

func main() {
    result, err := calculator(10, "+", 5)
    if err != nil {
        fmt.Printf("ข้อผิดพลาด: %v\n", err)
    } else {
        fmt.Printf("10 + 5 = %.2f\n", result)
    }
}
```
### ระบบให้คะแนน
```go
type GradeResult struct {
    Score  int
    Grade  string
    Status string
    Passed bool
}

func gradeCalculator(score int) GradeResult {
    var grade string
    var status string

    switch {
    case score >= 80:
        grade = "A"
        status = "ดีเยี่ยม"
    case score >= 70:
        grade = "B"
        status = "ดี"
    case score >= 60:
        grade = "C"
        status = "พอใช้"
    case score >= 50:
        grade = "D"
        status = "ต้องปรับปรุง"
    default:
        grade = "F"
        status = "ไม่ผ่าน"
    }

    isPassed := score >= 50

    return GradeResult{
        Score:  score,
        Grade:  grade,
        Status: status,
        Passed: isPassed,
    }
}
```
## สรุป (Summary)

Operators ใน Go มีหลายประเภท:

1. **Arithmetic Operators**: +, -, *, /, %, ++, --
2. **Comparison Operators**: ==, !=, >, <, >=, <=
3. **Logical Operators**: &&, ||, !
4. **Assignment Operators**: =, +=, -=, *=, /=, %=

**จุดเด่นของ Go**:
- Type safety - ไม่แปลงชนิดข้อมูลอัตโนมัติ
- มีเฉพาะ post-increment/decrement (i++, i--)
- ++ และ -- เป็น statement ไม่ใช่ expression
- Error handling ที่ชัดเจน

**ข้อควรจำ**:
- Go เข้มงวดเรื่อง type - ต้องแปลงชนิดข้อมูลเอง
- การหารจำนวนเต็มจะตัดทศนิยมทิ้ง
- ใช้ == nil สำหรับตรวจสอบ pointer
- ระวัง operator precedence
- Go ไม่มี truthy/falsy values - ต้องเปรียบเทียบอย่างชัดเจน