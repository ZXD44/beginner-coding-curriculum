# แบบฝึกหัดที่ 2: ฟังก์ชันขั้นสูง

## โจทย์ที่ 1: Function Types และ Higher-Order Functions

สร้าง function type ชื่อ `MathOperation` และฟังก์ชัน `applyOperation` ที่รับตัวเลข 2 ตัวและ operation function

**ตัวอย่างการใช้งาน:**
```go
func add(a, b int) int { return a + b }
func multiply(a, b int) int { return a * b }

result1 := applyOperation(10, 5, add)
result2 := applyOperation(10, 5, multiply)
fmt.Println(result1) // 15
fmt.Println(result2) // 50
```

**คำใบ้:**
- ประกาศ function type
- ใช้ function เป็น parameter

<details>
<summary>เฉลย</summary>

```go
package main

import "fmt"

// ประกาศ function type
type MathOperation func(int, int) int

func applyOperation(a, b int, operation MathOperation) int {
    return operation(a, b)
}

func add(a, b int) int {
    return a + b
}

func multiply(a, b int) int {
    return a * b
}

func subtract(a, b int) int {
    return a - b
}

func main() {
    fmt.Println(applyOperation(10, 5, add))      // 15
    fmt.Println(applyOperation(10, 5, multiply)) // 50
    fmt.Println(applyOperation(10, 5, subtract)) // 5
}
```
</details>

---

## โจทย์ที่ 2: Closure

สร้างฟังก์ชันชื่อ `createCounter` ที่ส่งกลับฟังก์ชันที่สามารถนับเลขได้ โดยเริ่มจากค่าที่กำหนด

**ตัวอย่างการใช้งาน:**
```go
counter1 := createCounter(0)
counter2 := createCounter(10)

fmt.Println(counter1()) // 1
fmt.Println(counter1()) // 2
fmt.Println(counter2()) // 11
fmt.Println(counter1()) // 3
```

**คำใบ้:**
- ส่งกลับ anonymous function
- ใช้ closure เพื่อเก็บ state

<details>
<summary>เฉลย</summary>

```go
func createCounter(start int) func() int {
    count := start
    return func() int {
        count++
        return count
    }
}
```
</details>

---

## โจทย์ที่ 3: Methods และ Structs

สร้าง struct ชื่อ `BankAccount` พร้อม methods สำหรับฝาก ถอน และตรวจสอบยอดเงิน

**ตัวอย่างการใช้งาน:**
```go
account := NewBankAccount("สมชาย", 1000)
account.Deposit(500)
account.Withdraw(200)
fmt.Printf("ยอดเงิน: %.2f บาท\n", account.GetBalance()) // ยอดเงิน: 1300.00 บาท
```

**คำใบ้:**
- ใช้ pointer receiver สำหรับ methods ที่แก้ไขค่า
- สร้าง constructor function

<details>
<summary>เฉลย</summary>

```go
package main

import (
    "fmt"
    "errors"
)

type BankAccount struct {
    owner   string
    balance float64
}

// Constructor
func NewBankAccount(owner string, initialBalance float64) *BankAccount {
    return &BankAccount{
        owner:   owner,
        balance: initialBalance,
    }
}

// Method สำหรับฝากเงิน
func (b *BankAccount) Deposit(amount float64) error {
    if amount <= 0 {
        return errors.New("จำนวนเงินต้องมากกว่า 0")
    }
    b.balance += amount
    return nil
}

// Method สำหรับถอนเงิน
func (b *BankAccount) Withdraw(amount float64) error {
    if amount <= 0 {
        return errors.New("จำนวนเงินต้องมากกว่า 0")
    }
    if amount > b.balance {
        return errors.New("เงินไม่พอ")
    }
    b.balance -= amount
    return nil
}

// Method สำหรับตรวจสอบยอดเงิน
func (b *BankAccount) GetBalance() float64 {
    return b.balance
}

// Method สำหรับดูข้อมูลเจ้าของ
func (b *BankAccount) GetOwner() string {
    return b.owner
}

func main() {
    account := NewBankAccount("สมชาย", 1000)
    
    account.Deposit(500)
    account.Withdraw(200)
    
    fmt.Printf("เจ้าของบัญชี: %s\n", account.GetOwner())
    fmt.Printf("ยอดเงิน: %.2f บาท\n", account.GetBalance())
}
```
</details>

