// ตัวอย่างที่ 3: ฟังก์ชันที่ใช้งานได้จริง
// Practical Functions in Go

package main

import (
	"fmt"
	"math"
	"math/rand"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"time"
)

// 1. เครื่องคิดเลข
type Calculator struct{}

func (c Calculator) Add(a, b float64) float64      { return a + b }
func (c Calculator) Subtract(a, b float64) float64 { return a - b }
func (c Calculator) Multiply(a, b float64) float64 { return a * b }
func (c Calculator) Divide(a, b float64) (float64, error) {
	if b == 0 {
		return 0, fmt.Errorf("ไม่สามารถหารด้วย 0 ได้")
	}
	return a / b, nil
}

// 2. คำนวณดอกเบี้ย
type LoanInfo struct {
	Principal float64
	Interest  float64
	Total     float64
}

func calculateInterest(principal, rate, time float64) LoanInfo {
	interest := (principal * rate * time) / 100
	total := principal + interest
	
	return LoanInfo{
		Principal: principal,
		Interest:  interest,
		Total:     total,
	}
}

// 3. ตรวจสอบรหัสผ่าน
type PasswordValidation struct {
	IsValid bool
	Errors  []string
}

func validatePassword(password string) PasswordValidation {
	var errors []string
	
	if len(password) < 8 {
		errors = append(errors, "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร")
	}
	
	hasUpper, _ := regexp.MatchString(`[A-Z]`, password)
	if !hasUpper {
		errors = append(errors, "ต้องมีตัวอักษรใหญ่")
	}
	
	hasLower, _ := regexp.MatchString(`[a-z]`, password)
	if !hasLower {
		errors = append(errors, "ต้องมีตัวอักษรเล็ก")
	}
	
	hasDigit, _ := regexp.MatchString(`\d`, password)
	if !hasDigit {
		errors = append(errors, "ต้องมีตัวเลข")
	}
	
	hasSpecial, _ := regexp.MatchString(`[!@#$%^&*]`, password)
	if !hasSpecial {
		errors = append(errors, "ต้องมีอักขระพิเศษ")
	}
	
	return PasswordValidation{
		IsValid: len(errors) == 0,
		Errors:  errors,
	}
}

// 4. จัดรูปแบบชื่อ
type FormattedName struct {
	Full     string
	Initials string
	Reversed string
}

func formatName(firstName, lastName string) FormattedName {
	capitalize := func(s string) string {
		if len(s) == 0 {
			return s
		}
		return strings.ToUpper(string(s[0])) + strings.ToLower(s[1:])
	}
	
	return FormattedName{
		Full:     capitalize(firstName) + " " + capitalize(lastName),
		Initials: strings.ToUpper(string(firstName[0])) + "." + strings.ToUpper(string(lastName[0])) + ".",
		Reversed: capitalize(lastName) + ", " + capitalize(firstName),
	}
}

// 5. สถิติ
type Statistics struct {
	Count   int
	Sum     float64
	Average float64
	Median  float64
	Max     float64
	Min     float64
	Range   float64
}

func getStatistics(numbers []float64) (Statistics, error) {
	if len(numbers) == 0 {
		return Statistics{}, fmt.Errorf("รายการว่าง")
	}
	
	// คำนวณผลรวม
	sum := 0.0
	for _, num := range numbers {
		sum += num
	}
	
	// หาค่าสูงสุดและต่ำสุด
	max := numbers[0]
	min := numbers[0]
	for _, num := range numbers {
		if num > max {
			max = num
		}
		if num < min {
			min = num
		}
	}
	
	// คำนวณ median
	sorted := make([]float64, len(numbers))
	copy(sorted, numbers)
	sort.Float64s(sorted)
	
	var median float64
	n := len(sorted)
	if n%2 == 0 {
		median = (sorted[n/2-1] + sorted[n/2]) / 2
	} else {
		median = sorted[n/2]
	}
	
	return Statistics{
		Count:   len(numbers),
		Sum:     sum,
		Average: sum / float64(len(numbers)),
		Median:  median,
		Max:     max,
		Min:     min,
		Range:   max - min,
	}, nil
}

// 6. จัดกลุ่มข้อมูล
type Student struct {
	Name    string
	Grade   string
	Subject string
}

func groupStudentsByGrade(students []Student) map[string][]Student {
	groups := make(map[string][]Student)
	
	for _, student := range students {
		groups[student.Grade] = append(groups[student.Grade], student)
	}
	
	return groups
}

