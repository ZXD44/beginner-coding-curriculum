# Golang Error Handling and Debugging

## Error Handling ใน Go

Go มีแนวทางการจัดการ error ที่แตกต่างจากภาษาอื่นๆ โดยไม่ใช้ try/catch แต่ใช้การ return error เป็นค่าที่สอง

### พื้นฐาน Error Handling

```go
package main

import (
    "errors"
    "fmt"
)

func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("cannot divide by zero")
    }
    return a / b, nil
}

func main() {
    result, err := divide(10, 0)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Println("Result:", result)
}
```
## ประเภทของ Errors

### 1. Simple Errors

```go
import "errors"

func validateAge(age int) error {
    if age < 0 {
        return errors.New("age cannot be negative")
    }
    if age > 150 {
        return errors.New("age cannot be greater than 150")
    }
    return nil
}

func main() {
    err := validateAge(-5)
    if err != nil {
        fmt.Println("Validation error:", err)
    }
}
```
### 2. Formatted Errors

```go
import "fmt"

func processUser(name string, age int) error {
    if name == "" {
        return fmt.Errorf("user name is required")
    }
    if age < 18 {
        return fmt.Errorf("user %s is too young: %d", name, age)
    }
    return nil
}
```
### 3. Custom Error Types

```go
type ValidationError struct {
    Field   string
    Message string
}

func (e ValidationError) Error() string {
    return fmt.Sprintf("validation error in field '%s': %s", e.Field, e.Message)
}

func validateEmail(email string) error {
    if email == "" {
        return ValidationError{
            Field:   "email",
            Message: "email is required",
        }
    }
    if !strings.Contains(email, "@") {
        return ValidationError{
            Field:   "email",
            Message: "invalid email format",
        }
    }
    return nil
}
```
## Error Wrapping (Go 1.13+)

### การ Wrap Errors

```go
import (
    "fmt"
    "os"
)

func readConfig(filename string) ([]byte, error) {
    data, err := os.ReadFile(filename)
    if err != nil {
        return nil, fmt.Errorf("failed to read config file %s: %w", filename, err)
    }
    return data, nil
}

func main() {
    _, err := readConfig("config.txt")
    if err != nil {
        fmt.Println("Error:", err)
        
        // ตรวจสอบ underlying error
        if errors.Is(err, os.ErrNotExist) {
            fmt.Println("Config file does not exist")
        }
    }
}
```
### การใช้ errors.Is และ errors.As

```go
import (
    "errors"
    "fmt"
    "os"
)

func handleError(err error) {
    // ตรวจสอบว่าเป็น error ประเภทใด
    if errors.Is(err, os.ErrNotExist) {
        fmt.Println("File not found")
        return
    }
    
    // ดึง error ประเภทเฉพาะออกมา
    var pathErr *os.PathError
    if errors.As(err, &pathErr) {
        fmt.Printf("Path error: %s\n", pathErr.Path)
        return
    }
    
    fmt.Println("Unknown error:", err)
}
```
## Panic และ Recover

### การใช้ Panic

```go
func mustConnect(url string) {
    if url == "" {
        panic("URL cannot be empty")
    }
    // เชื่อมต่อ...
}

func main() {
    defer func() {
        if r := recover(); r != nil {
            fmt.Println("Recovered from panic:", r)
        }
    }()
    
    mustConnect("") // จะเกิด panic
    fmt.Println("This won't be printed")
}
```
### การใช้ Recover อย่างปลอดภัย

```go
func safeOperation() (result string, err error) {
    defer func() {
        if r := recover(); r != nil {
            err = fmt.Errorf("panic occurred: %v", r)
        }
    }()
    
    // โค้ดที่อาจเกิด panic
    riskyOperation()
    return "success", nil
}

func riskyOperation() {
    panic("something went wrong")
}
```
## เทคนิคการ Debug

### 1. Print Debugging

```go
func calculateTotal(items []Item) float64 {
    fmt.Printf("Input items: %+v\n", items) // Debug: ดูข้อมูลที่เข้ามา
    
    total := 0.0
    for i, item := range items {
        fmt.Printf("Processing item %d: %+v\n", i, item) // Debug: ดูแต่ละ item
        total += item.Price
        fmt.Printf("Current total: %.2f\n", total) // Debug: ดู total ปัจจุบัน
    }
    
    fmt.Printf("Final total: %.2f\n", total) // Debug: ดูผลลัพธ์สุดท้าย
    return total
}
```
### 2. Log Package

