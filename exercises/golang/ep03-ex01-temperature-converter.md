# Episode 3 - Exercise 1: แปลงอุณหภูมิ (Golang)

ฝึกคำนวณและแสดงผลแบบ Input → Process → Output

## โจทย์

กำหนด `celsius := 30.0` แล้วแปลงเป็นฟาเรนไฮต์ด้วยสูตร `(celsius * 9 / 5) + 32`

## ตัวอย่างคำตอบ

```go
package main
import "fmt"

func main() {
    celsius := 30.0
    fahrenheit := (celsius * 9 / 5) + 32
    fmt.Println("Fahrenheit:", fahrenheit) // 86
}
```
