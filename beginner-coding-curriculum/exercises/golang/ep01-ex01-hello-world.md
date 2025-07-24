# Exercise 1.1 - Hello World (Golang)

## Exercise Information
- **ID**: ep01-ex01
- **Episode**: 1
- **Title**: Hello World - สวัสดีชาวโลก
- **Difficulty**: easy
- **Estimated Time**: 15 minutes

## Description
สร้างโปรแกรม Golang แรกของคุณที่แสดงข้อความ "Hello, World!" ออกมาทางหน้าจอ

## Instructions
1. เปิดไฟล์ Golang ใหม่ (.go)
2. เขียน package declaration และ import fmt
3. สร้างฟังก์ชัน main()
4. ใช้ `fmt.Println()` เพื่อแสดงข้อความ "Hello, World!"
5. รันโปรแกรมและดูผลลัพธ์

## Starter Code
```go
package main

import "fmt"

// เขียนโค้ดของคุณที่นี่
// Write your code here

func main() {
    
}
```

## Expected Output
```
Hello, World!
```

## Hints
- ใช้ `fmt.Println()` เพื่อแสดงข้อความ
- อย่าลืมใส่เครื่องหมายคำพูด ("") รอบข้อความ
- โค้ดต้องอยู่ในฟังก์ชัน main()

## Solution
```go
// คำตอบ - Solution
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}
```

## Explanation
- `package main` บอกว่านี่คือโปรแกรมหลัก
- `import "fmt"` นำเข้า package สำหรับการแสดงผล
- `func main()` คือจุดเริ่มต้นของโปรแกรม
- `fmt.Println()` ใช้แสดงข้อความและขึ้นบรรทัดใหม่

## Test Cases
```go
// Test cases to verify the solution
// ควรแสดงข้อความ "Hello, World!" เท่านั้น
```

## Related Concepts
- Package declaration
- Import statements
- Main function
- fmt.Println()

## Next Steps
ลองเปลี่ยนข้อความเป็นภาษาไทย หรือข้อความอื่นๆ ที่คุณชอบ