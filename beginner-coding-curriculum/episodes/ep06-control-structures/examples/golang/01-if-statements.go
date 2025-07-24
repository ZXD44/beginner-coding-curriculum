// ตัวอย่าง if statements ใน Golang
package main

import (
	"fmt"
	"strconv"
	"strings"
)

func main() {
	fmt.Println("=== ตัวอย่าง if statements ===")

	// 1. if statement พื้นฐาน
	age := 20
	if age >= 18 {
		fmt.Println("1. คุณสามารถออกเสียงเลือกตั้งได้")
	}

	// 2. if-else statement
	score := 75
	if score >= 80 {
		fmt.Println("2. เกรด A")
	} else {
		fmt.Println("2. เกรด B หรือต่ำกว่า")
	}

	// 3. else if statement
	grade := 85
	if grade >= 90 {
		fmt.Println("3. เกรด A+")
	} else if grade >= 80 {
		fmt.Println("3. เกรด A")
	} else if grade >= 70 {
		fmt.Println("3. เกรด B")
	} else if grade >= 60 {
		fmt.Println("3. เกรด C")
	} else {
		fmt.Println("3. เกรด F")
	}

	// 4. if with short statement
	if temperature := 30; temperature > 25 {
		fmt.Printf("4. อากาศร้อน (%d°C)\n", temperature)
	} else {
		fmt.Printf("4. อากาศเย็น (%d°C)\n", temperature)
	}
	// ตัวแปร temperature ใช้ได้เฉพาะใน if-else block นี้

	// 5. Multiple conditions
	isWeekend := true
	hasWork := false

	if isWeekend && !hasWork {
		fmt.Println("5. วันหยุด ไม่มีงาน - พักผ่อนได้!")
	} else if isWeekend && hasWork {
		fmt.Println("5. วันหยุดแต่มีงาน - ต้องทำงาน")
	} else {
		fmt.Println("5. วันทำงาน")
	}

	// 6. Checking for nil (คล้าย null)
	var userName *string = nil
	if userName != nil {
		fmt.Printf("6. สวัสดี %s\n", *userName)
	} else {
		fmt.Println("6. กรุณาเข้าสู่ระบบ")
	}

	// 7. Checking slice length
	items := []string{"แอปเปิ้ล", "กล้วย"}
	if len(items) > 0 {
		fmt.Printf("7. มีสินค้า %d รายการ\n", len(items))
	} else {
		fmt.Println("7. ไม่มีสินค้า")
	}

	// 8. Complex condition
	userAge := 25
	hasLicense := true
	hasInsurance := true

	if userAge >= 18 && hasLicense && hasInsurance {
		fmt.Println("8. สามารถขับรถได้")
	} else {
		var missing []string
		if userAge < 18 {
			missing = append(missing, "อายุไม่ถึง 18")
		}
		if !hasLicense {
			missing = append(missing, "ไม่มีใบขับขี่")
		}
		if !hasInsurance {
			missing = append(missing, "ไม่มีประกัน")
		}
		fmt.Printf("8. ไม่สามารถขับรถได้: %s\n", strings.Join(missing, ", "))
	}

	// 9. Checking string values
	fmt.Println("\n9. ตรวจสอบค่า string:")
	gradeLetter := "A"
	if gradeLetter == "A+" || gradeLetter == "A" || gradeLetter == "A-" {
		fmt.Println("   เกรดดีมาก")
	} else if gradeLetter == "B+" || gradeLetter == "B" || gradeLetter == "B-" {
		fmt.Println("   เกรดดี")
	} else {
		fmt.Println("   เกรดปานกลางหรือต่ำกว่า")
	}

	// 10. Nested if statements
	fmt.Println("\n10. Nested if statements:")
	weatherCondition := "แดด"
	temp := 35

	if weatherCondition == "แดด" {
		if temp > 30 {
			fmt.Println("   อากาศร้อนมาก ควรอยู่ในร่ม")
		} else if temp > 20 {
			fmt.Println("   อากาศดี เหมาะสำหรับออกไปข้างนอก")
		} else {
			fmt.Println("   อากาศเย็นสบาย")
		}
	} else if weatherCondition == "ฝน" {
		fmt.Println("   ควรพกร่ม")
	} else {
		fmt.Println("   สภาพอากาศปกติ")
	}

	// 11. การใช้ if กับ function call
	fmt.Println("\n11. If กับ function call:")
	if result := divide(10, 2); result > 0 {
		fmt.Printf("   ผลหาร: %.2f\n", result)
	} else {
		fmt.Println("   ไม่สามารถหารได้")
	}

	// 12. การใช้ if กับ type assertion
	fmt.Println("\n12. If กับ type assertion:")
	var value interface{} = 42
	if num, ok := value.(int); ok {
		fmt.Printf("   เป็นตัวเลข: %d\n", num)
	} else {
		fmt.Println("   ไม่ใช่ตัวเลข")
	}

	// 13. การใช้ if กับ map lookup
	fmt.Println("\n13. If กับ map lookup:")
	person := map[string]int{
		"สมชาย":  25,
		"สมหญิง": 30,
	}

	if age, exists := person["สมชาย"]; exists {
		fmt.Printf("   สมชายอายุ %d ปี\n", age)
	} else {
		fmt.Println("   ไม่พบข้อมูลสมชาย")
	}

	// 14. การใช้ if กับ channel (advanced)
	fmt.Println("\n14. If กับ channel:")
	ch := make(chan int, 1)
	ch <- 42

	select {
	case value := <-ch:
		fmt.Printf("   ได้รับค่า: %d\n", value)
	default:
		fmt.Println("   ไม่มีข้อมูลใน channel")
	}

	// 15. การใช้ if กับ error handling
	fmt.Println("\n15. If กับ error handling:")
	if num, err := strconv.Atoi("123"); err != nil {
		fmt.Printf("   Error: %v\n", err)
	} else {
		fmt.Printf("   แปลงสำเร็จ: %d\n", num)
	}

	// ทดสอบกับ string ที่แปลงไม่ได้
	if num, err := strconv.Atoi("abc"); err != nil {
		fmt.Printf("   Error: %v\n", err)
	} else {
		fmt.Printf("   แปลงสำเร็จ: %d\n", num)
	}
}

// Helper function สำหรับตัวอย่าง
func divide(a, b float64) float64 {
	if b == 0 {
		return 0
	}
	return a / b
}