```go
import (
    "log"
    "os"
)

func init() {
    // ตั้งค่า log format
    log.SetFlags(log.LstdFlags | log.Lshortfile)
}

func processData(data string) error {
    log.Println("Starting data processing")
    log.Printf("Data received: %s", data)
    
    if data == "" {
        log.Println("ERROR: Empty data received")
        return errors.New("data cannot be empty")
    }
    
    log.Println("Data processing completed successfully")
    return nil
}
```
### 3. Structured Logging

```go
import (
    "encoding/json"
    "log"
    "time"
)

type LogEntry struct {
    Timestamp time.Time `json:"timestamp"`
    Level     string    `json:"level"`
    Message   string    `json:"message"`
    Context   map[string]interface{} `json:"context,omitempty"`
}

func logError(message string, context map[string]interface{}) {
    entry := LogEntry{
        Timestamp: time.Now(),
        Level:     "ERROR",
        Message:   message,
        Context:   context,
    }
    
    jsonData, _ := json.Marshal(entry)
    log.Println(string(jsonData))
}

func main() {
    logError("Database connection failed", map[string]interface{}{
        "host": "localhost",
        "port": 5432,
        "user": "admin",
    })
}
```
## การใช้ Debugger

### Delve Debugger

```bash
# ติดตั้ง delve
go install github.com/go-delve/delve/cmd/dlv@latest

# รัน debugger
dlv debug main.go

# คำสั่งใน delve:
# b main.main - ตั้ง breakpoint
# c - continue
# n - next line
# s - step into
# p variable - print variable
# q - quit
```
### การใช้ในโค้ด

```go
import "runtime"

func debugInfo() {
    // ดูข้อมูล goroutine
    fmt.Printf("Number of goroutines: %d\n", runtime.NumGoroutine())
    
    // ดูข้อมูล memory
    var m runtime.MemStats
    runtime.ReadMemStats(&m)
    fmt.Printf("Memory usage: %d KB\n", m.Alloc/1024)
}

func printStackTrace() {
    // แสดง stack trace
    buf := make([]byte, 1024)
    n := runtime.Stack(buf, false)
    fmt.Printf("Stack trace:\n%s", buf[:n])
}
```
## Error Handling Patterns

### 1. Early Return Pattern

```go
func processUser(user User) error {
    if user.Name == "" {
        return errors.New("user name is required")
    }
    
    if user.Email == "" {
        return errors.New("user email is required")
    }
    
    if user.Age < 0 {
        return errors.New("user age cannot be negative")
    }
    
    // ประมวลผล user
    return nil
}
```
### 2. Error Aggregation

```go
type MultiError struct {
    Errors []error
}

func (m MultiError) Error() string {
    var messages []string
    for _, err := range m.Errors {
        messages = append(messages, err.Error())
    }
    return strings.Join(messages, "; ")
}

func validateUser(user User) error {
    var errors []error
    
    if user.Name == "" {
        errors = append(errors, fmt.Errorf("name is required"))
    }
    
    if user.Email == "" {
        errors = append(errors, fmt.Errorf("email is required"))
    }
    
    if len(errors) > 0 {
        return MultiError{Errors: errors}
    }
    
    return nil
}
```
### 3. Retry Pattern

```go
import "time"

func retryOperation(operation func() error, maxRetries int) error {
    var lastErr error
    
    for i := 0; i < maxRetries; i++ {
        err := operation()
        if err == nil {
            return nil // สำเร็จ
        }
        
        lastErr = err
        log.Printf("Attempt %d failed: %v", i+1, err)
        
        if i < maxRetries-1 {
            time.Sleep(time.Second * time.Duration(i+1)) // exponential backoff
        }
    }
    
    return fmt.Errorf("operation failed after %d attempts: %w", maxRetries, lastErr)
}

func main() {
    err := retryOperation(func() error {
        // โอเปอเรชันที่อาจล้มเหลว
        return connectToDatabase()
    }, 3)
    
    if err != nil {
        log.Fatal("Failed to connect:", err)
    }
}
```
## ข้อผิดพลาดที่พบบ่อย

