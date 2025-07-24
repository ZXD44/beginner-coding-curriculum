# ข้อผิดพลาดที่พบบ่อยในการเขียนโปรแกรม

## JavaScript - ข้อผิดพลาดที่พบบ่อย

### 1. Syntax Errors (ข้อผิดพลาดทางไวยากรณ์)

#### Missing Semicolon
```javascript
// ❌ ผิด
let name = "สมชาย"
console.log(name)

// ✅ ถูก
let name = "สมชาย";
console.log(name);
```
#### Missing Brackets
```javascript
// ❌ ผิด
if (age > 18) 
    console.log("เป็นผู้ใหญ่");
    console.log("สามารถขับรถได้"); // จะทำงานเสมอ!

// ✅ ถูก
if (age > 18) {
    console.log("เป็นผู้ใหญ่");
    console.log("สามารถขับรถได้");
}
```
#### Incorrect String Quotes
```javascript
// ❌ ผิด
let message = "He said 'Hello' to me";

// ✅ ถูก
let message = "He said 'Hello' to me";
// หรือ
let message = 'He said "Hello" to me';
// หรือ
let message = `He said "Hello" to me`;
```
### 2. Reference Errors

#### Undefined Variables
```javascript
// ❌ ผิด
console.log(userName); // ReferenceError: userName is not defined

// ✅ ถูก
let userName = "สมชาย";
console.log(userName);
```
#### Hoisting Issues
```javascript
// ❌ ผิด
console.log(myVar); // undefined (not error, but unexpected)
var myVar = "Hello";

// ✅ ถูก
let myVar = "Hello";
console.log(myVar);
```
### 3. Type Errors

#### Calling Non-Function
```javascript
// ❌ ผิด
let number = 42;
number(); // TypeError: number is not a function

// ✅ ถูก
function getNumber() {
    return 42;
}
getNumber();
```
#### Accessing Properties of null/undefined
```javascript
// ❌ ผิด
let user = null;
console.log(user.name); // TypeError: Cannot read property 'name' of null

// ✅ ถูก
let user = null;
if (user) {
    console.log(user.name);
}
// หรือ
console.log(user?.name); // Optional chaining
```
### 4. Logic Errors

#### Assignment vs Comparison
```javascript
// ❌ ผิด
if (age = 18) { // กำหนดค่าแทนการเปรียบเทียบ
    console.log("อายุ 18 ปี");
}

// ✅ ถูก
if (age === 18) {
    console.log("อายุ 18 ปี");
}
```
#### Loose vs Strict Equality
```javascript
// ❌ อาจไม่ได้ผลตามต้องการ
if (age == "18") { // true แม้ age เป็น number
    console.log("อายุ 18 ปี");
}

// ✅ ถูก
if (age === 18) { // ตรวจสอบทั้งค่าและชนิด
    console.log("อายุ 18 ปี");
}
```
### 5. Array/Object Errors

#### Array Index Out of Bounds
```javascript
// ❌ ผิด
let fruits = ["apple", "banana"];
console.log(fruits[5]); // undefined

// ✅ ถูก
if (fruits.length > 5) {
    console.log(fruits[5]);
} else {
    console.log("Index ไม่มีข้อมูล");
}
```
#### Modifying const Array/Object
```javascript
// ❌ ผิด (แต่จะทำงานได้)
const numbers = [1, 2, 3];
numbers = [4, 5, 6]; // TypeError: Assignment to constant variable

// ✅ ถูก
const numbers = [1, 2, 3];
numbers.push(4); // สามารถแก้ไขเนื้อหาได้
```
---

## Python - ข้อผิดพลาดที่พบบ่อย

### 1. Syntax Errors

#### Indentation Error
```python
# ❌ ผิด
if age > 18:
print("เป็นผู้ใหญ่")  # IndentationError

# ✅ ถูก
if age > 18:
    print("เป็นผู้ใหญ่")
```
#### Missing Colon
```python
# ❌ ผิด
if age > 18  # SyntaxError: invalid syntax
    print("เป็นผู้ใหญ่")

# ✅ ถูก
if age > 18:
    print("เป็นผู้ใหญ่")
```
#### Incorrect Function Definition
```python
# ❌ ผิด
def greet(name)  # SyntaxError: invalid syntax
    return f"สวัสดี {name}"

# ✅ ถูก
def greet(name):
    return f"สวัสดี {name}"
```
### 2. Name Errors

#### Undefined Variables
```python
# ❌ ผิด
print(user_name)  # NameError: name 'user_name' is not defined

# ✅ ถูก
user_name = "สมชาย"
print(user_name)
```
#### Misspelled Variable Names
```python
# ❌ ผิด
user_name = "สมชาย"
print(username)  # NameError: name 'username' is not defined

# ✅ ถูก
user_name = "สมชาย"
print(user_name)
```
### 3. Type Errors

