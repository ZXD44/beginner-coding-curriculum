/*
ตัวอย่างการใช้ AI ตรวจสอบและปรับปรุงโค้ด Golang

ไฟล์นี้แสดงตัวอย่างการใช้ AI ในการ:
1. ตรวจสอบโค้ดที่มีปัญหา
2. แนะนำการปรับปรุง
3. รีแฟคเตอร์โค้ด
4. ปรับปรุงประสิทธิภาพ
*/

package main

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

// ===== ตัวอย่างที่ 1: โค้ดที่มีปัญหา Style และ Structure =====

/*
โค้ดต้นฉบับ (มีปัญหาหลายอย่าง)

Prompt สำหรับ AI:
"ช่วยตรวจสอบโค้ด Golang นี้และแนะนำการปรับปรุง:

func calculateGrade(scores []float64) (string, float64) {
    var total float64
    for i := 0; i < len(scores); i++ {
        total = total + scores[i]
    }
    avg := total / float64(len(scores))
    
    if avg >= 80 {
        return "A", avg
    } else if avg >= 70 {
        return "B", avg
    } else if avg >= 60 {
        return "C", avg
    } else if avg >= 50 {
        return "D", avg
    } else {
        return "F", avg
    }
}
"
*/

// โค้ดต้นฉบับ (มีปัญหา)
func calculateGradeOld(scores []float64) (string, float64) {
	var total float64
	for i := 0; i < len(scores); i++ { // ❌ ใช้ index loop แทน range
		total = total + scores[i] // ❌ ใช้ total = total + แทน +=
	}
	avg := total / float64(len(scores)) // ❌ ไม่มี error handling สำหรับ division by zero
	
	// ❌ ใช้ if-else chain ยาวๆ แทน switch
	if avg >= 80 {
		return "A", avg
	} else if avg >= 70 {
		return "B", avg
	} else if avg >= 60 {
		return "C", avg
	} else if avg >= 50 {
		return "D", avg
	} else {
		return "F", avg
	}
}

/*
AI ชี้ปัญหา:
1. ไม่มี input validation
2. ไม่มี error handling
3. ใช้ index loop แทน range
4. ไม่มี comments หรือ documentation
5. ไม่ได้ใช้ Go idioms
6. ไม่มี constants สำหรับ grade boundaries
7. ไม่ได้ใช้ switch statement
*/

// Constants สำหรับ grade boundaries
const (
	GradeA = 80.0
	GradeB = 70.0
	GradeC = 60.0
	GradeD = 50.0
)

// GradeResult represents the result of grade calculation
type GradeResult struct {
	Grade   string  `json:"grade"`
	Average float64 `json:"average"`
	Count   int     `json:"count"`
}

// โค้ดหลังปรับปรุงตาม AI suggestions
func calculateGrade(scores []float64) (*GradeResult, error) {
	// Input validation
	if scores == nil {
		return nil, fmt.Errorf("scores cannot be nil")
	}
	
	if len(scores) == 0 {
		return nil, fmt.Errorf("scores cannot be empty")
	}
	
	// Validate individual scores
	var validScores []float64
	for i, score := range scores { // ✅ ใช้ range แทน index loop
		if score < 0 || score > 100 {
			return nil, fmt.Errorf("invalid score at index %d: %.2f (must be 0-100)", i, score)
		}
		validScores = append(validScores, score)
	}
	
	// Calculate average (ใช้ built-in functions ที่เหมาะสม)
	var total float64
	for _, score := range validScores {
		total += score // ✅ ใช้ += แทน total = total +
	}
	
	average := total / float64(len(validScores))
	
	// Determine grade using switch (ดีกว่า if-else chain)
	var grade string
	switch {
	case average >= GradeA:
		grade = "A"
	case average >= GradeB:
		grade = "B"
	case average >= GradeC:
		grade = "C"
	case average >= GradeD:
		grade = "D"
	default:
		grade = "F"
	}
	
	return &GradeResult{
		Grade:   grade,
		Average: average,
		Count:   len(validScores),
	}, nil
}

