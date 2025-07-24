# Data Structures ใน Golang

## ภาพรวม

Golang มีโครงสร้างข้อมูลที่หลากหลายและมีประสิทธิภาพสูง โครงสร้างข้อมูลหลักที่สำคัญ ได้แก่ **Arrays**, **Slices**, **Maps**, **Structs**, และ **Channels** ซึ่งแต่ละแบบมีจุดเด่นและการใช้งานที่แตกต่างกัน

## 1. Arrays (อาร์เรย์)

### 1.1 แนวคิดพื้นฐาน

Array ใน Go มีขนาดคงที่ (fixed size) และเก็บข้อมูลชนิดเดียวกัน ขนาดของ Array เป็นส่วนหนึ่งของ type

```go
package main

import "fmt"

func main() {
    // การสร้าง Array
    var numbers [5]int                    // Array ของ int ขนาด 5 (ค่าเริ่มต้นเป็น 0)
    var fruits [3]string                  // Array ของ string ขนาด 3
    
    // กำหนดค่าเริ่มต้น
    colors := [3]string{"red", "green", "blue"}
    scores := [5]int{85, 92, 78, 96, 88}
    
    // ให้ Go คำนวณขนาดเอง
    auto := [...]int{1, 2, 3, 4, 5}      // ขนาด 5
    
    fmt.Println(numbers)  // [0 0 0 0 0]
    fmt.Println(colors)   // [red green blue]
    fmt.Println(scores)   // [85 92 78 96 88]
    fmt.Println(auto)     // [1 2 3 4 5]
}
### 1
.2 การเข้าถึงและแก้ไขข้อมูล

```
package main

import "fmt"

func main() {
    scores := [5]int{85, 92, 78, 96, 88}
    
    // เข้าถึงข้อมูลด้วย index
    fmt.Println(scores[0])    // 85
    fmt.Println(scores[4])    // 88
    
    // แก้ไขข้อมูล
    scores[2] = 95
    fmt.Println(scores)       // [85 92 95 96 88]
    
    // หาความยาวของ Array
    fmt.Println(len(scores))  // 5
    
    // วนลูปผ่าน Array
    for i := 0; i < len(scores); i++ {
        fmt.Printf("Index %d: %d\n", i, scores[i])
    }
    
    // วนลูปด้วย range
    for index, value := range scores {
        fmt.Printf("Index %d: %d\n", index, value)
    }
    
    // วนลูปเฉพาะ value
    for _, value := range scores {
        fmt.Println(value)
    }
}
```golang
## 2. Slices (สไลซ์)

### 2.1 แนวคิดพื้นฐาน

Slice เป็นโครงสร้างข้อมูลที่ยืดหยุ่นกว่า Array สามารถเปลี่ยนขนาดได้ และใช้งานง่ายกว่า

```
package main

import "fmt"

func main() {
    // การสร้าง Slice
    var numbers []int                     // Slice ว่าง
    fruits := []string{"apple", "banana"} // Slice พร้อมข้อมูล
    
    // สร้างด้วย make
    scores := make([]int, 5)              // Slice ขนาด 5 (ค่าเริ่มต้นเป็น 0)
    grades := make([]int, 3, 10)          // length=3, capacity=10
    
    fmt.Println(numbers)  // []
    fmt.Println(fruits)   // [apple banana]
    fmt.Println(scores)   // [0 0 0 0 0]
    fmt.Println(grades)   // [0 0 0]
    
    // ตรวจสอบ length และ capacity
    fmt.Printf("Length: %d, Capacity: %d\n", len(grades), cap(grades))
}
```golang
### 2.2 การเพิ่มและลบข้อมูล

```
package main

import "fmt"

