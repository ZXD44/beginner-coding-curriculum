package database

import (
	"task-api/models"

	"gorm.io/gorm"
)

// Migrate รัน database migrations
func Migrate(db *gorm.DB) error {
	// สร้างตารางสำหรับ User และ Task models
	return db.AutoMigrate(
		&models.User{},
		&models.Task{},
	)
}