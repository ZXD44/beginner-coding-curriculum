package main

import (
	"file-server/config"
	"file-server/handlers"
	"file-server/middleware"
	"file-server/services"
	"log"
	"os"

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

	// สร้าง upload directory ถ้ายังไม่มี
	if err := os.MkdirAll(cfg.UploadDir, 0755); err != nil {
		log.Fatal("Failed to create upload directory:", err)
	}

	// Initialize services
	authService := services.NewAuthService(cfg)
	fileService := services.NewFileManager(cfg)

	// ตั้งค่า Gin mode
	gin.SetMode(cfg.GinMode)

	// สร้าง router
	router := setupRoutes(cfg, authService, fileService)

	// แสดงข้อมูลการเริ่มต้น
	log.Printf("🚀 File Server starting on %s:%s", cfg.Host, cfg.Port)
	log.Printf("📁 Upload directory: %s", cfg.UploadDir)
	log.Printf("📊 Mode: %s", cfg.GinMode)
	log.Printf("🔒 Max file size: %s", cfg.MaxFileSize)

	// เริ่มเซิร์ฟเวอร์
	address := cfg.Host + ":" + cfg.Port
	if err := router.Run(address); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}

func setupRoutes(cfg *config.Config, authService *services.AuthService, fileService *services.FileManager) *gin.Engine {
	router := gin.New()

	// Global middleware
	router.Use(middleware.LoggerMiddleware())
	router.Use(gin.Recovery())
	
	if cfg.EnableCORS {
		router.Use(middleware.CORSMiddleware())
	}

	// Initialize handlers
	authHandler := handlers.NewAuthHandler(authService)
	fileHandler := handlers.NewFileHandler(fileService)
	webHandler := handlers.NewWebHandler(cfg)

	// Health check
	router.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"status":    "healthy",
			"service":   "file-server",
			"version":   "1.0.0",
			"upload_dir": cfg.UploadDir,
		})
	})

	// Web interface routes
	router.GET("/", webHandler.Index)
	router.GET("/login", webHandler.LoginPage)
	router.GET("/browse/*path", middleware.AuthMiddleware(authService), webHandler.BrowsePage)

	// Static files for web interface
	router.Static("/static", "./web/static")

	// API routes
	api := router.Group("/api")
	{
		// Authentication routes
		auth := api.Group("/auth")
		{
			auth.POST("/login", authHandler.Login)
			auth.POST("/logout", authHandler.Logout)
			auth.GET("/status", middleware.AuthMiddleware(authService), authHandler.Status)
		}

		// File management routes (protected)
		files := api.Group("/files")
		files.Use(middleware.AuthMiddleware(authService))
		{
			files.GET("", fileHandler.ListFiles)
			files.GET("/*path", fileHandler.GetFileInfo)
			files.POST("/upload", fileHandler.UploadFile)
			files.POST("/mkdir", fileHandler.CreateDirectory)
			files.DELETE("/*path", fileHandler.DeleteFile)
			files.PUT("/rename", fileHandler.RenameFile)
			files.GET("/search", fileHandler.SearchFiles)
		}
	}

	// File serving routes (protected)
	files := router.Group("/files")
	files.Use(middleware.AuthMiddleware(authService))
	{
		files.GET("/*path", fileHandler.ServeFile)
	}

	return router
}