// ===== ตัวอย่างที่ 2: การรีแฟคเตอร์โค้ดซับซ้อน =====

/*
โค้ดต้นฉบับ (ซับซ้อนและอ่านยาก)

Prompt สำหรับ AI:
"ช่วยรีแฟคเตอร์โค้ดนี้ให้อ่านง่ายและมีประสิทธิภาพมากขึ้น"
*/

// โค้ดต้นฉบับ (ซับซ้อน)
func processStudentDataOld(data []map[string]interface{}) []map[string]interface{} {
	var result []map[string]interface{}
	
	for _, student := range data {
		if age, ok := student["age"].(float64); ok && age >= 18 {
			if status, ok := student["status"].(string); ok && status == "active" {
				if subjects, ok := student["subjects"].([]interface{}); ok {
					var totalScore float64
					var count int
					
					for _, subject := range subjects {
						if subjectMap, ok := subject.(map[string]interface{}); ok {
							if score, ok := subjectMap["score"].(float64); ok {
								totalScore += score
								count++
							}
						}
					}
					
					if count > 0 {
						avgScore := totalScore / float64(count)
						var grade string
						
						if avgScore >= 80 {
							grade = "A"
						} else if avgScore >= 70 {
							grade = "B"
						} else if avgScore >= 60 {
							grade = "C"
						} else if avgScore >= 50 {
							grade = "D"
						} else {
							grade = "F"
						}
						
						studentInfo := map[string]interface{}{
							"id":            student["id"],
							"name":          fmt.Sprintf("%v %v", student["first_name"], student["last_name"]),
							"age":           age,
							"average_score": avgScore,
							"grade":         grade,
							"subjects_count": count,
							"status":        "eligible",
						}
						
						result = append(result, studentInfo)
					}
				}
			}
		}
	}
	
	// Sort by average score (descending)
	for i := 0; i < len(result); i++ {
		for j := i + 1; j < len(result); j++ {
			if result[i]["average_score"].(float64) < result[j]["average_score"].(float64) {
				result[i], result[j] = result[j], result[i]
			}
		}
	}
	
	return result
}

/*
AI แนะนำการปรับปรุง:
1. สร้าง proper structs แทน map[string]interface{}
2. แยกฟังก์ชันย่อยออกมา
3. ใช้ sort package แทน bubble sort
4. เพิ่ม error handling
5. ใช้ type assertions อย่างปลอดภัย
6. เพิ่ม validation
*/

// Subject represents a subject with its score
type Subject struct {
	Name  string  `json:"name"`
	Score float64 `json:"score"`
}

// StudentInput represents input student data
type StudentInput struct {
	ID        interface{} `json:"id"`
	FirstName interface{} `json:"first_name"`
	LastName  interface{} `json:"last_name"`
	Age       interface{} `json:"age"`
	Status    interface{} `json:"status"`
	Subjects  interface{} `json:"subjects"`
}

// ProcessedStudent represents processed student data
type ProcessedStudent struct {
	ID           string  `json:"id"`
	Name         string  `json:"name"`
	Age          int     `json:"age"`
	AverageScore float64 `json:"average_score"`
	Grade        string  `json:"grade"`
	SubjectCount int     `json:"subjects_count"`
	Status       string  `json:"status"`
}

// Helper functions (แยกออกมาตาม AI suggestion)

// isEligibleStudent checks if student meets eligibility criteria
func isEligibleStudent(student *StudentInput) bool {
	age, ok := convertToFloat64(student.Age)
	if !ok || age < 18 {
		return false
	}
	
	status, ok := student.Status.(string)
	return ok && status == "active"
}