---

## โจทย์ที่ 4: Interface

สร้าง interface ชื่อ `Shape` และ structs ที่ implement interface นี้

**ตัวอย่างการใช้งาน:**
```go
shapes := []Shape{
    &Rectangle{width: 5, height: 3},
    &Circle{radius: 4},
}

for _, shape := range shapes {
    fmt.Printf("พื้นที่: %.2f\n", shape.Area())
}
```

**คำใบ้:**
- ประกาศ interface ที่มี method `Area()`
- สร้าง Rectangle และ Circle structs

<details>
<summary>เฉลย</summary>

```go
package main

import (
    "fmt"
    "math"
)

// Interface
type Shape interface {
    Area() float64
    Perimeter() float64
}

// Rectangle struct
type Rectangle struct {
    width, height float64
}

func (r *Rectangle) Area() float64 {
    return r.width * r.height
}

func (r *Rectangle) Perimeter() float64 {
    return 2 * (r.width + r.height)
}

// Circle struct
type Circle struct {
    radius float64
}

func (c *Circle) Area() float64 {
    return math.Pi * c.radius * c.radius
}

func (c *Circle) Perimeter() float64 {
    return 2 * math.Pi * c.radius
}

// ฟังก์ชันที่รับ interface
func printShapeInfo(s Shape) {
    fmt.Printf("พื้นที่: %.2f, เส้นรอบรูป: %.2f\n", s.Area(), s.Perimeter())
}

func main() {
    shapes := []Shape{
        &Rectangle{width: 5, height: 3},
        &Circle{radius: 4},
    }
    
    for i, shape := range shapes {
        fmt.Printf("รูปที่ %d - ", i+1)
        printShapeInfo(shape)
    }
}
```
</details>

---

## โจทย์ที่ 5: Error Handling

สร้างฟังก์ชันชื่อ `safeDivide` ที่หารเลขและจัดการ error อย่างเหมาะสม

**ตัวอย่างการใช้งาน:**
```go
result, err := safeDivide(10, 2)
if err != nil {
    fmt.Println("Error:", err)
} else {
    fmt.Printf("ผลลัพธ์: %.2f\n", result)
}
```

**คำใบ้:**
- ส่งกลับ error เมื่อหารด้วย 0
- ใช้ `errors.New()` หรือ `fmt.Errorf()`

<details>
<summary>เฉลย</summary>

```go
package main

import (
    "errors"
    "fmt"
)

func safeDivide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("ไม่สามารถหารด้วย 0 ได้")
    }
    return a / b, nil
}

// Custom error type
type DivisionError struct {
    dividend float64
    divisor  float64
}

func (e *DivisionError) Error() string {
    return fmt.Sprintf("ไม่สามารถหาร %.2f ด้วย %.2f ได้", e.dividend, e.divisor)
}

func safeDivideCustomError(a, b float64) (float64, error) {
    if b == 0 {
        return 0, &DivisionError{dividend: a, divisor: b}
    }
    return a / b, nil
}

func main() {
    // ทดสอบกรณีปกติ
    result, err := safeDivide(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("10 ÷ 2 = %.2f\n", result)
    }
    
    // ทดสอบกรณี error
    result, err = safeDivide(10, 0)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("ผลลัพธ์: %.2f\n", result)
    }
    
    // ทดสอบ custom error
    result, err = safeDivideCustomError(15, 0)
    if err != nil {
        fmt.Println("Custom Error:", err)
    }
}
```
</details>

---

## โจทย์ที่ 6: Defer และ Panic/Recover

สร้างฟังก์ชันที่ใช้ defer, panic และ recover

**ตัวอย่างการใช้งาน:**
```go
result := safeFunction()
fmt.Println("ผลลัพธ์:", result)
```

**คำใบ้:**
- ใช้ defer เพื่อ cleanup
- ใช้ recover เพื่อจัดการ panic

<details>
<summary>เฉลย</summary>

