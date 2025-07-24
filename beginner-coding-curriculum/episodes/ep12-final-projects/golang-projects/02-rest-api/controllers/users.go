package controllers

import (
	"net/http"
	"task-api/middleware"
	"task-api/models"
	"time"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// UserController handles user related requests
type UserController struct {
	db *gorm.DB
}

// NewUserController creates a new user controller
func NewUserController(db *gorm.DB) *UserController {
	return &UserController{db: db}
}

// GetProfile retrieves the authenticated user's profile
func (uc *UserController) GetProfile(c *gin.Context) {
	userID := middleware.GetUserID(c)
	
	var user models.User
	if err := uc.db.First(&user, userID).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, models.APIResponse{
				Success: false,
				Error:   "User not found",
			})
		} else {
			c.JSON(http.StatusInternalServerError, models.APIResponse{
				Success: false,
				Error:   "Failed to retrieve profile",
			})
		}
		return
	}
	
	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Message: "Profile retrieved successfully",
		Data:    user.ToResponse(),
	})
}

// UpdateProfile updates the authenticated user's profile
func (uc *UserController) UpdateProfile(c *gin.Context) {
	userID := middleware.GetUserID(c)
	
	var req struct {
		Username *string `json:"username,omitempty" validate:"omitempty,min=3,max=50"`
		Email    *string `json:"email,omitempty" validate:"omitempty,email"`
	}
	
	// Bind JSON request
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, models.APIResponse{
			Success: false,
			Error:   "Invalid request format",
		})
		return
	}
	
	// ค้นหา user
	var user models.User
	if err := uc.db.First(&user, userID).Error; err != nil {
		c.JSON(http.StatusNotFound, models.APIResponse{
			Success: false,
			Error:   "User not found",
		})
		return
	}
	
	// ตรวจสอบว่า email หรือ username ซ้ำหรือไม่ (ถ้ามีการเปลี่ยน)
	if req.Email != nil && *req.Email != user.Email {
		var existingUser models.User
		if err := uc.db.Where("email = ? AND id != ?", *req.Email, userID).First(&existingUser).Error; err == nil {
			c.JSON(http.StatusConflict, models.APIResponse{
				Success: false,
				Error:   "Email already exists",
			})
			return
		}
	}
	
	if req.Username != nil && *req.Username != user.Username {
		var existingUser models.User
		if err := uc.db.Where("username = ? AND id != ?", *req.Username, userID).First(&existingUser).Error; err == nil {
			c.JSON(http.StatusConflict, models.APIResponse{
				Success: false,
				Error:   "Username already exists",
			})
			return
		}
	}
	
	// อัพเดทเฉพาะฟิลด์ที่ส่งมา
	updates := make(map[string]interface{})
	
	if req.Username != nil {
		updates["username"] = *req.Username
	}
	if req.Email != nil {
		updates["email"] = *req.Email
	}
	
	if len(updates) > 0 {
		if err := uc.db.Model(&user).Updates(updates).Error; err != nil {
			c.JSON(http.StatusInternalServerError, models.APIResponse{
				Success: false,
				Error:   "Failed to update profile",
			})
			return
		}
	}
	
	// Load updated user
	uc.db.First(&user, userID)
	
	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Message: "Profile updated successfully",
		Data:    user.ToResponse(),
	})
}

// GetStats retrieves statistics for the authenticated user
func (uc *UserController) GetStats(c *gin.Context) {
	userID := middleware.GetUserID(c)
	
	// Count total tasks
	var totalTasks int64
	uc.db.Model(&models.Task{}).Where("user_id = ?", userID).Count(&totalTasks)
	
	// Count tasks by status
	tasksByStatus := make(map[string]int)
	statuses := []string{"pending", "in_progress", "completed", "cancelled"}
	
	for _, status := range statuses {
		var count int64
		uc.db.Model(&models.Task{}).Where("user_id = ? AND status = ?", userID, status).Count(&count)
		tasksByStatus[status] = int(count)
	}
	
	// Count tasks by priority
	tasksByPriority := make(map[string]int)
	priorities := []string{"low", "medium", "high"}
	
	for _, priority := range priorities {
		var count int64
		uc.db.Model(&models.Task{}).Where("user_id = ? AND priority = ?", userID, priority).Count(&count)
		tasksByPriority[priority] = int(count)
	}
	
	// Count overdue tasks
	var overdueTasks int64
	uc.db.Model(&models.Task{}).Where("user_id = ? AND due_date < ? AND status != ?", userID, time.Now(), "completed").Count(&overdueTasks)
	
	stats := gin.H{
		"total_tasks":        int(totalTasks),
		"tasks_by_status":    tasksByStatus,
		"tasks_by_priority":  tasksByPriority,
		"overdue_tasks":      int(overdueTasks),
	}
	
	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Message: "Statistics retrieved successfully",
		Data:    stats,
	})
}