// convertToFloat64 safely converts interface{} to float64
func convertToFloat64(value interface{}) (float64, bool) {
	switch v := value.(type) {
	case float64:
		return v, true
	case int:
		return float64(v), true
	case string:
		if f, err := strconv.ParseFloat(v, 64); err == nil {
			return f, true
		}
	}
	return 0, false
}

// convertToString safely converts interface{} to string
func convertToString(value interface{}) string {
	if value == nil {
		return ""
	}
	return fmt.Sprintf("%v", value)
}

// extractSubjects extracts and validates subjects from interface{}
func extractSubjects(subjectsData interface{}) ([]Subject, error) {
	subjectsSlice, ok := subjectsData.([]interface{})
	if !ok {
		return nil, fmt.Errorf("subjects must be an array")
	}
	
	var subjects []Subject
	for i, subjectData := range subjectsSlice {
		subjectMap, ok := subjectData.(map[string]interface{})
		if !ok {
			continue // Skip invalid subjects
		}
		
		name := convertToString(subjectMap["name"])
		if name == "" {
			continue
		}
		
		score, ok := convertToFloat64(subjectMap["score"])
		if !ok || score < 0 || score > 100 {
			log.Printf("Invalid score for subject %s at index %d", name, i)
			continue
		}
		
		subjects = append(subjects, Subject{
			Name:  name,
			Score: score,
		})
	}
	
	return subjects, nil
}

// calculateAverageFromSubjects calculates average score from subjects
func calculateAverageFromSubjects(subjects []Subject) float64 {
	if len(subjects) == 0 {
		return 0
	}
	
	var total float64
	for _, subject := range subjects {
		total += subject.Score
	}
	
	return total / float64(len(subjects))
}

// determineGradeFromAverage determines grade from average score
func determineGradeFromAverage(average float64) string {
	switch {
	case average >= GradeA:
		return "A"
	case average >= GradeB:
		return "B"
	case average >= GradeC:
		return "C"
	case average >= GradeD:
		return "D"
	default:
		return "F"
	}
}

// createFullName creates full name from first and last name
func createFullName(firstName, lastName interface{}) string {
	first := strings.TrimSpace(convertToString(firstName))
	last := strings.TrimSpace(convertToString(lastName))
	
	if first == "" && last == "" {
		return "Unknown"
	}
	
	return strings.TrimSpace(first + " " + last)
}

// โค้ดหลังรีแฟคเตอร์
func processStudentData(inputData []map[string]interface{}) ([]*ProcessedStudent, error) {
	if inputData == nil {
		return nil, fmt.Errorf("input data cannot be nil")
	}
	
	var processedStudents []*ProcessedStudent
	
	for i, studentData := range inputData {
		// Convert to structured input
		studentInput := &StudentInput{
			ID:        studentData["id"],
			FirstName: studentData["first_name"],
			LastName:  studentData["last_name"],
			Age:       studentData["age"],
			Status:    studentData["status"],
			Subjects:  studentData["subjects"],
		}
		
		// Check eligibility
		if !isEligibleStudent(studentInput) {
			log.Printf("Student at index %d is not eligible", i)
			continue
		}
		
		// Extract and validate subjects
		subjects, err := extractSubjects(studentInput.Subjects)
		if err != nil {
			log.Printf("Error extracting subjects for student at index %d: %v", i, err)
			continue
		}
		
		if len(subjects) == 0 {
			log.Printf("Student at index %d has no valid subjects", i)
			continue
		}
		
		// Calculate average and grade
		average := calculateAverageFromSubjects(subjects)
		grade := determineGradeFromAverage(average)
		
		// Create processed student
		age, _ := convertToFloat64(studentInput.Age)
		processedStudent := &ProcessedStudent{
			ID:           convertToString(studentInput.ID),
			Name:         createFullName(studentInput.FirstName, studentInput.LastName),
			Age:          int(age),
			AverageScore: average,
			Grade:        grade,
			SubjectCount: len(subjects),
			Status:       "eligible",
		}
		
		processedStudents = append(processedStudents, processedStudent)
	}
	
	// Sort by average score (descending) using sort package
	sort.Slice(processedStudents, func(i, j int) bool {
		return processedStudents[i].AverageScore > processedStudents[j].AverageScore
	})
	
	return processedStudents, nil
}

