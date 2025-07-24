// ตัวอย่างการใช้งาน Logical Operators
package main

import "fmt"

func main() {
	fmt.Println("=== Logical Operators ===")

	// AND (&&)
	fmt.Println("=== AND (&&) ===")
	fmt.Printf("true && true: %t\n", true && true)    // true
	fmt.Printf("true && false: %t\n", true && false)  // false
	fmt.Printf("false && true: %t\n", false && true)  // false
	fmt.Printf("false && false: %t\n", false && false) // false

	// OR (||)
	fmt.Println("\n=== OR (||) ===")
	fmt.Printf("true || true: %t\n", true || true)    // true
	fmt.Printf("true || false: %t\n", true || false)  // true
	fmt.Printf("false || true: %t\n", false || true)  // true
	fmt.Printf("false || false: %t\n", false || false) // false

	// NOT (!)
	fmt.Println("\n=== NOT (!) ===")
	fmt.Printf("!true: %t\n", !true)    // false
	fmt.Printf("!false: %t\n", !false)  // true

	fmt.Println("\n=== Practical Examples ===")

	// ตัวอย่างการตรวจสอบสิทธิ์ขับรถ
	hasLicense := true
	hasInsurance := true
	age := 25

	if hasLicense && hasInsurance && age >= 18 {
		fmt.Println("✅ สามารถขับรถได้")
	} else {
		fmt.Println("❌ ไม่สามารถขับรถได้")
	}

	// ตัวอย่างการตรวจสอบวันหยุด
	isWeekend := false
	isHoliday := true

	if isWeekend || isHoliday {
		fmt.Println("🎉 วันนี้เป็นวันหยุด")
	} else {
		fmt.Println("💼 วันนี้เป็นวันทำงาน")
	}

	// ตัวอย่างการตรวจสอบสิทธิ์เข้าถึง
	isAdmin := false
	isModerator := true
	isOwner := false

	if isAdmin || isModerator || isOwner {
		fmt.Println("🔑 มีสิทธิ์จัดการระบบ")
	} else {
		fmt.Println("🚫 ไม่มีสิทธิ์จัดการระบบ")
	}

	// ตัวอย่างการใช้ NOT
	isLoggedIn := false

	if !isLoggedIn {
		fmt.Println("กรุณาเข้าสู่ระบบ")
	} else {
		fmt.Println("ยินดีต้อนรับ")
	}

	fmt.Println("\n=== Short-circuit Evaluation ===")

	// การใช้ && - ถ้าเงื่อนไขแรกเป็น false จะไม่เรียกฟังก์ชันที่สอง
	condition1 := false
	fmt.Println("ทดสอบ short-circuit กับ &&:")
	if condition1 && expensiveFunction() {
		fmt.Println("ทั้งสองเงื่อนไขเป็น true")
	} else {
		fmt.Println("เงื่อนไขแรกเป็น false, ไม่เรียกฟังก์ชันที่สอง")
	}

	// การใช้ || - ถ้าเงื่อนไขแรกเป็น true จะไม่เรียกฟังก์ชันที่สอง
	condition2 := true
	fmt.Println("\nทดสอบ short-circuit กับ ||:")
	if condition2 || expensiveFunction() {
		fmt.Println("เงื่อนไขแรกเป็น true, ไม่เรียกฟังก์ชันที่สอง")
	}

	fmt.Println("\n=== Complex Conditions ===")

	// ตัวอย่างการรวมเงื่อนไขซับซ้อน
	temperature := 28
	humidity := 70
	isRaining := false

	if (temperature > 25 && humidity > 60) || isRaining {
		fmt.Println("🌧️ อากาศชื้นหรือฝนตก - ควรเตรียมร่ม")
	} else {
		fmt.Println("☀️ อากาศดี")
	}

	// ตัวอย่างการตรวจสอบข้อมูลที่ซับซ้อน
	email := "user@example.com"
	password := "123456"
	agreeTerms := true

	if email != "" && password != "" && len(password) >= 6 && agreeTerms {
		fmt.Println("✅ ข้อมูลการสมัครสมาชิกถูกต้อง")
	} else {
		fmt.Println("❌ ข้อมูลการสมัครสมาชิกไม่ครบถ้วน")

		if email == "" {
			fmt.Println("- กรุณากรอกอีเมล")
		}
		if password == "" {
			fmt.Println("- กรุณากรอกรหัสผ่าน")
		}
		if password != "" && len(password) < 6 {
			fmt.Println("- รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร")
		}
		if !agreeTerms {
			fmt.Println("- กรุณายอมรับเงื่อนไขการใช้งาน")
		}
	}

	fmt.Println("\n=== การใช้กับ Slice และ Map ===")

	// การตรวจสอบ slice ว่าง
	var emptySlice []int
	numbers := []int{1, 2, 3, 4, 5}

	if emptySlice == nil {
		fmt.Println("emptySlice เป็น nil")
	}

	if len(emptySlice) == 0 {
		fmt.Println("emptySlice ว่าง")
	}

	if len(numbers) > 0 {
		fmt.Printf("numbers มี %d ตัว\n", len(numbers))
	}

	// การตรวจสอบ map
	userRoles := map[string]bool{
		"admin":     true,
		"moderator": false,
		"user":      true,
	}

	// ตรวจสอบว่า key มีอยู่หรือไม่
	if role, exists := userRoles["admin"]; exists && role {
		fmt.Println("ผู้ใช้เป็น admin และมีสิทธิ์")
	}

	if role, exists := userRoles["moderator"]; exists && !role {
		fmt.Println("ผู้ใช้เป็น moderator แต่ไม่มีสิทธิ์")
	}

	if _, exists := userRoles["guest"]; !exists {
		fmt.Println("ไม่พบบทบาท guest")
	}

	fmt.Println("\n=== การตรวจสอบข้อมูลแบบละเอียด ===")

	// ฟังก์ชันตรวจสอบข้อมูลผู้ใช้
	users := []struct {
		Name     string
		Age      int
		Email    string
		IsActive bool
	}{
		{"สมชาย", 25, "somchai@email.com", true},
		{"", 17, "minor@email.com", true},
		{"สมหญิง", 30, "", false},
		{"สมศักดิ์", 35, "somsak@email.com", true},
	}

	fmt.Println("การตรวจสอบข้อมูลผู้ใช้:")
	for i, user := range users {
		fmt.Printf("\nผู้ใช้ที่ %d:\n", i+1)
		fmt.Printf("  ชื่อ: %s\n", user.Name)
		fmt.Printf("  อายุ: %d\n", user.Age)
		fmt.Printf("  อีเมล: %s\n", user.Email)
		fmt.Printf("  สถานะ: %t\n", user.IsActive)

		// ตรวจสอบความถูกต้อง
		isValid := true
		var errors []string

		if user.Name == "" {
			isValid = false
			errors = append(errors, "ไม่มีชื่อ")
		}

		if user.Age < 18 {
			isValid = false
			errors = append(errors, "อายุต่ำกว่า 18 ปี")
		}

		if user.Email == "" {
			isValid = false
			errors = append(errors, "ไม่มีอีเมล")
		}

		if !user.IsActive {
			isValid = false
			errors = append(errors, "บัญชีไม่ได้เปิดใช้งาน")
		}

		if isValid {
			fmt.Println("  ✅ ข้อมูลถูกต้อง")
		} else {
			fmt.Println("  ❌ ข้อมูลไม่ถูกต้อง:")
			for _, err := range errors {
				fmt.Printf("    - %s\n", err)
			}
		}
	}

	fmt.Println("\n=== การใช้ในการค้นหา ===")

	// ค้นหาตัวเลขในลิสต์
	targetNumbers := []int{5, 15, 25}
	searchList := []int{1, 5, 10, 15, 20, 25, 30}

	for _, target := range targetNumbers {
		found := false
		for _, num := range searchList {
			if num == target {
				found = true
				break
			}
		}

		if found {
			fmt.Printf("✅ พบเลข %d ในลิสต์\n", target)
		} else {
			fmt.Printf("❌ ไม่พบเลข %d ในลิสต์\n", target)
		}
	}
}

// ฟังก์ชันที่ใช้เวลานาน
func expensiveFunction() bool {
	fmt.Println("  เรียกฟังก์ชันที่ใช้เวลานาน")
	return true
}