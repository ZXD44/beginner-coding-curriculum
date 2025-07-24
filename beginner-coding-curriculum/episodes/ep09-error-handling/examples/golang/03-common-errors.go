// ข้อผิดพลาดที่พบบ่อยใน Go และวิธีแก้ไข

package main

import (
	"errors"
	"fmt"
	"runtime"
	"strconv"
	"sync"
	"time"
)

func main() {
	fmt.Println("=== ข้อผิดพลาดที่พบบ่อยใน Go ===")
	
	// 1. Nil Pointer Dereference
	fmt.Println("\n1. Nil Pointer Dereference")
	demonstrateNilPointer()
	
	// 2. Index Out of Range
	fmt.Println("\n2. Index Out of Range")
	demonstrateIndexOutOfRange()
	
	// 3. Map Access Errors
	fmt.Println("\n3. Map Access Errors")
	demonstrateMapErrors()
	
	// 4. Type Assertion Errors
	fmt.Println("\n4. Type Assertion Errors")
	demonstrateTypeAssertion()
	
	// 5. Channel Errors
	fmt.Println("\n5. Channel Errors")
	demonstrateChannelErrors()
	
	// 6. Race Conditions
	fmt.Println("\n6. Race Conditions")
	demonstrateRaceCondition()
	
	// 7. Resource Leaks
	fmt.Println("\n7. Resource Leaks")
	demonstrateResourceLeaks()
	
	// 8. Error Handling Mistakes
	fmt.Println("\n8. Error Handling Mistakes")
	demonstrateErrorHandlingMistakes()
	
	// 9. String Conversion Errors
	fmt.Println("\n9. String Conversion Errors")
	demonstrateStringConversion()
	
	// 10. Goroutine Leaks
	fmt.Println("\n10. Goroutine Leaks")
	demonstrateGoroutineLeaks()
}

// 1. Nil Pointer Dereference
type User struct {
	Name  string
	Email string
	Age   int
}

func demonstrateNilPointer() {
	// ❌ ปัญหา - dereference nil pointer
	var user *User
	// fmt.Println(user.Name) // จะเกิด panic!
	
	// ✅ ถูก - ตรวจสอบ nil ก่อน
	if user != nil {
		fmt.Println("User name:", user.Name)
	} else {
		fmt.Println("User is nil")
	}
	
	// ✅ สร้าง instance ใหม่
	user = &User{
		Name:  "สมชาย",
		Email: "somchai@example.com",
		Age:   25,
	}
	
	if user != nil {
		fmt.Printf("User: %+v\n", *user)
	}
	
	// ✅ ใช้ zero value
	var safeUser User // zero value, ไม่ใช่ nil
	fmt.Printf("Safe user: %+v\n", safeUser)
}

// 2. Index Out of Range
func demonstrateIndexOutOfRange() {
	slice := []string{"apple", "banana", "orange"}
	
	// ❌ ปัญหา - เข้าถึง index ที่เกินขอบเขต
	// fmt.Println(slice[10]) // จะเกิด panic!
	
	// ✅ ถูก - ตรวจสอบขอบเขตก่อน
	index := 10
	if index >= 0 && index < len(slice) {
		fmt.Printf("Element at index %d: %s\n", index, slice[index])
	} else {
		fmt.Printf("Index %d is out of range (slice length: %d)\n", index, len(slice))
	}
	
	// ✅ ใช้ range loop อย่างปลอดภัย
	fmt.Println("Safe iteration:")
	for i, fruit := range slice {
		fmt.Printf("  [%d]: %s\n", i, fruit)
	}
	
	// ✅ Safe access function
	safeGet := func(slice []string, index int) (string, bool) {
		if index >= 0 && index < len(slice) {
			return slice[index], true
		}
		return "", false
	}
	
	if value, ok := safeGet(slice, 1); ok {
		fmt.Printf("Safe access [1]: %s\n", value)
	}
	
	if value, ok := safeGet(slice, 10); !ok {
		fmt.Printf("Safe access [10]: index out of range\n")
	} else {
		fmt.Printf("Safe access [10]: %s\n", value)
	}
}