// ===== ตัวอย่างที่ 3: การปรับปรุง Concurrency =====

/*
โค้ดที่มีปัญหา Concurrency

Prompt สำหรับ AI:
"โค้ดนี้ใช้ goroutines ไม่ถูกต้อง ช่วยปรับปรุง:

func fetchURLs(urls []string) []string {
    var results []string
    var wg sync.WaitGroup
    
    for _, url := range urls {
        wg.Add(1)
        go func(u string) {
            defer wg.Done()
            resp, _ := http.Get(u)
            body, _ := io.ReadAll(resp.Body)
            results = append(results, string(body))
        }(url)
    }
    
    wg.Wait()
    return results
}
"
*/

// โค้ดต้นฉบับ (มีปัญหา concurrency)
func fetchURLsOld(urls []string) []string {
	var results []string
	var wg sync.WaitGroup
	
	for _, url := range urls {
		wg.Add(1)
		go func(u string) {
			defer wg.Done()
			resp, _ := http.Get(u)        // ❌ ไม่มี error handling
			body, _ := io.ReadAll(resp.Body) // ❌ ไม่ปิด response body
			results = append(results, string(body)) // ❌ race condition
		}(url)
	}
	
	wg.Wait()
	return results
}

/*
AI ชี้ปัญหา:
1. Race condition ใน slice append
2. ไม่มี error handling
3. ไม่ปิด response body
4. ไม่มี timeout
5. ไม่มี context cancellation
6. ไม่มี rate limiting
7. ไม่จัดการ HTTP status codes
*/

// URLResult represents the result of fetching a URL
type URLResult struct {
	URL      string        `json:"url"`
	Content  string        `json:"content,omitempty"`
	Error    string        `json:"error,omitempty"`
	Duration time.Duration `json:"duration"`
	Status   int           `json:"status"`
}

// FetchConfig contains configuration for URL fetching
type FetchConfig struct {
	Timeout        time.Duration
	MaxConcurrent  int
	RetryAttempts  int
	RetryDelay     time.Duration
}

// DefaultFetchConfig returns default configuration
func DefaultFetchConfig() *FetchConfig {
	return &FetchConfig{
		Timeout:       10 * time.Second,
		MaxConcurrent: 5,
		RetryAttempts: 3,
		RetryDelay:    1 * time.Second,
	}
}

// โค้ดหลังปรับปรุง (แก้ไข concurrency issues)
func fetchURLs(ctx context.Context, urls []string, config *FetchConfig) ([]*URLResult, error) {
	if urls == nil || len(urls) == 0 {
		return nil, fmt.Errorf("urls cannot be nil or empty")
	}
	
	if config == nil {
		config = DefaultFetchConfig()
	}
	
	// Create HTTP client with timeout
	client := &http.Client{
		Timeout: config.Timeout,
	}
	
	// Use buffered channel to limit concurrency
	semaphore := make(chan struct{}, config.MaxConcurrent)
	results := make([]*URLResult, len(urls))
	
	var wg sync.WaitGroup
	
	for i, url := range urls {
		wg.Add(1)
		
		go func(index int, u string) {
			defer wg.Done()
			
			// Acquire semaphore
			select {
			case semaphore <- struct{}{}:
				defer func() { <-semaphore }()
			case <-ctx.Done():
				results[index] = &URLResult{
					URL:   u,
					Error: "context cancelled",
				}
				return
			}
			
			// Fetch URL with retry logic
			result := fetchURLWithRetry(ctx, client, u, config)
			results[index] = result
		}(i, url)
	}
	
	// Wait for all goroutines to complete
	done := make(chan struct{})
	go func() {
		wg.Wait()
		close(done)
	}()
	
	// Wait for completion or context cancellation
	select {
	case <-done:
		return results, nil
	case <-ctx.Done():
		return results, ctx.Err()
	}
}

