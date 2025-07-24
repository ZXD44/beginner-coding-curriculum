// ตัวอย่างการใช้งาน Arrays และ Slices ใน Golang

package main

import (
	"fmt"
	"sort"
)

func main() {
	fmt.Println("=== Arrays (อาร์เรย์) ===")

	// การสร้าง Array
	var numbers [5]int                    // Array ของ int ขนาด 5 (ค่าเริ่มต้นเป็น 0)
	var fruits [3]string                  // Array ของ string ขนาด 3
	colors := [3]string{"red", "green", "blue"}
	scores := [5]int{85, 92, 78, 96, 88}

	// ให้ Go คำนวณขนาดเอง
	auto := [...]int{1, 2, 3, 4, 5}      // ขนาด 5

	fmt.Println("Numbers:", numbers)      // [0 0 0 0 0]
	fmt.Println("Fruits:", fruits)        // [  ] (empty strings)
	fmt.Println("Colors:", colors)        // [red green blue]
	fmt.Println("Scores:", scores)        // [85 92 78 96 88]
	fmt.Println("Auto:", auto)            // [1 2 3 4 5]

	fmt.Println("\n=== การเข้าถึงและแก้ไข Arrays ===")

	// เข้าถึงข้อมูลด้วย index
	fmt.Println("First score:", scores[0])    // 85
	fmt.Println("Last score:", scores[4])     // 88

	// แก้ไขข้อมูล
	scores[2] = 95
	fmt.Println("After change:", scores)      // [85 92 95 96 88]

	// หาความยาวของ Array
	fmt.Println("Array length:", len(scores)) // 5

	// วนลูปผ่าน Array
	fmt.Println("Loop with index:")
	for i := 0; i < len(scores); i++ {
		fmt.Printf("  Index %d: %d\n", i, scores[i])
	}

	fmt.Println("Loop with range:")
	for index, value := range scores {
		fmt.Printf("  Index %d: %d\n", index, value)
	}

	fmt.Println("Loop values only:")
	for _, value := range scores {
		fmt.Printf("  Value: %d\n", value)
	}

	fmt.Println("\n=== Slices (สไลซ์) ===")

	// การสร้าง Slice
	var nums []int                        // Slice ว่าง
	fruits2 := []string{"apple", "banana"} // Slice พร้อมข้อมูล

	// สร้างด้วย make
	grades := make([]int, 5)              // Slice ขนาด 5 (ค่าเริ่มต้นเป็น 0)
	capacity := make([]int, 3, 10)        // length=3, capacity=10

	fmt.Println("Empty slice:", nums)      // []
	fmt.Println("Fruits slice:", fruits2) // [apple banana]
	fmt.Println("Grades:", grades)        // [0 0 0 0 0]
	fmt.Println("Capacity slice:", capacity) // [0 0 0]

	// ตรวจสอบ length และ capacity
	fmt.Printf("Capacity slice - Length: %d, Capacity: %d\n", len(capacity), cap(capacity))

	fmt.Println("\n=== การเพิ่มและลบข้อมูลใน Slice ===")

	fruits2 = []string{"apple", "banana"}

	// เพิ่มข้อมูลด้วย append
	fruits2 = append(fruits2, "orange")
	fmt.Println("After append:", fruits2) // [apple banana orange]

	// เพิ่มหลายตัวพร้อมกัน
	fruits2 = append(fruits2, "mango", "grape")
	fmt.Println("After multiple append:", fruits2) // [apple banana orange mango grape]

	// เพิ่ม slice อื่น
	moreFruits := []string{"kiwi", "pineapple"}
	fruits2 = append(fruits2, moreFruits...)
	fmt.Println("After append slice:", fruits2) // [apple banana orange mango grape kiwi pineapple]

	// ลบข้อมูล (ไม่มี built-in function)
	// ลบตำแหน่งที่ 2 (orange)
	fruits2 = append(fruits2[:2], fruits2[3:]...)
	fmt.Println("After remove index 2:", fruits2) // [apple banana mango grape kiwi pineapple]

	fmt.Println("\n=== Slicing (การตัดส่วน) ===")

	numbers2 := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}

	// Slicing syntax: slice[start:end]
	fmt.Println("Original:", numbers2)
	fmt.Println("numbers2[2:5]:", numbers2[2:5])   // [3 4 5]
	fmt.Println("numbers2[:4]:", numbers2[:4])     // [1 2 3 4] (จากต้นถึง index 3)
	fmt.Println("numbers2[6:]:", numbers2[6:])     // [7 8 9 10] (จาก index 6 ถึงท้าย)
	fmt.Println("numbers2[:]:", numbers2[:])       // [1 2 3 4 5 6 7 8 9 10] (ทั้งหมด)

	// Slicing พร้อม capacity
	sub := numbers2[2:5:8]       // start:2, end:5, capacity:8-2=6
	fmt.Printf("Sub slice: %v, Len: %d, Cap: %d\n", sub, len(sub), cap(sub))

	fmt.Println("\n=== การคัดลอก Slice ===")

	original := []int{1, 2, 3, 4, 5}

	// การคัดลอกแบบ shallow (อ้างอิงเดียวกัน)
	shallow := original
	shallow[0] = 99
	fmt.Println("Original after shallow copy change:", original) // [99 2 3 4 5] - เปลี่ยนด้วย!

	// การคัดลอกแบบ deep (คัดลอกจริง)
	original = []int{1, 2, 3, 4, 5}  // reset
	deep := make([]int, len(original))
	copy(deep, original)
	deep[0] = 99
	fmt.Println("Original after deep copy change:", original) // [1 2 3 4 5] - ไม่เปลี่ยน
	fmt.Println("Deep copy:", deep)                           // [99 2 3 4 5]

	fmt.Println("\n=== การเรียงลำดับ Slice ===")

	unsorted := []int{64, 34, 25, 12, 22, 11, 90}
	fmt.Println("Before sort:", unsorted)

	// เรียงลำดับจากน้อยไปมาก
	sort.Ints(unsorted)
	fmt.Println("After sort (ascending):", unsorted)

	// เรียงลำดับจากมากไปน้อย
	sort.Sort(sort.Reverse(sort.IntSlice(unsorted)))
	fmt.Println("After sort (descending):", unsorted)

	// เรียงลำดับ strings
	words := []string{"banana", "apple", "cherry", "date"}
	fmt.Println("Before sort:", words)
	sort.Strings(words)
	fmt.Println("After sort:", words)

	fmt.Println("\n=== การค้นหาใน Slice ===")

	numbers3 := []int{10, 20, 30, 40, 50}

	// ฟังก์ชันหาค่าใน slice
	findInSlice := func(slice []int, target int) int {
		for i, v := range slice {
			if v == target {
				return i
			}
		}
		return -1
	}

	index := findInSlice(numbers3, 30)
	if index != -1 {
		fmt.Printf("Found 30 at index %d\n", index)
	} else {
		fmt.Println("30 not found")
	}

	// ฟังก์ชันตรวจสอบว่ามีค่าหรือไม่
	contains := func(slice []int, target int) bool {
		return findInSlice(slice, target) != -1
	}

	fmt.Printf("Contains 40: %t\n", contains(numbers3, 40))
	fmt.Printf("Contains 60: %t\n", contains(numbers3, 60))

	fmt.Println("\n=== การกรองข้อมูลใน Slice ===")

	numbers4 := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}

	// ฟังก์ชันกรองเลขคู่
	filterEven := func(slice []int) []int {
		var result []int
		for _, v := range slice {
			if v%2 == 0 {
				result = append(result, v)
			}
		}
		return result
	}

	evenNumbers := filterEven(numbers4)
	fmt.Println("Even numbers:", evenNumbers)

	// ฟังก์ชันแปลงข้อมูล (map)
	mapSquare := func(slice []int) []int {
		result := make([]int, len(slice))
		for i, v := range slice {
			result[i] = v * v
		}
		return result
	}

	squared := mapSquare([]int{1, 2, 3, 4, 5})
	fmt.Println("Squared:", squared)

	fmt.Println("\n=== ตัวอย่างการใช้งานจริง ===")

	// ระบบจัดการคะแนนนักเรียน
	type Student struct {
		Name  string
		Score int
	}

	students := []Student{
		{"Alice", 95},
		{"Bob", 87},
		{"Charlie", 92},
		{"Diana", 78},
		{"Eve", 89},
	}

	fmt.Println("Students:")
	for i, student := range students {
		fmt.Printf("  %d. %s: %d\n", i+1, student.Name, student.Score)
	}

	// คำนวณคะแนนเฉลี่ย
	total := 0
	for _, student := range students {
		total += student.Score
	}
	average := float64(total) / float64(len(students))
	fmt.Printf("Average score: %.2f\n", average)

	// หานักเรียนที่ได้คะแนนสูงสุด
	maxScore := 0
	var topStudent Student
	for _, student := range students {
		if student.Score > maxScore {
			maxScore = student.Score
			topStudent = student
		}
	}
	fmt.Printf("Top student: %s with %d points\n", topStudent.Name, topStudent.Score)

	// หานักเรียนที่ได้คะแนนมากกว่า 85
	highPerformers := []Student{}
	for _, student := range students {
		if student.Score > 85 {
			highPerformers = append(highPerformers, student)
		}
	}

	fmt.Println("High performers (>85):")
	for _, student := range highPerformers {
		fmt.Printf("  %s: %d\n", student.Name, student.Score)
	}

	// เรียงลำดับนักเรียนตามคะแนน
	sort.Slice(students, func(i, j int) bool {
		return students[i].Score > students[j].Score // เรียงจากมากไปน้อย
	})

	fmt.Println("Students sorted by score (descending):")
	for i, student := range students {
		fmt.Printf("  %d. %s: %d\n", i+1, student.Name, student.Score)
	}

	fmt.Println("\n=== การจัดการ Shopping Cart ===")

	type Product struct {
		Name     string
		Price    float64
		Quantity int
	}

	cart := []Product{
		{"Apple", 30.0, 3},
		{"Banana", 20.0, 5},
		{"Orange", 25.0, 2},
	}

	fmt.Println("Shopping Cart:")
	totalPrice := 0.0
	for i, item := range cart {
		itemTotal := item.Price * float64(item.Quantity)
		totalPrice += itemTotal
		fmt.Printf("  %d. %s: %.2f x %d = %.2f บาท\n", 
			i+1, item.Name, item.Price, item.Quantity, itemTotal)
	}
	fmt.Printf("Total: %.2f บาท\n", totalPrice)

	// เพิ่มสินค้าใหม่
	cart = append(cart, Product{"Mango", 35.0, 1})
	fmt.Println("After adding Mango:", len(cart), "items")

	// หาสินค้าที่ราคาแพงกว่า 25 บาท
	expensiveItems := []Product{}
	for _, item := range cart {
		if item.Price > 25.0 {
			expensiveItems = append(expensiveItems, item)
		}
	}

	fmt.Println("Expensive items (>25 บาท):")
	for _, item := range expensiveItems {
		fmt.Printf("  %s: %.2f บาท\n", item.Name, item.Price)
	}

	fmt.Println("\n=== การจัดการ Matrix (2D Slice) ===")

	// สร้าง 2D slice (matrix)
	matrix := [][]int{
		{1, 2, 3},
		{4, 5, 6},
		{7, 8, 9},
	}

	fmt.Println("Matrix:")
	for i, row := range matrix {
		fmt.Printf("  Row %d: %v\n", i, row)
	}

	// เข้าถึงข้อมูลใน matrix
	fmt.Printf("Element at [1][2]: %d\n", matrix[1][2]) // 6

	// วนลูปผ่าน matrix
	fmt.Println("All elements:")
	for i, row := range matrix {
		for j, value := range row {
			fmt.Printf("  [%d][%d] = %d\n", i, j, value)
		}
	}

	// คำนวณผลรวมของแต่ละแถว
	fmt.Println("Row sums:")
	for i, row := range matrix {
		sum := 0
		for _, value := range row {
			sum += value
		}
		fmt.Printf("  Row %d sum: %d\n", i, sum)
	}

	// สร้าง matrix แบบ dynamic
	rows, cols := 3, 4
	dynamicMatrix := make([][]int, rows)
	for i := range dynamicMatrix {
		dynamicMatrix[i] = make([]int, cols)
	}

	// เติมข้อมูลใน dynamic matrix
	value := 1
	for i := 0; i < rows; i++ {
		for j := 0; j < cols; j++ {
			dynamicMatrix[i][j] = value
			value++
		}
	}

	fmt.Println("Dynamic matrix:")
	for i, row := range dynamicMatrix {
		fmt.Printf("  Row %d: %v\n", i, row)
	}
}