#### String and Number Concatenation
```python
# ❌ ผิด
age = 25
message = "อายุ " + age  # TypeError: can only concatenate str to str

# ✅ ถูก
age = 25
message = "อายุ " + str(age)
# หรือ
message = f"อายุ {age}"
```
#### Calling Non-Callable Objects
```python
# ❌ ผิด
number = 42
result = number()  # TypeError: 'int' object is not callable

# ✅ ถูก
def get_number():
    return 42

result = get_number()
```
### 4. Index Errors

#### List Index Out of Range
```python
# ❌ ผิด
fruits = ["apple", "banana"]
print(fruits[5])  # IndexError: list index out of range

# ✅ ถูก
if len(fruits) > 5:
    print(fruits[5])
else:
    print("Index ไม่มีข้อมูล")
```
#### Negative Index Misunderstanding
```python
# ❌ อาจไม่ได้ผลตามต้องการ
fruits = ["apple", "banana", "orange"]
print(fruits[-4])  # IndexError: list index out of range

# ✅ ถูก
print(fruits[-1])  # "orange" (ตัวสุดท้าย)
print(fruits[-2])  # "banana" (ตัวรองสุดท้าย)
```
### 5. Key Errors

#### Dictionary Key Not Found
```python
# ❌ ผิด
person = {"name": "สมชาย", "age": 25}
print(person["city"])  # KeyError: 'city'

# ✅ ถูก
print(person.get("city", "ไม่ระบุ"))
# หรือ
if "city" in person:
    print(person["city"])
```
### 6. Value Errors

#### Invalid Conversion
```python
# ❌ ผิด
age = int("abc")  # ValueError: invalid literal for int()

# ✅ ถูก
try:
    age = int(input("กรุณาใส่อายุ: "))
except ValueError:
    print("กรุณาใส่ตัวเลขที่ถูกต้อง")
```
### 7. Logic Errors

#### Infinite Loop
```python
# ❌ ผิด
count = 0
while count < 10:
    print(count)
    # ลืม count += 1 ทำให้เป็น infinite loop

# ✅ ถูก
count = 0
while count < 10:
    print(count)
    count += 1
```
#### Mutable Default Arguments
```python
# ❌ ผิด
def add_item(item, my_list=[]):
    my_list.append(item)
    return my_list

# ✅ ถูก
def add_item(item, my_list=None):
    if my_list is None:
        my_list = []
    my_list.append(item)
    return my_list
```
---

## Golang - ข้อผิดพลาดที่พบบ่อย

### 1. Syntax Errors

#### Missing Package Declaration
```go
// ❌ ผิด
import "fmt"

func main() {
    fmt.Println("Hello")
}

// ✅ ถูก
package main

import "fmt"

func main() {
    fmt.Println("Hello")
}
```
#### Unused Variables
```go
// ❌ ผิด
func main() {
    name := "สมชาย"  // declared and not used
    fmt.Println("Hello")
}

// ✅ ถูก
func main() {
    name := "สมชาย"
    fmt.Println(name)
}
// หรือใช้ blank identifier
func main() {
    name := "สมชาย"
    _ = name  // ใช้เพื่อหลีกเลี่ยง error
    fmt.Println("Hello")
}
```
#### Unused Imports
```go
// ❌ ผิด
package main

import (
    "fmt"
    "strings"  // imported and not used
)

func main() {
    fmt.Println("Hello")
}

// ✅ ถูก
package main

import "fmt"

func main() {
    fmt.Println("Hello")
}
```
### 2. Type Errors

#### Type Mismatch
```go
// ❌ ผิด
var age int = "25"  // cannot use "25" (type string) as type int

// ✅ ถูก
var age int = 25
// หรือ
var ageStr string = "25"
age, err := strconv.Atoi(ageStr)
```
#### Interface Conversion
```go
// ❌ ผิด
var i interface{} = 42
str := i.(string)  // panic: interface conversion

// ✅ ถูก
var i interface{} = 42
if str, ok := i.(string); ok {
    fmt.Println(str)
} else {
    fmt.Println("ไม่ใช่ string")
}
```
### 3. Pointer Errors

#### Nil Pointer Dereference
```go
// ❌ ผิด
var p *int
fmt.Println(*p)  // panic: runtime error: invalid memory address

// ✅ ถูก
var p *int
if p != nil {
    fmt.Println(*p)
} else {
    fmt.Println("pointer เป็น nil")
}
```
#### Incorrect Pointer Usage
```go
// ❌ ผิด
func increment(x int) {
    x++
}

func main() {
    num := 5
    increment(num)
    fmt.Println(num)  // ยังคงเป็น 5
}

// ✅ ถูก
func increment(x *int) {
    *x++
}

func main() {
    num := 5
    increment(&num)
    fmt.Println(num)  // เป็น 6
}
```
### 4. Slice/Array Errors

