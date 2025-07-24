# Exercise 1: Basic Error Handling

## วัตถุประสงค์
ฝึกการจัดการ error และการ return error ใน Go

## โจทย์

### 1. Safe Division Function
สร้างฟังก์ชัน `safeDivide(a, b float64) (float64, error)` ที่:
- รับพารามิเตอร์ 2 ตัว (a, b)
- ตรวจสอบว่า b ไม่เป็น 0
- ถ้า b เป็น 0 ให้ return error พร้อมข้อความ "cannot divide by zero"
- ถ้าไม่มีปัญหาให้ return ผลการหารและ nil error

```go
func safeDivide(a, b float64) (float64, error) {
    // เขียนโค้ดที่นี่
}

// ทดสอบ
func main() {
    result, err := safeDivide(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Println("Result:", result) // ควรได้ 5
    }
    
    result, err = safeDivide(10, 0)
    if err != nil {
        fmt.Println("Error:", err) // ควรแสดง error
    } else {
        fmt.Println("Result:", result)
    }
}
```

### 2. String to Integer Converter
สร้างฟังก์ชัน `safeStringToInt(s string) (int, error)` ที่:
- พยายามแปลง string เป็น int
- ถ้าแปลงสำเร็จให้ return ค่าที่แปลงแล้วและ nil error
- ถ้าแปลงไม่สำเร็จให้ return 0 และ error พร้อมข้อความที่เหมาะสม

```go
func safeStringToInt(s string) (int, error) {
    // เขียนโค้ดที่นี่
}

// ทดสอบ
func main() {
    testStrings := []string{"123", "abc", "-45", "0"}
    
    for _, str := range testStrings {
        result, err := safeStringToInt(str)
        if err != nil {
            fmt.Printf("'%s': Error - %v\n", str, err)
        } else {
            fmt.Printf("'%s': %d\n", str, result)
        }
    }
}
```

### 3. User Validation Function
สร้าง struct `User` และฟังก์ชัน `validateUser(user User) error` ที่:
- User struct มี field Name, Email, Age
- ตรวจสอบว่า Name ไม่ว่าง
- ตรวจสอบว่า Email มี '@'
- ตรวจสอบว่า Age มากกว่า 0
- ถ้าผ่านทุกเงื่อนไขให้ return nil
- ถ้าไม่ผ่านให้ return error พร้อมข้อความที่เหมาะสม

```go
type User struct {
    Name  string
    Email string
    Age   int
}

func validateUser(user User) error {
    // เขียนโค้ดที่นี่
}

// ทดสอบ
func main() {
    users := []User{
        {"John", "john@example.com", 25},
        {"", "jane@example.com", 30},
        {"Bob", "invalid-email", 35},
        {"Alice", "alice@example.com", -5},
    }
    
    for i, user := range users {
        err := validateUser(user)
        if err != nil {
            fmt.Printf("User %d: Error - %v\n", i+1, err)
        } else {
            fmt.Printf("User %d: Valid\n", i+1)
        }
    }
}
```

### 4. File Processing Function
สร้างฟังก์ชัน `processFile(filename string) error` ที่:
- จำลองการเปิดไฟล์ (ถ้า filename ว่างให้ return error)
- จำลองการอ่านไฟล์ (ถ้า filename เป็น "nonexistent.txt" ให้ return error)
- จำลองการประมวลผล (ถ้า filename เป็น "corrupt.txt" ให้ return error)
- ใช้ defer เพื่อ cleanup
- ถ้าทุกอย่างสำเร็จให้ return nil

```go
func processFile(filename string) error {
    // เขียนโค้ดที่นี่
}

// ทดสอบ
func main() {
    files := []string{"data.txt", "", "nonexistent.txt", "corrupt.txt"}
    
    for _, file := range files {
        err := processFile(file)
        if err != nil {
            fmt.Printf("File '%s': Error - %v\n", file, err)
        } else {
            fmt.Printf("File '%s': Processed successfully\n", file)
        }
    }
}
```

## คำใบ้
1. ใช้ `errors.New("message")` หรือ `fmt.Errorf("format", args...)` เพื่อสร้าง error
2. ใช้ `strconv.Atoi()` เพื่อแปลง string เป็น int
3. ใช้ `strings.Contains()` เพื่อตรวจสอบว่า string มีตัวอักษรที่ต้องการ
4. ใช้ `defer` เพื่อ cleanup resources
5. ตรวจสอบ error ทุกครั้งที่เรียกฟังก์ชันที่อาจ return error

## เฉลย

<details>
<summary>คลิกเพื่อดูเฉลย</summary>

```go
package main

import (
    "errors"
    "fmt"
    "strconv"
    "strings"
)

// 1. Safe Division Function
func safeDivide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("cannot divide by zero")
    }
    return a / b, nil
}

// 2. String to Integer Converter
func safeStringToInt(s string) (int, error) {
    result, err := strconv.Atoi(s)
    if err != nil {
        return 0, fmt.Errorf("cannot convert '%s' to integer: %w", s, err)
    }
    return result, nil
}

// 3. User Validation Function
type User struct {
    Name  string
    Email string
    Age   int
}

func validateUser(user User) error {
    if user.Name == "" {
        return errors.New("name cannot be empty")
    }
    
    if !strings.Contains(user.Email, "@") {
        return errors.New("invalid email format")
    }
    
    if user.Age <= 0 {
        return errors.New("age must be greater than 0")
    }
    
    return nil
}

// 4. File Processing Function
func processFile(filename string) error {
    if filename == "" {
        return errors.New("filename cannot be empty")
    }
    
    fmt.Printf("Opening file: %s\n", filename)
    
    defer func() {
        fmt.Printf("Closing file: %s\n", filename)
    }()
    
    if filename == "nonexistent.txt" {
        return errors.New("file not found")
    }
    
    fmt.Printf("Reading file: %s\n", filename)
    
    if filename == "corrupt.txt" {
        return errors.New("file is corrupted")
    }
    
    fmt.Printf("Processing file: %s\n", filename)
    
    return nil
}
```

</details>