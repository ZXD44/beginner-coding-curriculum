// ตัวอย่างการจัดการ Error พื้นฐานใน Go

package main

import (
	"errors"
	"fmt"
	"strconv"
)

// 1. การ return error พื้นฐาน
func divide(a, b float64) (float64, error) {
	if b == 0 {
		return 0, errors.New("cannot divide by zero")
	}
	return a / b, nil
}

// 2. การใช้ fmt.Errorf สำหรับ formatted errors
func validateAge(age int) error {
	if age < 0 {
		return fmt.Errorf("age cannot be negative: %d", age)
	}
	if age > 150 {
		return fmt.Errorf("age cannot be greater than 150: %d", age)
	}
	return nil
}

// 3. Custom Error Type
type ValidationError struct {
	Field   string
	Message string
	Value   interface{}
}

func (e ValidationError) Error() string {
	return fmt.Sprintf("validation error in field '%s': %s (value: %v)", 
		e.Field, e.Message, e.Value)
}

func validateEmail(email string) error {
	if email == "" {
		return ValidationError{
			Field:   "email",
			Message: "email is required",
			Value:   email,
		}
	}
	
	// ตรวจสอบรูปแบบอีเมลแบบง่าย
	hasAt := false
	for _, char := range email {
		if char == '@' {
			hasAt = true
			break
		}
	}
	
	if !hasAt {
		return ValidationError{
			Field:   "email",
			Message: "invalid email format",
			Value:   email,
		}
	}
	
	return nil
}

// 4. การจัดการ Multiple Return Values
func processUserInput(input string) (int, error) {
	// พยายามแปลงเป็นตัวเลข
	number, err := strconv.Atoi(input)
	if err != nil {
		return 0, fmt.Errorf("failed to convert '%s' to integer: %w", input, err)
	}
	
	// ตรวจสอบช่วงค่า
	if number < 0 {
		return 0, errors.New("number cannot be negative")
	}
	
	return number, nil
}

// 5. Error Wrapping (Go 1.13+)
func readAndProcessData(filename string) error {
	// จำลองการอ่านไฟล์
	if filename == "" {
		return errors.New("filename cannot be empty")
	}
	
	// จำลอง file not found error
	if filename == "nonexistent.txt" {
		originalErr := errors.New("file not found")
		return fmt.Errorf("failed to read file %s: %w", filename, originalErr)
	}
	
	// จำลอง parsing error
	if filename == "invalid.json" {
		originalErr := errors.New("invalid JSON format")
		return fmt.Errorf("failed to parse file %s: %w", filename, originalErr)
	}
	
	return nil
}

// 6. การใช้ defer สำหรับ cleanup
func processFileWithCleanup(filename string) error {
	fmt.Printf("Opening file: %s\n", filename)
	
	// จำลองการเปิดไฟล์
	if filename == "locked.txt" {
		return errors.New("file is locked")
	}
	
	// ใช้ defer เพื่อ cleanup
	defer func() {
		fmt.Printf("Closing file: %s\n", filename)
	}()
	
	// จำลองการประมวลผลไฟล์
	fmt.Printf("Processing file: %s\n", filename)
	
	if filename == "corrupt.txt" {
		return errors.New("file is corrupted")
	}
	
	return nil
}

// 7. Error Handling Pattern: Early Return
func validateUser(name, email string, age int) error {
	if name == "" {
		return errors.New("name is required")
	}
	
	if email == "" {
		return errors.New("email is required")
	}
	
	if err := validateEmail(email); err != nil {
		return fmt.Errorf("email validation failed: %w", err)
	}
	
	if err := validateAge(age); err != nil {
		return fmt.Errorf("age validation failed: %w", err)
	}
	
	return nil
}

// 8. การสร้าง Helper Function สำหรับ Error Handling
func handleError(operation string, err error) {
	if err != nil {
		fmt.Printf("❌ Error in %s: %v\n", operation, err)
	} else {
		fmt.Printf("✅ %s completed successfully\n", operation)
	}
}

