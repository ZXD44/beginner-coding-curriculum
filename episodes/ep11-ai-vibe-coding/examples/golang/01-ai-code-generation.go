/*
ตัวอย่างการใช้ AI สร้างโค้ด Golang

ในไฟล์นี้จะแสดงตัวอย่างการใช้ AI tools ต่างๆ
ในการสร้างโค้ด Golang ที่ใช้งานได้จริง
*/

package main

import (
	"bufio"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

// ===== ตัวอย่างที่ 1: การใช้ AI สร้าง Struct และ Methods =====

/*
Prompt ที่ใช้กับ AI:
"สร้าง struct Golang สำหรับจัดการข้อมูลนักเรียน
พร้อม methods สำหรับคำนวณเกรดและจัดการข้อมูล"
*/

// Student represents a student with their information and scores
type Student struct {
	ID        int                `json:"id"`
	FirstName string             `json:"first_name"`
	LastName  string             `json:"last_name"`
	Age       int                `json:"age"`
	Email     string             `json:"email"`
	Subjects  map[string]float64 `json:"subjects"`
	CreatedAt time.Time          `json:"created_at"`
	UpdatedAt time.Time          `json:"updated_at"`
}

// NewStudent creates a new student instance
func NewStudent(id int, firstName, lastName string, age int, email string) *Student {
	return &Student{
		ID:        id,
		FirstName: firstName,
		LastName:  lastName,
		Age:       age,
		Email:     email,
		Subjects:  make(map[string]float64),
		CreatedAt: time.Now(),
		UpdatedAt: time.Now(),
	}
}

// FullName returns the full name of the student
func (s *Student) FullName() string {
	return strings.TrimSpace(s.FirstName + " " + s.LastName)
}

// AddSubject adds a subject score for the student
func (s *Student) AddSubject(subject string, score float64) error {
	if subject == "" {
		return fmt.Errorf("subject name cannot be empty")
	}
	if score < 0 || score > 100 {
		return fmt.Errorf("score must be between 0 and 100, got %.2f", score)
	}
	
	s.Subjects[subject] = score
	s.UpdatedAt = time.Now()
	return nil
}

// RemoveSubject removes a subject from the student
func (s *Student) RemoveSubject(subject string) bool {
	if _, exists := s.Subjects[subject]; exists {
		delete(s.Subjects, subject)
		s.UpdatedAt = time.Now()
		return true
	}
	return false
}

// CalculateAverage calculates the average score of all subjects
func (s *Student) CalculateAverage() float64 {
	if len(s.Subjects) == 0 {
		return 0.0
	}
	
	total := 0.0
	for _, score := range s.Subjects {
		total += score
	}
	
	return total / float64(len(s.Subjects))
}

// GetGrade returns the letter grade based on average score
func (s *Student) GetGrade() string {
	avg := s.CalculateAverage()
	
	switch {
	case avg >= 80:
		return "A"
	case avg >= 70:
		return "B"
	case avg >= 60:
		return "C"
	case avg >= 50:
		return "D"
	default:
		return "F"
	}
}

// IsEligible checks if student is eligible (age >= 18 and has subjects)
func (s *Student) IsEligible() bool {
	return s.Age >= 18 && len(s.Subjects) > 0
}

// ToJSON converts student to JSON string
func (s *Student) ToJSON() (string, error) {
	data, err := json.MarshalIndent(s, "", "  ")
	if err != nil {
		return "", fmt.Errorf("failed to marshal student to JSON: %w", err)
	}
	return string(data), nil
}

// ===== ตัวอย่างที่ 2: การใช้ AI สร้าง Manager Class =====

/*
Prompt ที่ใช้กับ AI:
"สร้าง StudentManager ใน Golang ที่สามารถจัดการนักเรียนหลายคน
พร้อม methods สำหรับ CRUD operations และการค้นหา"
*/

// StudentManager manages a collection of students
type StudentManager struct {
	students map[int]*Student
	nextID   int
	mu       sync.RWMutex
}

// NewStudentManager creates a new student manager
func NewStudentManager() *StudentManager {
	return &StudentManager{
		students: make(map[int]*Student),
		nextID:   1,
	}
}

// AddStudent adds a new student to the manager
func (sm *StudentManager) AddStudent(firstName, lastName string, age int, email string) (*Student, error) {
	if firstName == "" || lastName == "" {
		return nil, fmt.Errorf("first name and last name cannot be empty")
	}
	if age < 0 || age > 150 {
		return nil, fmt.Errorf("invalid age: %d", age)
	}
	if email == "" || !strings.Contains(email, "@") {
		return nil, fmt.Errorf("invalid email: %s", email)
	}
	
	sm.mu.Lock()
	defer sm.mu.Unlock()
	
	// Check for duplicate email
	for _, student := range sm.students {
		if student.Email == email {
			return nil, fmt.Errorf("student with email %s already exists", email)
		}
	}
	
	student := NewStudent(sm.nextID, firstName, lastName, age, email)
	sm.students[sm.nextID] = student
	sm.nextID++
	
	return student, nil
}

// GetStudent retrieves a student by ID
func (sm *StudentManager) GetStudent(id int) (*Student, error) {
	sm.mu.RLock()
	defer sm.mu.RUnlock()
	
	student, exists := sm.students[id]
	if !exists {
		return nil, fmt.Errorf("student with ID %d not found", id)
	}
	
	return student, nil
}

// UpdateStudent updates an existing student
func (sm *StudentManager) UpdateStudent(id int, firstName, lastName string, age int, email string) error {
	sm.mu.Lock()
	defer sm.mu.Unlock()
	
	student, exists := sm.students[id]
	if !exists {
		return fmt.Errorf("student with ID %d not found", id)
	}
	
	// Validate input
	if firstName == "" || lastName == "" {
		return fmt.Errorf("first name and last name cannot be empty")
	}
	if age < 0 || age > 150 {
		return fmt.Errorf("invalid age: %d", age)
	}
	if email == "" || !strings.Contains(email, "@") {
		return fmt.Errorf("invalid email: %s", email)
	}
	
	// Check for duplicate email (excluding current student)
	for studentID, s := range sm.students {
		if studentID != id && s.Email == email {
			return fmt.Errorf("student with email %s already exists", email)
		}
	}
	
	student.FirstName = firstName
	student.LastName = lastName
	student.Age = age
	student.Email = email
	student.UpdatedAt = time.Now()
	
	return nil
}

// DeleteStudent removes a student from the manager
func (sm *StudentManager) DeleteStudent(id int) error {
	sm.mu.Lock()
	defer sm.mu.Unlock()
	
	if _, exists := sm.students[id]; !exists {
		return fmt.Errorf("student with ID %d not found", id)
	}
	
	delete(sm.students, id)
	return nil
}

// GetAllStudents returns all students
func (sm *StudentManager) GetAllStudents() []*Student {
	sm.mu.RLock()
	defer sm.mu.RUnlock()
	
	students := make([]*Student, 0, len(sm.students))
	for _, student := range sm.students {
		students = append(students, student)
	}
	
	// Sort by ID
	sort.Slice(students, func(i, j int) bool {
		return students[i].ID < students[j].ID
	})
	
	return students
}

// SearchStudents searches students by name or email
func (sm *StudentManager) SearchStudents(query string) []*Student {
	sm.mu.RLock()
	defer sm.mu.RUnlock()
	
	query = strings.ToLower(query)
	var results []*Student
	
	for _, student := range sm.students {
		fullName := strings.ToLower(student.FullName())
		email := strings.ToLower(student.Email)
		
		if strings.Contains(fullName, query) || strings.Contains(email, query) {
			results = append(results, student)
		}
	}
	
	// Sort results by name
	sort.Slice(results, func(i, j int) bool {
		return results[i].FullName() < results[j].FullName()
	})
	
	return results
}

// GetEligibleStudents returns students who are eligible
func (sm *StudentManager) GetEligibleStudents() []*Student {
	sm.mu.RLock()
	defer sm.mu.RUnlock()
	
	var eligible []*Student
	for _, student := range sm.students {
		if student.IsEligible() {
			eligible = append(eligible, student)
		}
	}
	
	// Sort by average score (descending)
	sort.Slice(eligible, func(i, j int) bool {
		return eligible[i].CalculateAverage() > eligible[j].CalculateAverage()
	})
	
	return eligible
}

// GetStatistics returns statistics about all students
func (sm *StudentManager) GetStatistics() map[string]interface{} {
	sm.mu.RLock()
	defer sm.mu.RUnlock()
	
	stats := make(map[string]interface{})
	
	totalStudents := len(sm.students)
	eligibleCount := 0
	gradeCount := make(map[string]int)
	totalAverage := 0.0
	
	for _, student := range sm.students {
		if student.IsEligible() {
			eligibleCount++
		}
		
		grade := student.GetGrade()
		gradeCount[grade]++
		
		totalAverage += student.CalculateAverage()
	}
	
	stats["total_students"] = totalStudents
	stats["eligible_students"] = eligibleCount
	stats["grade_distribution"] = gradeCount
	
	if totalStudents > 0 {
		stats["overall_average"] = totalAverage / float64(totalStudents)
	} else {
		stats["overall_average"] = 0.0
	}
	
	return stats
}

// ===== ตัวอย่างที่ 3: การใช้ AI สร้าง File Operations =====

/*
Prompt ที่ใช้กับ AI:
"สร้างฟังก์ชัน Golang สำหรับบันทึกและโหลดข้อมูลนักเรียน
จากไฟล์ JSON พร้อม error handling ที่ดี"
*/

// SaveToFile saves student manager data to a JSON file
func (sm *StudentManager) SaveToFile(filename string) error {
	sm.mu.RLock()
	defer sm.mu.RUnlock()
	
	// Create directory if it doesn't exist
	dir := filepath.Dir(filename)
	if err := os.MkdirAll(dir, 0755); err != nil {
		return fmt.Errorf("failed to create directory %s: %w", dir, err)
	}
	
	// Prepare data for JSON
	data := struct {
		Students map[int]*Student `json:"students"`
		NextID   int              `json:"next_id"`
		SavedAt  time.Time        `json:"saved_at"`
	}{
		Students: sm.students,
		NextID:   sm.nextID,
		SavedAt:  time.Now(),
	}
	
	// Marshal to JSON
	jsonData, err := json.MarshalIndent(data, "", "  ")
	if err != nil {
		return fmt.Errorf("failed to marshal data to JSON: %w", err)
	}
	
	// Write to file
	if err := os.WriteFile(filename, jsonData, 0644); err != nil {
		return fmt.Errorf("failed to write file %s: %w", filename, err)
	}
	
	log.Printf("Student data saved to %s", filename)
	return nil
}

// LoadFromFile loads student manager data from a JSON file
func (sm *StudentManager) LoadFromFile(filename string) error {
	sm.mu.Lock()
	defer sm.mu.Unlock()
	
	// Check if file exists
	if _, err := os.Stat(filename); os.IsNotExist(err) {
		return fmt.Errorf("file %s does not exist", filename)
	}
	
	// Read file
	jsonData, err := os.ReadFile(filename)
	if err != nil {
		return fmt.Errorf("failed to read file %s: %w", filename, err)
	}
	
	// Unmarshal JSON
	var data struct {
		Students map[int]*Student `json:"students"`
		NextID   int              `json:"next_id"`
		SavedAt  time.Time        `json:"saved_at"`
	}
	
	if err := json.Unmarshal(jsonData, &data); err != nil {
		return fmt.Errorf("failed to unmarshal JSON from %s: %w", filename, err)
	}
	
	// Update manager data
	sm.students = data.Students
	if sm.students == nil {
		sm.students = make(map[int]*Student)
	}
	
	sm.nextID = data.NextID
	if sm.nextID <= 0 {
		sm.nextID = 1
	}
	
	log.Printf("Student data loaded from %s (saved at %s)", filename, data.SavedAt.Format(time.RFC3339))
	return nil
}

// ===== ตัวอย่างที่ 4: การใช้ AI สร้าง HTTP Server =====

/*
Prompt ที่ใช้กับ AI:
"สร้าง HTTP server ใน Golang สำหรับ REST API ของ StudentManager
พร้อม endpoints สำหรับ CRUD operations"
*/

// StudentServer wraps StudentManager with HTTP handlers
type StudentServer struct {
	manager *StudentManager
	server  *http.Server
}

// NewStudentServer creates a new student server
func NewStudentServer(port string) *StudentServer {
	manager := NewStudentManager()
	
	mux := http.NewServeMux()
	server := &StudentServer{
		manager: manager,
		server: &http.Server{
			Addr:         ":" + port,
			Handler:      mux,
			ReadTimeout:  15 * time.Second,
			WriteTimeout: 15 * time.Second,
			IdleTimeout:  60 * time.Second,
		},
	}
	
	// Register routes
	mux.HandleFunc("/students", server.handleStudents)
	mux.HandleFunc("/students/", server.handleStudentByID)
	mux.HandleFunc("/students/search", server.handleSearchStudents)
	mux.HandleFunc("/students/eligible", server.handleEligibleStudents)
	mux.HandleFunc("/students/stats", server.handleStatistics)
	mux.HandleFunc("/health", server.handleHealth)
	
	return server
}

// Start starts the HTTP server
func (ss *StudentServer) Start() error {
	log.Printf("Starting student server on %s", ss.server.Addr)
	return ss.server.ListenAndServe()
}

// Stop stops the HTTP server gracefully
func (ss *StudentServer) Stop(ctx context.Context) error {
	log.Println("Stopping student server...")
	return ss.server.Shutdown(ctx)
}

// handleStudents handles GET /students and POST /students
func (ss *StudentServer) handleStudents(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		ss.handleGetAllStudents(w, r)
	case http.MethodPost:
		ss.handleCreateStudent(w, r)
	default:
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	}
}

