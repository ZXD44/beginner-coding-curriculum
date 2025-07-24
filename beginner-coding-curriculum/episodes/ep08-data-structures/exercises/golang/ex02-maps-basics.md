# Exercise 2: Maps Basics

## จุดประสงค์
ฝึกการใช้งาน Maps พื้นฐานใน Golang รวมถึงการสร้าง เข้าถึง แก้ไข และใช้งานต่างๆ

## โจทย์

### 2.1 การสร้างและเข้าถึง Maps
```go
package main

import "fmt"

func main() {
    // สร้าง map ของคะแนนนักเรียน
    grades := // เขียนโค้ดที่นี่ (string -> int)

    // เพิ่มนักเรียนใหม่
    grades["Alice"] = 95
    grades["Bob"] = 87
    grades["Charlie"] = 92

    // เข้าถึงข้อมูล
    fmt.Println("Alice's grade:", /* เขียนโค้ดที่นี่ */)

    // ตรวจสอบว่ามี key หรือไม่
    grade, exists := // เขียนโค้ดที่นี่ (ตรวจสอบ "Diana")
    if exists {
        fmt.Printf("Diana's grade: %d\n", grade)
    } else {
        fmt.Println("Diana not found")
    }

    // แสดงจำนวน key-value pairs
    fmt.Printf("Number of students: %d\n", /* เขียนโค้ดที่นี่ */)
}
```

### 2.2 การแก้ไขและลบข้อมูล
```go
package main

import "fmt"

func main() {
    inventory := map[string]int{
        "laptop": 10,
        "mouse":  25,
        "keyboard": 15,
    }

    fmt.Println("Initial inventory:", inventory)

    // แก้ไขจำนวนสินค้า
    inventory["laptop"] = // เขียนโค้ดที่นี่

    // เพิ่มสินค้าใหม่
    inventory["monitor"] = // เขียนโค้ดที่นี่

    // ลบสินค้า
    // เขียนโค้ดที่นี่ (ลบ "mouse")

    fmt.Println("Updated inventory:", inventory)

    // ตรวจสอบหลังลบ
    _, exists := inventory["mouse"]
    fmt.Printf("Mouse exists: %t\n", exists)
}
```

### 2.3 การวนลูปผ่าน Map
```go
package main

import "fmt"

func main() {
    products := map[string]float64{
        "apple":  30.0,
        "banana": 20.0,
        "orange": 25.0,
        "mango":  35.0,
    }

    // วนลูปแสดงสินค้าและราคา
    fmt.Println("Product prices:")
    // เขียนโค้ดที่นี่

    // คำนวณราคารวม
    total := calculateTotal(products)
    fmt.Printf("Total value: %.2f\n", total)

    // หาสินค้าที่แพงที่สุด
    mostExpensive := findMostExpensive(products)
    fmt.Printf("Most expensive: %s\n", mostExpensive)
}

// เขียนฟังก์ชัน calculateTotal
func calculateTotal(products map[string]float64) float64 {
    // เขียนโค้ดที่นี่
}

// เขียนฟังก์ชัน findMostExpensive
func findMostExpensive(products map[string]float64) string {
    // เขียนโค้ดที่นี่
}
```

### 2.4 Map ของ Struct
```go
package main

import "fmt"

type Student struct {
    Name  string
    Age   int
    Grade string
}

func main() {
    // สร้าง map ที่ key เป็น int, value เป็น Student
    students := // เขียนโค้ดที่นี่

    // เพิ่มนักเรียน
    students[1] = Student{"Alice Johnson", 20, "A"}
    students[2] = Student{"Bob Smith", 19, "B"}
    students[3] = Student{"Charlie Brown", 21, "A"}

    // แสดงข้อมูลนักเรียนทั้งหมด
    fmt.Println("All students:")
    // เขียนโค้ดที่นี่

    // หานักเรียนเกรด A
    gradeAStudents := findStudentsByGrade(students, "A")
    fmt.Printf("Grade A students: %d\n", len(gradeAStudents))
    for id, student := range gradeAStudents {
        fmt.Printf("  ID %d: %s\n", id, student.Name)
    }

    // อัพเดทข้อมูลนักเรียน
    updateStudentGrade(students, 2, "A")
    fmt.Printf("Updated Bob's grade: %s\n", students[2].Grade)
}

// เขียนฟังก์ชัน findStudentsByGrade
func findStudentsByGrade(students map[int]Student, grade string) map[int]Student {
    // เขียนโค้ดที่นี่
}

// เขียนฟังก์ชัน updateStudentGrade
func updateStudentGrade(students map[int]Student, id int, newGrade string) {
    // เขียนโค้ดที่นี่
}
```

