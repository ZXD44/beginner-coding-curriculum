# แบบฝึกหัดที่ 1: ฟังก์ชันพื้นฐาน

## โจทย์ที่ 1: สร้างฟังก์ชันทักทาย

สร้างฟังก์ชันชื่อ `greetUser` ที่รับชื่อผู้ใช้เป็น parameter และแสดงข้อความทักทาย

**ตัวอย่างการใช้งาน:**
```go
greetUser("สมชาย")
// แสดงผล: สวัสดี สมชาย! ยินดีต้อนรับ
```

**คำใบ้:**
- ใช้ `func` keyword
- ใช้ `fmt.Printf()` ในการแสดงผล
- ระบุ type ของ parameter

<details>
<summary>เฉลย</summary>

```go
package main

import "fmt"

func greetUser(name string) {
    fmt.Printf("สวัสดี %s! ยินดีต้อนรับ\n", name)
}

func main() {
    greetUser("สมชาย")
}
```
</details>

---

## โจทย์ที่ 2: ฟังก์ชันคำนวณ

สร้างฟังก์ชันชื่อ `calculateSum` ที่รับตัวเลข 2 ตัว และส่งกลับผลรวม

**ตัวอย่างการใช้งาน:**
```go
result := calculateSum(5, 3)
fmt.Println(result) // 8
```

**คำใบ้:**
- ใช้ `return` เพื่อส่งค่ากลับ
- ระบุ return type

<details>
<summary>เฉลย</summary>

```go
func calculateSum(a, b int) int {
    return a + b
}
```
</details>

---

## โจทย์ที่ 3: ฟังก์ชันตรวจสอบ

สร้างฟังก์ชันชื่อ `isAdult` ที่รับอายุเป็น parameter และส่งกลับ `true` ถ้าอายุ >= 18 และ `false` ถ้าไม่ใช่

**ตัวอย่างการใช้งาน:**
```go
fmt.Println(isAdult(20)) // true
fmt.Println(isAdult(15)) // false
```

**คำใบ้:**
- ใช้ comparison operator
- ส่งกลับค่า bool

<details>
<summary>เฉลย</summary>

```go
func isAdult(age int) bool {
    return age >= 18
}
```
</details>

---

## โจทย์ที่ 4: ฟังก์ชันที่มีหลาย Parameters

สร้างฟังก์ชันชื่อ `introduce` ที่รับชื่อ อายุ และเมือง แล้วแสดงข้อความแนะนำตัว

**ตัวอย่างการใช้งาน:**
```go
introduce("สมชาย", 25, "กรุงเทพ")
// แสดงผล: ฉันชื่อ สมชาย อายุ 25 ปี อยู่ที่ กรุงเทพ
```

**คำใบ้:**
- รับ parameters หลายตัว
- ระบุ type ของแต่ละ parameter

<details>
<summary>เฉลย</summary>

```go
func introduce(name string, age int, city string) {
    fmt.Printf("ฉันชื่อ %s อายุ %d ปี อยู่ที่ %s\n", name, age, city)
}
```
</details>

---

## โจทย์ที่ 5: ฟังก์ชันคำนวณพื้นที่

สร้างฟังก์ชันชื่อ `calculateRectangleArea` ที่รับความกว้างและความสูง แล้วส่งกลับพื้นที่

**ตัวอย่างการใช้งาน:**
```go
area := calculateRectangleArea(5.0, 3.0)
fmt.Printf("พื้นที่ = %.1f ตารางหน่วย\n", area) // พื้นที่ = 15.0 ตารางหน่วย
```

**คำใบ้:**
- พื้นที่สี่เหลี่ยม = กว้าง × สูง
- ใช้ float64 สำหรับทศนิยม

<details>
<summary>เฉลย</summary>

```go
func calculateRectangleArea(width, height float64) float64 {
    return width * height
}
```
</details>

---

## โจทย์ที่ 6: ฟังก์ชันหาค่าสูงสุด

สร้างฟังก์ชันชื่อ `findMax` ที่รับตัวเลข 3 ตัว และส่งกลับตัวเลขที่มีค่าสูงสุด

**ตัวอย่างการใช้งาน:**
```go
fmt.Println(findMax(10, 5, 8))  // 10
fmt.Println(findMax(3, 15, 7))  // 15
```

**คำใบ้:**
- ใช้ if-else เพื่อเปรียบเทียบ
- เปรียบเทียบค่าทั้ง 3 ตัว

<details>
<summary>เฉลย</summary>

```go
func findMax(a, b, c int) int {
    max := a
    if b > max {
        max = b
    }
    if c > max {
        max = c
    }
    return max
}

// หรือใช้ nested if
func findMax(a, b, c int) int {
    if a >= b && a >= c {
        return a
    } else if b >= a && b >= c {
        return b
    } else {
        return c
    }
}
```
</details>

---

## โจทย์ที่ 7: ฟังก์ชันแปลงอุณหภูมิ

สร้างฟังก์ชันชื่อ `celsiusToFahrenheit` ที่รับอุณหภูมิในหน่วยเซลเซียส และส่งกลับอุณหภูมิในหน่วยฟาเรนไฮต์