// handleGetAllStudents handles GET /students
func (ss *StudentServer) handleGetAllStudents(w http.ResponseWriter, r *http.Request) {
	students := ss.manager.GetAllStudents()
	
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(students); err != nil {
		http.Error(w, "Failed to encode response", http.StatusInternalServerError)
		log.Printf("Error encoding students: %v", err)
	}
}

// handleCreateStudent handles POST /students
func (ss *StudentServer) handleCreateStudent(w http.ResponseWriter, r *http.Request) {
	var req struct {
		FirstName string `json:"first_name"`
		LastName  string `json:"last_name"`
		Age       int    `json:"age"`
		Email     string `json:"email"`
	}
	
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}
	
	student, err := ss.manager.AddStudent(req.FirstName, req.LastName, req.Age, req.Email)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	if err := json.NewEncoder(w).Encode(student); err != nil {
		log.Printf("Error encoding new student: %v", err)
	}
}

// handleStudentByID handles GET, PUT, DELETE /students/{id}
func (ss *StudentServer) handleStudentByID(w http.ResponseWriter, r *http.Request) {
	// Extract ID from URL path
	path := strings.TrimPrefix(r.URL.Path, "/students/")
	if path == "" {
		http.Error(w, "Student ID required", http.StatusBadRequest)
		return
	}
	
	id, err := strconv.Atoi(path)
	if err != nil {
		http.Error(w, "Invalid student ID", http.StatusBadRequest)
		return
	}
	
	switch r.Method {
	case http.MethodGet:
		ss.handleGetStudent(w, r, id)
	case http.MethodPut:
		ss.handleUpdateStudent(w, r, id)
	case http.MethodDelete:
		ss.handleDeleteStudent(w, r, id)
	default:
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	}
}