```go
package main

import "fmt"

func riskyFunction(x int) int {
    defer fmt.Println("ทำความสะอาดใน riskyFunction")
    
    if x < 0 {
        panic("ค่าต้องไม่เป็นลบ")
    }
    
    return x * x
}

func safeFunction() (result int) {
    defer func() {
        if r := recover(); r != nil {
            fmt.Printf("กู้คืนจาก panic: %v\n", r)
            result = -1 // ค่า default เมื่อเกิด panic
        }
    }()
    
    defer fmt.Println("ทำความสะอาดใน safeFunction")
    
    result = riskyFunction(-5) // จะเกิด panic
    return result
}

// ตัวอย่างการใช้ defer กับ file operations
func processFile(filename string) error {
    fmt.Printf("เปิดไฟล์: %s\n", filename)
    
    // จำลองการเปิดไฟล์
    defer func() {
        fmt.Printf("ปิดไฟล์: %s\n", filename)
    }()
    
    // จำลองการประมวลผล
    fmt.Printf("ประมวลผลไฟล์: %s\n", filename)
    
    return nil
}

func main() {
    fmt.Println("=== ทดสอบ Panic/Recover ===")
    result := safeFunction()
    fmt.Printf("ผลลัพธ์: %d\n", result)
    
    fmt.Println("\n=== ทดสอบ Defer ===")
    processFile("data.txt")
    
    fmt.Println("\n=== Multiple Defer (LIFO) ===")
    func() {
        defer fmt.Println("1")
        defer fmt.Println("2")
        defer fmt.Println("3")
        fmt.Println("ฟังก์ชันทำงาน")
    }()
}
```
</details>

---

## โจทย์ที่ 7: Anonymous Functions

สร้างและใช้งาน anonymous functions ในรูปแบบต่างๆ

**ตัวอย่างการใช้งาน:**
```go
// ใช้ anonymous function ทันที
result := func(a, b int) int {
    return a + b
}(5, 3)

fmt.Println(result) // 8
```

**คำใบ้:**
- สร้าง anonymous function และเรียกใช้ทันที
- เก็บ anonymous function ใน variable

<details>
<summary>เฉลย</summary>

```go
package main

import (
    "fmt"
    "sort"
)

func main() {
    fmt.Println("=== Anonymous Function ทันที ===")
    result := func(a, b int) int {
        return a * b
    }(5, 3)
    fmt.Printf("5 × 3 = %d\n", result)
    
    fmt.Println("\n=== เก็บใน Variable ===")
    multiply := func(a, b int) int {
        return a * b
    }
    fmt.Printf("4 × 6 = %d\n", multiply(4, 6))
    
    fmt.Println("\n=== ใช้กับ Slice Operations ===")
    numbers := []int{5, 2, 8, 1, 9, 3}
    fmt.Printf("ก่อนเรียง: %v\n", numbers)
    
    // ใช้ anonymous function กับ sort
    sort.Slice(numbers, func(i, j int) bool {
        return numbers[i] < numbers[j]
    })
    fmt.Printf("หลังเรียง: %v\n", numbers)
    
    fmt.Println("\n=== Filter Function ===")
    filter := func(slice []int, predicate func(int) bool) []int {
        var result []int
        for _, v := range slice {
            if predicate(v) {
                result = append(result, v)
            }
        }
        return result
    }
    
    evens := filter(numbers, func(n int) bool {
        return n%2 == 0
    })
    fmt.Printf("เลขคู่: %v\n", evens)
    
    fmt.Println("\n=== Map Function ===")
    mapFunc := func(slice []int, transform func(int) int) []int {
        var result []int
        for _, v := range slice {
            result = append(result, transform(v))
        }
        return result
    }
    
    doubled := mapFunc(numbers, func(n int) int {
        return n * 2
    })
    fmt.Printf("คูณ 2: %v\n", doubled)
}
```
</details>

---

## โจทย์ที่ 8: Goroutines และ Channels (พื้นฐาน)

สร้างฟังก์ชันที่ใช้ goroutines และ channels

**ตัวอย่างการใช้งาน:**
```go
result := calculateConcurrently([]int{1, 2, 3, 4, 5})
fmt.Println("ผลรวม:", result)
```

