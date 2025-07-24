// ตัวอย่าง for loops ใน Golang
package main

import (
	"fmt"
	"strings"
)

func main() {
	fmt.Println("=== ตัวอย่าง for loops ===")

	// 1. Basic for loop
	fmt.Println("1. Basic for loop:")
	for i := 1; i <= 5; i++ {
		fmt.Printf("   รอบที่ %d\n", i)
	}

	// 2. For loop กับ slice
	fmt.Println("\n2. For loop กับ slice:")
	fruits := []string{"แอปเปิ้ล", "กล้วย", "ส้ม", "มะม่วง"}
	for i := 0; i < len(fruits); i++ {
		fmt.Printf("   %d. %s\n", i+1, fruits[i])
	}

	// 3. For range loop (วนผ่าน values)
	fmt.Println("\n3. For range loop:")
	colors := []string{"แดง", "เขียว", "น้ำเงิน"}
	for index, color := range colors {
		fmt.Printf("   %d. สี%s\n", index+1, color)
	}

	// 4. For range กับ slice (เฉพาะ value)
	fmt.Println("\n4. For range (เฉพาะ value):")
	animals := []string{"สุนัข", "แมว", "นก"}
	for _, animal := range animals {
		fmt.Printf("   สัตว์: %s\n", animal)
	}

	// 5. For range กับ map
	fmt.Println("\n5. For range กับ map:")
	person := map[string]interface{}{
		"name": "สมชาย",
		"age":  25,
		"city": "กรุงเทพ",
		"job":  "โปรแกรมเมอร์",
	}

	for key, value := range person {
		fmt.Printf("   %s: %v\n", key, value)
	}

	// 6. Nested for loops
	fmt.Println("\n6. Nested for loops (ตารางคูณ):")
	for i := 1; i <= 3; i++ {
		for j := 1; j <= 3; j++ {
			fmt.Printf("   %d × %d = %d\n", i, j, i*j)
		}
		fmt.Println("   ---")
	}

	// 7. For loop กับ step ที่ต่างกัน
	fmt.Println("\n7. For loop กับ step ต่างๆ:")

	// เลขคู่ 2-10
	fmt.Println("   เลขคู่ 2-10:")
	for i := 2; i <= 10; i += 2 {
		fmt.Printf("     %d\n", i)
	}

	// นับถอยหลัง
	fmt.Println("   นับถอยหลัง 5-1:")
	for i := 5; i >= 1; i-- {
		fmt.Printf("     %d\n", i)
	}

	// 8. For loop กับ string
	fmt.Println("\n8. For loop กับ string:")
	text := "Hello"
	for i := 0; i < len(text); i++ {
		fmt.Printf("   ตำแหน่ง %d: '%c'\n", i, text[i])
	}

	// 9. For range กับ string (รองรับ Unicode)
	fmt.Println("\n9. For range กับ string:")
	word := "สวัสดี"
	for index, char := range word {
		fmt.Printf("   ตำแหน่ง %d: '%c'\n", index, char)
	}

	// 10. การใช้ for loop สร้าง slice ใหม่
	fmt.Println("\n10. สร้าง slice ใหม่ด้วย for loop:")
	numbers := []int{1, 2, 3, 4, 5}
	var squares []int

	for _, num := range numbers {
		squares = append(squares, num*num)
	}
	fmt.Printf("   ตัวเลขเดิม: %v\n", numbers)
	fmt.Printf("   ยกกำลังสอง: %v\n", squares)

	// 11. การหาค่าใน slice
	fmt.Println("\n11. การหาค่าใน slice:")
	scores := []int{85, 92, 78, 96, 88}
	maxScore := scores[0]
	minScore := scores[0]

	for _, score := range scores {
		if score > maxScore {
			maxScore = score
		}
		if score < minScore {
			minScore = score
		}
	}

	fmt.Printf("   คะแนนสูงสุด: %d\n", maxScore)
	fmt.Printf("   คะแนนต่ำสุด: %d\n", minScore)

	// 12. การกรองข้อมูลด้วย for loop
	fmt.Println("\n12. การกรองข้อมูล:")
	allNumbers := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
	var evenNumbers, oddNumbers []int

	for _, num := range allNumbers {
		if num%2 == 0 {
			evenNumbers = append(evenNumbers, num)
		} else {
			oddNumbers = append(oddNumbers, num)
		}
	}

	fmt.Printf("   เลขคู่: %v\n", evenNumbers)
	fmt.Printf("   เลขคี่: %v\n", oddNumbers)

	// 13. For loop กับ 2D slice
	fmt.Println("\n13. For loop กับ 2D slice:")
	matrix := [][]int{
		{1, 2, 3},
		{4, 5, 6},
		{7, 8, 9},
	}

	for i, row := range matrix {
		var rowStr []string
		for _, val := range row {
			rowStr = append(rowStr, fmt.Sprintf("%d", val))
		}
		fmt.Printf("   แถว %d: %s\n", i+1, strings.Join(rowStr, " "))
	}

	// 14. For as while loop
	fmt.Println("\n14. For as while loop:")
	count := 1
	for count <= 5 {
		fmt.Printf("   นับ: %d\n", count)
		count++
	}

	// 15. Infinite for loop กับ break
	fmt.Println("\n15. Infinite for loop กับ break:")
	counter := 0
	for {
		counter++
		fmt.Printf("   รอบที่ %d\n", counter)
		if counter >= 5 {
			fmt.Println("   ถึงเงื่อนไขแล้ว - หยุด")
			break
		}
	}

	// 16. For loop กับ channel (advanced)
	fmt.Println("\n16. For loop กับ channel:")
	ch := make(chan int, 5)
	
	// ส่งข้อมูลเข้า channel
	for i := 1; i <= 5; i++ {
		ch <- i
	}
	close(ch) // ปิด channel

	// อ่านข้อมูลจาก channel
	for value := range ch {
		fmt.Printf("   ได้รับค่า: %d\n", value)
	}

	// 17. For loop กับ struct slice
	fmt.Println("\n17. For loop กับ struct slice:")
	type Student struct {
		Name string
		Age  int
	}

	students := []Student{
		{"สมชาย", 20},
		{"สมหญิง", 22},
		{"สมศักดิ์", 19},
	}

	for index, student := range students {
		fmt.Printf("   %d. %s อายุ %d ปี\n", index+1, student.Name, student.Age)
	}

	// 18. For loop กับ pointer slice
	fmt.Println("\n18. For loop กับ pointer slice:")
	nums := []*int{}
	for i := 1; i <= 3; i++ {
		val := i * 10
		nums = append(nums, &val)
	}

	for index, ptr := range nums {
		fmt.Printf("   Index %d: %d (address: %p)\n", index, *ptr, ptr)
	}

	// 19. For loop กับ multiple assignment
	fmt.Println("\n19. Multiple assignment ใน for loop:")
	coordinates := [][2]int{{1, 2}, {3, 4}, {5, 6}}

	for index, coord := range coordinates {
		x, y := coord[0], coord[1]
		fmt.Printf("   จุดที่ %d: (%d, %d)\n", index+1, x, y)
	}

	// 20. For loop กับ error handling
	fmt.Println("\n20. For loop กับ error handling:")
	data := []string{"10", "abc", "20", "xyz", "30"}

	for index, item := range data {
		fmt.Printf("   ประมวลผล item %d: '%s'\n", index, item)
		
		if num, err := parseNumber(item); err != nil {
			fmt.Printf("     Error: %v\n", err)
		} else {
			fmt.Printf("     ตัวเลข: %d, กำลังสอง: %d\n", num, num*num)
		}
	}
}

// Helper function สำหรับตัวอย่าง
func parseNumber(s string) (int, error) {
	// จำลองการแปลง string เป็น int
	switch s {
	case "10":
		return 10, nil
	case "20":
		return 20, nil
	case "30":
		return 30, nil
	default:
		return 0, fmt.Errorf("'%s' ไม่ใช่ตัวเลขที่รองรับ", s)
	}
}