// handleGetStudent handles GET /students/{id}
func (ss *StudentServer) handleGetStudent(w http.ResponseWriter, r *http.Request, id int) {
	student, err := ss.manager.GetStudent(id)
	if err != nil {
		http.Error(w, err.Error(), http.StatusNotFound)
		return
	}
	
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(student); err != nil {
		log.Printf("Error encoding student: %v", err)
	}
}

// handleUpdateStudent handles PUT /students/{id}
func (ss *StudentServer) handleUpdateStudent(w http.ResponseWriter, r *http.Request, id int) {
	var req struct {
		FirstName string `json:"first_name"`
		LastName  string `json:"last_name"`
		Age       int    `json:"age"`
		Email     string `json:"email"`
	}
	
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}
	
	if err := ss.manager.UpdateStudent(id, req.FirstName, req.LastName, req.Age, req.Email); err != nil {
		if strings.Contains(err.Error(), "not found") {
			http.Error(w, err.Error(), http.StatusNotFound)
		} else {
			http.Error(w, err.Error(), http.StatusBadRequest)
		}
		return
	}
	
	// Return updated student
	student, _ := ss.manager.GetStudent(id)
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(student); err != nil {
		log.Printf("Error encoding updated student: %v", err)
	}
}

// handleDeleteStudent handles DELETE /students/{id}
func (ss *StudentServer) handleDeleteStudent(w http.ResponseWriter, r *http.Request, id int) {
	if err := ss.manager.DeleteStudent(id); err != nil {
		http.Error(w, err.Error(), http.StatusNotFound)
		return
	}
	
	w.WriteHeader(http.StatusNoContent)
}