### 1. ไม่ตรวจสอบ Error

```go
// ผิด - ไม่ตรวจสอบ error
result, _ := divide(10, 0)
fmt.Println(result)

// ถูก - ตรวจสอบ error
result, err := divide(10, 0)
if err != nil {
    log.Fatal("Division error:", err)
}
fmt.Println(result)
```
### 2. Nil Pointer Dereference

```go
// ผิด - ไม่ตรวจสอบ nil
var user *User
fmt.Println(user.Name) // panic!

// ถูก - ตรวจสอบ nil
var user *User
if user != nil {
    fmt.Println(user.Name)
} else {
    fmt.Println("User is nil")
}
```
### 3. Index Out of Range

```go
// ผิด - ไม่ตรวจสอบขอบเขต
arr := []int{1, 2, 3}
fmt.Println(arr[10]) // panic!

// ถูก - ตรวจสอบขอบเขต
arr := []int{1, 2, 3}
index := 10
if index < len(arr) {
    fmt.Println(arr[index])
} else {
    fmt.Println("Index out of range")
}
```
### 4. Race Conditions

```go
import "sync"

// ผิด - race condition
var counter int

func increment() {
    counter++ // ไม่ปลอดภัยใน concurrent environment
}

// ถูก - ใช้ mutex
var (
    counter int
    mutex   sync.Mutex
)

func increment() {
    mutex.Lock()
    defer mutex.Unlock()
    counter++
}
```
## Testing และ Error Handling

### Unit Testing กับ Errors

```go
import "testing"

func TestDivide(t *testing.T) {
    tests := []struct {
        name    string
        a, b    float64
        want    float64
        wantErr bool
    }{
        {"normal division", 10, 2, 5, false},
        {"division by zero", 10, 0, 0, true},
        {"negative numbers", -10, 2, -5, false},
    }
    
    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got, err := divide(tt.a, tt.b)
            if (err != nil) != tt.wantErr {
                t.Errorf("divide() error = %v, wantErr %v", err, tt.wantErr)
                return
            }
            if got != tt.want {
                t.Errorf("divide() = %v, want %v", got, tt.want)
            }
        })
    }
}
```
## Best Practices

### 1. Error Messages ที่ชัดเจน

```go
// ไม่ดี
return errors.New("error")

// ดี
return fmt.Errorf("failed to connect to database at %s:%d: %w", host, port, err)
```
### 2. การใช้ Context สำหรับ Cancellation

```go
import "context"

func processWithTimeout(ctx context.Context, data string) error {
    select {
    case <-ctx.Done():
        return ctx.Err() // context cancelled or timeout
    default:
        // ประมวลผลข้อมูล
        return processData(data)
    }
}

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
    defer cancel()
    
    err := processWithTimeout(ctx, "some data")
    if err != nil {
        if errors.Is(err, context.DeadlineExceeded) {
            fmt.Println("Operation timed out")
        } else {
            fmt.Println("Operation failed:", err)
        }
    }
}
```
### 3. Graceful Shutdown

```go
import (
    "os"
    "os/signal"
    "syscall"
)

func main() {
    // สร้าง channel สำหรับรับ signal
    sigChan := make(chan os.Signal, 1)
    signal.Notify(sigChan, syscall.SIGINT, syscall.SIGTERM)
    
    // รัน server ใน goroutine
    go func() {
        if err := startServer(); err != nil {
            log.Fatal("Server failed:", err)
        }
    }()
    
    // รอ signal
    <-sigChan
    log.Println("Shutting down gracefully...")
    
    // ทำความสะอาด
    cleanup()
}
```
## สรุป

Error handling ใน Go มีหลักการสำคัญ:

1. **Error เป็น value** - ตรวจสอบและจัดการอย่างชัดเจน
2. **ไม่ใช้ exceptions** - ใช้ return error แทน
3. **Fail fast** - ตรวจสอบ error ทันทีที่เกิดขึ้น
4. **Error wrapping** - เพิ่มข้อมูล context ให้ error
5. **Panic เฉพาะกรณีฉุกเฉิน** - ใช้เมื่อโปรแกรมไม่สามารถทำงานต่อได้
6. **Testing errors** - เขียน test สำหรับ error cases
7. **Structured logging** - log error อย่างมีระบบ