// fetchURLWithRetry fetches a URL with retry logic
func fetchURLWithRetry(ctx context.Context, client *http.Client, url string, config *FetchConfig) *URLResult {
	var lastErr error
	
	for attempt := 0; attempt < config.RetryAttempts; attempt++ {
		if attempt > 0 {
			// Wait before retry
			select {
			case <-time.After(config.RetryDelay):
			case <-ctx.Done():
				return &URLResult{
					URL:   url,
					Error: "context cancelled during retry",
				}
			}
		}
		
		result := fetchSingleURL(ctx, client, url)
		
		// If successful or non-retryable error, return immediately
		if result.Error == "" || result.Status == http.StatusNotFound {
			return result
		}
		
		lastErr = fmt.Errorf(result.Error)
	}
	
	return &URLResult{
		URL:   url,
		Error: fmt.Sprintf("failed after %d attempts: %v", config.RetryAttempts, lastErr),
	}
}

// fetchSingleURL fetches a single URL
func fetchSingleURL(ctx context.Context, client *http.Client, url string) *URLResult {
	start := time.Now()
	
	// Create request with context
	req, err := http.NewRequestWithContext(ctx, "GET", url, nil)
	if err != nil {
		return &URLResult{
			URL:      url,
			Error:    fmt.Sprintf("failed to create request: %v", err),
			Duration: time.Since(start),
		}
	}
	
	// Set user agent
	req.Header.Set("User-Agent", "AI-Vibe-Coding-Example/1.0")
	
	// Make request
	resp, err := client.Do(req)
	if err != nil {
		return &URLResult{
			URL:      url,
			Error:    fmt.Sprintf("request failed: %v", err),
			Duration: time.Since(start),
		}
	}
	defer resp.Body.Close() // ✅ ปิด response body
	
	// Read response body with size limit
	const maxBodySize = 1024 * 1024 // 1MB limit
	body, err := io.ReadAll(io.LimitReader(resp.Body, maxBodySize))
	if err != nil {
		return &URLResult{
			URL:      url,
			Error:    fmt.Sprintf("failed to read response: %v", err),
			Duration: time.Since(start),
			Status:   resp.StatusCode,
		}
	}
	
	result := &URLResult{
		URL:      url,
		Content:  string(body),
		Duration: time.Since(start),
		Status:   resp.StatusCode,
	}
	
	// Check for HTTP errors
	if resp.StatusCode >= 400 {
		result.Error = fmt.Sprintf("HTTP %d: %s", resp.StatusCode, resp.Status)
	}
	
	return result
}

// ===== ตัวอย่างที่ 4: การปรับปรุง Error Handling =====

/*
โค้ดที่มี Error Handling ไม่ดี

Prompt สำหรับ AI:
"ปรับปรุง error handling ในโค้ดนี้ให้ดีขึ้น"
*/

// โค้ดต้นฉบับ (error handling ไม่ดี)
func processJSONFileOld(filename string) map[string]interface{} {
	// ❌ ไม่มี error handling
	data, _ := os.ReadFile(filename)
	
	var result map[string]interface{}
	json.Unmarshal(data, &result) // ❌ ไม่ตรวจสอบ error
	
	return result
}

/*
AI แนะนำการปรับปรุง:
1. เพิ่ม proper error handling
2. ใช้ custom error types
3. เพิ่ม input validation
4. ใช้ context สำหรับ cancellation
5. เพิ่ม logging
6. ใช้ structured errors
*/

// Custom error types
type FileProcessingError struct {
	Filename string
	Op       string
	Err      error
}

func (e *FileProcessingError) Error() string {
	return fmt.Sprintf("file processing error: %s during %s: %v", e.Filename, e.Op, e.Err)
}