// handleSearchStudents handles GET /students/search?q=query
func (ss *StudentServer) handleSearchStudents(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query().Get("q")
	if query == "" {
		http.Error(w, "Query parameter 'q' is required", http.StatusBadRequest)
		return
	}
	
	students := ss.manager.SearchStudents(query)
	
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(students); err != nil {
		log.Printf("Error encoding search results: %v", err)
	}
}

// handleEligibleStudents handles GET /students/eligible
func (ss *StudentServer) handleEligibleStudents(w http.ResponseWriter, r *http.Request) {
	students := ss.manager.GetEligibleStudents()
	
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(students); err != nil {
		log.Printf("Error encoding eligible students: %v", err)
	}
}

// handleStatistics handles GET /students/stats
func (ss *StudentServer) handleStatistics(w http.ResponseWriter, r *http.Request) {
	stats := ss.manager.GetStatistics()
	
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(stats); err != nil {
		log.Printf("Error encoding statistics: %v", err)
	}
}

// handleHealth handles GET /health
func (ss *StudentServer) handleHealth(w http.ResponseWriter, r *http.Request) {
	health := map[string]interface{}{
		"status":    "healthy",
		"timestamp": time.Now(),
		"students":  len(ss.manager.students),
	}
	
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(health); err != nil {
		log.Printf("Error encoding health check: %v", err)
	}
}

