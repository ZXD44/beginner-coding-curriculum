// ตัวอย่างการใช้งาน Arithmetic Operators พื้นฐาน
package main

import "fmt"

func main() {
	fmt.Println("=== Arithmetic Operators ===")

	// การบวก (+)
	a := 10
	b := 5
	sum := a + b
	fmt.Printf("%d + %d = %d\n", a, b, sum) // 10 + 5 = 15

	// การลบ (-)
	difference := a - b
	fmt.Printf("%d - %d = %d\n", a, b, difference) // 10 - 5 = 5

	// การคูณ (*)
	product := a * b
	fmt.Printf("%d * %d = %d\n", a, b, product) // 10 * 5 = 50

	// การหาร (/)
	quotient := a / b
	fmt.Printf("%d / %d = %d\n", a, b, quotient) // 10 / 5 = 2

	// การหารเอาเศษ (%)
	remainder := a % b
	fmt.Printf("%d %% %d = %d\n", a, b, remainder) // 10 % 5 = 0

	fmt.Println("\n=== Float Operations ===")

	// การหารแบบทศนิยม
	floatA := 10.0
	floatB := 3.0
	floatResult := floatA / floatB
	fmt.Printf("%.1f / %.1f = %.6f\n", floatA, floatB, floatResult)

	// การแปลงเพื่อให้ได้ทศนิยม
	intResult := float64(a) / float64(3)
	fmt.Printf("%d / 3 (converted to float) = %.2f\n", a, intResult)

	fmt.Println("\n=== String Operations ===")

	// การบวก string
	firstName := "สม"
	lastName := "ชาย"
	fullName := firstName + lastName
	fmt.Printf("ชื่อเต็ม: %s\n", fullName) // ชื่อเต็ม: สมชาย

	// การบวก string กับตัวเลข (ต้องแปลงก่อน)
	age := 25
	message := "อายุ " + fmt.Sprintf("%d", age) + " ปี"
	fmt.Println(message) // อายุ 25 ปี

	fmt.Println("\n=== Increment/Decrement ===")

	// Go มีเฉพาะ post-increment และ post-decrement เท่านั้น
	counter := 5
	fmt.Printf("ค่าเดิม: %d\n", counter) // 5

	counter++ // เพิ่มค่า (ไม่สามารถใช้ ++counter ได้)
	fmt.Printf("หลัง counter++: %d\n", counter) // 6

	counter-- // ลดค่า (ไม่สามารถใช้ --counter ได้)
	fmt.Printf("หลัง counter--: %d\n", counter) // 5

	// ++ และ -- เป็น statement ไม่ใช่ expression
	// ไม่สามารถเขียนแบบนี้ได้: result := counter++
	// ต้องเขียนแยก:
	result := counter
	counter++
	fmt.Printf("result: %d, counter: %d\n", result, counter)

	fmt.Println("\n=== Practical Examples ===")

	// ตัวอย่างการคำนวณพื้นที่สี่เหลี่ยม
	length := 8
	width := 6
	area := length * width
	fmt.Printf("พื้นที่สี่เหลี่ยม %d x %d = %d ตารางหน่วย\n", length, width, area)

	// ตัวอย่างการคำนวณพื้นที่วงกลม
	radius := 5.0
	pi := 3.14159
	circleArea := pi * (radius * radius) // Go ไม่มี ** operator
	fmt.Printf("พื้นที่วงกลม รัศมี %.1f = %.2f\n", radius, circleArea)

	// ตัวอย่างการตรวจสอบเลขคู่/คี่
	numbers := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
	fmt.Println("\nการตรวจสอบเลขคู่/คี่:")
	for _, num := range numbers {
		if num%2 == 0 {
			fmt.Printf("%d เป็นเลขคู่\n", num)
		} else {
			fmt.Printf("%d เป็นเลขคี่\n", num)
		}
	}

	// ตัวอย่างการแบ่งหน้า
	totalItems := 47
	itemsPerPage := 10
	totalPages := totalItems/itemsPerPage + func() int {
		if totalItems%itemsPerPage > 0 {
			return 1
		}
		return 0
	}()

	fmt.Printf("\nการแบ่งหน้า:\n")
	fmt.Printf("รายการทั้งหมด: %d\n", totalItems)
	fmt.Printf("รายการต่อหน้า: %d\n", itemsPerPage)
	fmt.Printf("จำนวนหน้าทั้งหมด: %d\n", totalPages)

	// ตัวอย่างการคำนวณเวลา
	totalSeconds := 3665
	hours := totalSeconds / 3600
	minutes := (totalSeconds % 3600) / 60
	seconds := totalSeconds % 60

	fmt.Printf("\nการแปลงเวลา:\n")
	fmt.Printf("%d วินาที = %d ชั่วโมง %d นาที %d วินาที\n",
		totalSeconds, hours, minutes, seconds)

	// ตัวอย่างการใช้ในลูป
	fmt.Println("\nการใช้ในลูป:")
	for i := 0; i < 5; i++ {
		fmt.Printf("รอบที่ %d\n", i+1)
	}

	// ตัวอย่างการคำนวณค่าเฉลี่ย
	scores := []int{85, 92, 78, 96, 88}
	total := 0
	for _, score := range scores {
		total += score
	}
	average := float64(total) / float64(len(scores))
	fmt.Printf("\nคะแนน: %v\n", scores)
	fmt.Printf("คะแนนรวม: %d\n", total)
	fmt.Printf("คะแนนเฉลี่ย: %.2f\n", average)
}