package main

import (
	"log"
	"os"

	"task-api/config"
	"task-api/database"
	"task-api/routes"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	// โหลด environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using system environment variables")
	}

	// โหลด configuration
	cfg := config.Load()

	// เชื่อมต่อ database
	db, err := database.Connect(cfg.DatabasePath)
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	// รัน migrations
	if err := database.Migrate(db); err != nil {
		log.Fatal("Failed to run migrations:", err)
	}

	// สร้าง sample data (development only)
	if cfg.GinMode == "debug" {
		database.Seed(db)
	}

	// ตั้งค่า Gin mode
	gin.SetMode(cfg.GinMode)

	// สร้าง router
	router := routes.SetupRoutes(db, cfg)

	// แสดงข้อมูลการเริ่มต้น
	log.Printf("🚀 Task API Server starting on port %s", cfg.Port)
	log.Printf("📊 Mode: %s", cfg.GinMode)
	log.Printf("💾 Database: %s", cfg.DatabasePath)

	// เริ่มเซิร์ฟเวอร์
	if err := router.Run(":" + cfg.Port); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}