// ===== การทดสอบและตัวอย่างการใช้งาน =====

func demonstrateStudentManager() {
	fmt.Println("=== ทดสอบ StudentManager ===")
	
	// สร้าง manager
	manager := NewStudentManager()
	
	// เพิ่มนักเรียน
	student1, err := manager.AddStudent("สมชาย", "ใจดี", 20, "somchai@example.com")
	if err != nil {
		log.Printf("Error adding student: %v", err)
		return
	}
	
	student2, err := manager.AddStudent("สมหญิง", "รักดี", 22, "somying@example.com")
	if err != nil {
		log.Printf("Error adding student: %v", err)
		return
	}
	
	// เพิ่มคะแนน
	student1.AddSubject("Math", 85.5)
	student1.AddSubject("Science", 92.0)
	student1.AddSubject("English", 78.5)
	
	student2.AddSubject("Math", 88.0)
	student2.AddSubject("Science", 95.5)
	student2.AddSubject("English", 82.0)
	student2.AddSubject("History", 90.0)
	
	// แสดงข้อมูลนักเรียน
	fmt.Printf("Student 1: %s, Grade: %s, Average: %.2f\n", 
		student1.FullName(), student1.GetGrade(), student1.CalculateAverage())
	fmt.Printf("Student 2: %s, Grade: %s, Average: %.2f\n", 
		student2.FullName(), student2.GetGrade(), student2.CalculateAverage())
	
	// ค้นหานักเรียน
	results := manager.SearchStudents("สม")
	fmt.Printf("Search results for 'สม': %d students found\n", len(results))
	
	// แสดงสถิติ
	stats := manager.GetStatistics()
	fmt.Printf("Statistics: %+v\n", stats)
	
	// บันทึกลงไฟล์
	if err := manager.SaveToFile("students.json"); err != nil {
		log.Printf("Error saving to file: %v", err)
	} else {
		fmt.Println("Data saved to students.json")
	}
	
	// โหลดจากไฟล์
	newManager := NewStudentManager()
	if err := newManager.LoadFromFile("students.json"); err != nil {
		log.Printf("Error loading from file: %v", err)
	} else {
		fmt.Printf("Data loaded from file. Students count: %d\n", len(newManager.GetAllStudents()))
	}
}