### 2.5 การนับและจัดกลุ่มข้อมูล
```go
package main

import "fmt"

func main() {
    text := "hello world hello go programming world"
    words := []string{"hello", "world", "hello", "go", "programming", "world"}

    // นับจำนวนคำ
    wordCount := countWords(words)
    fmt.Println("Word count:", wordCount)

    // หาคำที่ปรากฏบ่อยที่สุด
    mostFrequent := findMostFrequent(wordCount)
    fmt.Printf("Most frequent word: %s\n", mostFrequent)

    // จัดกลุ่มนักเรียนตามเกรด
    students := []Student{
        {"Alice", 20, "A"},
        {"Bob", 19, "B"},
        {"Charlie", 21, "A"},
        {"Diana", 20, "B"},
        {"Eve", 22, "A"},
    }

    groupedByGrade := groupStudentsByGrade(students)
    fmt.Println("Students grouped by grade:")
    for grade, studentList := range groupedByGrade {
        fmt.Printf("  Grade %s: %v\n", grade, getNames(studentList))
    }
}

// เขียนฟังก์ชัน countWords
func countWords(words []string) map[string]int {
    // เขียนโค้ดที่นี่
}

// เขียนฟังก์ชัน findMostFrequent
func findMostFrequent(wordCount map[string]int) string {
    // เขียนโค้ดที่นี่
}

// เขียนฟังก์ชัน groupStudentsByGrade
func groupStudentsByGrade(students []Student) map[string][]Student {
    // เขียนโค้ดที่นี่
}

// เขียนฟังก์ชัน getNames
func getNames(students []Student) []string {
    // เขียนโค้ดที่นี่
}
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

### 2.1 การสร้างและเข้าถึง Maps
```go
package main

import "fmt"

func main() {
    // สร้าง map ของคะแนนนักเรียน
    grades := make(map[string]int)

    // เพิ่มนักเรียนใหม่
    grades["Alice"] = 95
    grades["Bob"] = 87
    grades["Charlie"] = 92

    // เข้าถึงข้อมูล
    fmt.Println("Alice's grade:", grades["Alice"])

    // ตรวจสอบว่ามี key หรือไม่
    grade, exists := grades["Diana"]
    if exists {
        fmt.Printf("Diana's grade: %d\n", grade)
    } else {
        fmt.Println("Diana not found")
    }

    // แสดงจำนวน key-value pairs
    fmt.Printf("Number of students: %d\n", len(grades))
}
```

### 2.2 การแก้ไขและลบข้อมูล
```go
package main

import "fmt"

func main() {
    inventory := map[string]int{
        "laptop": 10,
        "mouse":  25,
        "keyboard": 15,
    }

    fmt.Println("Initial inventory:", inventory)

    // แก้ไขจำนวนสินค้า
    inventory["laptop"] = 8

    // เพิ่มสินค้าใหม่
    inventory["monitor"] = 12

    // ลบสินค้า
    delete(inventory, "mouse")

    fmt.Println("Updated inventory:", inventory)

    // ตรวจสอบหลังลบ
    _, exists := inventory["mouse"]
    fmt.Printf("Mouse exists: %t\n", exists)
}
```

### 2.3 การวนลูปผ่าน Map
```go
package main

import "fmt"

func main() {
    products := map[string]float64{
        "apple":  30.0,
        "banana": 20.0,
        "orange": 25.0,
        "mango":  35.0,
    }

    // วนลูปแสดงสินค้าและราคา
    fmt.Println("Product prices:")
    for product, price := range products {
        fmt.Printf("  %s: %.2f บาท\n", product, price)
    }

    // คำนวณราคารวม
    total := calculateTotal(products)
    fmt.Printf("Total value: %.2f\n", total)

    // หาสินค้าที่แพงที่สุด
    mostExpensive := findMostExpensive(products)
    fmt.Printf("Most expensive: %s\n", mostExpensive)
}

func calculateTotal(products map[string]float64) float64 {
    total := 0.0
    for _, price := range products {
        total += price
    }
    return total
}

