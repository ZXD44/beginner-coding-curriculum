// ตัวอย่างการใช้งาน Structs และ Advanced Data Structures ใน Golang

package main

import (
	"encoding/json"
	"fmt"
	"sort"
	"time"
)

// กำหนด struct types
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
	ZipCode string
}

type Employee struct {
	ID       int
	Name     string
	Email    string
	Address  Address
	Salary   float64
	JoinDate time.Time
}

// struct สำหรับ JSON
type User struct {
	ID       int    `json:"id"`
	Name     string `json:"name"`
	Email    string `json:"email"`
	Password string `json:"-"`        // ไม่แสดงใน JSON
	Age      int    `json:"age,omitempty"` // ไม่แสดงถ้าเป็น zero value
}

func main() {
	fmt.Println("=== การสร้างและใช้งาน Structs ===")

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

	fmt.Println("Person 1:", p1)
	fmt.Println("Person 2:", p2)
	fmt.Println("Person 3:", p3)

	// เข้าถึงและแก้ไข fields
	fmt.Printf("P1 name: %s, age: %d\n", p1.Name, p1.Age)
	p1.Age = 26
	fmt.Printf("P1 updated age: %d\n", p1.Age)

	fmt.Println("\n=== Struct Methods ===")

	// Rectangle struct พร้อม methods
	type Rectangle struct {
		Width  float64
		Height float64
	}

	// Method สำหรับ Rectangle
	rect := Rectangle{Width: 10, Height: 5}
	fmt.Printf("Rectangle: %+v\n", rect)
	fmt.Printf("Area: %.2f\n", rect.Area())
	fmt.Printf("Perimeter: %.2f\n", rect.Perimeter())

	// Method ที่แก้ไข struct (pointer receiver)
	rect.Scale(2)
	fmt.Printf("After scaling: %+v\n", rect)
	fmt.Printf("New area: %.2f\n", rect.Area())

	fmt.Println("\n=== Nested Structs ===")

	// สร้าง Employee พร้อม Address
	emp := Employee{
		ID:   1,
		Name: "Alice Johnson",
		Email: "alice@company.com",
		Address: Address{
			Street:  "123 Main St",
			City:    "Bangkok",
			Country: "Thailand",
			ZipCode: "10110",
		},
		Salary:   50000,
		JoinDate: time.Date(2023, 1, 15, 0, 0, 0, 0, time.UTC),
	}

	fmt.Printf("Employee: %+v\n", emp)
	fmt.Printf("Employee name: %s\n", emp.Name)
	fmt.Printf("Employee city: %s\n", emp.Address.City)
	fmt.Printf("Employee country: %s\n", emp.Address.Country)
	fmt.Printf("Join date: %s\n", emp.JoinDate.Format("2006-01-02"))

	// แก้ไขข้อมูลซ้อน
	emp.Address.ZipCode = "10120"
	emp.Salary = 55000
	fmt.Printf("Updated salary: %.2f\n", emp.Salary)
	fmt.Printf("Updated zip code: %s\n", emp.Address.ZipCode)

	fmt.Println("\n=== Struct Tags และ JSON ===")

	user := User{
		ID:       1,
		Name:     "John Doe",
		Email:    "john@example.com",
		Password: "secret123",
		Age:      0, // จะไม่แสดงใน JSON เพราะมี omitempty
	}

	// แปลงเป็น JSON
	jsonData, err := json.Marshal(user)
	if err != nil {
		fmt.Println("Error:", err)
		return
	}

	fmt.Println("JSON output:", string(jsonData))

	// แปลงจาก JSON
	jsonString := `{"id":2,"name":"Jane Smith","email":"jane@example.com","age":25}`
	var newUser User
	err = json.Unmarshal([]byte(jsonString), &newUser)
	if err != nil {
		fmt.Println("Error:", err)
		return
	}

	fmt.Printf("Parsed user: %+v\n", newUser)

	fmt.Println("\n=== Slice ของ Structs ===")

	// สร้าง slice ของ students
	type Student struct {
		ID       int
		Name     string
		Grade    string
		Score    int
		Subjects []string
	}

	students := []Student{
		{1, "Alice", "A", 95, []string{"Math", "Physics", "Chemistry"}},
		{2, "Bob", "B", 87, []string{"Math", "Biology", "English"}},
		{3, "Charlie", "A", 92, []string{"Physics", "Chemistry", "Math"}},
		{4, "Diana", "B", 89, []string{"Biology", "English", "History"}},
	}

	fmt.Println("Students:")
	for i, student := range students {
		fmt.Printf("  %d. %s (ID: %d) - Grade: %s, Score: %d\n", 
			i+1, student.Name, student.ID, student.Grade, student.Score)
		fmt.Printf("     Subjects: %v\n", student.Subjects)
	}

	// การกรองและค้นหา
	fmt.Println("\nGrade A students:")
	for _, student := range students {
		if student.Grade == "A" {
			fmt.Printf("  %s: %d\n", student.Name, student.Score)
		}
	}

	// หานักเรียนที่เรียน Math
	fmt.Println("\nStudents taking Math:")
	for _, student := range students {
		for _, subject := range student.Subjects {
			if subject == "Math" {
				fmt.Printf("  %s\n", student.Name)
				break
			}
		}
	}

	// เรียงลำดับตามคะแนน
	sort.Slice(students, func(i, j int) bool {
		return students[i].Score > students[j].Score
	})

	fmt.Println("\nStudents sorted by score (descending):")
	for i, student := range students {
		fmt.Printf("  %d. %s: %d\n", i+1, student.Name, student.Score)
	}

	fmt.Println("\n=== Map ของ Structs ===")

	// Map ที่ key เป็น int, value เป็น struct
	employeeMap := map[int]Employee{
		1: {
			ID:    1,
			Name:  "John Smith",
			Email: "john@company.com",
			Address: Address{
				Street:  "456 Oak Ave",
				City:    "Bangkok",
				Country: "Thailand",
			},
			Salary: 60000,
		},
		2: {
			ID:    2,
			Name:  "Jane Wilson",
			Email: "jane@company.com",
			Address: Address{
				Street:  "789 Pine St",
				City:    "Chiang Mai",
				Country: "Thailand",
			},
			Salary: 65000,
		},
	}

	fmt.Println("Employees by ID:")
	for id, emp := range employeeMap {
		fmt.Printf("  ID %d: %s - %s (Salary: %.2f)\n", 
			id, emp.Name, emp.Email, emp.Salary)
	}

	// เพิ่มพนักงานใหม่
	employeeMap[3] = Employee{
		ID:    3,
		Name:  "Bob Johnson",
		Email: "bob@company.com",
		Address: Address{
			Street:  "321 Elm St",
			City:    "Phuket",
			Country: "Thailand",
		},
		Salary: 58000,
	}

	fmt.Printf("Added employee 3: %s\n", employeeMap[3].Name)

	fmt.Println("\n=== ระบบจัดการสินค้าขั้นสูง ===")

	type Product struct {
		ID          int
		Name        string
		Description string
		Price       float64
		Category    string
		InStock     bool
		Quantity    int
		Tags        []string
		CreatedAt   time.Time
	}

	type ProductManager struct {
		products map[int]Product
		nextID   int
	}

	// สร้าง ProductManager
	pm := &ProductManager{
		products: make(map[int]Product),
		nextID:   1,
	}

	// เพิ่มสินค้า
	pm.AddProduct("Laptop", "High-performance laptop", 25000, "Electronics", 10, []string{"computer", "portable"})
	pm.AddProduct("Book", "Programming guide", 500, "Education", 50, []string{"programming", "learning"})
	pm.AddProduct("Phone", "Smartphone", 15000, "Electronics", 25, []string{"mobile", "communication"})

	fmt.Println("Product Management System:")
	pm.ListProducts()

	// ค้นหาสินค้า
	if product, found := pm.FindByID(1); found {
		fmt.Printf("\nFound product: %s - %.2f บาท\n", product.Name, product.Price)
	}

	// กรองตาม category
	electronics := pm.GetByCategory("Electronics")
	fmt.Printf("\nElectronics products (%d items):\n", len(electronics))
	for _, product := range electronics {
		fmt.Printf("  %s: %.2f บาท (Stock: %d)\n", product.Name, product.Price, product.Quantity)
	}

	// หาสินค้าที่มีในสต็อก
	available := pm.GetAvailable()
	fmt.Printf("\nAvailable products: %d items\n", len(available))

	// เรียงตามราคา
	pm.SortByPrice()
	fmt.Println("\nProducts sorted by price:")
	pm.ListProducts()

	fmt.Println("\n=== ระบบจัดการผู้ใช้ขั้นสูง ===")

	type UserProfile struct {
		ID        int
		Username  string
		Email     string
		FullName  string
		CreatedAt time.Time
		IsActive  bool
		Roles     []string
		Settings  map[string]interface{}
	}

	type UserRepository struct {
		users  map[int]UserProfile
		nextID int
	}

	// สร้าง UserRepository
	ur := &UserRepository{
		users:  make(map[int]UserProfile),
		nextID: 1,
	}

	// เพิ่มผู้ใช้
	ur.Create("john_doe", "john@example.com", "John Doe", []string{"user"})
	ur.Create("jane_admin", "jane@example.com", "Jane Smith", []string{"admin", "user"})
	ur.Create("bob_mod", "bob@example.com", "Bob Wilson", []string{"moderator", "user"})

	fmt.Println("User Management System:")
	ur.ListUsers()

	// ค้นหาผู้ใช้
	if user, found := ur.GetByUsername("john_doe"); found {
		fmt.Printf("\nFound user: %s (%s)\n", user.FullName, user.Email)
	}

	// อัพเดทผู้ใช้
	updates := map[string]interface{}{
		"email":    "john.doe@newdomain.com",
		"isActive": false,
	}
	if ur.Update(1, updates) {
		fmt.Println("User updated successfully")
	}

	// หาผู้ใช้ตาม role
	admins := ur.GetByRole("admin")
	fmt.Printf("\nAdmin users (%d):\n", len(admins))
	for _, user := range admins {
		fmt.Printf("  %s (%s)\n", user.Username, user.FullName)
	}

	fmt.Println("\n=== การจัดการข้อมูลซับซ้อน ===")

	// ระบบจัดการห้องเรียนและคอร์ส
	type Course struct {
		ID          int
		Name        string
		Description string
		Instructor  string
		Credits     int
		Students    []int // Student IDs
		Schedule    map[string]string // day -> time
	}

	type StudentRecord struct {
		StudentID int
		CourseID  int
		Grade     string
		Score     int
		Semester  string
	}

	type AcademicSystem struct {
		students []Student
		courses  map[int]Course
		records  []StudentRecord
	}

	// สร้างระบบวิชาการ
	academic := &AcademicSystem{
		students: students, // ใช้ students จากข้างต้น
		courses:  make(map[int]Course),
		records:  []StudentRecord{},
	}

	// เพิ่มคอร์ส
	academic.courses[1] = Course{
		ID:          1,
		Name:        "Data Structures",
		Description: "Introduction to data structures and algorithms",
		Instructor:  "Dr. Smith",
		Credits:     3,
		Students:    []int{1, 2, 3},
		Schedule: map[string]string{
			"Monday":    "09:00-10:30",
			"Wednesday": "09:00-10:30",
			"Friday":    "09:00-10:30",
		},
	}

	academic.courses[2] = Course{
		ID:          2,
		Name:        "Web Development",
		Description: "Modern web development techniques",
		Instructor:  "Prof. Johnson",
		Credits:     4,
		Students:    []int{1, 4},
		Schedule: map[string]string{
			"Tuesday":  "14:00-16:00",
			"Thursday": "14:00-16:00",
		},
	}

	// เพิ่มผลการเรียน
	academic.records = append(academic.records,
		StudentRecord{1, 1, "A", 95, "Fall 2024"},
		StudentRecord{2, 1, "B", 87, "Fall 2024"},
		StudentRecord{3, 1, "A", 92, "Fall 2024"},
		StudentRecord{1, 2, "A", 94, "Fall 2024"},
	)

	fmt.Println("Academic System:")
	fmt.Println("Courses:")
	for id, course := range academic.courses {
		fmt.Printf("  %d. %s (%d credits) - %s\n", 
			id, course.Name, course.Credits, course.Instructor)
		fmt.Printf("     Students enrolled: %d\n", len(course.Students))
		fmt.Printf("     Schedule: ")
		for day, time := range course.Schedule {
			fmt.Printf("%s %s, ", day, time)
		}
		fmt.Println()
	}

	// วิเคราะห์ผลการเรียน
	fmt.Println("\nStudent Performance Analysis:")
	studentGrades := make(map[int][]StudentRecord)
	for _, record := range academic.records {
		studentGrades[record.StudentID] = append(studentGrades[record.StudentID], record)
	}

	for studentID, records := range studentGrades {
		// หาชื่อนักเรียน
		var studentName string
		for _, student := range academic.students {
			if student.ID == studentID {
				studentName = student.Name
				break
			}
		}

		fmt.Printf("Student: %s (ID: %d)\n", studentName, studentID)
		totalScore := 0
		for _, record := range records {
			courseName := academic.courses[record.CourseID].Name
			fmt.Printf("  %s: %s (%d)\n", courseName, record.Grade, record.Score)
			totalScore += record.Score
		}
		average := float64(totalScore) / float64(len(records))
		fmt.Printf("  Average: %.2f\n\n", average)
	}

	fmt.Println("=== การใช้ Interfaces ===")

	// กำหนด interface
	type Shape interface {
		Area() float64
		Perimeter() float64
	}

	type Circle struct {
		Radius float64
	}

	// Rectangle ใช้จากข้างต้น

	// สร้าง slice ของ shapes
	shapes := []Shape{
		Rectangle{Width: 10, Height: 5},
		Circle{Radius: 3},
		Rectangle{Width: 8, Height: 8},
		Circle{Radius: 5},
	}

	fmt.Println("Shape calculations:")
	totalArea := 0.0
	for i, shape := range shapes {
		area := shape.Area()
		perimeter := shape.Perimeter()
		totalArea += area
		
		fmt.Printf("  Shape %d: Area=%.2f, Perimeter=%.2f\n", i+1, area, perimeter)
	}
	fmt.Printf("Total area: %.2f\n", totalArea)
}

