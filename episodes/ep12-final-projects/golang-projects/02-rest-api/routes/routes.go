package routes

import (
	"net/http"
	"task-api/config"
	"task-api/controllers"
	"task-api/middleware"
	"task-api/models"
	"time"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// SetupRoutes configures all routes for the application
func SetupRoutes(db *gorm.DB, cfg *config.Config) *gin.Engine {
	router := gin.New()
	
	// Global middleware
	router.Use(middleware.LoggerMiddleware())
	router.Use(gin.Recovery())
	router.Use(middleware.CORSMiddleware())
	router.Use(middleware.RateLimitMiddleware(cfg.RateLimitRequests, cfg.RateLimitWindow))
	
	// Health check endpoint
	router.GET("/health", func(c *gin.Context) {
		// ตรวจสอบการเชื่อมต่อ database
		sqlDB, err := db.DB()
		dbStatus := "connected"
		if err != nil || sqlDB.Ping() != nil {
			dbStatus = "disconnected"
		}
		
		c.JSON(http.StatusOK, models.HealthResponse{
			Status:    "healthy",
			Timestamp: time.Now().Format(time.RFC3339),
			Version:   "1.0.0",
			Database:  dbStatus,
		})
	})
	
	// Initialize controllers
	authController := controllers.NewAuthController(db, cfg)
	taskController := controllers.NewTaskController(db)
	userController := controllers.NewUserController(db)
	
	// API routes group
	api := router.Group("/api")
	{
		// Authentication routes (public)
		auth := api.Group("/auth")
		{
			auth.POST("/register", authController.Register)
			auth.POST("/login", authController.Login)
			auth.POST("/refresh", middleware.AuthMiddleware(cfg.JWTSecret), authController.RefreshToken)
		}
		
		// Protected routes (require authentication)
		protected := api.Group("")
		protected.Use(middleware.AuthMiddleware(cfg.JWTSecret))
		{
			// User profile routes
			protected.GET("/profile", userController.GetProfile)
			protected.PUT("/profile", userController.UpdateProfile)
			protected.GET("/stats", userController.GetStats)
			
			// Task routes
			tasks := protected.Group("/tasks")
			{
				tasks.GET("", taskController.GetTasks)
				tasks.GET("/:id", taskController.GetTask)
				tasks.POST("", taskController.CreateTask)
				tasks.PUT("/:id", taskController.UpdateTask)
				tasks.DELETE("/:id", taskController.DeleteTask)
			}
		}
	}
	
	// 404 handler
	router.NoRoute(func(c *gin.Context) {
		c.JSON(http.StatusNotFound, models.ErrorResponse{
			Success: false,
			Error:   "Endpoint not found",
			Code:    http.StatusNotFound,
		})
	})
	
	return router
}