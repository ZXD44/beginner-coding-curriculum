# Golang Answer Format - รูปแบบคำตอบ Golang

## รูปแบบการส่งคำตอบ

### 1. ไฟล์คำตอบ
- **ชื่อไฟล์**: `ep[episode]_ex[number]_answer.go`
- **ตัวอย่าง**: `ep01_ex01_answer.go`

### 2. โครงสร้างไฟล์คำตอบ
```go
// ============================================
// Exercise: [ชื่อโจทย์]
// Episode: [หมายเลข Episode]
// Student: [ชื่อผู้เรียน] (ถ้าต้องการ)
// Date: [วันที่ทำ]
// ============================================

package main

import "fmt"

// คำตอบของคุณ - Your Answer
func main() {
    [โค้ดคำตอบที่นี่]
    
    // ทดสอบการทำงาน - Test your code
    fmt.Println("Testing...")
    [โค้ดทดสอบ]
}
```

### 3. ตัวอย่างไฟล์คำตอบ
```go
// ============================================
// Exercise: Hello World
// Episode: 1
// Student: นักเรียน A
// Date: 2025-01-21
// ============================================

package main

import "fmt"

// คำตอบของคุณ - Your Answer
func main() {
    fmt.Println("Hello, World!")
    fmt.Println("สวัสดีชาวโลก!")
    
    // ทดสอบการทำงาน - Test your code
    fmt.Println("Testing...")
    // โค้ดจะแสดงข้อความทักทายออกมา
}
```

## การตรวจสอบคำตอบ

### 1. การรันโค้ด
```bash
# รันไฟล์ Go โดยตรง
go run ep01_ex01_answer.go

# หรือ compile แล้วรัน
go build ep01_ex01_answer.go
./ep01_ex01_answer
```

### 2. การตรวจสอบผลลัพธ์
- ตรวจสอบว่าผลลัพธ์ตรงกับที่โจทย์กำหนด
- ตรวจสอบว่าไม่มี compilation error
- ตรวจสอบรูปแบบการเขียนโค้ด (Go conventions)

### 3. เกณฑ์การให้คะแนน
- **ถูกต้อง 100%**: โค้ดทำงานได้ ผลลัพธ์ถูกต้อง
- **ถูกต้อง 80%**: โค้ดทำงานได้ แต่ผลลัพธ์ไม่สมบูรณ์
- **ถูกต้อง 60%**: โค้ดมีข้อผิดพลาดเล็กน้อย
- **ถูกต้อง 40%**: โค้ดมีแนวคิดถูก แต่ไม่ทำงาน
- **ถูกต้อง 0%**: โค้ดผิดหรือไม่ส่ง

## ข้อผิดพลาดที่พบบ่อย

### 1. Package และ Import Errors
```go
// ผิด - Missing package declaration
import "fmt"

// ถูก - Must have package declaration
package main
import "fmt"
```

### 2. Function Errors
```go
// ผิด - Code outside function
package main
import "fmt"
fmt.Println("Hello")

// ถูก - Code inside main function
package main
import "fmt"

func main() {
    fmt.Println("Hello")
}
```

### 3. Variable Declaration Errors
```go
// ผิด - Using undefined variable
fmt.Println(name)

// ถูก - Declare variable first
name := "John"
fmt.Println(name)
```

## คำแนะนำการเขียนโค้ด

### 1. Code Style (Go Conventions)
- ใช้ tabs สำหรับ indentation
- ใช้ camelCase สำหรับชื่อตัวแปร
- ใช้ PascalCase สำหรับ exported functions
- ใช้ gofmt เพื่อจัดรูปแบบโค้ด

### 2. Best Practices
- ตั้งชื่อตัวแปรให้สั้นและมีความหมาย
- เขียน comment สำหรับ exported functions
- จัดการ error อย่างเหมาะสม
- ใช้ go vet เพื่อตรวจสอบโค้ด

### 3. Common Functions และ Syntax
```go
// แสดงผลลัพธ์
fmt.Println("message")
fmt.Printf("Number: %d\n", 42)

// ตัวแปรพื้นฐาน
var number int = 42
text := "Hello"
isTrue := true

// รับ input
var input string
fmt.Scanln(&input)

// การแปลงชนิดข้อมูล
import "strconv"
num, err := strconv.Atoi("123")
```

## การใช้งาน Go Modules

### 1. สร้าง Go Module
```bash
# สร้าง module ใหม่
go mod init exercise

# ติดตั้ง dependencies
go get [package-name]
```

### 2. การจัดการ Dependencies
```bash
# อัพเดท dependencies
go mod tidy

# ดู dependencies
go list -m all
```

## Go Tools ที่มีประโยชน์

### 1. Code Formatting
```bash
# จัดรูปแบบโค้ด
gofmt -w *.go

# หรือใช้ goimports
goimports -w *.go
```

### 2. Code Analysis
```bash
# ตรวจสอบโค้ด
go vet

# รัน tests
go test

# ตรวจสอบ race conditions
go run -race main.go
```

### 3. Performance
```bash
# Build สำหรับ production
go build -ldflags="-s -w" main.go

# ดู assembly code
go tool compile -S main.go
```