// ตัวอย่างที่ 3: เครื่องคิดเลขง่ายๆ
// Example 3: Simple Calculator
package main

import (
	"bufio"
	"fmt"
	"math"
	"os"
	"strconv"
	"strings"
	"time"
)

// Calculator struct สำหรับเก็บข้อมูลเครื่องคิดเลข
type Calculator struct {
	History          []CalculationRecord
	CalculationCount int
}

// CalculationRecord struct สำหรับเก็บประวัติการคำนวณ
type CalculationRecord struct {
	Calculation string
	Result      float64
	Timestamp   time.Time
}

// NewCalculator สร้าง Calculator ใหม่
func NewCalculator() *Calculator {
	return &Calculator{
		History:          make([]CalculationRecord, 0),
		CalculationCount: 0,
	}
}

// Add บวก
func (c *Calculator) Add(a, b float64) float64 {
	return a + b
}

// Subtract ลบ
func (c *Calculator) Subtract(a, b float64) float64 {
	return a - b
}

// Multiply คูณ
func (c *Calculator) Multiply(a, b float64) float64 {
	return a * b
}

// Divide หาร
func (c *Calculator) Divide(a, b float64) (float64, error) {
	if b == 0 {
		return 0, fmt.Errorf("ไม่สามารถหารด้วยศูนย์ได้")
	}
	return a / b, nil
}

// Power ยกกำลัง
func (c *Calculator) Power(a, b float64) float64 {
	return math.Pow(a, b)
}

// SquareRoot รากที่สอง
func (c *Calculator) SquareRoot(a float64) (float64, error) {
	if a < 0 {
		return 0, fmt.Errorf("ไม่สามารถหารากที่สองของจำนวนลบได้")
	}
	return math.Sqrt(a), nil
}

// Percentage เปอร์เซ็นต์
func (c *Calculator) Percentage(a, b float64) float64 {
	return (a / 100) * b
}

// Calculate ฟังก์ชันคำนวณหลัก
func (c *Calculator) Calculate(num1 float64, operator string, num2 *float64) (float64, string, error) {
	var result float64
	var calculation string
	var err error
	
	switch operator {
	case "+":
		if num2 == nil {
			return 0, "", fmt.Errorf("ต้องการตัวเลขที่สอง")
		}
		result = c.Add(num1, *num2)
		calculation = fmt.Sprintf("%.2f + %.2f = %.2f", num1, *num2, result)
		
	case "-":
		if num2 == nil {
			return 0, "", fmt.Errorf("ต้องการตัวเลขที่สอง")
		}
		result = c.Subtract(num1, *num2)
		calculation = fmt.Sprintf("%.2f - %.2f = %.2f", num1, *num2, result)
		
	case "*":
		if num2 == nil {
			return 0, "", fmt.Errorf("ต้องการตัวเลขที่สอง")
		}
		result = c.Multiply(num1, *num2)
		calculation = fmt.Sprintf("%.2f * %.2f = %.2f", num1, *num2, result)
		
	case "/":
		if num2 == nil {
			return 0, "", fmt.Errorf("ต้องการตัวเลขที่สอง")
		}
		result, err = c.Divide(num1, *num2)
		if err != nil {
			return 0, "", err
		}
		calculation = fmt.Sprintf("%.2f / %.2f = %.2f", num1, *num2, result)
		
	case "**", "^":
		if num2 == nil {
			return 0, "", fmt.Errorf("ต้องการตัวเลขที่สอง")
		}
		result = c.Power(num1, *num2)
		calculation = fmt.Sprintf("%.2f ^ %.2f = %.2f", num1, *num2, result)
		
	case "%":
		if num2 == nil {
			return 0, "", fmt.Errorf("ต้องการตัวเลขที่สอง")
		}
		result = c.Percentage(num1, *num2)
		calculation = fmt.Sprintf("%.2f%% of %.2f = %.2f", num1, *num2, result)
		
	case "sqrt", "√":
		result, err = c.SquareRoot(num1)
		if err != nil {
			return 0, "", err
		}
		calculation = fmt.Sprintf("√%.2f = %.2f", num1, result)
		
	default:
		return 0, "", fmt.Errorf("เครื่องหมายไม่ถูกต้อง")
	}
	
	// บันทึกประวัติ
	record := CalculationRecord{
		Calculation: calculation,
		Result:      result,
		Timestamp:   time.Now(),
	}
	
	c.History = append(c.History, record)
	c.CalculationCount++
	
	return result, calculation, nil
}