// Methods สำหรับ Rectangle
func (r Rectangle) Area() float64 {
	return r.Width * r.Height
}

func (r Rectangle) Perimeter() float64 {
	return 2 * (r.Width + r.Height)
}

func (r *Rectangle) Scale(factor float64) {
	r.Width *= factor
	r.Height *= factor
}

// Methods สำหรับ Circle
func (c Circle) Area() float64 {
	return 3.14159 * c.Radius * c.Radius
}

func (c Circle) Perimeter() float64 {
	return 2 * 3.14159 * c.Radius
}

// Methods สำหรับ ProductManager
func (pm *ProductManager) AddProduct(name, description string, price float64, category string, quantity int, tags []string) {
	product := Product{
		ID:          pm.nextID,
		Name:        name,
		Description: description,
		Price:       price,
		Category:    category,
		InStock:     quantity > 0,
		Quantity:    quantity,
		Tags:        tags,
		CreatedAt:   time.Now(),
	}
	pm.products[pm.nextID] = product
	pm.nextID++
}

func (pm *ProductManager) FindByID(id int) (Product, bool) {
	product, exists := pm.products[id]
	return product, exists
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
		if product.InStock && product.Quantity > 0 {
			result = append(result, product)
		}
	}
	return result
}

func (pm *ProductManager) SortByPrice() {
	// สร้าง slice จาก map เพื่อเรียงลำดับ
	var products []Product
	for _, product := range pm.products {
		products = append(products, product)
	}
	
	sort.Slice(products, func(i, j int) bool {
		return products[i].Price < products[j].Price
	})
	
	// อัพเดท map
	pm.products = make(map[int]Product)
	for _, product := range products {
		pm.products[product.ID] = product
	}
}