func findMostExpensive(products map[string]float64) string {
    var mostExpensive string
    maxPrice := 0.0
    
    for product, price := range products {
        if price > maxPrice {
            maxPrice = price
            mostExpensive = product
        }
    }
    return mostExpensive
}
```

### 2.4 Map ของ Struct
```go
package main

import "fmt"

type Student struct {
    Name  string
    Age   int
    Grade string
}

func main() {
    // สร้าง map ที่ key เป็น int, value เป็น Student
    students := make(map[int]Student)

    // เพิ่มนักเรียน
    students[1] = Student{"Alice Johnson", 20, "A"}
    students[2] = Student{"Bob Smith", 19, "B"}
    students[3] = Student{"Charlie Brown", 21, "A"}

    // แสดงข้อมูลนักเรียนทั้งหมด
    fmt.Println("All students:")
    for id, student := range students {
        fmt.Printf("  ID %d: %s (Age: %d, Grade: %s)\n", 
            id, student.Name, student.Age, student.Grade)
    }

    // หานักเรียนเกรด A
    gradeAStudents := findStudentsByGrade(students, "A")
    fmt.Printf("Grade A students: %d\n", len(gradeAStudents))
    for id, student := range gradeAStudents {
        fmt.Printf("  ID %d: %s\n", id, student.Name)
    }

    // อัพเดทข้อมูลนักเรียน
    updateStudentGrade(students, 2, "A")
    fmt.Printf("Updated Bob's grade: %s\n", students[2].Grade)
}

func findStudentsByGrade(students map[int]Student, grade string) map[int]Student {
    result := make(map[int]Student)
    for id, student := range students {
        if student.Grade == grade {
            result[id] = student
        }
    }
    return result
}

func updateStudentGrade(students map[int]Student, id int, newGrade string) {
    if student, exists := students[id]; exists {
        student.Grade = newGrade
        students[id] = student
    }
}
```

### 2.5 การนับและจัดกลุ่มข้อมูล
```go
package main

import "fmt"

func main() {
    text := "hello world hello go programming world"
    words := []string{"hello", "world", "hello", "go", "programming", "world"}

    // นับจำนวนคำ
    wordCount := countWords(words)
    fmt.Println("Word count:", wordCount)

    // หาคำที่ปรากฏบ่อยที่สุด
    mostFrequent := findMostFrequent(wordCount)
    fmt.Printf("Most frequent word: %s\n", mostFrequent)

    // จัดกลุ่มนักเรียนตามเกรด
    students := []Student{
        {"Alice", 20, "A"},
        {"Bob", 19, "B"},
        {"Charlie", 21, "A"},
        {"Diana", 20, "B"},
        {"Eve", 22, "A"},
    }

    groupedByGrade := groupStudentsByGrade(students)
    fmt.Println("Students grouped by grade:")
    for grade, studentList := range groupedByGrade {
        fmt.Printf("  Grade %s: %v\n", grade, getNames(studentList))
    }
}

func countWords(words []string) map[string]int {
    wordCount := make(map[string]int)
    for _, word := range words {
        wordCount[word]++
    }
    return wordCount
}

func findMostFrequent(wordCount map[string]int) string {
    var mostFrequent string
    maxCount := 0
    
    for word, count := range wordCount {
        if count > maxCount {
            maxCount = count
            mostFrequent = word
        }
    }
    return mostFrequent
}

func groupStudentsByGrade(students []Student) map[string][]Student {
    groups := make(map[string][]Student)
    for _, student := range students {
        groups[student.Grade] = append(groups[student.Grade], student)
    }
    return groups
}

func getNames(students []Student) []string {
    names := make([]string, len(students))
    for i, student := range students {
        names[i] = student.Name
    }
    return names
}
```

</details>

## เคล็ดลับ
- Maps ใน Go เป็น reference type
- Zero value ของ map คือ `nil` - ต้องใช้ `make()` ก่อนใช้งาน
- การเข้าถึง key ที่ไม่มีจะได้ zero value ของ value type
- ใช้ comma ok idiom เพื่อตรวจสอบว่า key มีอยู่จริง
- Maps ไม่มีลำดับ - การวนลูปอาจได้ลำดับต่างกันในแต่ละครั้ง
- ใช้ `delete()` เพื่อลบ key-value pair