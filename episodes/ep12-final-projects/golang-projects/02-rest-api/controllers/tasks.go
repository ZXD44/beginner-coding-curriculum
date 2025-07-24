package controllers

import (
	"net/http"
	"strconv"
	"task-api/middleware"
	"task-api/models"
	"task-api/utils"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// TaskController handles task related requests
type TaskController struct {
	db *gorm.DB
}

// NewTaskController creates a new task controller
func NewTaskController(db *gorm.DB) *TaskController {
	return &TaskController{db: db}
}

// GetTasks retrieves all tasks for the authenticated user
func (tc *TaskController) GetTasks(c *gin.Context) {
	userID := middleware.GetUserID(c)
	
	// Query parameters for pagination and filtering
	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "10"))
	status := c.Query("status")
	priority := c.Query("priority")
	
	if page < 1 {
		page = 1
	}
	if limit < 1 || limit > 100 {
		limit = 10
	}
	
	offset := (page - 1) * limit
	
	// Build query
	query := tc.db.Where("user_id = ?", userID)
	
	if status != "" {
		query = query.Where("status = ?", status)
	}
	if priority != "" {
		query = query.Where("priority = ?", priority)
	}
	
	// Get total count
	var total int64
	query.Model(&models.Task{}).Count(&total)
	
	// Get tasks with pagination
	var tasks []models.Task
	if err := query.Preload("User").Offset(offset).Limit(limit).Order("created_at DESC").Find(&tasks).Error; err != nil {
		c.JSON(http.StatusInternalServerError, models.APIResponse{
			Success: false,
			Error:   "Failed to retrieve tasks",
		})
		return
	}
	
	// Convert to response format
	var taskResponses []models.TaskResponse
	for _, task := range tasks {
		taskResponses = append(taskResponses, task.ToResponse())
	}
	
	// Calculate pagination
	totalPages := int(total) / limit
	if int(total)%limit > 0 {
		totalPages++
	}
	
	// Response
	c.JSON(http.StatusOK, models.PaginatedResponse{
		Success: true,
		Message: "Tasks retrieved successfully",
		Data:    taskResponses,
		Pagination: models.PaginationResponse{
			Page:       page,
			Limit:      limit,
			Total:      int(total),
			TotalPages: totalPages,
		},
	})
}

// GetTask retrieves a specific task by ID
func (tc *TaskController) GetTask(c *gin.Context) {
	userID := middleware.GetUserID(c)
	taskID := c.Param("id")
	
	var task models.Task
	if err := tc.db.Where("id = ? AND user_id = ?", taskID, userID).Preload("User").First(&task).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, models.APIResponse{
				Success: false,
				Error:   "Task not found",
			})
		} else {
			c.JSON(http.StatusInternalServerError, models.APIResponse{
				Success: false,
				Error:   "Failed to retrieve task",
			})
		}
		return
	}
	
	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Message: "Task retrieved successfully",
		Data:    task.ToResponse(),
	})
}

// CreateTask creates a new task
func (tc *TaskController) CreateTask(c *gin.Context) {
	userID := middleware.GetUserID(c)
	var req models.TaskCreateRequest
	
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
	
	// สร้าง task ใหม่
	task := models.Task{
		Title:       req.Title,
		Description: req.Description,
		Priority:    req.Priority,
		Status:      "pending", // default status
		DueDate:     req.DueDate,
		UserID:      userID,
	}
	
	// Set default priority if not provided
	if task.Priority == "" {
		task.Priority = "medium"
	}
	
	if err := tc.db.Create(&task).Error; err != nil {
		c.JSON(http.StatusInternalServerError, models.APIResponse{
			Success: false,
			Error:   "Failed to create task",
		})
		return
	}
	
	// Load user data for response
	tc.db.Preload("User").First(&task, task.ID)
	
	c.JSON(http.StatusCreated, models.APIResponse{
		Success: true,
		Message: "Task created successfully",
		Data:    task.ToResponse(),
	})
}

// UpdateTask updates an existing task
func (tc *TaskController) UpdateTask(c *gin.Context) {
	userID := middleware.GetUserID(c)
	taskID := c.Param("id")
	var req models.TaskUpdateRequest
	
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
	
	// ค้นหา task
	var task models.Task
	if err := tc.db.Where("id = ? AND user_id = ?", taskID, userID).First(&task).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, models.APIResponse{
				Success: false,
				Error:   "Task not found",
			})
		} else {
			c.JSON(http.StatusInternalServerError, models.APIResponse{
				Success: false,
				Error:   "Failed to retrieve task",
			})
		}
		return
	}
	
	// อัพเดทเฉพาะฟิลด์ที่ส่งมา
	updates := make(map[string]interface{})
	
	if req.Title != nil {
		updates["title"] = *req.Title
	}
	if req.Description != nil {
		updates["description"] = *req.Description
	}
	if req.Priority != nil {
		updates["priority"] = *req.Priority
	}
	if req.Status != nil {
		updates["status"] = *req.Status
	}
	if req.DueDate != nil {
		updates["due_date"] = *req.DueDate
	}
	
	if err := tc.db.Model(&task).Updates(updates).Error; err != nil {
		c.JSON(http.StatusInternalServerError, models.APIResponse{
			Success: false,
			Error:   "Failed to update task",
		})
		return
	}
	
	// Load updated task with user data
	tc.db.Preload("User").First(&task, task.ID)
	
	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Message: "Task updated successfully",
		Data:    task.ToResponse(),
	})
}

// DeleteTask deletes a task
func (tc *TaskController) DeleteTask(c *gin.Context) {
	userID := middleware.GetUserID(c)
	taskID := c.Param("id")
	
	// ค้นหาและลบ task
	result := tc.db.Where("id = ? AND user_id = ?", taskID, userID).Delete(&models.Task{})
	
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, models.APIResponse{
			Success: false,
			Error:   "Failed to delete task",
		})
		return
	}
	
	if result.RowsAffected == 0 {
		c.JSON(http.StatusNotFound, models.APIResponse{
			Success: false,
			Error:   "Task not found",
		})
		return
	}
	
	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Message: "Task deleted successfully",
	})
}