func main() {
    fruits := []string{"apple", "banana"}
    
    // เพิ่มข้อมูลด้วย append
    fruits = append(fruits, "orange")
    fmt.Println(fruits)  // [apple banana orange]
    
    // เพิ่มหลายตัวพร้อมกัน
    fruits = append(fruits, "mango", "grape")
    fmt.Println(fruits)  // [apple banana orange mango grape]
    
    // เพิ่ม slice อื่น
    moreFruits := []string{"kiwi", "pineapple"}
    fruits = append(fruits, moreFruits...)
    fmt.Println(fruits)  // [apple banana orange mango grape kiwi pineapple]
    
    // ลบข้อมูล (ไม่มี built-in function)
    // ลบตำแหน่งที่ 2 (orange)
    fruits = append(fruits[:2], fruits[3:]...)
    fmt.Println(fruits)  // [apple banana mango grape kiwi pineapple]
}
```golang
### 2.3 Slicing (การตัดส่วน)

```
package main

import "fmt"

func main() {
    numbers := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
    
    // Slicing syntax: slice[start:end]
    fmt.Println(numbers[2:5])   // [3 4 5]
    fmt.Println(numbers[:4])    // [1 2 3 4] (จากต้นถึง index 3)
    fmt.Println(numbers[6:])    // [7 8 9 10] (จาก index 6 ถึงท้าย)
    fmt.Println(numbers[:])     // [1 2 3 4 5 6 7 8 9 10] (ทั้งหมด)
    
    // Slicing พร้อม capacity
    sub := numbers[2:5:8]       // start:2, end:5, capacity:8-2=6
    fmt.Printf("Value: %v, Len: %d, Cap: %d\n", sub, len(sub), cap(sub))
}
```golang
### 2.4 การคัดลอก Slice

```
package main

import "fmt"

func main() {
    original := []int{1, 2, 3, 4, 5}
    
    // การคัดลอกแบบ shallow (อ้างอิงเดียวกัน)
    shallow := original
    shallow[0] = 99
    fmt.Println(original)  // [99 2 3 4 5] - เปลี่ยนด้วย!
    
    // การคัดลอกแบบ deep (คัดลอกจริง)
    original = []int{1, 2, 3, 4, 5}  // reset
    deep := make([]int, len(original))
    copy(deep, original)
    deep[0] = 99
    fmt.Println(original)  // [1 2 3 4 5] - ไม่เปลี่ยน
    fmt.Println(deep)      // [99 2 3 4 5]
}
```bash
## 3. Maps (แมป)

### 3.1 แนวคิดพื้นฐาน

Map เป็นโครงสร้างข้อมูลแบบ key-value pairs คล้าย dictionary ใน Python หรือ object ใน JavaScript

```
package main

import "fmt"

func main() {
    // การสร้าง Map
    var ages map[string]int               // Map ว่าง (nil)
    ages = make(map[string]int)           // สร้าง Map ว่าง
    
    // สร้างพร้อมข้อมูล
    person := map[string]interface{}{
        "name":      "John",
        "age":       25,
        "city":      "Bangkok",
        "isStudent": true,
    }
    
    // สร้างด้วย make
    scores := make(map[string]int)
    
    fmt.Println(ages)    // map[]
    fmt.Println(person)  // map[age:25 city:Bangkok isStudent:true name:John]
    fmt.Println(scores)  // map[]
}
```golang
### 3.2 การเข้าถึงและแก้ไขข้อมูล

```
package main

import "fmt"

func main() {
    person := map[string]int{
        "John":  25,
        "Jane":  30,
        "Bob":   22,
    }
    
    // เข้าถึงข้อมูล
    fmt.Println(person["John"])  // 25
    
    // ตรวจสอบว่า key มีอยู่หรือไม่
    age, exists := person["Alice"]
    if exists {
        fmt.Printf("Alice is %d years old\n", age)
    } else {
        fmt.Println("Alice not found")
    }
    
    // แก้ไขข้อมูล
    person["John"] = 26
    
    // เพิ่มข้อมูลใหม่
    person["Alice"] = 28
    
    fmt.Println(person)  // map[Alice:28 Bob:22 Jane:30 John:26]
}
```golang
### 3.3 การลบข้อมูลและการวนลูป

```
package main

