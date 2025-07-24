package database

import (
	"log"
	"task-api/models"
	"task-api/utils"
	"time"

	"gorm.io/gorm"
)

// Seed สร้างข้อมูลตัวอย่างสำหรับการพัฒนา
func Seed(db *gorm.DB) {
	// ตรวจสอบว่ามีข้อมูลอยู่แล้วหรือไม่
	var userCount int64
	db.Model(&models.User{}).Count(&userCount)
	
	if userCount > 0 {
		log.Println("Database already seeded, skipping...")
		return
	}

	log.Println("Seeding database with sample data...")

	// สร้าง sample users
	hashedPassword, _ := utils.HashPassword("password123")
	
	users := []models.User{
		{
			Username: "john_doe",
			Email:    "john@example.com",
			Password: hashedPassword,
		},
		{
			Username: "jane_smith",
			Email:    "jane@example.com",
			Password: hashedPassword,
		},
	}

	for _, user := range users {
		if err := db.Create(&user).Error; err != nil {
			log.Printf("Error creating user %s: %v", user.Username, err)
		}
	}

	// สร้าง sample tasks
	var firstUser models.User
	db.First(&firstUser)

	tasks := []models.Task{
		{
			Title:       "เรียน Golang",
			Description: "ทำโปรเจกต์ REST API ด้วย Gin framework",
			Priority:    "high",
			Status:      "pending",
			DueDate:     time.Now().AddDate(0, 0, 7), // 7 วันจากนี้
			UserID:      firstUser.ID,
		},
		{
			Title:       "อ่านหนังสือ",
			Description: "อ่านหนังสือเกี่ยวกับ Clean Architecture",
			Priority:    "medium",
			Status:      "in_progress",
			DueDate:     time.Now().AddDate(0, 0, 14), // 14 วันจากนี้
			UserID:      firstUser.ID,
		},
		{
			Title:       "ออกกำลังกาย",
			Description: "วิ่งในสวนสาธารณะ 30 นาที",
			Priority:    "low",
			Status:      "completed",
			DueDate:     time.Now().AddDate(0, 0, -1), // เมื่อวาน
			UserID:      firstUser.ID,
		},
	}

	for _, task := range tasks {
		if err := db.Create(&task).Error; err != nil {
			log.Printf("Error creating task %s: %v", task.Title, err)
		}
	}

	log.Println("Database seeded successfully!")
}