// 7. สุ่มข้อมูล
func randomChoice(items []string, count int) []string {
	if count > len(items) {
		return items
	}
	
	// สร้าง slice ใหม่เพื่อไม่ให้กระทบต้นฉบับ
	shuffled := make([]string, len(items))
	copy(shuffled, items)
	
	// สุ่มเรียงใหม่
	rand.Seed(time.Now().UnixNano())
	rand.Shuffle(len(shuffled), func(i, j int) {
		shuffled[i], shuffled[j] = shuffled[j], shuffled[i]
	})
	
	return shuffled[:count]
}

func randomBetween(min, max int) int {
	rand.Seed(time.Now().UnixNano())
	return rand.Intn(max-min+1) + min
}

// 8. วันที่และเวลา
type FormattedDateTime struct {
	Date      string
	Time      string
	ThaiDate  string
	ISO       string
	Timestamp int64
}

func formatDateTime(t time.Time) FormattedDateTime {
	thaiMonths := []string{
		"มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน",
		"พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม",
		"กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม",
	}
	
	thaiDate := fmt.Sprintf("%d %s %d", t.Day(), thaiMonths[t.Month()-1], t.Year()+543)
	
	return FormattedDateTime{
		Date:      t.Format("02/01/2006"),
		Time:      t.Format("15:04:05"),
		ThaiDate:  thaiDate,
		ISO:       t.Format(time.RFC3339),
		Timestamp: t.Unix(),
	}
}

// 9. ตรวจสอบอีเมล
func validateEmail(email string) bool {
	pattern := `^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$`
	matched, _ := regexp.MatchString(pattern, email)
	return matched
}

// 10. ทำความสะอาดข้อมูล
func cleanStringData(data []string) []string {
	seen := make(map[string]bool)
	var cleaned []string
	
	for _, item := range data {
		// ลบช่องว่างหน้าหลัง
		trimmed := strings.TrimSpace(item)
		if trimmed == "" {
			continue
		}
		
		// แปลงเป็นตัวเล็ก
		lower := strings.ToLower(trimmed)
		
		// ตรวจสอบว่าซ้ำหรือไม่
		if !seen[lower] {
			seen[lower] = true
			cleaned = append(cleaned, lower)
		}
	}
	
	return cleaned
}

// 11. Performance timer
type TimedResult struct {
	Result        interface{}
	ExecutionTime time.Duration
}

func timeFunction(name string, fn func() interface{}) TimedResult {
	start := time.Now()
	result := fn()
	duration := time.Since(start)
	
	fmt.Printf("ฟังก์ชัน %s ใช้เวลา %v\n", name, duration)
	
	return TimedResult{
		Result:        result,
		ExecutionTime: duration,
	}
}

// 12. ฟังก์ชันคำนวณที่ช้า (สำหรับทดสอบ timer)
func slowCalculation(n int) int {
	total := 0
	for i := 0; i < n; i++ {
		total += i * i
	}
	return total
}

