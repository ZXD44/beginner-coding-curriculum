# แบบฝึกหัดที่ 1: การคำนวณพื้นฐาน (Basic Arithmetic)

## โจทย์
สร้างโปรแกรมคำนวณพื้นฐานใน Go โดยใช้ arithmetic operators และแสดงผลการคำนวณ

## ความต้องการ
1. สร้างตัวแปร `num1` และ `num2` โดยกำหนดค่าเป็น 20 และ 6
2. คำนวณและแสดงผล:
   - การบวก
   - การลบ
   - การคูณ
   - การหาร (integer division)
   - การหารเอาเศษ
   - การหารแบบ float
3. แสดงผลการใช้ increment และ decrement

## ตัวอย่างผลลัพธ์ที่ต้องการ
```
=== Arithmetic Operations ===
20 + 6 = 26
20 - 6 = 14
20 * 6 = 120
20 / 6 = 3 (integer division)
20 % 6 = 2
20.0 / 6.0 = 3.333333

=== Increment/Decrement ===
num1 เริ่มต้น: 20
หลัง num1++: 21
หลัง num1--: 20
```

## เฉลย
```go
// แบบฝึกหัดที่ 1: การคำนวณพื้นฐาน
package main

import "fmt"

func main() {
    num1 := 20
    num2 := 6

    fmt.Println("=== Arithmetic Operations ===")
    fmt.Printf("%d + %d = %d\n", num1, num2, num1+num2)
    fmt.Printf("%d - %d = %d\n", num1, num2, num1-num2)
    fmt.Printf("%d * %d = %d\n", num1, num2, num1*num2)
    fmt.Printf("%d / %d = %d (integer division)\n", num1, num2, num1/num2)
    fmt.Printf("%d %% %d = %d\n", num1, num2, num1%num2)
    
    // การหารแบบ float
    fmt.Printf("%.1f / %.1f = %f\n", float64(num1), float64(num2), float64(num1)/float64(num2))

    fmt.Println("\n=== Increment/Decrement ===")
    fmt.Printf("num1 เริ่มต้น: %d\n", num1)
    
    num1++
    fmt.Printf("หลัง num1++: %d\n", num1)
    
    num1--
    fmt.Printf("หลัง num1--: %d\n", num1)
}
```

## คำใบ้
- Go เข้มงวดเรื่อง type - ต้องแปลง int เป็น float64 เพื่อการหารทศนิยม
- ใช้ `%%` ใน Printf เพื่อแสดงเครื่องหมาย %
- Go มีเฉพาะ post-increment/decrement เท่านั้น