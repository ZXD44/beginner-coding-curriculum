# แบบฝึกหัดที่ 2: การเปรียบเทียบ Struct (Struct Comparison)

## โจทย์
สร้างโปรแกรมที่ใช้ struct และ comparison operators เพื่อเปรียบเทียบข้อมูล

## ความต้องการ
1. สร้าง struct `Student` ที่มี field:
   - `Name` (string)
   - `Age` (int)
   - `Grade` (string)
2. สร้าง student 3 คน:
   - สมชาย, อายุ 20, เกรด A
   - สมหญิง, อายุ 19, เกรด B
   - สมชาย, อายุ 20, เกรด A (เหมือนคนแรก)
3. เปรียบเทียบ student และแสดงผล
4. สร้าง slice ของ students และหาคนที่อายุมากที่สุด

## ตัวอย่างผลลัพธ์
```
=== Student Comparison ===
สมชาย == สมชาย (คนที่ 3): true
สมชาย == สมหญิง: false

=== Age Comparison ===
สมชาย (20) > สมหญิง (19): true
สมหญิง (19) < สมชาย (20): true

=== Finding Oldest Student ===
นักเรียนที่อายุมากที่สุด: สมชาย (20 ปี)
```

## เฉลย
```go
// แบบฝึกหัดที่ 2: การเปรียบเทียบ Struct
package main

import "fmt"

type Student struct {
    Name  string
    Age   int
    Grade string
}

func main() {
    // สร้าง students
    student1 := Student{Name: "สมชาย", Age: 20, Grade: "A"}
    student2 := Student{Name: "สมหญิง", Age: 19, Grade: "B"}
    student3 := Student{Name: "สมชาย", Age: 20, Grade: "A"}

    fmt.Println("=== Student Comparison ===")
    fmt.Printf("%s == %s (คนที่ 3): %t\n", student1.Name, student3.Name, student1 == student3)
    fmt.Printf("%s == %s: %t\n", student1.Name, student2.Name, student1 == student2)

    fmt.Println("\n=== Age Comparison ===")
    fmt.Printf("%s (%d) > %s (%d): %t\n", 
        student1.Name, student1.Age, student2.Name, student2.Age, student1.Age > student2.Age)
    fmt.Printf("%s (%d) < %s (%d): %t\n", 
        student2.Name, student2.Age, student1.Name, student1.Age, student2.Age < student1.Age)

    // สร้าง slice และหาอายุมากที่สุด
    students := []Student{student1, student2, student3}
    
    fmt.Println("\n=== Finding Oldest Student ===")
    if len(students) > 0 {
        oldest := students[0]
        for _, student := range students {
            if student.Age > oldest.Age {
                oldest = student
            }
        }
        fmt.Printf("นักเรียนที่อายุมากที่สุด: %s (%d ปี)\n", oldest.Name, oldest.Age)
    }

    // แสดงข้อมูลทุกคน
    fmt.Println("\n=== All Students ===")
    for i, student := range students {
        fmt.Printf("คนที่ %d: %s, อายุ %d, เกรด %s\n", 
            i+1, student.Name, student.Age, student.Grade)
    }
}
```

## คำใบ้
- Go สามารถเปรียบเทียบ struct ได้โดยตรงถ้า field ทุกตัวเปรียบเทียบได้
- ใช้ loop เพื่อหาค่าสูงสุดหรือต่ำสุด
- ลองเพิ่ม student อื่นๆ เพื่อทดสอบ