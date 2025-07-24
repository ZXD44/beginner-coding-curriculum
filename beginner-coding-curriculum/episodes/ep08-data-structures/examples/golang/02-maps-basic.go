// ตัวอย่างการใช้งาน Maps พื้นฐานใน Golang

package main

import (
	"fmt"
	"sort"
)

func main() {
	fmt.Println("=== การสร้าง Maps ===")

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

	// Map ของ string เป็น int
	grades := map[string]int{
		"Alice":   95,
		"Bob":     87,
		"Charlie": 92,
	}

	fmt.Println("Ages map:", ages)        // map[]
	fmt.Println("Person map:", person)    // map[age:25 city:Bangkok isStudent:true name:John]
	fmt.Println("Scores map:", scores)    // map[]
	fmt.Println("Grades map:", grades)    // map[Alice:95 Bob:87 Charlie:92]

	fmt.Println("\n=== การเข้าถึงและแก้ไขข้อมูล ===")

	studentGrades := map[string]int{
		"John":  85,
		"Jane":  92,
		"Bob":   78,
	}

	// เข้าถึงข้อมูล
	fmt.Println("John's grade:", studentGrades["John"]) // 85

	// ตรวจสอบว่า key มีอยู่หรือไม่
	grade, exists := studentGrades["Alice"]
	if exists {
		fmt.Printf("Alice's grade: %d\n", grade)
	} else {
		fmt.Println("Alice not found")
	}

	// การใช้ zero value เมื่อ key ไม่มี
	fmt.Println("Non-existent key:", studentGrades["Unknown"]) // 0 (zero value ของ int)

	// แก้ไขข้อมูล
	studentGrades["John"] = 88
	fmt.Println("John's updated grade:", studentGrades["John"])

	// เพิ่มข้อมูลใหม่
	studentGrades["Alice"] = 94
	studentGrades["Charlie"] = 89

	fmt.Println("Updated grades:", studentGrades)

	fmt.Println("\n=== การลบข้อมูลและการวนลูป ===")

	fruits := map[string]int{
		"apple":  5,
		"banana": 3,
		"orange": 8,
		"mango":  2,
	}

	fmt.Println("Original fruits:", fruits)

	// ลบข้อมูล
	delete(fruits, "banana")
	fmt.Println("After deleting banana:", fruits)

	// ตรวจสอบหลังลบ
	_, exists = fruits["banana"]
	fmt.Printf("Banana exists: %t\n", exists)

	// วนลูปผ่าน Map
	fmt.Println("All fruits:")
	for key, value := range fruits {
		fmt.Printf("  %s: %d\n", key, value)
	}

	// วนลูปเฉพาะ keys
	fmt.Println("Fruit names:")
	for key := range fruits {
		fmt.Printf("  %s\n", key)
	}

	// วนลูปเฉพาะ values
	fmt.Println("Quantities:")
	for _, value := range fruits {
		fmt.Printf("  %d\n", value)
	}

	// หาจำนวน key-value pairs
	fmt.Printf("Map has %d items\n", len(fruits))

	fmt.Println("\n=== การใช้งาน Map ขั้นสูง ===")

	// Map ของ struct
	type Student struct {
		Name  string
		Age   int
		Grade string
	}

	students := map[int]Student{
		1: {"Alice Johnson", 20, "A"},
		2: {"Bob Smith", 19, "B"},
		3: {"Charlie Brown", 21, "A"},
	}

	fmt.Println("Students by ID:")
	for id, student := range students {
		fmt.Printf("  ID %d: %s (Age: %d, Grade: %s)\n", 
			id, student.Name, student.Age, student.Grade)
	}

	// เพิ่มนักเรียนใหม่
	students[4] = Student{"Diana Wilson", 20, "B"}

	// อัพเดทข้อมูลนักเรียน
	if student, exists := students[1]; exists {
		student.Grade = "A+"
		students[1] = student // ต้อง assign กลับเพราะ struct เป็น value type
		fmt.Printf("Updated student 1: %+v\n", students[1])
	}

	fmt.Println("\n=== Map ของ Slice ===")

	// Map ที่ value เป็น slice
	subjectStudents := map[string][]string{
		"Math":    {"Alice", "Bob", "Charlie"},
		"Physics": {"Alice", "Charlie", "Diana"},
		"Biology": {"Bob", "Diana"},
	}

	fmt.Println("Students by subject:")
	for subject, studentList := range subjectStudents {
		fmt.Printf("  %s: %v\n", subject, studentList)
	}

	// เพิ่มนักเรียนในวิชา Math
	subjectStudents["Math"] = append(subjectStudents["Math"], "Eve")
	fmt.Println("Math students after adding Eve:", subjectStudents["Math"])

	// เพิ่มวิชาใหม่
	subjectStudents["Chemistry"] = []string{"Alice", "Eve"}
	fmt.Println("Added Chemistry:", subjectStudents["Chemistry"])

	fmt.Println("\n=== Nested Maps ===")

	// Map ซ้อน Map
	company := map[string]map[string]interface{}{
		"info": {
			"name":    "Tech Corp",
			"founded": 2020,
			"city":    "Bangkok",
		},
		"stats": {
			"employees": 100,
			"revenue":   5000000,
			"profit":    1000000,
		},
	}

	fmt.Println("Company information:")
	fmt.Printf("  Name: %s\n", company["info"]["name"])
	fmt.Printf("  Founded: %d\n", company["info"]["founded"])
	fmt.Printf("  Employees: %d\n", company["stats"]["employees"])
	fmt.Printf("  Revenue: %d\n", company["stats"]["revenue"])

	// เพิ่มข้อมูลใหม่
	company["contact"] = map[string]interface{}{
		"email": "info@techcorp.com",
		"phone": "+66-2-123-4567",
	}

	fmt.Printf("  Email: %s\n", company["contact"]["email"])

	fmt.Println("\n=== การเรียงลำดับ Map ===")

	// Map ไม่มีลำดับ แต่เราสามารถเรียงลำดับ keys ได้
	inventory := map[string]int{
		"laptop": 10,
		"mouse":  25,
		"keyboard": 15,
		"monitor": 8,
	}

	fmt.Println("Original inventory (unordered):")
	for item, quantity := range inventory {
		fmt.Printf("  %s: %d\n", item, quantity)
	}

	// เรียงลำดับตาม keys
	var keys []string
	for key := range inventory {
		keys = append(keys, key)
	}
	sort.Strings(keys)

	fmt.Println("Inventory sorted by item name:")
	for _, key := range keys {
		fmt.Printf("  %s: %d\n", key, inventory[key])
	}

	// เรียงลำดับตาม values
	type KeyValue struct {
		Key   string
		Value int
	}

	var kvPairs []KeyValue
	for key, value := range inventory {
		kvPairs = append(kvPairs, KeyValue{key, value})
	}

	// เรียงตาม value (จากมากไปน้อย)
	sort.Slice(kvPairs, func(i, j int) bool {
		return kvPairs[i].Value > kvPairs[j].Value
	})

	fmt.Println("Inventory sorted by quantity (descending):")
	for _, kv := range kvPairs {
		fmt.Printf("  %s: %d\n", kv.Key, kv.Value)
	}

	fmt.Println("\n=== ตัวอย่างการใช้งานจริง ===")

	// ระบบจัดการสินค้า
	type Product struct {
		Name     string
		Price    float64
		Category string
		InStock  bool
	}

	products := map[int]Product{
		1: {"Laptop", 25000, "Electronics", true},
		2: {"Book", 300, "Education", true},
		3: {"Phone", 15000, "Electronics", false},
		4: {"Desk", 5000, "Furniture", true},
	}

	fmt.Println("Product Management System:")
	fmt.Println("All products:")
	for id, product := range products {
		status := "In Stock"
		if !product.InStock {
			status = "Out of Stock"
		}
		fmt.Printf("  ID %d: %s - %.2f บาท (%s) [%s]\n", 
			id, product.Name, product.Price, product.Category, status)
	}

	// ฟังก์ชันค้นหาสินค้าตาม ID
	findProduct := func(id int) (Product, bool) {
		product, exists := products[id]
		return product, exists
	}

	if product, found := findProduct(1); found {
		fmt.Printf("Found product: %s\n", product.Name)
	}

	// ฟังก์ชันกรองสินค้าตาม category
	getProductsByCategory := func(category string) map[int]Product {
		result := make(map[int]Product)
		for id, product := range products {
			if product.Category == category {
				result[id] = product
			}
		}
		return result
	}

	electronics := getProductsByCategory("Electronics")
	fmt.Println("Electronics products:")
	for id, product := range electronics {
		fmt.Printf("  ID %d: %s - %.2f บาท\n", id, product.Name, product.Price)
	}

	// ฟังก์ชันหาสินค้าที่มีในสต็อก
	getAvailableProducts := func() map[int]Product {
		result := make(map[int]Product)
		for id, product := range products {
			if product.InStock {
				result[id] = product
			}
		}
		return result
	}

	available := getAvailableProducts()
	fmt.Printf("Available products: %d items\n", len(available))

	// คำนวณมูลค่าสินค้าคงคลัง (เฉพาะที่มีในสต็อก)
	totalValue := 0.0
	for _, product := range available {
		totalValue += product.Price
	}
	fmt.Printf("Total inventory value: %.2f บาท\n", totalValue)

	fmt.Println("\n=== ระบบจัดการผู้ใช้ ===")

	type User struct {
		Username string
		Email    string
		Role     string
		Active   bool
	}

	users := map[int]User{
		1: {"john_doe", "john@example.com", "admin", true},
		2: {"jane_smith", "jane@example.com", "user", true},
		3: {"bob_wilson", "bob@example.com", "user", false},
	}

	fmt.Println("User Management System:")
	for id, user := range users {
		status := "Active"
		if !user.Active {
			status = "Inactive"
		}
		fmt.Printf("  ID %d: %s (%s) - %s [%s]\n", 
			id, user.Username, user.Email, user.Role, status)
	}

	// ฟังก์ชันเพิ่มผู้ใช้ใหม่
	addUser := func(id int, username, email, role string) {
		users[id] = User{username, email, role, true}
	}

	addUser(4, "alice_brown", "alice@example.com", "user")
	fmt.Println("Added new user Alice")

	// ฟังก์ชันอัพเดทผู้ใช้
	updateUser := func(id int, updates map[string]interface{}) bool {
		user, exists := users[id]
		if !exists {
			return false
		}

		if email, ok := updates["email"].(string); ok {
			user.Email = email
		}
		if role, ok := updates["role"].(string); ok {
			user.Role = role
		}
		if active, ok := updates["active"].(bool); ok {
			user.Active = active
		}

		users[id] = user
		return true
	}

	// อัพเดทผู้ใช้ ID 3
	updates := map[string]interface{}{
		"active": true,
		"role":   "moderator",
	}
	if updateUser(3, updates) {
		fmt.Printf("Updated user 3: %+v\n", users[3])
	}

	// ฟังก์ชันหาผู้ใช้ตาม role
	getUsersByRole := func(role string) map[int]User {
		result := make(map[int]User)
		for id, user := range users {
			if user.Role == role {
				result[id] = user
			}
		}
		return result
	}

	admins := getUsersByRole("admin")
	fmt.Printf("Admin users: %d\n", len(admins))
	for id, user := range admins {
		fmt.Printf("  ID %d: %s\n", id, user.Username)
	}

	// ฟังก์ชันลบผู้ใช้
	deleteUser := func(id int) bool {
		if _, exists := users[id]; exists {
			delete(users, id)
			return true
		}
		return false
	}

	if deleteUser(2) {
		fmt.Println("Deleted user ID 2")
	}

	fmt.Printf("Total users after deletion: %d\n", len(users))

	fmt.Println("\n=== การนับและสถิติ ===")

	// นับคำในข้อความ
	text := "hello world hello go programming world"
	words := []string{"hello", "world", "hello", "go", "programming", "world"}

	wordCount := make(map[string]int)
	for _, word := range words {
		wordCount[word]++
	}

	fmt.Println("Word count:")
	for word, count := range wordCount {
		fmt.Printf("  %s: %d\n", word, count)
	}

	// หาคำที่ปรากฏบ่อยที่สุด
	maxCount := 0
	var mostFrequent string
	for word, count := range wordCount {
		if count > maxCount {
			maxCount = count
			mostFrequent = word
		}
	}
	fmt.Printf("Most frequent word: %s (%d times)\n", mostFrequent, maxCount)

	// สถิติเกรดนักเรียน
	studentGrades2 := map[string][]int{
		"Alice":   {95, 87, 92, 89},
		"Bob":     {78, 85, 80, 82},
		"Charlie": {92, 94, 88, 91},
	}

	fmt.Println("Student grade statistics:")
	for student, grades := range studentGrades2 {
		total := 0
		for _, grade := range grades {
			total += grade
		}
		average := float64(total) / float64(len(grades))
		fmt.Printf("  %s: Average %.2f (Total: %d, Tests: %d)\n", 
			student, average, total, len(grades))
	}

	fmt.Println("\n=== การจัดกลุ่มข้อมูล ===")

	// จัดกลุ่มนักเรียนตามเกรด
	allStudents := []struct {
		Name  string
		Grade string
	}{
		{"Alice", "A"},
		{"Bob", "B"},
		{"Charlie", "A"},
		{"Diana", "B"},
		{"Eve", "A"},
		{"Frank", "C"},
	}

	gradeGroups := make(map[string][]string)
	for _, student := range allStudents {
		gradeGroups[student.Grade] = append(gradeGroups[student.Grade], student.Name)
	}

	fmt.Println("Students grouped by grade:")
	for grade, students := range gradeGroups {
		fmt.Printf("  Grade %s: %v\n", grade, students)
	}

	// จัดกลุ่มสินค้าตามราคา
	priceRanges := map[string][]string{
		"Budget":    {},
		"Mid-range": {},
		"Premium":   {},
	}

	for _, product := range products {
		if product.Price < 1000 {
			priceRanges["Budget"] = append(priceRanges["Budget"], product.Name)
		} else if product.Price < 10000 {
			priceRanges["Mid-range"] = append(priceRanges["Mid-range"], product.Name)
		} else {
			priceRanges["Premium"] = append(priceRanges["Premium"], product.Name)
		}
	}

	fmt.Println("Products grouped by price range:")
	for priceRange, productList := range priceRanges {
		if len(productList) > 0 {
			fmt.Printf("  %s: %v\n", priceRange, productList)
		}
	}
}