import "fmt"

func main() {
    fruits := map[string]int{
        "apple":  5,
        "banana": 3,
        "orange": 8,
    }
    
    // ลบข้อมูล
    delete(fruits, "banana")
    fmt.Println(fruits)  // map[apple:5 orange:8]
    
    // วนลูปผ่าน Map
    for key, value := range fruits {
        fmt.Printf("%s: %d\n", key, value)
    }
    
    // วนลูปเฉพาะ keys
    for key := range fruits {
        fmt.Println(key)
    }
    
    // วนลูปเฉพาะ values
    for _, value := range fruits {
        fmt.Println(value)
    }
    
    // หาจำนวน key-value pairs
    fmt.Printf("Map has %d items\n", len(fruits))
}
```golang
## 4. Structs (โครงสร้าง)

### 4.1 แนวคิดพื้นฐาน

Struct เป็นโครงสร้างข้อมูลที่รวม fields หลายตัวเข้าด้วยกัน คล้าย class ในภาษาอื่น

```
package main

import "fmt"

// กำหนด struct
type Person struct {
    Name    string
    Age     int
    City    string
    IsStudent bool
}

// struct ซ้อน struct
type Address struct {
    Street  string
    City    string
    Country string
}

type Employee struct {
    Name    string
    Age     int
    Address Address
    Salary  float64
}

func main() {
    // สร้าง struct instance
    var p1 Person
    p1.Name = "John"
    p1.Age = 25
    p1.City = "Bangkok"
    p1.IsStudent = false
    
    // สร้างพร้อมกำหนดค่า
    p2 := Person{
        Name:      "Jane",
        Age:       30,
        City:      "Chiang Mai",
        IsStudent: true,
    }
    
    // สร้างแบบสั้น (ต้องเรียงตาม field order)
    p3 := Person{"Bob", 22, "Phuket", false}
    
    fmt.Println(p1)  // {John 25 Bangkok false}
    fmt.Println(p2)  // {Jane 30 Chiang Mai true}
    fmt.Println(p3)  // {Bob 22 Phuket false}
}
```golang
### 4.2 Methods สำหรับ Structs

```
package main

import "fmt"

type Rectangle struct {
    Width  float64
    Height float64
}

// Method สำหรับ Rectangle
func (r Rectangle) Area() float64 {
    return r.Width * r.Height
}

func (r Rectangle) Perimeter() float64 {
    return 2 * (r.Width + r.Height)
}

// Method ที่แก้ไข struct (pointer receiver)
func (r *Rectangle) Scale(factor float64) {
    r.Width *= factor
    r.Height *= factor
}

func main() {
    rect := Rectangle{Width: 10, Height: 5}
    
    fmt.Printf("Area: %.2f\n", rect.Area())         // Area: 50.00
    fmt.Printf("Perimeter: %.2f\n", rect.Perimeter()) // Perimeter: 30.00
    
    rect.Scale(2)
    fmt.Printf("After scaling: %+v\n", rect)        // After scaling: {Width:20 Height:10}
}
```golang
### 4.3 Struct Tags และ JSON

```
package main

import (
    "encoding/json"
    "fmt"
)

type User struct {
    ID       int    `json:"id"`
    Name     string `json:"name"`
    Email    string `json:"email"`
    Password string `json:"-"`        // ไม่แสดงใน JSON
    Age      int    `json:"age,omitempty"` // ไม่แสดงถ้าเป็น zero value
}

