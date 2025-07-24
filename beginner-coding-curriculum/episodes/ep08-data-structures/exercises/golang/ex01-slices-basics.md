# Exercise 1: Slices Basics

## จุดประสงค์
ฝึกการใช้งาน Slices พื้นฐานใน Golang รวมถึงการสร้าง เข้าถึง แก้ไข และใช้งานต่างๆ

## โจทย์

### 1.1 การสร้างและเข้าถึง Slices
```go
package main

import "fmt"

func main() {
    // สร้าง slice ของเลข 1-10
    numbers := // เขียนโค้ดที่นี่

    // สร้าง slice ของสีต่างๆ
    colors := // เขียนโค้ดที่นี่ (อย่างน้อย 5 สี)

    // แสดงสีแรกและสีสุดท้าย
    fmt.Println("First color:", /* เขียนโค้ดที่นี่ */)
    fmt.Println("Last color:", /* เขียนโค้ดที่นี่ */)

    // แสดงสี 3 ตัวแรก (slicing)
    fmt.Println("First 3 colors:", /* เขียนโค้ดที่นี่ */)

    // แสดงสีตัวที่ 2-4
    fmt.Println("Colors 2-4:", /* เขียนโค้ดที่นี่ */)

    // แสดง length และ capacity
    fmt.Printf("Colors length: %d, capacity: %d\n", /* เขียนโค้ดที่นี่ */)
}
```

### 1.2 การเพิ่มและลบข้อมูล
```go
package main

import "fmt"

func main() {
    fruits := []string{"apple", "banana", "orange"}

    // เพิ่ม "mango" ท้าย slice
    fruits = // เขียนโค้ดที่นี่

    // เพิ่มหลายผลไม้พร้อมกัน
    moreFruits := []string{"kiwi", "pineapple"}
    fruits = // เขียนโค้ดที่นี่

    fmt.Println("After adding:", fruits)

    // ลบผลไม้ตำแหน่งที่ 2 (orange)
    fruits = // เขียนโค้ดที่นี่ (ใช้ slicing)

    fmt.Println("After removing index 2:", fruits)
}
```

### 1.3 การคัดลอก Slice
```go
package main

import "fmt"

func main() {
    original := []int{1, 2, 3, 4, 5}

    // สร้าง shallow copy
    shallow := // เขียนโค้ดที่นี่

    // สร้าง deep copy
    deep := // เขียนโค้ดที่นี่ (ใช้ make และ copy)

    // แก้ไข shallow copy
    shallow[0] = 99

    // แก้ไข deep copy
    deep[1] = 88

    fmt.Println("Original:", original)
    fmt.Println("Shallow:", shallow)
    fmt.Println("Deep:", deep)
}
```

### 1.4 การวนลูปและการค้นหา
```go
package main

import "fmt"

func main() {
    scores := []int{85, 92, 78, 96, 88}

    // วนลูปแสดงคะแนนทั้งหมด
    fmt.Println("All scores:")
    // เขียนโค้ดที่นี่ (ใช้ range)

    // หาคะแนนสูงสุดและต่ำสุด
    max, min := findMaxMin(scores)
    fmt.Printf("Max: %d, Min: %d\n", max, min)

    // หาตำแหน่งของคะแนน 92
    index := findIndex(scores, 92)
    if index != -1 {
        fmt.Printf("Found 92 at index %d\n", index)
    }

    // คำนวณคะแนนเฉลี่ย
    average := calculateAverage(scores)
    fmt.Printf("Average: %.2f\n", average)
}

// เขียนฟังก์ชัน findMaxMin
func findMaxMin(slice []int) (int, int) {
    // เขียนโค้ดที่นี่
}

// เขียนฟังก์ชัน findIndex
func findIndex(slice []int, target int) int {
    // เขียนโค้ดที่นี่
}

// เขียนฟังก์ชัน calculateAverage
func calculateAverage(slice []int) float64 {
    // เขียนโค้ดที่นี่
}
```

### 1.5 การกรองและแปลงข้อมูล
```go
package main

import "fmt"

func main() {
    numbers := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}

    // กรองเลขคู่
    evenNumbers := filterEven(numbers)
    fmt.Println("Even numbers:", evenNumbers)

    // แปลงเป็นกำลังสอง
    squares := mapSquare(numbers)
    fmt.Println("Squares:", squares)

    // กรองและแปลงในครั้งเดียว (เลขคู่ยกกำลังสอง)
    evenSquares := filterAndMap(numbers)
    fmt.Println("Even squares:", evenSquares)
}

// เขียนฟังก์ชัน filterEven
func filterEven(slice []int) []int {
    // เขียนโค้ดที่นี่
}

// เขียนฟังก์ชัน mapSquare
func mapSquare(slice []int) []int {
    // เขียนโค้ดที่นี่
}

// เขียนฟังก์ชัน filterAndMap
func filterAndMap(slice []int) []int {
    // เขียนโค้ดที่นี่
}
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

### 1.1 การสร้างและเข้าถึง Slices
```go
package main

import "fmt"