// 3. Map Access Errors
func demonstrateMapErrors() {
	userScores := map[string]int{
		"alice": 85,
		"bob":   92,
		"carol": 78,
	}
	
	// ❌ ปัญหา - เข้าถึง key ที่ไม่มี (ไม่เกิด panic แต่ได้ zero value)
	score := userScores["david"] // ได้ 0
	fmt.Printf("David's score (unsafe): %d\n", score)
	
	// ✅ ถูก - ใช้ comma ok idiom
	if score, exists := userScores["david"]; exists {
		fmt.Printf("David's score: %d\n", score)
	} else {
		fmt.Println("David's score not found")
	}
	
	// ✅ ตรวจสอบก่อนใช้
	name := "alice"
	if score, exists := userScores[name]; exists {
		fmt.Printf("%s's score: %d\n", name, score)
	}
	
	// ✅ Safe map access function
	getScore := func(scores map[string]int, name string) (int, error) {
		if score, exists := scores[name]; exists {
			return score, nil
		}
		return 0, fmt.Errorf("score for %s not found", name)
	}
	
	if score, err := getScore(userScores, "bob"); err == nil {
		fmt.Printf("Bob's score (safe): %d\n", score)
	} else {
		fmt.Printf("Error: %v\n", err)
	}
}

// 4. Type Assertion Errors
func demonstrateTypeAssertion() {
	var data interface{} = "hello world"
	
	// ❌ ปัญหา - type assertion ที่ไม่ปลอดภัย
	// number := data.(int) // จะเกิด panic!
	
	// ✅ ถูก - ใช้ comma ok idiom
	if number, ok := data.(int); ok {
		fmt.Printf("Data as int: %d\n", number)
	} else {
		fmt.Println("Data is not an int")
	}
	
	// ✅ ตรวจสอบประเภทที่ถูกต้อง
	if str, ok := data.(string); ok {
		fmt.Printf("Data as string: %s\n", str)
	}
	
	// ✅ ใช้ type switch
	switch v := data.(type) {
	case string:
		fmt.Printf("String value: %s\n", v)
	case int:
		fmt.Printf("Int value: %d\n", v)
	case float64:
		fmt.Printf("Float value: %.2f\n", v)
	default:
		fmt.Printf("Unknown type: %T\n", v)
	}
	
	// ✅ Safe type assertion function
	safeStringAssertion := func(data interface{}) (string, error) {
		if str, ok := data.(string); ok {
			return str, nil
		}
		return "", fmt.Errorf("data is not a string, got %T", data)
	}
	
	if str, err := safeStringAssertion(data); err == nil {
		fmt.Printf("Safe assertion result: %s\n", str)
	} else {
		fmt.Printf("Assertion error: %v\n", err)
	}
}

// 5. Channel Errors
func demonstrateChannelErrors() {
	// ❌ ปัญหา - ส่งข้อมูลไปยัง closed channel
	ch := make(chan int, 1)
	close(ch)
	
	// ch <- 42 // จะเกิด panic!
	
	// ✅ ถูก - ตรวจสอบก่อนส่ง (ใช้ select กับ default)
	select {
	case ch <- 42:
		fmt.Println("Sent to channel")
	default:
		fmt.Println("Channel is closed or full")
	}
	
	// ✅ ใช้ defer เพื่อปิด channel
	safeCh := make(chan string, 2)
	defer close(safeCh)
	
	safeCh <- "hello"
	safeCh <- "world"
	
	// ✅ อ่านจาก channel อย่างปลอดภัย
	for i := 0; i < 2; i++ {
		select {
		case msg := <-safeCh:
			fmt.Printf("Received: %s\n", msg)
		case <-time.After(100 * time.Millisecond):
			fmt.Println("Timeout reading from channel")
		}
	}
	
	// ✅ ใช้ range กับ channel
	dataCh := make(chan int, 3)
	dataCh <- 1
	dataCh <- 2
	dataCh <- 3
	close(dataCh)
	
	fmt.Println("Reading with range:")
	for value := range dataCh {
		fmt.Printf("  Value: %d\n", value)
	}
}

