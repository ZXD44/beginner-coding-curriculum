// Episode 10: File Operations - Golang Examples
// ตัวอย่างที่ 2: การทำงานกับไฟล์ JSON

package main

import (
	"encoding/json"
	"fmt"
	"os"
	"time"
)

// User โครงสร้างข้อมูลผู้ใช้
type User struct {
	Name        string            `json:"name"`
	Age         int               `json:"age"`
	Email       string            `json:"email"`
	Hobbies     []string          `json:"hobbies"`
	Address     Address           `json:"address"`
	Preferences map[string]interface{} `json:"preferences"`
	CreatedAt   time.Time         `json:"createdAt"`
	UpdatedAt   *time.Time        `json:"updatedAt,omitempty"`
}

// Address โครงสร้างที่อยู่
type Address struct {
	Street  string `json:"street"`
	City    string `json:"city"`
	Country string `json:"country"`
	ZipCode string `json:"zipCode"`
}

// TodoItem โครงสร้างรายการ Todo
type TodoItem struct {
	ID          int       `json:"id"`
	Title       string    `json:"title"`
	Completed   bool      `json:"completed"`
	Priority    string    `json:"priority"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   *time.Time `json:"updatedAt,omitempty"`
}

// TodoList โครงสร้างรายการ Todo ทั้งหมด
type TodoList struct {
	Items        []TodoItem `json:"items"`
	LastModified time.Time  `json:"lastModified"`
}

// ข้อมูลตัวอย่างสำหรับทดสอบ
func getSampleUserData() User {
	return User{
		Name:  "สมชาย ใจดี",
		Age:   25,
		Email: "somchai@example.com",
		Hobbies: []string{"อ่านหนังสือ", "เขียนโค้ด", "ฟังเพลง", "ดูหนัง"},
		Address: Address{
			Street:  "123 ถนนสุขุมวิท",
			City:    "กรุงเทพฯ",
			Country: "ไทย",
			ZipCode: "10110",
		},
		Preferences: map[string]interface{}{
			"theme":         "dark",
			"language":      "th",
			"notifications": true,
		},
		CreatedAt: time.Now(),
	}
}

// readJSONFile อ่านไฟล์ JSON
func readJSONFile(filename string, v interface{}) error {
	fmt.Printf("=== การอ่านไฟล์ JSON: %s ===\n", filename)

	data, err := os.ReadFile(filename)
	if err != nil {
		if os.IsNotExist(err) {
			fmt.Printf("ไฟล์ %s ไม่พบ\n", filename)
			return err
		}
		fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
		return err
	}

	err = json.Unmarshal(data, v)
	if err != nil {
		fmt.Printf("ไฟล์ JSON ผิดรูปแบบ: %v\n", err)
		return err
	}

	fmt.Println("ข้อมูลที่อ่านได้:")
	prettyJSON, _ := json.MarshalIndent(v, "", "  ")
	fmt.Println(string(prettyJSON))

	return nil
}

// writeJSONFile เขียนไฟล์ JSON
func writeJSONFile(filename string, v interface{}) error {
	fmt.Printf("\n=== การเขียนไฟล์ JSON: %s ===\n", filename)

	jsonData, err := json.MarshalIndent(v, "", "  ")
	if err != nil {
		fmt.Printf("ไม่สามารถแปลงเป็น JSON ได้: %v\n", err)
		return err
	}

	err = os.WriteFile(filename, jsonData, 0644)
	if err != nil {
		fmt.Printf("ไม่สามารถเขียนไฟล์ได้: %v\n", err)
		return err
	}

	fmt.Printf("เขียนไฟล์ %s สำเร็จ!\n", filename)
	fmt.Printf("ขนาดข้อมูล: %d bytes\n", len(jsonData))

	return nil
}

// updateUserData อัพเดทข้อมูลผู้ใช้
func updateUserData(filename string, updates map[string]interface{}) error {
	fmt.Printf("\n=== การอัพเดทไฟล์ JSON: %s ===\n", filename)

	var user User

	// อ่านข้อมูลเดิม
	err := readJSONFile(filename, &user)
	if err != nil && !os.IsNotExist(err) {
		return err
	}

	// อัพเดทข้อมูล
	for key, value := range updates {
		switch key {
		case "name":
			if v, ok := value.(string); ok {
				user.Name = v
			}
		case "age":
			if v, ok := value.(float64); ok {
				user.Age = int(v)
			}
		case "email":
			if v, ok := value.(string); ok {
				user.Email = v
			}
		}
	}

	// ตั้งเวลาอัพเดท
	now := time.Now()
	user.UpdatedAt = &now

	// เขียนข้อมูลที่อัพเดทแล้ว
	err = writeJSONFile(filename, user)
	if err != nil {
		return err
	}

	fmt.Println("อัพเดทข้อมูลสำเร็จ!")
	fmt.Println("ข้อมูลที่เปลี่ยนแปลง:")
	updatesJSON, _ := json.MarshalIndent(updates, "", "  ")
	fmt.Println(string(updatesJSON))

	return nil
}

// manageTodoList จัดการรายการ Todo
func manageTodoList(filename, action string, item *TodoItem) error {
	fmt.Printf("\n=== การจัดการ Todo List: %s ===\n", action)

	var todoList TodoList

	// อ่านข้อมูลเดิม
	err := readJSONFile(filename, &todoList)
	if err != nil && !os.IsNotExist(err) {
		return err
	}

	switch action {
	case "add":
		if item != nil {
			item.ID = len(todoList.Items) + 1
			item.CreatedAt = time.Now()
			todoList.Items = append(todoList.Items, *item)
			fmt.Printf("เพิ่มรายการใหม่: %s\n", item.Title)
		}

	case "remove":
		if item != nil {
			initialLength := len(todoList.Items)
			var newItems []TodoItem
			for _, existingItem := range todoList.Items {
				if existingItem.ID != item.ID {
					newItems = append(newItems, existingItem)
				}
			}
			todoList.Items = newItems

			if len(todoList.Items) < initialLength {
				fmt.Printf("ลบรายการสำเร็จ: %s\n", item.Title)
			} else {
				fmt.Println("ไม่พบรายการที่ต้องการลบ")
			}
		}

	case "update":
		if item != nil {
			found := false
			for i, existingItem := range todoList.Items {
				if existingItem.ID == item.ID {
					// อัพเดทเฉพาะฟิลด์ที่ไม่ว่าง
					if item.Title != "" {
						todoList.Items[i].Title = item.Title
					}
					todoList.Items[i].Completed = item.Completed
					if item.Priority != "" {
						todoList.Items[i].Priority = item.Priority
					}
					now := time.Now()
					todoList.Items[i].UpdatedAt = &now
					found = true
					break
				}
			}

			if found {
				fmt.Printf("อัพเดทรายการสำเร็จ: %s\n", item.Title)
			} else {
				fmt.Println("ไม่พบรายการที่ต้องการอัพเดท")
			}
		}

	case "complete":
		if item != nil {
			for i, existingItem := range todoList.Items {
				if existingItem.ID == item.ID {
					todoList.Items[i].Completed = true
					now := time.Now()
					todoList.Items[i].UpdatedAt = &now
					fmt.Printf("ทำเครื่องหมายเสร็จสิ้น: %s\n", existingItem.Title)
					break
				}
			}
		}

	default:
		return fmt.Errorf("การดำเนินการไม่ถูกต้อง: %s", action)
	}

	todoList.LastModified = time.Now()

	err = writeJSONFile(filename, todoList)
	if err != nil {
		return err
	}

	fmt.Printf("จำนวนรายการทั้งหมด: %d\n", len(todoList.Items))
	return nil
}

// displayTodoList แสดงรายการ Todo
func displayTodoList(filename string) {
	fmt.Printf("\n=== รายการ Todo ===\n")

	var todoList TodoList
	err := readJSONFile(filename, &todoList)
	if err != nil {
		return
	}

	if len(todoList.Items) == 0 {
		fmt.Println("ไม่มีรายการ Todo")
		return
	}

	for i, item := range todoList.Items {
		status := "❌"
		if item.Completed {
			status = "✅"
		}
		fmt.Printf("%d. %s %s (%s)\n", i+1, status, item.Title, item.Priority)
	}

	// สถิติ
	completed := 0
	for _, item := range todoList.Items {
		if item.Completed {
			completed++
		}
	}

	fmt.Printf("\n📊 สถิติ: %d/%d เสร็จสิ้น (%.1f%%)\n",
		completed, len(todoList.Items),
		float64(completed)/float64(len(todoList.Items))*100)
}

// backupJSONFile สำรองไฟล์ JSON
func backupJSONFile(filename string) (string, error) {
	fmt.Printf("\n=== การสำรองไฟล์ JSON: %s ===\n", filename)

	if _, err := os.Stat(filename); os.IsNotExist(err) {
		fmt.Printf("ไฟล์ %s ไม่พบ\n", filename)
		return "", err
	}

	timestamp := time.Now().Format("20060102-150405")
	backupFilename := fmt.Sprintf("%s.backup.%s", filename, timestamp)

	data, err := os.ReadFile(filename)
	if err != nil {
		fmt.Printf("เกิดข้อผิดพลาดในการอ่าน: %v\n", err)
		return "", err
	}

	err = os.WriteFile(backupFilename, data, 0644)
	if err != nil {
		fmt.Printf("เกิดข้อผิดพลาดในการสำรอง: %v\n", err)
		return "", err
	}

	fmt.Printf("สำรองไฟล์เป็น: %s\n", backupFilename)
	return backupFilename, nil
}

// validateJSON ตรวจสอบความถูกต้องของ JSON
func validateJSON(filename string) bool {
	fmt.Printf("\n=== ตรวจสอบความถูกต้องของ JSON: %s ===\n", filename)

	data, err := os.ReadFile(filename)
	if err != nil {
		fmt.Printf("ไม่สามารถอ่านไฟล์ได้: %v\n", err)
		return false
	}

	var jsonData interface{}
	err = json.Unmarshal(data, &jsonData)
	if err != nil {
		fmt.Printf("JSON ไม่ถูกต้อง: %v\n", err)
		return false
	}

	fmt.Println("✅ JSON ถูกต้อง")
	return true
}

// compactJSON บีบอัด JSON (ลบ whitespace)
func compactJSON(filename string) error {
	fmt.Printf("\n=== บีบอัด JSON: %s ===\n", filename)

	data, err := os.ReadFile(filename)
	if err != nil {
		return err
	}

	var jsonData interface{}
	err = json.Unmarshal(data, &jsonData)
	if err != nil {
		return err
	}

	// สร้าง JSON แบบบีบอัด
	compactData, err := json.Marshal(jsonData)
	if err != nil {
		return err
	}

	compactFilename := filename + ".compact"
	err = os.WriteFile(compactFilename, compactData, 0644)
	if err != nil {
		return err
	}

	originalSize := len(data)
	compactSize := len(compactData)
	savedBytes := originalSize - compactSize
	savedPercent := float64(savedBytes) / float64(originalSize) * 100

	fmt.Printf("บีบอัดเป็น: %s\n", compactFilename)
	fmt.Printf("ขนาดเดิม: %d bytes\n", originalSize)
	fmt.Printf("ขนาดใหม่: %d bytes\n", compactSize)
	fmt.Printf("ประหยัด: %d bytes (%.1f%%)\n", savedBytes, savedPercent)

	return nil
}

func main() {
	fmt.Println("🚀 Golang JSON Operations Examples")
	fmt.Println("===================================")

	userFile := "user-data.json"
	todoFile := "todo-list.json"

	// ทดสอบการเขียนไฟล์ JSON
	sampleUser := getSampleUserData()
	err := writeJSONFile(userFile, sampleUser)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
		return
	}

	// ทดสอบการอ่านไฟล์ JSON
	var user User
	err = readJSONFile(userFile, &user)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
		return
	}

	// ทดสอบการอัพเดทข้อมูล
	updates := map[string]interface{}{
		"age":   26,
		"email": "somchai.updated@example.com",
	}
	err = updateUserData(userFile, updates)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
		return
	}

	// ทดสอบการจัดการ Todo List
	todoItems := []TodoItem{
		{Title: "เรียน Golang", Priority: "high", Completed: false},
		{Title: "ทำแบบฝึกหัด", Priority: "medium", Completed: false},
		{Title: "สร้างโปรเจกต์", Priority: "high", Completed: true},
		{Title: "อ่านเอกสาร", Priority: "low", Completed: false},
	}

	// เพิ่มรายการ Todo
	for _, item := range todoItems {
		err = manageTodoList(todoFile, "add", &item)
		if err != nil {
			fmt.Printf("Error: %v\n", err)
			continue
		}
	}

	// แสดงรายการ Todo
	displayTodoList(todoFile)

	// อัพเดทรายการ
	updateItem := TodoItem{ID: 2, Completed: true}
	err = manageTodoList(todoFile, "complete", &updateItem)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	}

	// แสดงรายการหลังอัพเดท
	displayTodoList(todoFile)

	// สำรองไฟล์
	_, err = backupJSONFile(userFile)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	}

	_, err = backupJSONFile(todoFile)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	}

	// ตรวจสอบความถูกต้อง
	validateJSON(userFile)
	validateJSON(todoFile)

	// บีบอัด JSON
	err = compactJSON(userFile)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	}

	fmt.Println("\n✅ เสร็จสิ้นการทดสอบ JSON Operations!")
}