func main() {
    user := User{
        ID:       1,
        Name:     "John Doe",
        Email:    "john@example.com",
        Password: "secret123",
        Age:      0,
    }
    
    // แปลงเป็น JSON
    jsonData, err := json.Marshal(user)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    
    fmt.Println(string(jsonData))
    // Output: {"id":1,"name":"John Doe","email":"john@example.com"}
    
    // แปลงจาก JSON
    jsonString := `{"id":2,"name":"Jane Smith","email":"jane@example.com","age":25}`
    var newUser User
    err = json.Unmarshal([]byte(jsonString), &newUser)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    
    fmt.Printf("%+v\n", newUser)
    // Output: {ID:2 Name:Jane Smith Email:jane@example.com Password: Age:25}
}
```golang
## 5. Pointers (พอยน์เตอร์)

### 5.1 แนวคิดพื้นฐาน

Pointer เก็บ memory address ของตัวแปร ช่วยในการแก้ไขข้อมูลโดยตรงและประหยัด memory

```
package main

import "fmt"

func main() {
    // ตัวแปรปกติ
    x := 42
    fmt.Println("Value of x:", x)        // Value of x: 42
    fmt.Println("Address of x:", &x)     // Address of x: 0x...
    
    // Pointer
    var p *int = &x                      // p เก็บ address ของ x
    fmt.Println("Value of p:", p)        // Value of p: 0x...
    fmt.Println("Value at p:", *p)       // Value at p: 42
    
    // แก้ไขผ่าน pointer
    *p = 100
    fmt.Println("New value of x:", x)    // New value of x: 100
}
```golang
### 5.2 Pointers กับ Structs

```
package main

import "fmt"

type Person struct {
    Name string
    Age  int
}

func updateAge(p *Person, newAge int) {
    p.Age = newAge  // Go จะ dereference อัตโนมัติ
}

func updateAgeByValue(p Person, newAge int) {
    p.Age = newAge  // แก้ไข copy ไม่ใช่ตัวจริง
}

func main() {
    person := Person{Name: "John", Age: 25}
    
    fmt.Println("Before:", person)       // Before: {John 25}
    
    updateAgeByValue(person, 30)
    fmt.Println("After value update:", person)  // After value update: {John 25}
    
    updateAge(&person, 30)
    fmt.Println("After pointer update:", person) // After pointer update: {John 30}
}
```golang
## 6. Interfaces (อินเตอร์เฟซ)

### 6.1 แนวคิดพื้นฐาน

Interface กำหนด method signatures ที่ type ต้อง implement

```
package main

import "fmt"

// กำหนด interface
type Shape interface {
    Area() float64
    Perimeter() float64
}

type Rectangle struct {
    Width, Height float64
}

type Circle struct {
    Radius float64
}

// Rectangle implements Shape
func (r Rectangle) Area() float64 {
    return r.Width * r.Height
}

func (r Rectangle) Perimeter() float64 {
    return 2 * (r.Width + r.Height)
}

// Circle implements Shape
func (c Circle) Area() float64 {
    return 3.14159 * c.Radius * c.Radius
}

func (c Circle) Perimeter() float64 {
    return 2 * 3.14159 * c.Radius
}

func printShapeInfo(s Shape) {
    fmt.Printf("Area: %.2f, Perimeter: %.2f\n", s.Area(), s.Perimeter())
}

func main() {
    rect := Rectangle{Width: 10, Height: 5}
    circle := Circle{Radius: 3}
    
    printShapeInfo(rect)   // Area: 50.00, Perimeter: 30.00
    printShapeInfo(circle) // Area: 28.27, Perimeter: 18.85
}
```golang
## 7. การใช้งานจริง

### 7.1 ระบบจัดการสินค้า

```
package main

import (
    "fmt"
    "sort"
)

type Product struct {
    ID       int
    Name     string
    Price    float64
    Category string
    InStock  bool
}

type ProductManager struct {
    products []Product
    nextID   int
}

func NewProductManager() *ProductManager {
    return &ProductManager{
        products: make([]Product, 0),
        nextID:   1,
    }
}

func (pm *ProductManager) AddProduct(name string, price float64, category string) {
    product := Product{
        ID:       pm.nextID,
        Name:     name,
        Price:    price,
        Category: category,
        InStock:  true,
    }
    pm.products = append(pm.products, product)
    pm.nextID++
}

