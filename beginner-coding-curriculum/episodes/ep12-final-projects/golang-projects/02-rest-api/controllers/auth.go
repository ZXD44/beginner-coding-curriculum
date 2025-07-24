package controllers

import (
	"net/http"
	"task-api/config"
	"task-api/middleware"
	"task-api/models"
	"task-api/utils"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// AuthController handles authentication related requests
type AuthController struct {
	db  *gorm.DB
	cfg *config.Config
}

// NewAuthController creates a new auth controller
func NewAuthController(db *gorm.DB, cfg *config.Config) *AuthController {
	return &AuthController{
		db:  db,
		cfg: cfg,
	}
}

// Register handles user registration
func (ac *AuthController) Register(c *gin.Context) {
	var req models.UserRegisterRequest
	
	// Bind JSON request
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, models.APIResponse{
			Success: false,
			Error:   "Invalid request format",
		})
		return
	}

	// Validate request
	if err := utils.ValidateStruct(req); err != nil {
		c.JSON(http.StatusBadRequest, models.APIResponse{
			Success: false,
			Error:   utils.FormatValidationError(err),
		})
		return
	}

	// ตรวจสอบว่า email หรือ username ซ้ำหรือไม่
	var existingUser models.User
	if err := ac.db.Where("email = ? OR username = ?", req.Email, req.Username).First(&existingUser).Error; err == nil {
		c.JSON(http.StatusConflict, models.APIResponse{
			Success: false,
			Error:   "Email or username already exists",
		})
		return
	}

	// Hash password
	hashedPassword, err := utils.HashPassword(req.Password)
	if err != nil {
		c.JSON(http.StatusInternalServerError, models.APIResponse{
			Success: false,
			Error:   "Failed to process password",
		})
		return
	}

	// สร้าง user ใหม่
	user := models.User{
		Username: req.Username,
		Email:    req.Email,
		Password: hashedPassword,
	}

	if err := ac.db.Create(&user).Error; err != nil {
		c.JSON(http.StatusInternalServerError, models.APIResponse{
			Success: false,
			Error:   "Failed to create user",
		})
		return
	}

	// สร้าง JWT token
	token, err := utils.GenerateJWT(user.ID, user.Username, user.Email, ac.cfg.JWTSecret, ac.cfg.JWTExpireHours)
	if err != nil {
		c.JSON(http.StatusInternalServerError, models.APIResponse{
			Success: false,
			Error:   "Failed to generate token",
		})
		return
	}

	// Response
	c.JSON(http.StatusCreated, models.APIResponse{
		Success: true,
		Message: "User registered successfully",
		Data: models.AuthResponse{
			User:        user.ToResponse(),
			AccessToken: token,
			ExpiresIn:   ac.cfg.JWTExpireHours * 3600, // seconds
		},
	})
}

// Login handles user login
func (ac *AuthController) Login(c *gin.Context) {
	var req models.UserLoginRequest
	
	// Bind JSON request
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, models.APIResponse{
			Success: false,
			Error:   "Invalid request format",
		})
		return
	}

	// Validate request
	if err := utils.ValidateStruct(req); err != nil {
		c.JSON(http.StatusBadRequest, models.APIResponse{
			Success: false,
			Error:   utils.FormatValidationError(err),
		})
		return
	}

	// ค้นหา user
	var user models.User
	if err := ac.db.Where("email = ?", req.Email).First(&user).Error; err != nil {
		c.JSON(http.StatusUnauthorized, models.APIResponse{
			Success: false,
			Error:   "Invalid email or password",
		})
		return
	}

	// ตรวจสอบ password
	if !utils.CheckPassword(req.Password, user.Password) {
		c.JSON(http.StatusUnauthorized, models.APIResponse{
			Success: false,
			Error:   "Invalid email or password",
		})
		return
	}

	// สร้าง JWT token
	token, err := utils.GenerateJWT(user.ID, user.Username, user.Email, ac.cfg.JWTSecret, ac.cfg.JWTExpireHours)
	if err != nil {
		c.JSON(http.StatusInternalServerError, models.APIResponse{
			Success: false,
			Error:   "Failed to generate token",
		})
		return
	}

	// Response
	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Message: "Login successful",
		Data: models.AuthResponse{
			User:        user.ToResponse(),
			AccessToken: token,
			ExpiresIn:   ac.cfg.JWTExpireHours * 3600, // seconds
		},
	})
}

// RefreshToken handles token refresh
func (ac *AuthController) RefreshToken(c *gin.Context) {
	// ดึงข้อมูล user จาก middleware
	userID := middleware.GetUserID(c)
	username := middleware.GetUsername(c)
	email := middleware.GetEmail(c)

	// สร้าง token ใหม่
	token, err := utils.GenerateJWT(userID, username, email, ac.cfg.JWTSecret, ac.cfg.JWTExpireHours)
	if err != nil {
		c.JSON(http.StatusInternalServerError, models.APIResponse{
			Success: false,
			Error:   "Failed to generate token",
		})
		return
	}

	// Response
	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Message: "Token refreshed successfully",
		Data: gin.H{
			"access_token": token,
			"expires_in":   ac.cfg.JWTExpireHours * 3600,
		},
	})
}