func main() {
	calculator := NewCalculator()
	reader := bufio.NewReader(os.Stdin)
	
	displayMenu()
	
	for {
		fmt.Println("\n" + strings.Repeat("-", 30))
		fmt.Printf("🔄 การคำนวณครั้งที่ %d\n", calculator.CalculationCount+1)
		
		// รับการดำเนินการ
		operator, err := getOperator(reader)
		if err != nil {
			fmt.Printf("❌ ข้อผิดพลาด: %v\n", err)
			continue
		}
		
		// รับตัวเลขแรก
		var num1 float64
		if operator == "sqrt" || operator == "√" {
			num1, err = getNumber(reader, "📥 ใส่ตัวเลข: ", false)
		} else {
			num1, err = getNumber(reader, "📥 ใส่ตัวเลขแรก: ", true)
		}
		if err != nil {
			fmt.Printf("❌ ข้อผิดพลาด: %v\n", err)
			continue
		}
		
		// รับตัวเลขที่สอง (ถ้าจำเป็น)
		var num2 *float64
		if operator != "sqrt" && operator != "√" {
			val, err := getNumber(reader, "📥 ใส่ตัวเลขที่สอง: ", true)
			if err != nil {
				fmt.Printf("❌ ข้อผิดพลาด: %v\n", err)
				continue
			}
			num2 = &val
		}
		
		// คำนวณ
		result, calculation, err := calculator.Calculate(num1, operator, num2)
		if err != nil {
			fmt.Printf("❌ ข้อผิดพลาด: %v\n", err)
			continue
		}
		
		// แสดงผล
		displayCalculationResult(calculation, result, num1, operator, num2)
		
		// ถามว่าต้องการทำอะไรต่อ
		action := getNextAction(reader)
		
		switch action {
		case "q", "quit":
			goto exit
		case "h", "history":
			displayHistory(calculator)
		case "s", "stats":
			displayStatistics(calculator)
		case "d", "demo":
			advancedCalculatorDemo()
		case "c", "continue", "":
			continue
		default:
			fmt.Println("❌ ตัวเลือกไม่ถูกต้อง!")
		}
	}
	
exit:
	// แสดงสรุปการใช้งาน
	displaySummary(calculator)
}

// displayMenu แสดงเมนูการใช้งาน
func displayMenu() {
	fmt.Println("🧮 เครื่องคิดเลขง่ายๆ")
	fmt.Println("🧮 Simple Calculator")
	fmt.Println(strings.Repeat("=", 50))
	fmt.Println("📋 การดำเนินการที่รองรับ:")
	fmt.Println("   + : บวก (Addition)")
	fmt.Println("   - : ลบ (Subtraction)")
	fmt.Println("   * : คูณ (Multiplication)")
	fmt.Println("   / : หาร (Division)")
	fmt.Println("   ** หรือ ^ : ยกกำลัง (Power)")
	fmt.Println("   % : เปอร์เซ็นต์ (Percentage)")
	fmt.Println("   sqrt หรือ √ : รากที่สอง (Square Root)")
	fmt.Println(strings.Repeat("=", 50))
}

// getNumber รับตัวเลขจากผู้ใช้
func getNumber(reader *bufio.Reader, prompt string, allowNegative bool) (float64, error) {
	for {
		fmt.Print(prompt)
		input, err := reader.ReadString('\n')
		if err != nil {
			return 0, err
		}
		
		input = strings.TrimSpace(input)
		number, err := strconv.ParseFloat(input, 64)
		if err != nil {
			fmt.Println("❌ กรุณาใส่ตัวเลขที่ถูกต้อง!")
			continue
		}
		
		if !allowNegative && number < 0 {
			fmt.Println("❌ ตัวเลขต้องเป็นบวก!")
			continue
		}
		
		return number, nil
	}
}

// getOperator รับเครื่องหมายจากผู้ใช้
func getOperator(reader *bufio.Reader) (string, error) {
	validOperators := []string{"+", "-", "*", "/", "**", "^", "%", "sqrt", "√"}
	
	for {
		fmt.Print("🔢 เลือกการดำเนินการ: ")
		input, err := reader.ReadString('\n')
		if err != nil {
			return "", err
		}
		
		operator := strings.TrimSpace(input)
		
		// ตรวจสอบว่าเครื่องหมายถูกต้อง
		for _, valid := range validOperators {
			if operator == valid {
				return operator, nil
			}
		}
		
		fmt.Printf("❌ เครื่องหมายไม่ถูกต้อง! ใช้ได้: %s\n", strings.Join(validOperators, ", "))
	}
}

