// ตัวอย่างที่ 1: ฟังก์ชันพื้นฐาน
// Basic Functions in Go

package main

import "fmt"

// 1. ฟังก์ชันง่ายๆ
func sayHello() {
	fmt.Println("สวัสดี! ฉันเป็นฟังก์ชัน")
}

// 2. ฟังก์ชันที่มีหลายบรรทัด
func introduceMyself() {
	fmt.Println("สวัสดีครับ!")
	fmt.Println("ผมชื่อ Go")
	fmt.Println("ยินดีที่ได้รู้จัก")
}

// 3. ฟังก์ชันที่รับ parameter
func greetPerson(name string) {
	fmt.Printf("สวัสดี %s!\n", name)
}

// 4. หลาย parameters
func introduce(name string, age int, city string) {
	fmt.Printf("ฉันชื่อ %s\n", name)
	fmt.Printf("อายุ %d ปี\n", age)
	fmt.Printf("อยู่ที่ %s\n", city)
}

// 5. Parameters ที่มี type เดียวกัน
func add(a, b int) int {
	return a + b
}

// 6. ฟังก์ชันที่ return ค่า
func calculateArea(width, height float64) float64 {
	area := width * height
	return area
}

// 7. ฟังก์ชันตรวจสอบเลขคู่คี่
func isEven(number int) bool {
	return number%2 == 0
}

// 8. Return หลายค่า
func getNameAndAge() (string, int) {
	return "สมชาย", 30
}

// 9. Named return values
func divide(a, b float64) (result float64, err error) {
	if b == 0 {
		err = fmt.Errorf("ไม่สามารถหารด้วย 0 ได้")
		return // return result, err (ค่าเริ่มต้น)
	}
	result = a / b
	return // return result, err
}

// 10. Variadic function (รับ parameters จำนวนไม่จำกัด)
func sumAll(numbers ...int) int {
	total := 0
	for _, num := range numbers {
		total += num
	}
	return total
}

// 11. ฟังก์ชันคำนวณ BMI
func calculateBMI(weight, height float64) (float64, string) {
	bmi := weight / (height * height)
	
	var category string
	switch {
	case bmi < 18.5:
		category = "น้ำหนักน้อย"
	case bmi < 25:
		category = "น้ำหนักปกติ"
	case bmi < 30:
		category = "น้ำหนักเกิน"
	default:
		category = "อ้วน"
	}
	
	return bmi, category
}

func main() {
	fmt.Println("=== ฟังก์ชันพื้นฐาน ===")
	
	// เรียกใช้ฟังก์ชันง่ายๆ
	sayHello()
	introduceMyself()
	
	fmt.Println("\n=== ฟังก์ชันที่มี Parameters ===")
	
	// ฟังก์ชันที่รับ parameter
	greetPerson("สมชาย")
	greetPerson("สมหญิง")
	
	// หลาย parameters
	introduce("สมศักดิ์", 25, "กรุงเทพ")
	
	fmt.Println("\n=== ฟังก์ชันที่ Return ค่า ===")
	
	// ฟังก์ชันที่ return ค่า
	result := add(5, 3)
	fmt.Printf("5 + 3 = %d\n", result)
	
	// คำนวณพื้นที่
	area := calculateArea(5.0, 3.0)
	fmt.Printf("พื้นที่ 5x3 = %.1f ตารางหน่วย\n", area)
	
	// ตรวจสอบเลขคู่คี่
	fmt.Printf("4 เป็นเลขคู่หรือไม่? %t\n", isEven(4))
	fmt.Printf("7 เป็นเลขคู่หรือไม่? %t\n", isEven(7))
	
	fmt.Println("\n=== Return หลายค่า ===")
	
	// Return หลายค่า
	name, age := getNameAndAge()
	fmt.Printf("ชื่อ: %s, อายุ: %d\n", name, age)
	
	// Named return values
	divResult, err := divide(10, 2)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	} else {
		fmt.Printf("10 ÷ 2 = %.2f\n", divResult)
	}
	
	// ทดสอบหารด้วย 0
	_, err2 := divide(10, 0)
	if err2 != nil {
		fmt.Printf("Error: %v\n", err2)
	}
	
	fmt.Println("\n=== Variadic Functions ===")
	
	// Variadic function
	fmt.Printf("sumAll(1, 2, 3) = %d\n", sumAll(1, 2, 3))
	fmt.Printf("sumAll(1, 2, 3, 4, 5) = %d\n", sumAll(1, 2, 3, 4, 5))
	
	// ส่ง slice
	nums := []int{10, 20, 30}
	fmt.Printf("sumAll(10, 20, 30) = %d\n", sumAll(nums...))
	
	fmt.Println("\n=== ฟังก์ชันที่ใช้งานได้จริง ===")
	
	// คำนวณ BMI
	bmi, category := calculateBMI(70, 1.75)
	fmt.Printf("BMI: %.2f (%s)\n", bmi, category)
	
	// ทดสอบกับค่าต่างๆ
	weights := []float64{50, 70, 90}
	heights := []float64{1.60, 1.75, 1.80}
	
	fmt.Println("\nตารางค่า BMI:")
	for i := 0; i < len(weights); i++ {
		bmi, cat := calculateBMI(weights[i], heights[i])
		fmt.Printf("น้ำหนัก %.0f กก. ส่วนสูง %.2f ม. -> BMI: %.2f (%s)\n", 
			weights[i], heights[i], bmi, cat)
	}
}