func main() {
	fmt.Println("=== Go Error Handling Examples ===")
	
	// 1. ทดสอบ divide function
	fmt.Println("\n1. Basic Error Handling")
	
	result1, err1 := divide(10, 2)
	handleError("divide(10, 2)", err1)
	if err1 == nil {
		fmt.Printf("Result: %.2f\n", result1)
	}
	
	result2, err2 := divide(10, 0)
	handleError("divide(10, 0)", err2)
	
	// 2. ทดสอบ age validation
	fmt.Println("\n2. Formatted Errors")
	
	err3 := validateAge(25)
	handleError("validateAge(25)", err3)
	
	err4 := validateAge(-5)
	handleError("validateAge(-5)", err4)
	
	err5 := validateAge(200)
	handleError("validateAge(200)", err5)
	
	// 3. ทดสอบ custom error type
	fmt.Println("\n3. Custom Error Types")
	
	err6 := validateEmail("user@example.com")
	handleError("validateEmail(valid)", err6)
	
	err7 := validateEmail("")
	handleError("validateEmail(empty)", err7)
	
	err8 := validateEmail("invalid-email")
	handleError("validateEmail(invalid)", err8)
	
	// 4. ทดสอบ input processing
	fmt.Println("\n4. Multiple Return Values")
	
	inputs := []string{"123", "-5", "abc", "42"}
	for _, input := range inputs {
		number, err := processUserInput(input)
		if err != nil {
			fmt.Printf("❌ processUserInput('%s'): %v\n", input, err)
		} else {
			fmt.Printf("✅ processUserInput('%s'): %d\n", input, number)
		}
	}
	
	// 5. ทดสอบ error wrapping
	fmt.Println("\n5. Error Wrapping")
	
	files := []string{"data.txt", "nonexistent.txt", "invalid.json"}
	for _, file := range files {
		err := readAndProcessData(file)
		handleError(fmt.Sprintf("readAndProcessData('%s')", file), err)
	}
	
	// 6. ทดสอบ defer cleanup
	fmt.Println("\n6. Defer Cleanup")
	
	cleanupFiles := []string{"data.txt", "locked.txt", "corrupt.txt"}
	for _, file := range cleanupFiles {
		err := processFileWithCleanup(file)
		handleError(fmt.Sprintf("processFileWithCleanup('%s')", file), err)
		fmt.Println() // เว้นบรรทัด
	}
	
	// 7. ทดสอบ user validation
	fmt.Println("7. User Validation")
	
	users := []struct {
		name  string
		email string
		age   int
	}{
		{"John Doe", "john@example.com", 25},
		{"", "jane@example.com", 30},
		{"Bob", "", 35},
		{"Alice", "invalid-email", 28},
		{"Charlie", "charlie@example.com", -5},
	}
	
	for i, user := range users {
		err := validateUser(user.name, user.email, user.age)
		if err != nil {
			fmt.Printf("❌ User %d validation failed: %v\n", i+1, err)
		} else {
			fmt.Printf("✅ User %d (%s) validation passed\n", i+1, user.name)
		}
	}
	
	// 8. การใช้ errors.Is และ errors.As
	fmt.Println("\n8. Error Type Checking")
	
	err9 := validateEmail("invalid")
	
	// ตรวจสอบว่าเป็น ValidationError หรือไม่
	var validationErr ValidationError
	if errors.As(err9, &validationErr) {
		fmt.Printf("Found ValidationError: Field=%s, Message=%s, Value=%v\n",
			validationErr.Field, validationErr.Message, validationErr.Value)
	}
	
	fmt.Println("\n=== สรุป ===")
	fmt.Println(`
Go Error Handling Principles:

1. Errors are values - ตรวจสอบและจัดการอย่างชัดเจน
2. Return error เป็นค่าสุดท้าย
3. ใช้ fmt.Errorf สำหรับ formatted errors
4. สร้าง custom error types เมื่อจำเป็น
5. ใช้ error wrapping เพื่อเก็บ context
6. ใช้ defer สำหรับ cleanup
7. ใช้ early return pattern
8. ตรวจสอบ error ทุกครั้งที่เรียก function
9. ไม่ใช้ panic ยกเว้นกรณีฉุกเฉิน
10. ใช้ errors.Is และ errors.As สำหรับ error type checking
`)
}