// ตัวอย่าง switch statements ใน Golang
package main

import (
	"fmt"
	"time"
)

func main() {
	fmt.Println("=== ตัวอย่าง switch statements ===")

	// 1. Basic switch statement
	day := "จันทร์"
	switch day {
	case "จันทร์":
		fmt.Println("1. วันแรกของสัปดาห์")
	case "ศุกร์":
		fmt.Println("1. วันสุดท้ายของสัปดาห์ทำงาน")
	case "เสาร์", "อาทิตย์": // Multiple values
		fmt.Println("1. วันหยุดสุดสัปดาห์")
	default:
		fmt.Println("1. วันธรรมดา")
	}

	// 2. Switch with numbers
	month := 3
	switch month {
	case 1:
		fmt.Println("2. มกราคม")
	case 2:
		fmt.Println("2. กุมภาพันธ์")
	case 3:
		fmt.Println("2. มีนาคม")
	case 4:
		fmt.Println("2. เมษายน")
	default:
		fmt.Println("2. เดือนอื่นๆ")
	}

	// 3. Switch without expression (เหมือน if-else if)
	score := 85
	switch {
	case score >= 90:
		fmt.Printf("3. คะแนน %d ได้เกรด A+\n", score)
	case score >= 80:
		fmt.Printf("3. คะแนน %d ได้เกรด A\n", score)
	case score >= 70:
		fmt.Printf("3. คะแนน %d ได้เกรด B\n", score)
	case score >= 60:
		fmt.Printf("3. คะแนน %d ได้เกรด C\n", score)
	default:
		fmt.Printf("3. คะแนน %d ได้เกรด F\n", score)
	}

	// 4. Switch with short statement
	switch age := getAge(); {
	case age < 13:
		fmt.Printf("4. อายุ %d ปี - เด็ก\n", age)
	case age < 20:
		fmt.Printf("4. อายุ %d ปี - วัยรุ่น\n", age)
	case age < 60:
		fmt.Printf("4. อายุ %d ปี - ผู้ใหญ่\n", age)
	default:
		fmt.Printf("4. อายุ %d ปี - ผู้สูงอายุ\n", age)
	}

	// 5. Switch กับ user type
	userType := "admin"
	switch userType {
	case "admin", "administrator":
		fmt.Println("5. ผู้ดูแลระบบ - สิทธิ์เต็ม")
	case "user", "member":
		fmt.Println("5. ผู้ใช้ทั่วไป - สิทธิ์จำกัด")
	case "guest", "visitor":
		fmt.Println("5. ผู้เยี่ยมชม - สิทธิ์อ่านอย่างเดียว")
	default:
		fmt.Println("5. ประเภทผู้ใช้ไม่ถูกต้อง")
	}

	// 6. Switch กับ calculator
	operation := "+"
	a, b := 10, 5

	switch operation {
	case "+":
		result := a + b
		fmt.Printf("6. %d + %d = %d\n", a, b, result)
	case "-":
		result := a - b
		fmt.Printf("6. %d - %d = %d\n", a, b, result)
	case "*":
		result := a * b
		fmt.Printf("6. %d × %d = %d\n", a, b, result)
	case "/":
		if b != 0 {
			result := float64(a) / float64(b)
			fmt.Printf("6. %d ÷ %d = %.2f\n", a, b, result)
		} else {
			fmt.Println("6. ไม่สามารถหารด้วย 0 ได้")
		}
	default:
		fmt.Println("6. การดำเนินการไม่ถูกต้อง")
	}

	// 7. Switch กับ HTTP status codes
	statusCode := 404
	switch statusCode {
	case 200:
		fmt.Println("7. สำเร็จ")
	case 201:
		fmt.Println("7. สร้างสำเร็จ")
	case 400:
		fmt.Println("7. คำขอไม่ถูกต้อง")
	case 401:
		fmt.Println("7. ไม่ได้รับอนุญาต")
	case 404:
		fmt.Println("7. ไม่พบหน้า")
	case 500:
		fmt.Println("7. ข้อผิดพลาดเซิร์ฟเวอร์")
	default:
		switch {
		case statusCode >= 200 && statusCode < 300:
			fmt.Printf("7. สำเร็จ (รหัส %d)\n", statusCode)
		case statusCode >= 400 && statusCode < 500:
			fmt.Printf("7. ข้อผิดพลาดจากผู้ใช้ (รหัส %d)\n", statusCode)
		case statusCode >= 500 && statusCode < 600:
			fmt.Printf("7. ข้อผิดพลาดเซิร์ฟเวอร์ (รหัส %d)\n", statusCode)
		default:
			fmt.Printf("7. รหัสสถานะไม่ทราบ: %d\n", statusCode)
		}
	}

	// 8. Type switch
	fmt.Println("\n8. Type switch:")
	processValue(42)
	processValue("Hello")
	processValue(true)
	processValue(3.14)

	// 9. Switch กับ time
	fmt.Println("\n9. Switch กับ time:")
	now := time.Now()
	switch now.Weekday() {
	case time.Monday:
		fmt.Println("   วันจันทร์ - เริ่มสัปดาห์ใหม่")
	case time.Friday:
		fmt.Println("   วันศุกร์ - ใกล้หยุดแล้ว")
	case time.Saturday, time.Sunday:
		fmt.Println("   วันหยุดสุดสัปดาห์")
	default:
		fmt.Println("   วันทำงานปกติ")
	}

	// 10. Switch กับ fallthrough
	fmt.Println("\n10. Switch กับ fallthrough:")
	number := 2
	fmt.Printf("   ตัวเลข %d:\n", number)
	switch number {
	case 1:
		fmt.Println("   - เป็นเลข 1")
		fallthrough // ทำงานต่อไปยัง case ถัดไป
	case 2:
		fmt.Println("   - เป็นเลขคู่")
		fallthrough
	case 3:
		fmt.Println("   - น้อยกว่า 4")
	default:
		fmt.Println("   - เลขอื่นๆ")
	}

	// 11. Switch กับ range checking
	fmt.Println("\n11. Switch กับ range checking:")
	temperature := 25
	switch {
	case temperature < 0:
		fmt.Printf("   %d°C - น้ำแข็ง\n", temperature)
	case temperature >= 0 && temperature < 10:
		fmt.Printf("   %d°C - หนาวมาก\n", temperature)
	case temperature >= 10 && temperature < 20:
		fmt.Printf("   %d°C - เย็น\n", temperature)
	case temperature >= 20 && temperature < 30:
		fmt.Printf("   %d°C - สบาย\n", temperature)
	case temperature >= 30 && temperature < 40:
		fmt.Printf("   %d°C - ร้อน\n", temperature)
	default:
		fmt.Printf("   %d°C - ร้อนมาก\n", temperature)
	}

	// 12. Switch กับ string operations
	fmt.Println("\n12. Switch กับ string operations:")
	command := "START"
	switch command {
	case "START", "start", "Start":
		fmt.Println("   เริ่มการทำงาน")
	case "STOP", "stop", "Stop":
		fmt.Println("   หยุดการทำงาน")
	case "PAUSE", "pause", "Pause":
		fmt.Println("   หยุดชั่วคราว")
	case "RESUME", "resume", "Resume":
		fmt.Println("   ทำงานต่อ")
	default:
		fmt.Printf("   คำสั่งไม่ถูกต้อง: %s\n", command)
	}

	// 13. Switch กับ error handling
	fmt.Println("\n13. Switch กับ error handling:")
	err := divide2(10, 0)
	switch err {
	case nil:
		fmt.Println("   การคำนวณสำเร็จ")
	case ErrDivisionByZero:
		fmt.Println("   ข้อผิดพลาด: หารด้วยศูนย์")
	default:
		fmt.Printf("   ข้อผิดพลาดอื่นๆ: %v\n", err)
	}

	// 14. Switch กับ channel select (advanced)
	fmt.Println("\n14. Switch กับ channel select:")
	ch1 := make(chan string, 1)
	ch2 := make(chan string, 1)

	ch1 <- "ข้อความจาก channel 1"

	select {
	case msg1 := <-ch1:
		fmt.Printf("   ได้รับ: %s\n", msg1)
	case msg2 := <-ch2:
		fmt.Printf("   ได้รับ: %s\n", msg2)
	default:
		fmt.Println("   ไม่มีข้อมูลใน channel")
	}
}

// Helper functions
func getAge() int {
	return 25
}

func processValue(value interface{}) {
	switch v := value.(type) {
	case int:
		fmt.Printf("   Integer: %d\n", v)
	case string:
		fmt.Printf("   String: %s\n", v)
	case bool:
		fmt.Printf("   Boolean: %t\n", v)
	case float64:
		fmt.Printf("   Float: %.2f\n", v)
	default:
		fmt.Printf("   Unknown type: %T\n", v)
	}
}

// Custom error type
type DivisionError string

func (e DivisionError) Error() string {
	return string(e)
}

const ErrDivisionByZero = DivisionError("division by zero")

func divide2(a, b int) error {
	if b == 0 {
		return ErrDivisionByZero
	}
	// จำลองการคำนวณ
	return nil
}