#### Index Out of Range
```go
// ❌ ผิด
fruits := []string{"apple", "banana"}
fmt.Println(fruits[5])  // panic: runtime error: index out of range

// ✅ ถูก
if len(fruits) > 5 {
    fmt.Println(fruits[5])
} else {
    fmt.Println("Index ไม่มีข้อมูล")
}
```
#### Slice Capacity Issues
```go
// ❌ อาจไม่ได้ผลตามต้องการ
slice1 := make([]int, 3, 5)  // length=3, capacity=5
slice2 := slice1[1:4]        // panic: slice bounds out of range

// ✅ ถูก
slice1 := make([]int, 5)     // length=5, capacity=5
slice2 := slice1[1:4]        // ทำงานได้ปกติ
```
### 5. Goroutine และ Channel Errors

#### Channel Deadlock
```go
// ❌ ผิด
func main() {
    ch := make(chan int)
    ch <- 42  // fatal error: all goroutines are asleep - deadlock!
    fmt.Println(<-ch)
}

// ✅ ถูก
func main() {
    ch := make(chan int, 1)  // buffered channel
    ch <- 42
    fmt.Println(<-ch)
}
// หรือใช้ goroutine
func main() {
    ch := make(chan int)
    go func() {
        ch <- 42
    }()
    fmt.Println(<-ch)
}
```
#### Race Condition
```go
// ❌ ผิด
var counter int

func increment() {
    for i := 0; i < 1000; i++ {
        counter++  // race condition
    }
}

func main() {
    go increment()
    go increment()
    time.Sleep(time.Second)
    fmt.Println(counter)  // ผลลัพธ์ไม่แน่นอน
}

// ✅ ถูก
import "sync"

var counter int
var mutex sync.Mutex

func increment() {
    for i := 0; i < 1000; i++ {
        mutex.Lock()
        counter++
        mutex.Unlock()
    }
}
```
### 6. Error Handling

#### Ignoring Errors
```go
// ❌ ผิด
file, _ := os.Open("nonexistent.txt")
file.Read(buffer)  // panic เพราะ file เป็น nil

// ✅ ถูก
file, err := os.Open("nonexistent.txt")
if err != nil {
    fmt.Println("Error:", err)
    return
}
defer file.Close()
file.Read(buffer)
```
### 7. Logic Errors

#### Infinite Loop
```go
// ❌ ผิด
for i := 0; i < 10; {
    fmt.Println(i)
    // ลืม i++ ทำให้เป็น infinite loop
}

// ✅ ถูก
for i := 0; i < 10; i++ {
    fmt.Println(i)
}
```
#### Incorrect Range Usage
```go
// ❌ ผิด
fruits := []string{"apple", "banana", "orange"}
for i, fruit := range fruits {
    go func() {
        fmt.Printf("%d: %s\n", i, fruit)  // จะพิมพ์ค่าสุดท้ายทั้งหมด
    }()
}

// ✅ ถูก
for i, fruit := range fruits {
    go func(index int, name string) {
        fmt.Printf("%d: %s\n", index, name)
    }(i, fruit)
}
```
---

## เทคนิคการแก้ไขข้อผิดพลาด

### 1. การใช้ Debugger
- **JavaScript**: ใช้ `console.log()`, Browser DevTools, VS Code Debugger
- **Python**: ใช้ `print()`, `pdb` debugger, VS Code Debugger
- **Golang**: ใช้ `fmt.Printf()`, Delve debugger, VS Code Debugger

### 2. การอ่าน Error Messages
- อ่านข้อความ error อย่างละเอียด
- ดูหมายเลขบรรทัดที่เกิดข้อผิดพลาด
- เข้าใจประเภทของ error (Syntax, Runtime, Logic)

### 3. การทดสอบแบบเป็นระบบ
- เขียน unit tests
- ทดสอบ edge cases
- ใช้ static analysis tools

### 4. Best Practices
- ใช้ linter และ formatter
- ตั้งชื่อตัวแปรให้ชัดเจน
- เขียน comments อธิบายโค้ด
- แบ่งโค้ดเป็นฟังก์ชันเล็กๆ

### 5. การขอความช่วยเหลือ
- อ่าน documentation
- ค้นหาใน Stack Overflow
- ถามในชุมชน developer
- ใช้ AI tools เพื่อช่วยแก้ไข

---

*หมายเหตุ: การเข้าใจข้อผิดพลาดเหล่านี้จะช่วยให้การเรียนรู้การเขียนโปรแกรมเป็นไปอย่างราบรื่นมากขึ้น อย่าลืมฝึกฝนและทำความเข้าใจกับแต่ละข้อผิดพลาด*
</content>