func main() {
    // สร้าง slice ของเลข 1-10
    numbers := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}

    // สร้าง slice ของสีต่างๆ
    colors := []string{"red", "green", "blue", "yellow", "purple"}

    // แสดงสีแรกและสีสุดท้าย
    fmt.Println("First color:", colors[0])
    fmt.Println("Last color:", colors[len(colors)-1])

    // แสดงสี 3 ตัวแรก (slicing)
    fmt.Println("First 3 colors:", colors[:3])

    // แสดงสีตัวที่ 2-4
    fmt.Println("Colors 2-4:", colors[1:4])

    // แสดง length และ capacity
    fmt.Printf("Colors length: %d, capacity: %d\n", len(colors), cap(colors))
}
```

### 1.2 การเพิ่มและลบข้อมูล
```go
package main

import "fmt"

func main() {
    fruits := []string{"apple", "banana", "orange"}

    // เพิ่ม "mango" ท้าย slice
    fruits = append(fruits, "mango")

    // เพิ่มหลายผลไม้พร้อมกัน
    moreFruits := []string{"kiwi", "pineapple"}
    fruits = append(fruits, moreFruits...)

    fmt.Println("After adding:", fruits)

    // ลบผลไม้ตำแหน่งที่ 2 (orange)
    fruits = append(fruits[:2], fruits[3:]...)

    fmt.Println("After removing index 2:", fruits)
}
```

### 1.3 การคัดลอก Slice
```go
package main

import "fmt"

func main() {
    original := []int{1, 2, 3, 4, 5}

    // สร้าง shallow copy
    shallow := original

    // สร้าง deep copy
    deep := make([]int, len(original))
    copy(deep, original)

    // แก้ไข shallow copy
    shallow[0] = 99

    // แก้ไข deep copy
    deep[1] = 88

    fmt.Println("Original:", original) // [99 2 3 4 5] - เปลี่ยนด้วย
    fmt.Println("Shallow:", shallow)   // [99 2 3 4 5]
    fmt.Println("Deep:", deep)         // [1 88 3 4 5]
}
```

### 1.4 การวนลูปและการค้นหา
```go
package main

import "fmt"

func main() {
    scores := []int{85, 92, 78, 96, 88}

    // วนลูปแสดงคะแนนทั้งหมด
    fmt.Println("All scores:")
    for i, score := range scores {
        fmt.Printf("  Index %d: %d\n", i, score)
    }

    // หาคะแนนสูงสุดและต่ำสุด
    max, min := findMaxMin(scores)
    fmt.Printf("Max: %d, Min: %d\n", max, min)

    // หาตำแหน่งของคะแนน 92
    index := findIndex(scores, 92)
    if index != -1 {
        fmt.Printf("Found 92 at index %d\n", index)
    }

    // คำนวณคะแนนเฉลี่ย
    average := calculateAverage(scores)
    fmt.Printf("Average: %.2f\n", average)
}

func findMaxMin(slice []int) (int, int) {
    if len(slice) == 0 {
        return 0, 0
    }
    
    max, min := slice[0], slice[0]
    for _, v := range slice {
        if v > max {
            max = v
        }
        if v < min {
            min = v
        }
    }
    return max, min
}

func findIndex(slice []int, target int) int {
    for i, v := range slice {
        if v == target {
            return i
        }
    }
    return -1
}

func calculateAverage(slice []int) float64 {
    if len(slice) == 0 {
        return 0
    }
    
    sum := 0
    for _, v := range slice {
        sum += v
    }
    return float64(sum) / float64(len(slice))
}
```

### 1.5 การกรองและแปลงข้อมูล
```go
package main

import "fmt"

func main() {
    numbers := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}

    // กรองเลขคู่
    evenNumbers := filterEven(numbers)
    fmt.Println("Even numbers:", evenNumbers)

    // แปลงเป็นกำลังสอง
    squares := mapSquare(numbers)
    fmt.Println("Squares:", squares)

    // กรองและแปลงในครั้งเดียว (เลขคู่ยกกำลังสอง)
    evenSquares := filterAndMap(numbers)
    fmt.Println("Even squares:", evenSquares)
}

func filterEven(slice []int) []int {
    var result []int
    for _, v := range slice {
        if v%2 == 0 {
            result = append(result, v)
        }
    }
    return result
}

func mapSquare(slice []int) []int {
    result := make([]int, len(slice))
    for i, v := range slice {
        result[i] = v * v
    }
    return result
}

func filterAndMap(slice []int) []int {
    var result []int
    for _, v := range slice {
        if v%2 == 0 {
            result = append(result, v*v)
        }
    }
    return result
}
```

</details>

## เคล็ดลับ
- Slices ใน Go เป็น reference type ที่ชี้ไปยัง underlying array
- ใช้ `make()` เพื่อสร้าง slice ที่มี length และ capacity ที่กำหนด
- `append()` อาจจะสร้าง underlying array ใหม่ถ้า capacity ไม่พอ
- ใช้ `copy()` เพื่อคัดลอกข้อมูลระหว่าง slices
- Slicing syntax: `slice[start:end]` (end ไม่รวม)
- ใช้ `...` เพื่อ expand slice เมื่อส่งเป็น arguments