**คำใบ้:**
- ใช้ `go` keyword สำหรับ goroutine
- ใช้ channel เพื่อส่งข้อมูลระหว่าง goroutines

<details>
<summary>เฉลย</summary>

```go
package main

import (
    "fmt"
    "time"
)

// ฟังก์ชันที่ทำงานช้า
func slowSquare(n int, result chan<- int) {
    time.Sleep(time.Millisecond * 100) // จำลองงานที่ช้า
    result <- n * n
}

func calculateConcurrently(numbers []int) int {
    results := make(chan int, len(numbers))
    
    // เริ่ม goroutines
    for _, num := range numbers {
        go slowSquare(num, results)
    }
    
    // รวบรวมผลลัพธ์
    sum := 0
    for i := 0; i < len(numbers); i++ {
        sum += <-results
    }
    
    close(results)
    return sum
}

// Worker pool pattern
func workerPool() {
    jobs := make(chan int, 100)
    results := make(chan int, 100)
    
    // สร้าง workers
    for w := 1; w <= 3; w++ {
        go worker(w, jobs, results)
    }
    
    // ส่งงาน
    for j := 1; j <= 5; j++ {
        jobs <- j
    }
    close(jobs)
    
    // รับผลลัพธ์
    for a := 1; a <= 5; a++ {
        <-results
    }
}

func worker(id int, jobs <-chan int, results chan<- int) {
    for j := range jobs {
        fmt.Printf("Worker %d เริ่มงาน %d\n", id, j)
        time.Sleep(time.Second)
        fmt.Printf("Worker %d เสร็จงาน %d\n", id, j)
        results <- j * 2
    }
}

func main() {
    fmt.Println("=== Concurrent Calculation ===")
    start := time.Now()
    result := calculateConcurrently([]int{1, 2, 3, 4, 5})
    duration := time.Since(start)
    
    fmt.Printf("ผลรวมของกำลังสอง: %d\n", result)
    fmt.Printf("เวลาที่ใช้: %v\n", duration)
    
    fmt.Println("\n=== Worker Pool ===")
    workerPool()
}
```
</details>

---

## โจทย์ที่ 9: Generic Functions (Go 1.18+)

สร้างฟังก์ชัน generic ที่ทำงานได้กับหลาย types

**ตัวอย่างการใช้งาน:**
```go
fmt.Println(Max(10, 5))      // 10
fmt.Println(Max(3.14, 2.71)) // 3.14
fmt.Println(Max("hello", "world")) // "world"
```

**คำใบ้:**
- ใช้ type parameters
- ใช้ constraints

<details>
<summary>เฉลย</summary>

```go
package main

import (
    "fmt"
    "golang.org/x/exp/constraints"
)

// Generic function สำหรับหาค่าสูงสุด
func Max[T constraints.Ordered](a, b T) T {
    if a > b {
        return a
    }
    return b
}

// Generic function สำหรับ slice operations
func Map[T, U any](slice []T, fn func(T) U) []U {
    result := make([]U, len(slice))
    for i, v := range slice {
        result[i] = fn(v)
    }
    return result
}

func Filter[T any](slice []T, predicate func(T) bool) []T {
    var result []T
    for _, v := range slice {
        if predicate(v) {
            result = append(result, v)
        }
    }
    return result
}

// Generic Stack
type Stack[T any] struct {
    items []T
}

func (s *Stack[T]) Push(item T) {
    s.items = append(s.items, item)
}

func (s *Stack[T]) Pop() (T, bool) {
    if len(s.items) == 0 {
        var zero T
        return zero, false
    }
    
    index := len(s.items) - 1
    item := s.items[index]
    s.items = s.items[:index]
    return item, true
}

func (s *Stack[T]) IsEmpty() bool {
    return len(s.items) == 0
}

func main() {
    fmt.Println("=== Generic Max Function ===")
    fmt.Println("Max(10, 5):", Max(10, 5))
    fmt.Println("Max(3.14, 2.71):", Max(3.14, 2.71))
    fmt.Println("Max(\"hello\", \"world\"):", Max("hello", "world"))
    
    fmt.Println("\n=== Generic Map Function ===")
    numbers := []int{1, 2, 3, 4, 5}
    doubled := Map(numbers, func(n int) int { return n * 2 })
    fmt.Printf("Original: %v\n", numbers)
    fmt.Printf("Doubled: %v\n", doubled)
    
    strings := Map(numbers, func(n int) string { 
        return fmt.Sprintf("num_%d", n) 
    })
    fmt.Printf("Strings: %v\n", strings)
    
    fmt.Println("\n=== Generic Filter Function ===")
    evens := Filter(numbers, func(n int) bool { return n%2 == 0 })
    fmt.Printf("Even numbers: %v\n", evens)
    
    fmt.Println("\n=== Generic Stack ===")
    intStack := &Stack[int]{}
    intStack.Push(1)
    intStack.Push(2)
    intStack.Push(3)
    
    for !intStack.IsEmpty() {
        if item, ok := intStack.Pop(); ok {
            fmt.Printf("Popped: %d\n", item)
        }
    }
    
    stringStack := &Stack[string]{}
    stringStack.Push("hello")
    stringStack.Push("world")
    
    for !stringStack.IsEmpty() {
        if item, ok := stringStack.Pop(); ok {
            fmt.Printf("Popped: %s\n", item)
        }
    }
}
```
</details>