**สูตร:** F = (C × 9/5) + 32

**ตัวอย่างการใช้งาน:**
```go
fmt.Printf("%.1f\n", celsiusToFahrenheit(0))    // 32.0
fmt.Printf("%.1f\n", celsiusToFahrenheit(100))  // 212.0
```

<details>
<summary>เฉลย</summary>

```go
func celsiusToFahrenheit(celsius float64) float64 {
    return (celsius * 9.0 / 5.0) + 32.0
}
```
</details>

---

## โจทย์ที่ 8: ฟังก์ชันตรวจสอบเลขคู่คี่

สร้างฟังก์ชันชื่อ `getNumberType` ที่รับตัวเลข และส่งกลับข้อความว่า "เลขคู่" หรือ "เลขคี่"

**ตัวอย่างการใช้งาน:**
```go
fmt.Println(getNumberType(4)) // "เลขคู่"
fmt.Println(getNumberType(7)) // "เลขคี่"
```

**คำใบ้:**
- ใช้ modulo operator (%)
- เลขคู่คือเลขที่หารด้วย 2 ลงตัว

<details>
<summary>เฉลย</summary>

```go
func getNumberType(number int) string {
    if number%2 == 0 {
        return "เลขคู่"
    } else {
        return "เลขคี่"
    }
}
```
</details>

---

## โจทย์ที่ 9: ฟังก์ชันคำนวณดอกเบี้ย

สร้างฟังก์ชันชื่อ `calculateSimpleInterest` ที่รับเงินต้น อัตราดอกเบี้ย และเวลา แล้วส่งกลับดอกเบี้ยที่ได้

**สูตร:** ดอกเบี้ย = (เงินต้น × อัตรา × เวลา) / 100

**ตัวอย่างการใช้งาน:**
```go
interest := calculateSimpleInterest(10000, 5, 2)
fmt.Printf("ดอกเบี้ย = %.0f บาท\n", interest) // ดอกเบี้ย = 1000 บาท
```

<details>
<summary>เฉลย</summary>

```go
func calculateSimpleInterest(principal, rate, time float64) float64 {
    return (principal * rate * time) / 100
}
```
</details>

---

## โจทย์ที่ 10: ฟังก์ชันที่ Return หลายค่า

สร้างฟังก์ชันชื่อ `divideWithRemainder` ที่รับตัวเลข 2 ตัว และส่งกลับผลหารและเศษ

**ตัวอย่างการใช้งาน:**
```go
quotient, remainder := divideWithRemainder(17, 5)
fmt.Printf("%d หาร %d = %d เศษ %d\n", 17, 5, quotient, remainder)
// 17 หาร 5 = 3 เศษ 2
```

**คำใบ้:**
- ใช้ `/` สำหรับหาร และ `%` สำหรับหาเศษ
- Return หลายค่าโดยคั่นด้วยจุลภาค

<details>
<summary>เฉลย</summary>

```go
func divideWithRemainder(dividend, divisor int) (int, int) {
    quotient := dividend / divisor
    remainder := dividend % divisor
    return quotient, remainder
}
```
</details>

---

## โจทย์พิเศษ: Variadic Function

สร้างฟังก์ชันชื่อ `calculateAverage` ที่รับตัวเลขจำนวนไม่จำกัด และส่งกลับค่าเฉลี่ย

**ตัวอย่างการใช้งาน:**
```go
fmt.Printf("%.2f\n", calculateAverage(10, 20, 30))        // 20.00
fmt.Printf("%.2f\n", calculateAverage(5, 10, 15, 20, 25)) // 15.00
```

**คำใบ้:**
- ใช้ `...int` เพื่อรับ arguments จำนวนไม่จำกัด
- ค่าเฉลี่ย = ผลรวม ÷ จำนวน

<details>
<summary>เฉลย</summary>

```go
func calculateAverage(numbers ...int) float64 {
    if len(numbers) == 0 {
        return 0
    }
    
    sum := 0
    for _, num := range numbers {
        sum += num
    }
    
    return float64(sum) / float64(len(numbers))
}
```
</details>

---

## โจทย์พิเศษ: Named Return Values

สร้างฟังก์ชันชื่อ `calculateCircle` ที่รับรัศมี และส่งกลับเส้นรอบวงและพื้นที่โดยใช้ named return values

**ตัวอย่างการใช้งาน:**
```go
circumference, area := calculateCircle(5.0)
fmt.Printf("เส้นรอบวง: %.2f, พื้นที่: %.2f\n", circumference, area)
```

**คำใบ้:**
- ใช้ `math.Pi` สำหรับค่า π
- ประกาศชื่อของ return values ใน function signature

<details>
<summary>เฉลย</summary>

```go
import "math"

func calculateCircle(radius float64) (circumference, area float64) {
    circumference = 2 * math.Pi * radius
    area = math.Pi * radius * radius
    return // ไม่ต้องระบุตัวแปร เพราะใช้ named returns
}
```
</details>