func main() {
	fmt.Println("=== เครื่องคิดเลข ===")
	
	calc := Calculator{}
	fmt.Printf("10 + 5 = %.2f\n", calc.Add(10, 5))
	fmt.Printf("10 - 5 = %.2f\n", calc.Subtract(10, 5))
	fmt.Printf("10 × 5 = %.2f\n", calc.Multiply(10, 5))
	
	result, err := calc.Divide(10, 5)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	} else {
		fmt.Printf("10 ÷ 5 = %.2f\n", result)
	}
	
	fmt.Println("\n=== คำนวณดอกเบี้ย ===")
	
	loan := calculateInterest(100000, 5, 2)
	fmt.Printf("เงินต้น: %.0f บาท\n", loan.Principal)
	fmt.Printf("ดอกเบี้ย: %.0f บาท\n", loan.Interest)
	fmt.Printf("รวมทั้งหมด: %.0f บาท\n", loan.Total)
	
	fmt.Println("\n=== ตรวจสอบรหัสผ่าน ===")
	
	passwords := []string{"123456", "MyPass123!"}
	
	for _, pwd := range passwords {
		validation := validatePassword(pwd)
		fmt.Printf("รหัสผ่าน '%s': %t\n", pwd, validation.IsValid)
		if !validation.IsValid {
			for _, err := range validation.Errors {
				fmt.Printf("- %s\n", err)
			}
		}
		fmt.Println()
	}
	
	fmt.Println("=== จัดรูปแบบชื่อ ===")
	
	name := formatName("สมชาย", "ใจดี")
	fmt.Printf("ชื่อเต็ม: %s\n", name.Full)
	fmt.Printf("ชื่อย่อ: %s\n", name.Initials)
	fmt.Printf("นามสกุลก่อน: %s\n", name.Reversed)
	
	fmt.Println("\n=== สถิติ ===")
	
	scores := []float64{85, 92, 78, 96, 88, 79, 94}
	stats, err := getStatistics(scores)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	} else {
		fmt.Printf("คะแนนสอบ: %v\n", scores)
		fmt.Printf("จำนวน: %d คน\n", stats.Count)
		fmt.Printf("รวม: %.0f คะแนน\n", stats.Sum)
		fmt.Printf("เฉลี่ย: %.2f คะแนน\n", stats.Average)
		fmt.Printf("มัธยฐาน: %.1f คะแนน\n", stats.Median)
		fmt.Printf("สูงสุด: %.0f คะแนน\n", stats.Max)
		fmt.Printf("ต่ำสุด: %.0f คะแนน\n", stats.Min)
		fmt.Printf("พิสัย: %.0f คะแนน\n", stats.Range)
	}
	
	fmt.Println("\n=== จัดกลุ่มข้อมูล ===")
	
	students := []Student{
		{"สมชาย", "A", "คณิต"},
		{"สมหญิง", "B", "คณิต"},
		{"สมศักดิ์", "A", "วิทย์"},
		{"สมพร", "B", "วิทย์"},
		{"สมใจ", "A", "คณิต"},
	}
	
	groupedByGrade := groupStudentsByGrade(students)
	fmt.Println("จัดกลุ่มตามเกรด:")
	for grade, studentList := range groupedByGrade {
		var names []string
		for _, student := range studentList {
			names = append(names, student.Name)
		}
		fmt.Printf("เกรด %s: %s\n", grade, strings.Join(names, ", "))
	}
	
	fmt.Println("\n=== สุ่มข้อมูล ===")
	
	colors := []string{"แดง", "เขียว", "น้ำเงิน", "เหลือง", "ม่วง"}
	fmt.Printf("สุ่มสี 1 สี: %v\n", randomChoice(colors, 1))
	fmt.Printf("สุ่มสี 3 สี: %v\n", randomChoice(colors, 3))
	fmt.Printf("เลขสุ่ม 1-100: %d\n", randomBetween(1, 100))
	
	fmt.Println("\n=== วันที่และเวลา ===")
	
	now := time.Now()
	formatted := formatDateTime(now)
	fmt.Printf("วันที่ปัจจุบัน:\n")
	fmt.Printf("รูปแบบ DD/MM/YYYY: %s\n", formatted.Date)
	fmt.Printf("เวลา: %s\n", formatted.Time)
	fmt.Printf("วันที่แบบไทย: %s\n", formatted.ThaiDate)
	fmt.Printf("ISO: %s\n", formatted.ISO)
	
	fmt.Println("\n=== ตรวจสอบอีเมล ===")
	
	emails := []string{"test@example.com", "invalid-email", "user@domain.co.th"}
	for _, email := range emails {
		valid := validateEmail(email)
		status := "ไม่ถูกต้อง"
		if valid {
			status = "ถูกต้อง"
		}
		fmt.Printf("%s: %s\n", email, status)
	}
	
	fmt.Println("\n=== ทำความสะอาดข้อมูล ===")
	
	messyData := []string{"  Apple  ", "banana", "ORANGE", "", "apple", "Banana", "grape"}
	cleanData := cleanStringData(messyData)
	fmt.Printf("ข้อมูลเดิม: %v\n", messyData)
	fmt.Printf("ข้อมูลสะอาด: %v\n", cleanData)
	
	fmt.Println("\n=== Performance Timer ===")
	
	timedResult := timeFunction("slowCalculation", func() interface{} {
		return slowCalculation(100000)
	})
	
	fmt.Printf("ผลลัพธ์: %v\n", timedResult.Result)
	
	// ทดสอบกับฟังก์ชันเร็ว
	timeFunction("quickSum", func() interface{} {
		sum := 0
		for i := 0; i < 1000; i++ {
			sum += i
		}
		return sum
	})
}