func (e *FileProcessingError) Unwrap() error {
	return e.Err
}

// ProcessingResult represents the result of file processing
type ProcessingResult struct {
	Data     map[string]interface{} `json:"data"`
	Filename string                 `json:"filename"`
	Size     int64                  `json:"size"`
	Duration time.Duration          `json:"duration"`
}

// โค้ดหลังปรับปรุง (error handling ที่ดี)
func processJSONFile(ctx context.Context, filename string) (*ProcessingResult, error) {
	start := time.Now()
	
	// Input validation
	if filename == "" {
		return nil, fmt.Errorf("filename cannot be empty")
	}
	
	// Check if context is already cancelled
	if err := ctx.Err(); err != nil {
		return nil, fmt.Errorf("context cancelled before processing: %w", err)
	}
	
	// Check file existence and get info
	fileInfo, err := os.Stat(filename)
	if err != nil {
		return nil, &FileProcessingError{
			Filename: filename,
			Op:       "stat",
			Err:      err,
		}
	}
	
	// Check if it's a regular file
	if !fileInfo.Mode().IsRegular() {
		return nil, &FileProcessingError{
			Filename: filename,
			Op:       "validate",
			Err:      fmt.Errorf("not a regular file"),
		}
	}
	
	// Check file size (limit to 10MB)
	const maxFileSize = 10 * 1024 * 1024
	if fileInfo.Size() > maxFileSize {
		return nil, &FileProcessingError{
			Filename: filename,
			Op:       "validate",
			Err:      fmt.Errorf("file too large: %d bytes (max: %d)", fileInfo.Size(), maxFileSize),
		}
	}
	
	// Read file with context cancellation check
	done := make(chan struct{})
	var data []byte
	var readErr error
	
	go func() {
		defer close(done)
		data, readErr = os.ReadFile(filename)
	}()
	
	select {
	case <-done:
		if readErr != nil {
			return nil, &FileProcessingError{
				Filename: filename,
				Op:       "read",
				Err:      readErr,
			}
		}
	case <-ctx.Done():
		return nil, fmt.Errorf("context cancelled during file read: %w", ctx.Err())
	}
	
	// Parse JSON
	var result map[string]interface{}
	if err := json.Unmarshal(data, &result); err != nil {
		return nil, &FileProcessingError{
			Filename: filename,
			Op:       "parse",
			Err:      fmt.Errorf("invalid JSON: %w", err),
		}
	}
	
	// Validate JSON structure (example validation)
	if result == nil {
		return nil, &FileProcessingError{
			Filename: filename,
			Op:       "validate",
			Err:      fmt.Errorf("JSON resulted in nil map"),
		}
	}
	
	return &ProcessingResult{
		Data:     result,
		Filename: filename,
		Size:     fileInfo.Size(),
		Duration: time.Since(start),
	}, nil
}

// ===== การทดสอบและเปรียบเทียบ =====