func (pm *ProductManager) FindByID(id int) *Product {
    for i := range pm.products {
        if pm.products[i].ID == id {
            return &pm.products[i]
        }
    }
    return nil
}

func (pm *ProductManager) GetByCategory(category string) []Product {
    var result []Product
    for _, product := range pm.products {
        if product.Category == category {
            result = append(result, product)
        }
    }
    return result
}

func (pm *ProductManager) GetAvailable() []Product {
    var result []Product
    for _, product := range pm.products {
        if product.InStock {
            result = append(result, product)
        }
    }
    return result
}

func (pm *ProductManager) SortByPrice() {
    sort.Slice(pm.products, func(i, j int) bool {
        return pm.products[i].Price < pm.products[j].Price
    })
}

func main() {
    pm := NewProductManager()
    
    pm.AddProduct("Laptop", 25000, "Electronics")
    pm.AddProduct("Book", 300, "Education")
    pm.AddProduct("Phone", 15000, "Electronics")
    
    // ค้นหาสินค้า
    product := pm.FindByID(1)
    if product != nil {
        fmt.Printf("Found: %+v\n", *product)
    }
    
    // กรองตาม category
    electronics := pm.GetByCategory("Electronics")
    fmt.Printf("Electronics: %+v\n", electronics)
    
    // เรียงตามราคา
    pm.SortByPrice()
    fmt.Println("Sorted by price:")
    for _, p := range pm.products {
        fmt.Printf("- %s: %.2f\n", p.Name, p.Price)
    }
}
```golang
### 7.2 ระบบจัดการผู้ใช้

```
package main

import (
    "fmt"
    "time"
)

type User struct {
    ID        int
    Username  string
    Email     string
    CreatedAt time.Time
    IsActive  bool
}

type UserRepository struct {
    users  map[int]User
    nextID int
}

func NewUserRepository() *UserRepository {
    return &UserRepository{
        users:  make(map[int]User),
        nextID: 1,
    }
}

func (ur *UserRepository) Create(username, email string) *User {
    user := User{
        ID:        ur.nextID,
        Username:  username,
        Email:     email,
        CreatedAt: time.Now(),
        IsActive:  true,
    }
    ur.users[user.ID] = user
    ur.nextID++
    return &user
}

func (ur *UserRepository) GetByID(id int) (*User, bool) {
    user, exists := ur.users[id]
    if exists {
        return &user, true
    }
    return nil, false
}

func (ur *UserRepository) GetByUsername(username string) (*User, bool) {
    for _, user := range ur.users {
        if user.Username == username {
            return &user, true
        }
    }
    return nil, false
}

func (ur *UserRepository) Update(id int, updates map[string]interface{}) bool {
    user, exists := ur.users[id]
    if !exists {
        return false
    }
    
    if username, ok := updates["username"].(string); ok {
        user.Username = username
    }
    if email, ok := updates["email"].(string); ok {
        user.Email = email
    }
    if isActive, ok := updates["isActive"].(bool); ok {
        user.IsActive = isActive
    }
    
    ur.users[id] = user
    return true
}

func (ur *UserRepository) Delete(id int) bool {
    if _, exists := ur.users[id]; exists {
        delete(ur.users, id)
        return true
    }
    return false
}

func (ur *UserRepository) GetAll() []User {
    users := make([]User, 0, len(ur.users))
    for _, user := range ur.users {
        users = append(users, user)
    }
    return users
}