// 6. Race Conditions
func demonstrateRaceCondition() {
	// ❌ ปัญหา - race condition
	counter := 0
	
	// ไม่ปลอดภัยใน concurrent environment
	unsafeIncrement := func() {
		for i := 0; i < 1000; i++ {
			counter++ // race condition!
		}
	}
	
	// ✅ ถูก - ใช้ mutex
	var safeCounter int
	var mutex sync.Mutex
	
	safeIncrement := func() {
		for i := 0; i < 1000; i++ {
			mutex.Lock()
			safeCounter++
			mutex.Unlock()
		}
	}
	
	// ทดสอบ safe version
	var wg sync.WaitGroup
	
	for i := 0; i < 3; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			safeIncrement()
		}()
	}
	
	wg.Wait()
	fmt.Printf("Safe counter result: %d\n", safeCounter)
	
	// ✅ ใช้ channel แทน shared memory
	resultCh := make(chan int, 3)
	
	channelIncrement := func() {
		count := 0
		for i := 0; i < 1000; i++ {
			count++
		}
		resultCh <- count
	}
	
	for i := 0; i < 3; i++ {
		go channelIncrement()
	}
	
	total := 0
	for i := 0; i < 3; i++ {
		total += <-resultCh
	}
	fmt.Printf("Channel-based result: %d\n", total)
}

// 7. Resource Leaks
func demonstrateResourceLeaks() {
	// ❌ ปัญหา - ไม่ปิด resources
	// file, err := os.Open("somefile.txt")
	// if err != nil {
	//     return
	// }
	// // ลืมปิดไฟล์!
	
	// ✅ ถูก - ใช้ defer
	openFileExample := func(filename string) error {
		fmt.Printf("Simulating file open: %s\n", filename)
		
		// จำลองการเปิดไฟล์
		if filename == "nonexistent.txt" {
			return errors.New("file not found")
		}
		
		// ใช้ defer เพื่อ cleanup
		defer func() {
			fmt.Printf("Closing file: %s\n", filename)
		}()
		
		fmt.Printf("Processing file: %s\n", filename)
		return nil
	}
	
	err := openFileExample("data.txt")
	if err != nil {
		fmt.Printf("File error: %v\n", err)
	}
	
	// ✅ ใช้ context สำหรับ timeout
	processWithTimeout := func() {
		fmt.Println("Processing with timeout...")
		
		done := make(chan bool)
		
		go func() {
			time.Sleep(50 * time.Millisecond) // จำลองการทำงาน
			done <- true
		}()
		
		select {
		case <-done:
			fmt.Println("Processing completed")
		case <-time.After(100 * time.Millisecond):
			fmt.Println("Processing timed out")
		}
	}
	
	processWithTimeout()
}

// 8. Error Handling Mistakes
func demonstrateErrorHandlingMistakes() {
	// ❌ ปัญหา - ไม่ตรวจสอบ error
	badFunction := func() {
		_, err := strconv.Atoi("abc")
		_ = err // ไม่ตรวจสอบ error!
		fmt.Println("This might not work as expected")
	}
	
	// ✅ ถูก - ตรวจสอบ error ทุกครั้ง
	goodFunction := func() {
		number, err := strconv.Atoi("abc")
		if err != nil {
			fmt.Printf("Conversion error: %v\n", err)
			return
		}
		fmt.Printf("Converted number: %d\n", number)
	}
	
	fmt.Println("Bad function:")
	badFunction()
	
	fmt.Println("Good function:")
	goodFunction()
	
	// ✅ Error wrapping
	processData := func(data string) error {
		number, err := strconv.Atoi(data)
		if err != nil {
			return fmt.Errorf("failed to process data '%s': %w", data, err)
		}
		
		if number < 0 {
			return fmt.Errorf("negative number not allowed: %d", number)
		}
		
		fmt.Printf("Processed number: %d\n", number)
		return nil
	}
	
	if err := processData("123"); err != nil {
		fmt.Printf("Process error: %v\n", err)
	}
	
	if err := processData("abc"); err != nil {
		fmt.Printf("Process error: %v\n", err)
	}
}