func demonstrateInteractiveMode() {
	fmt.Println("\n=== โหมดโต้ตอบ ===")
	fmt.Println("พิมพ์ 'help' เพื่อดูคำสั่งที่ใช้ได้")
	
	manager := NewStudentManager()
	scanner := bufio.NewScanner(os.Stdin)
	
	for {
		fmt.Print("> ")
		if !scanner.Scan() {
			break
		}
		
		input := strings.TrimSpace(scanner.Text())
		if input == "" {
			continue
		}
		
		parts := strings.Fields(input)
		command := parts[0]
		
		switch command {
		case "help":
			fmt.Println("Available commands:")
			fmt.Println("  add <first_name> <last_name> <age> <email> - Add a student")
			fmt.Println("  list - List all students")
			fmt.Println("  search <query> - Search students")
			fmt.Println("  stats - Show statistics")
			fmt.Println("  save <filename> - Save to file")
			fmt.Println("  load <filename> - Load from file")
			fmt.Println("  exit - Exit the program")
			
		case "add":
			if len(parts) != 5 {
				fmt.Println("Usage: add <first_name> <last_name> <age> <email>")
				continue
			}
			
			age, err := strconv.Atoi(parts[3])
			if err != nil {
				fmt.Printf("Invalid age: %s\n", parts[3])
				continue
			}
			
			student, err := manager.AddStudent(parts[1], parts[2], age, parts[4])
			if err != nil {
				fmt.Printf("Error: %v\n", err)
			} else {
				fmt.Printf("Added student: %s (ID: %d)\n", student.FullName(), student.ID)
			}
			
		case "list":
			students := manager.GetAllStudents()
			if len(students) == 0 {
				fmt.Println("No students found")
			} else {
				fmt.Printf("Found %d students:\n", len(students))
				for _, student := range students {
					fmt.Printf("  ID: %d, Name: %s, Age: %d, Email: %s\n", 
						student.ID, student.FullName(), student.Age, student.Email)
				}
			}
			
		case "search":
			if len(parts) < 2 {
				fmt.Println("Usage: search <query>")
				continue
			}
			
			query := strings.Join(parts[1:], " ")
			results := manager.SearchStudents(query)
			
			if len(results) == 0 {
				fmt.Printf("No students found for query: %s\n", query)
			} else {
				fmt.Printf("Found %d students for query '%s':\n", len(results), query)
				for _, student := range results {
					fmt.Printf("  %s (%s)\n", student.FullName(), student.Email)
				}
			}
			
		case "stats":
			stats := manager.GetStatistics()
			fmt.Printf("Statistics: %+v\n", stats)
			
		case "save":
			filename := "students.json"
			if len(parts) > 1 {
				filename = parts[1]
			}
			
			if err := manager.SaveToFile(filename); err != nil {
				fmt.Printf("Error saving: %v\n", err)
			} else {
				fmt.Printf("Data saved to %s\n", filename)
			}
			
		case "load":
			filename := "students.json"
			if len(parts) > 1 {
				filename = parts[1]
			}
			
			if err := manager.LoadFromFile(filename); err != nil {
				fmt.Printf("Error loading: %v\n", err)
			} else {
				fmt.Printf("Data loaded from %s\n", filename)
			}
			
		case "exit":
			fmt.Println("Goodbye!")
			return
			
		default:
			fmt.Printf("Unknown command: %s. Type 'help' for available commands.\n", command)
		}
	}
}

func main() {
	// ทดสอบ StudentManager
	demonstrateStudentManager()
	
	// เลือกโหมดการทำงาน
	fmt.Println("\nChoose mode:")
	fmt.Println("1. Interactive mode")
	fmt.Println("2. HTTP server mode")
	fmt.Print("Enter choice (1 or 2): ")
	
	scanner := bufio.NewScanner(os.Stdin)
	if scanner.Scan() {
		choice := strings.TrimSpace(scanner.Text())
		
		switch choice {
		case "1":
			demonstrateInteractiveMode()
		case "2":
			// Start HTTP server
			server := NewStudentServer("8080")
			
			// Handle graceful shutdown
			go func() {
				if err := server.Start(); err != nil && err != http.ErrServerClosed {
					log.Fatalf("Server failed to start: %v", err)
				}
			}()
			
			fmt.Println("HTTP server started on :8080")
			fmt.Println("Press Enter to stop the server...")
			scanner.Scan()
			
			ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
			defer cancel()
			
			if err := server.Stop(ctx); err != nil {
				log.Printf("Error stopping server: %v", err)
			} else {
				fmt.Println("Server stopped gracefully")
			}
		default:
			fmt.Println("Invalid choice. Exiting.")
		}
	}
}

/*
บทเรียนที่ได้จากการใช้ AI สร้างโค้ด Golang:

1. AI ช่วยสร้างโครงสร้างโค้ดที่ดีและเป็นระเบียบ
2. แนะนำการใช้ Go idioms และ best practices
3. ช่วยสร้าง error handling ที่เหมาะสม
4. แนะนำการใช้ goroutines และ channels อย่างถูกต้อง
5. ช่วยสร้าง HTTP servers และ REST APIs
6. แนะนำการใช้ interfaces และ struct embedding
7. ช่วยจัดการ concurrency ด้วย sync package

ข้อควรระวัง:
- โค้ดจาก AI อาจไม่ครอบคลุม edge cases ทั้งหมด
- ต้องตรวจสอบ memory leaks และ goroutine leaks
- อาจต้องปรับปรุงประสิทธิภาพเพิ่มเติม
- ควรเข้าใจ Go's concurrency model ก่อนใช้
- ต้องทดสอบ error handling อย่างละเอียด

ข้อดีของ Golang ที่ AI ช่วยเน้น:
- Static typing ช่วยป้องกัน runtime errors
- Built-in concurrency support
- Fast compilation และ execution
- Simple และ readable syntax
- Excellent standard library
- Great tooling และ ecosystem
*/