/*
ตัวอย่างการใช้ AI ช่วยแก้ไขข้อผิดพลาดใน Golang

ไฟล์นี้แสดงตัวอย่างการใช้ AI ในการ:
1. หาและแก้ไข bugs ทั่วไป
2. แก้ไข runtime errors
3. ปรับปรุงโค้ดที่ทำงานไม่ถูกต้อง
4. จัดการกับ panics และ errors
*/

package main

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"time"
)

// ===== ตัวอย่างที่ 1: Compilation Errors =====

/*
ปัญหา: โค้ดมี compilation error

Prompt สำหรับ AI:
"โค้ดนี้ compile ไม่ผ่าน ช่วยหาและแก้ไข:

func calculateFactorial(n int) int {
    if n < 0 {
        return nil
    }
    if n == 0 {
        return 1
    }
    return n * calculateFactorial(n - 1)
}

func main() {
    result := calculateFactorial(5)
    fmt.Println(result)
}
"
*/

// โค้ดที่มีปัญหา (จะ compile ไม่ผ่าน)
/*
func calculateFactorialBuggy(n int) int {
    if n < 0 {
        return nil  // ❌ cannot return nil as int
    }
    if n == 0 {
        return 1
    }
    return n * calculateFactorialBuggy(n - 1)
}
*/

/*
AI ชี้ให้เห็นปัญหา:
1. ไม่สามารถ return nil สำหรับ int type
2. ควรใช้ error handling pattern ของ Go
3. ควรป้องกัน stack overflow สำหรับ n ที่ใหญ่
4. ควรใช้ iterative approach สำหรับประสิทธิภาพ
*/

// โค้ดหลังแก้ไข
func calculateFactorial(n int) (int, error) {
	if n < 0 {
		return 0, fmt.Errorf("factorial is not defined for negative numbers: %d", n)
	}
	
	// ป้องกัน overflow โดยจำกัดค่า n
	if n > 20 {
		return 0, fmt.Errorf("factorial of %d is too large for int type", n)
	}
	
	if n == 0 || n == 1 {
		return 1, nil
	}
	
	// ใช้ iterative approach แทน recursive เพื่อป้องกัน stack overflow
	result := 1
	for i := 2; i <= n; i++ {
		result *= i
	}
	
	return result, nil
}

// ===== ตัวอย่างที่ 2: Runtime Panics =====

/*
ปัญหา: โค้ด panic เมื่อรัน

Prompt สำหรับ AI:
"โค้ดนี้ panic เมื่อรัน ช่วยหาและแก้ไข:

func processSlice(data []int) int {
    return data[0] + data[len(data)-1]
}

func main() {
    var numbers []int
    result := processSlice(numbers)
    fmt.Println(result)
}
"
*/

// โค้ดที่มีปัญหา
func processSliceBuggy(data []int) int {
	// ❌ panic ถ้า slice ว่าง
	return data[0] + data[len(data)-1]
}

/*
AI ชี้ปัญหา:
1. ไม่ตรวจสอบ slice ว่างก่อนเข้าถึง index
2. ไม่มี bounds checking
3. ควรใช้ error handling
4. ควรเพิ่ม input validation
*/

// โค้ดหลังแก้ไข
func processSlice(data []int) (int, error) {
	if data == nil {
		return 0, fmt.Errorf("slice cannot be nil")
	}
	
	if len(data) == 0 {
		return 0, fmt.Errorf("slice cannot be empty")
	}
	
	if len(data) == 1 {
		return data[0] * 2, nil // หรือ logic อื่นที่เหมาะสม
	}
	
	return data[0] + data[len(data)-1], nil
}

// ===== ตัวอย่างที่ 3: Goroutine และ Channel Bugs =====

/*
ปัญหา: Deadlock ใน goroutines

Prompt สำหรับ AI:
"โค้ดนี้เกิด deadlock ช่วยแก้ไข:

func processNumbers(numbers []int) []int {
    ch := make(chan int)
    var results []int
    
    for _, num := range numbers {
        go func(n int) {
            ch <- n * 2
        }(num)
    }
    
    for range numbers {
        results = append(results, <-ch)
    }
    
    return results
}
"
*/

// โค้ดที่มีปัญหา
func processNumbersBuggy(numbers []int) []int {
	ch := make(chan int) // ❌ unbuffered channel อาจทำให้ deadlock
	var results []int
	
	for _, num := range numbers {
		go func(n int) {
			ch <- n * 2 // ❌ อาจ block ถ้าไม่มี receiver
		}(num)
	}
	
	for range numbers {
		results = append(results, <-ch) // ❌ race condition กับ slice
	}
	
	return results
}

/*
AI ชี้ปัญหา:
1. Unbuffered channel อาจทำให้ deadlock
2. Race condition ใน slice append
3. ไม่มี timeout หรือ context cancellation
4. ไม่จัดการ goroutine leaks
5. ไม่มี error handling
*/

// โค้ดหลังแก้ไข
func processNumbers(ctx context.Context, numbers []int) ([]int, error) {
	if numbers == nil || len(numbers) == 0 {
		return []int{}, nil
	}
	
	// ใช้ buffered channel เพื่อป้องกัน deadlock
	ch := make(chan int, len(numbers))
	errCh := make(chan error, len(numbers))
	
	// Launch goroutines
	for _, num := range numbers {
		go func(n int) {
			select {
			case ch <- n * 2:
			case <-ctx.Done():
				errCh <- ctx.Err()
			}
		}(num)
	}
	
	// Collect results with timeout
	results := make([]int, 0, len(numbers))
	timeout := time.After(5 * time.Second)
	
	for i := 0; i < len(numbers); i++ {
		select {
		case result := <-ch:
			results = append(results, result)
		case err := <-errCh:
			return nil, fmt.Errorf("goroutine error: %w", err)
		case <-timeout:
			return nil, fmt.Errorf("timeout waiting for results")
		case <-ctx.Done():
			return nil, fmt.Errorf("context cancelled: %w", ctx.Err())
		}
	}
	
	return results, nil
}

// ===== ตัวอย่างที่ 4: Memory Leaks =====

/*
ปัญหา: Memory leak ใน HTTP client

Prompt สำหรับ AI:
"โค้ดนี้มี memory leak ช่วยหาและแก้ไข:

func fetchData(url string) string {
    resp, err := http.Get(url)
    if err != nil {
        return ""
    }
    
    body, _ := io.ReadAll(resp.Body)
    return string(body)
}
"
*/