// displayCalculationResult แสดงผลการคำนวณ
func displayCalculationResult(calculation string, result float64, num1 float64, operator string, num2 *float64) {
	fmt.Println("\n" + strings.Repeat("=", 50))
	fmt.Println("📊 ผลการคำนวณ:")
	fmt.Println(strings.Repeat("=", 50))
	fmt.Printf("📥 การคำนวณ: %s\n", calculation)
	fmt.Printf("📤 ผลลัพธ์: %.4f\n", result)
	
	// แสดงข้อมูลเพิ่มเติม
	switch operator {
	case "/":
		fmt.Printf("💡 ทศนิยม 4 ตำแหน่ง: %.4f\n", result)
		if result == float64(int(result)) {
			fmt.Printf("💡 ผลลัพธ์เป็นจำนวนเต็ม: %d\n", int(result))
		}
	case "*":
		if num2 != nil {
			fmt.Printf("💡 %.2f คูณด้วย %.2f เท่ากับ %.2f\n", num1, *num2, result)
		}
	case "+":
		if num2 != nil {
			fmt.Printf("💡 ผลรวมของ %.2f และ %.2f คือ %.2f\n", num1, *num2, result)
		}
	case "-":
		if num2 != nil {
			fmt.Printf("💡 ผลต่างของ %.2f และ %.2f คือ %.2f\n", num1, *num2, result)
		}
	case "**", "^":
		if num2 != nil {
			fmt.Printf("💡 %.2f ยกกำลัง %.2f เท่ากับ %.2f\n", num1, *num2, result)
		}
	case "%":
		if num2 != nil {
			fmt.Printf("💡 %.2f%% ของ %.2f เท่ากับ %.2f\n", num1, *num2, result)
		}
	case "sqrt", "√":
		fmt.Printf("💡 รากที่สองของ %.2f เท่ากับ %.4f\n", num1, result)
	}
	
	// แสดงประเภทของผลลัพธ์
	if result == float64(int(result)) {
		fmt.Printf("🔢 ประเภท: จำนวนเต็ม (%d)\n", int(result))
	} else {
		fmt.Println("🔢 ประเภท: จำนวนทศนิยม")
	}
}

// getNextAction ถามว่าต้องการทำอะไรต่อ
func getNextAction(reader *bufio.Reader) string {
	fmt.Println("\n❓ ต้องการทำอะไรต่อ?")
	fmt.Println("1. คำนวณต่อ (c)")
	fmt.Println("2. ดูประวัติ (h)")
	fmt.Println("3. ดูสถิติ (s)")
	fmt.Println("4. ตัวอย่างขั้นสูง (d)")
	fmt.Println("5. ออกจากโปรแกรม (q)")
	
	fmt.Print("เลือก (c/h/s/d/q): ")
	input, err := reader.ReadString('\n')
	if err != nil {
		return "c"
	}
	
	return strings.ToLower(strings.TrimSpace(input))
}

// displayHistory แสดงประวัติการคำนวณ
func displayHistory(calc *Calculator) {
	if len(calc.History) == 0 {
		fmt.Println("\n📝 ยังไม่มีประวัติการคำนวณ")
		return
	}
	
	fmt.Println("\n" + strings.Repeat("=", 50))
	fmt.Println("📝 ประวัติการคำนวณ:")
	fmt.Println(strings.Repeat("=", 50))
	
	// แสดง 10 รายการล่าสุด
	start := 0
	if len(calc.History) > 10 {
		start = len(calc.History) - 10
	}
	
	for i, record := range calc.History[start:] {
		timestamp := record.Timestamp.Format("15:04:05")
		fmt.Printf("%2d. [%s] %s\n", i+1, timestamp, record.Calculation)
	}
	
	if len(calc.History) > 10 {
		fmt.Printf("... และอีก %d รายการ\n", len(calc.History)-10)
	}
}