---

## โจทย์ที่ 10: Performance Benchmarking

สร้างฟังก์ชันสำหรับวัดประสิทธิภาพของฟังก์ชันต่างๆ

**ตัวอย่างการใช้งาน:**
```go
benchmark("Fibonacci Recursive", func() {
    fibonacciRecursive(30)
})
```

**คำใบ้:**
- ใช้ `time.Now()` และ `time.Since()`
- สร้างฟังก์ชันที่รับ function เป็น parameter

<details>
<summary>เฉลย</summary>

```go
package main

import (
    "fmt"
    "time"
)

// Benchmark function
func benchmark(name string, fn func()) {
    start := time.Now()
    fn()
    duration := time.Since(start)
    fmt.Printf("%s: %v\n", name, duration)
}

// Fibonacci implementations for comparison
func fibonacciRecursive(n int) int {
    if n <= 1 {
        return n
    }
    return fibonacciRecursive(n-1) + fibonacciRecursive(n-2)
}

func fibonacciIterative(n int) int {
    if n <= 1 {
        return n
    }
    
    a, b := 0, 1
    for i := 2; i <= n; i++ {
        a, b = b, a+b
    }
    return b
}

// Memoization
var memo = make(map[int]int)

func fibonacciMemo(n int) int {
    if n <= 1 {
        return n
    }
    
    if val, exists := memo[n]; exists {
        return val
    }
    
    memo[n] = fibonacciMemo(n-1) + fibonacciMemo(n-2)
    return memo[n]
}

// Advanced benchmark with multiple runs
func benchmarkMultiple(name string, fn func(), runs int) {
    var total time.Duration
    
    for i := 0; i < runs; i++ {
        start := time.Now()
        fn()
        total += time.Since(start)
    }
    
    average := total / time.Duration(runs)
    fmt.Printf("%s (avg of %d runs): %v\n", name, runs, average)
}

func main() {
    n := 35
    
    fmt.Printf("คำนวณ Fibonacci(%d):\n", n)
    
    benchmark("Recursive", func() {
        result := fibonacciRecursive(n)
        fmt.Printf("Result: %d\n", result)
    })
    
    benchmark("Iterative", func() {
        result := fibonacciIterative(n)
        fmt.Printf("Result: %d\n", result)
    })
    
    benchmark("Memoization", func() {
        result := fibonacciMemo(n)
        fmt.Printf("Result: %d\n", result)
    })
    
    fmt.Println("\n=== Multiple Runs Benchmark ===")
    
    benchmarkMultiple("Iterative", func() {
        fibonacciIterative(n)
    }, 1000)
    
    // Reset memo for fair comparison
    memo = make(map[int]int)
    benchmarkMultiple("Memoization", func() {
        fibonacciMemo(n)
    }, 1000)
}
```
</details>