func main() {
    repo := NewUserRepository()
    
    // สร้างผู้ใช้
    user1 := repo.Create("john_doe", "john@example.com")
    user2 := repo.Create("jane_smith", "jane@example.com")
    
    fmt.Printf("Created users: %+v, %+v\n", *user1, *user2)
    
    // ค้นหาผู้ใช้
    if user, found := repo.GetByUsername("john_doe"); found {
        fmt.Printf("Found user: %+v\n", *user)
    }
    
    // อัพเดทผู้ใช้
    updates := map[string]interface{}{
        "email":    "john.doe@newdomain.com",
        "isActive": false,
    }
    if repo.Update(1, updates) {
        fmt.Println("User updated successfully")
    }
    
    // แสดงผู้ใช้ทั้งหมด
    allUsers := repo.GetAll()
    fmt.Println("All users:")
    for _, user := range allUsers {
        fmt.Printf("- %s (%s) - Active: %t\n", user.Username, user.Email, user.IsActive)
    }
}
```golang
## 8. เทคนิคขั้นสูง

### 8.1 การจัดการ Error

```
package main

import (
    "errors"
    "fmt"
)

type Stack struct {
    items []int
}

func (s *Stack) Push(item int) {
    s.items = append(s.items, item)
}

func (s *Stack) Pop() (int, error) {
    if len(s.items) == 0 {
        return 0, errors.New("stack is empty")
    }
    
    index := len(s.items) - 1
    item := s.items[index]
    s.items = s.items[:index]
    return item, nil
}

func (s *Stack) Peek() (int, error) {
    if len(s.items) == 0 {
        return 0, errors.New("stack is empty")
    }
    return s.items[len(s.items)-1], nil
}

func (s *Stack) IsEmpty() bool {
    return len(s.items) == 0
}

func main() {
    stack := &Stack{}
    
    // Push items
    stack.Push(10)
    stack.Push(20)
    stack.Push(30)
    
    // Peek
    if top, err := stack.Peek(); err == nil {
        fmt.Printf("Top item: %d\n", top)
    }
    
    // Pop items
    for !stack.IsEmpty() {
        if item, err := stack.Pop(); err == nil {
            fmt.Printf("Popped: %d\n", item)
        } else {
            fmt.Printf("Error: %s\n", err)
        }
    }
    
    // Try to pop from empty stack
    if _, err := stack.Pop(); err != nil {
        fmt.Printf("Error: %s\n", err)
    }
}
```go
### 8.2 Generic Types (Go 1.18+)

```
package main

import "fmt"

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

// Generic function
func Map[T, U any](slice []T, fn func(T) U) []U {
    result := make([]U, len(slice))
    for i, v := range slice {
        result[i] = fn(v)
    }
    return result
}

func main() {
    // String stack
    stringStack := &Stack[string]{}
    stringStack.Push("hello")
    stringStack.Push("world")
    
    if item, ok := stringStack.Pop(); ok {
        fmt.Printf("Popped string: %s\n", item)
    }
    
    // Integer stack
    intStack := &Stack[int]{}
    intStack.Push(1)
    intStack.Push(2)
    intStack.Push(3)
    
    for !intStack.IsEmpty() {
        if item, ok := intStack.Pop(); ok {
            fmt.Printf("Popped int: %d\n", item)
        }
    }
    
    // Generic Map function
    numbers := []int{1, 2, 3, 4, 5}
    doubled := Map(numbers, func(x int) int { return x * 2 })
    fmt.Printf("Doubled: %v\n", doubled)
    
    strings := Map(numbers, func(x int) string { return fmt.Sprintf("num_%d", x) })
    fmt.Printf("Strings: %v\n", strings)
}
```go
## สรุป

Data Structures ใน Golang ประกอบด้วย:

1. **Arrays** - ขนาดคงที่ ประสิทธิภาพสูง
2. **Slices** - ยืดหยุ่น ใช้งานง่าย
3. **Maps** - key-value pairs ประสิทธิภาพดี
4. **Structs** - จัดกลุ่มข้อมูลที่เกี่ยวข้อง
5. **Pointers** - อ้างอิง memory address
6. **Interfaces** - กำหนด behavior ที่ต้อง implement

การเลือกใช้โครงสร้างข้อมูลที่เหมาะสมจะช่วยให้โค้ดมีประสิทธิภาพและบำรุงรักษาได้ง่าย Golang มีจุดเด่นในเรื่องประสิทธิภาพและความปลอดภัยของ memory management
```