func demonstrateImprovements() {
	fmt.Println("=== ทดสอบการปรับปรุงโค้ด ===")
	
	// ทดสอบ calculateGrade
	fmt.Println("1. ทดสอบ calculateGrade:")
	scores := []float64{85.5, 92.0, 78.5, 88.0, 95.5}
	
	result, err := calculateGrade(scores)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	} else {
		fmt.Printf("Grade: %s, Average: %.2f, Count: %d\n", 
			result.Grade, result.Average, result.Count)
	}
	
	// ทดสอบกับข้อมูลที่ไม่ถูกต้อง
	invalidScores := []float64{85.5, -10, 150, 88.0}
	_, err = calculateGrade(invalidScores)
	if err != nil {
		fmt.Printf("Expected error for invalid scores: %v\n", err)
	}
	
	fmt.Println()
	
	// ทดสอบ processStudentData
	fmt.Println("2. ทดสอบ processStudentData:")
	sampleData := []map[string]interface{}{
		{
			"id":         1,
			"first_name": "สมชาย",
			"last_name":  "ใจดี",
			"age":        20.0,
			"status":     "active",
			"subjects": []interface{}{
				map[string]interface{}{"name": "Math", "score": 85.0},
				map[string]interface{}{"name": "Science", "score": 90.0},
				map[string]interface{}{"name": "English", "score": 78.0},
			},
		},
		{
			"id":         2,
			"first_name": "สมหญิง",
			"last_name":  "รักดี",
			"age":        17.0, // ไม่มีสิทธิ์
			"status":     "active",
			"subjects": []interface{}{
				map[string]interface{}{"name": "Math", "score": 95.0},
				map[string]interface{}{"name": "Science", "score": 88.0},
			},
		},
		{
			"id":         3,
			"first_name": "สมศักดิ์",
			"last_name":  "มีดี",
			"age":        22.0,
			"status":     "active",
			"subjects": []interface{}{
				map[string]interface{}{"name": "Math", "score": 92.0},
				map[string]interface{}{"name": "Science", "score": 85.0},
				map[string]interface{}{"name": "English", "score": 88.0},
				map[string]interface{}{"name": "History", "score": 90.0},
			},
		},
	}
	
	processed, err := processStudentData(sampleData)
	if err != nil {
		fmt.Printf("Error processing student data: %v\n", err)
	} else {
		fmt.Printf("Processed %d eligible students:\n", len(processed))
		for _, student := range processed {
			fmt.Printf("  %s: Grade %s (Avg: %.2f)\n", 
				student.Name, student.Grade, student.AverageScore)
		}
	}
	
	fmt.Println()
	
	// ทดสอบ fetchURLs
	fmt.Println("3. ทดสอบ fetchURLs:")
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	
	testURLs := []string{
		"https://httpbin.org/json",
		"https://httpbin.org/uuid",
		"https://httpbin.org/status/404", // จะได้ error
	}
	
	config := DefaultFetchConfig()
	config.MaxConcurrent = 2
	
	results, err := fetchURLs(ctx, testURLs, config)
	if err != nil {
		fmt.Printf("Error fetching URLs: %v\n", err)
	} else {
		fmt.Printf("Fetched %d URLs:\n", len(results))
		for i, result := range results {
			if result.Error != "" {
				fmt.Printf("  URL %d: Error - %s\n", i+1, result.Error)
			} else {
				fmt.Printf("  URL %d: Success - Status %d, Duration %v\n", 
					i+1, result.Status, result.Duration)
			}
		}
	}
}

func main() {
	demonstrateImprovements()
}

/*
สรุปบทเรียนจากการใช้ AI ตรวจสอบโค้ด Golang:

1. AI ช่วยชี้ปัญหา Go idioms และ best practices
2. แนะนำการใช้ proper error handling patterns
3. ช่วยปรับปรุง concurrency และป้องกัน race conditions
4. แนะนำการใช้ context สำหรับ cancellation
5. ช่วยปรับปรุงประสิทธิภาพและ memory usage
6. แนะนำการใช้ interfaces และ struct embedding
7. ช่วยสร้าง proper testing strategies

Go-specific improvements ที่ AI แนะนำ:
- ใช้ channels และ goroutines อย่างถูกต้อง
- จัดการ context cancellation
- ใช้ sync package เพื่อป้องกัน race conditions
- ใช้ proper error wrapping ด้วย fmt.Errorf
- ใช้ defer statements สำหรับ cleanup
- ใช้ type assertions อย่างปลอดภัย
- ใช้ built-in packages อย่างมีประสิทธิภาพ

ข้อควรระวัง:
- ต้องเข้าใจ Go's concurrency model
- ตรวจสอบ goroutine leaks
- ใช้ race detector ในการทดสอบ
- ทดสอบ error handling อย่างละเอียด
- ใช้ profiling tools เพื่อตรวจสอบประสิทธิภาพ
*/