// 9. String Conversion Errors
func demonstrateStringConversion() {
	// ❌ ปัญหา - ไม่ตรวจสอบ conversion error
	badConvert := func(str string) {
		number, _ := strconv.Atoi(str) // ไม่สนใจ error
		fmt.Printf("Converted (unsafe): %d\n", number)
	}
	
	// ✅ ถูก - ตรวจสอบ error
	safeConvert := func(str string) (int, error) {
		number, err := strconv.Atoi(str)
		if err != nil {
			return 0, fmt.Errorf("cannot convert '%s' to integer: %w", str, err)
		}
		return number, nil
	}
	
	fmt.Println("Unsafe conversion:")
	badConvert("123")
	badConvert("abc")
	
	fmt.Println("Safe conversion:")
	if num, err := safeConvert("123"); err == nil {
		fmt.Printf("Converted safely: %d\n", num)
	} else {
		fmt.Printf("Conversion error: %v\n", err)
	}
	
	if num, err := safeConvert("abc"); err == nil {
		fmt.Printf("Converted safely: %d\n", num)
	} else {
		fmt.Printf("Conversion error: %v\n", err)
	}
	
	// ✅ ใช้ default value
	convertWithDefault := func(str string, defaultValue int) int {
		if number, err := strconv.Atoi(str); err == nil {
			return number
		}
		return defaultValue
	}
	
	fmt.Printf("Convert with default '123': %d\n", convertWithDefault("123", 0))
	fmt.Printf("Convert with default 'abc': %d\n", convertWithDefault("abc", -1))
}

// 10. Goroutine Leaks
func demonstrateGoroutineLeaks() {
	fmt.Printf("Initial goroutines: %d\n", runtime.NumGoroutine())
	
	// ❌ ปัญหา - goroutine ที่ไม่จบ
	leakyFunction := func() {
		ch := make(chan int)
		
		// goroutine นี้จะรอตลอดไป
		go func() {
			<-ch // จะรอตลอดไปเพราะไม่มีใครส่งข้อมูล
			fmt.Println("This will never print")
		}()
		
		// ไม่ส่งข้อมูลไปยัง channel และไม่ปิด
		fmt.Println("Leaky function completed")
	}
	
	// ✅ ถูก - ใช้ context หรือ timeout
	safeFunction := func() {
		ch := make(chan int)
		done := make(chan bool)
		
		go func() {
			select {
			case <-ch:
				fmt.Println("Received data")
			case <-time.After(100 * time.Millisecond):
				fmt.Println("Timeout, goroutine exiting")
			}
			done <- true
		}()
		
		// รอให้ goroutine จบ
		<-done
		fmt.Println("Safe function completed")
	}
	
	// ทดสอบ safe function
	safeFunction()
	
	fmt.Printf("Final goroutines: %d\n", runtime.NumGoroutine())
	
	// ✅ ใช้ WaitGroup สำหรับ coordination
	coordinatedFunction := func() {
		var wg sync.WaitGroup
		
		for i := 0; i < 3; i++ {
			wg.Add(1)
			go func(id int) {
				defer wg.Done()
				fmt.Printf("Worker %d completed\n", id)
			}(i)
		}
		
		wg.Wait()
		fmt.Println("All workers completed")
	}
	
	coordinatedFunction()
	
	fmt.Printf("After coordination: %d goroutines\n", runtime.NumGoroutine())
}

func init() {
	// เพิ่ม runtime import
	_ = fmt.Sprintf("") // เพื่อให้ compiler ไม่เตือน unused import
}