func (pm *ProductManager) ListProducts() {
	for id, product := range pm.products {
		status := "In Stock"
		if !product.InStock {
			status = "Out of Stock"
		}
		fmt.Printf("  ID %d: %s - %.2f บาท (%s) [%s] Qty: %d\n", 
			id, product.Name, product.Price, product.Category, status, product.Quantity)
	}
}

// Methods สำหรับ UserRepository
func (ur *UserRepository) Create(username, email, fullName string, roles []string) *UserProfile {
	user := UserProfile{
		ID:        ur.nextID,
		Username:  username,
		Email:     email,
		FullName:  fullName,
		CreatedAt: time.Now(),
		IsActive:  true,
		Roles:     roles,
		Settings:  make(map[string]interface{}),
	}
	ur.users[user.ID] = user
	ur.nextID++
	return &user
}

func (ur *UserRepository) GetByID(id int) (*UserProfile, bool) {
	user, exists := ur.users[id]
	if exists {
		return &user, true
	}
	return nil, false
}

func (ur *UserRepository) GetByUsername(username string) (*UserProfile, bool) {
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

	if email, ok := updates["email"].(string); ok {
		user.Email = email
	}
	if fullName, ok := updates["fullName"].(string); ok {
		user.FullName = fullName
	}
	if isActive, ok := updates["isActive"].(bool); ok {
		user.IsActive = isActive
	}

	ur.users[id] = user
	return true
}

func (ur *UserRepository) GetByRole(role string) []UserProfile {
	var result []UserProfile
	for _, user := range ur.users {
		for _, userRole := range user.Roles {
			if userRole == role {
				result = append(result, user)
				break
			}
		}
	}
	return result
}

func (ur *UserRepository) ListUsers() {
	for id, user := range ur.users {
		status := "Active"
		if !user.IsActive {
			status = "Inactive"
		}
		fmt.Printf("  ID %d: %s (%s) - %s [%s] Roles: %v\n", 
			id, user.Username, user.FullName, user.Email, status, user.Roles)
	}
}