// displayStatistics แสดงสถิติการใช้งาน
func displayStatistics(calc *Calculator) {
	if calc.CalculationCount == 0 {
		fmt.Println("\n📊 ยังไม่มีการคำนวณ")
		return
	}
	
	fmt.Println("\n" + strings.Repeat("=", 50))
	fmt.Println("📊 สถิติการใช้งาน:")
	fmt.Println(strings.Repeat("=", 50))
	fmt.Printf("🔢 จำนวนการคำนวณทั้งหมด: %d ครั้ง\n", calc.CalculationCount)
	
	// นับการใช้งานแต่ละการดำเนินการ
	operationsCount := make(map[string]int)
	var results []float64
	
	for _, record := range calc.History {
		results = append(results, record.Result)
		
		calc := record.Calculation
		if strings.Contains(calc, "+") {
			operationsCount["+"]++
		} else if strings.Contains(calc, "-") {
			operationsCount["-"]++
		} else if strings.Contains(calc, "*") {
			operationsCount["*"]++
		} else if strings.Contains(calc, "/") {
			operationsCount["/"]++
		} else if strings.Contains(calc, "^") {
			operationsCount["^"]++
		} else if strings.Contains(calc, "√") || strings.Contains(calc, "sqrt") {
			operationsCount["sqrt"]++
		} else if strings.Contains(calc, "%") {
			operationsCount["%"]++
		}
	}
	
	if len(operationsCount) > 0 {
		fmt.Println("📈 การใช้งานแต่ละการดำเนินการ:")
		for op, count := range operationsCount {
			fmt.Printf("   %s: %d ครั้ง\n", op, count)
		}
	}
	
	// สถิติผลลัพธ์
	if len(results) > 0 {
		max := results[0]
		min := results[0]
		sum := 0.0
		
		for _, result := range results {
			if result > max {
				max = result
			}
			if result < min {
				min = result
			}
			sum += result
		}
		
		average := sum / float64(len(results))
		
		fmt.Printf("📊 ผลลัพธ์ที่ใหญ่ที่สุด: %.2f\n", max)
		fmt.Printf("📊 ผลลัพธ์ที่เล็กที่สุด: %.2f\n", min)
		fmt.Printf("📊 ผลลัพธ์เฉลี่ย: %.2f\n", average)
	}
}

// advancedCalculatorDemo ตัวอย่างการใช้งานขั้นสูง
func advancedCalculatorDemo() {
	fmt.Println("\n" + strings.Repeat("=", 50))
	fmt.Println("🚀 ตัวอย่างการคำนวณขั้นสูง:")
	fmt.Println(strings.Repeat("=", 50))
	
	calc := NewCalculator()
	
	examples := []struct {
		num1     float64
		operator string
		num2     *float64
		desc     string
	}{
		{10, "+", &[]float64{5}[0], "การบวก"},
		{20, "-", &[]float64{8}[0], "การลบ"},
		{6, "*", &[]float64{7}[0], "การคูณ"},
		{100, "/", &[]float64{4}[0], "การหาร"},
		{2, "**", &[]float64{8}[0], "การยกกำลัง"},
		{25, "sqrt", nil, "รากที่สอง"},
		{15, "%", &[]float64{200}[0], "เปอร์เซ็นต์"},
	}
	
	for _, example := range examples {
		result, calculation, err := calc.Calculate(example.num1, example.operator, example.num2)
		if err != nil {
			fmt.Printf("❌ %s: %v\n", example.desc, err)
		} else {
			fmt.Printf("✅ %s: %s (%.2f)\n", example.desc, calculation, result)
		}
	}
}

// displaySummary แสดงสรุปการใช้งาน
func displaySummary(calc *Calculator) {
	fmt.Println("\n" + strings.Repeat("=", 50))
	fmt.Println("📊 สรุปการใช้งาน:")
	fmt.Println(strings.Repeat("=", 50))
	fmt.Printf("🔢 จำนวนการคำนวณทั้งหมด: %d ครั้ง\n", calc.CalculationCount)
	fmt.Println("🎉 ขอบคุณที่ใช้เครื่องคิดเลข!")
	fmt.Println("👋 แล้วพบกันใหม่!")
}

// ตัวอย่างการใช้งานแบบง่าย (สำหรับการเรียนรู้)
func simpleCalculatorExample() {
	fmt.Println("📚 ตัวอย่างการคำนวณแบบง่าย:")
	fmt.Println(strings.Repeat("-", 30))
	
	// ตัวอย่างการคำนวณพื้นฐาน
	a, b := 10.0, 5.0
	
	fmt.Printf("%.0f + %.0f = %.0f\n", a, b, a+b)
	fmt.Printf("%.0f - %.0f = %.0f\n", a, b, a-b)
	fmt.Printf("%.0f * %.0f = %.0f\n", a, b, a*b)
	fmt.Printf("%.0f / %.0f = %.0f\n", a, b, a/b)
	fmt.Printf("%.0f ^ %.0f = %.0f\n", a, b, math.Pow(a, b))
	fmt.Printf("√%.0f = %.2f\n", a, math.Sqrt(a))
}