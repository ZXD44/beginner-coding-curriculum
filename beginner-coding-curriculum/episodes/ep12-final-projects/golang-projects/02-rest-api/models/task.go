package models

import (
	"time"

	"gorm.io/gorm"
)

// Task represents a task in the system
type Task struct {
	ID          uint           `json:"id" gorm:"primaryKey"`
	Title       string         `json:"title" gorm:"not null" validate:"required,min=1,max=200"`
	Description string         `json:"description" validate:"max=1000"`
	Priority    string         `json:"priority" gorm:"default:medium" validate:"oneof=low medium high"`
	Status      string         `json:"status" gorm:"default:pending" validate:"oneof=pending in_progress completed cancelled"`
	DueDate     time.Time      `json:"due_date"`
	UserID      uint           `json:"user_id" gorm:"not null"`
	CreatedAt   time.Time      `json:"created_at"`
	UpdatedAt   time.Time      `json:"updated_at"`
	DeletedAt   gorm.DeletedAt `json:"-" gorm:"index"`
	
	// Relationships
	User User `json:"user,omitempty" gorm:"foreignKey:UserID"`
}

// TaskCreateRequest represents the request payload for creating a task
type TaskCreateRequest struct {
	Title       string    `json:"title" validate:"required,min=1,max=200"`
	Description string    `json:"description" validate:"max=1000"`
	Priority    string    `json:"priority" validate:"oneof=low medium high"`
	DueDate     time.Time `json:"due_date"`
}

// TaskUpdateRequest represents the request payload for updating a task
type TaskUpdateRequest struct {
	Title       *string    `json:"title,omitempty" validate:"omitempty,min=1,max=200"`
	Description *string    `json:"description,omitempty" validate:"omitempty,max=1000"`
	Priority    *string    `json:"priority,omitempty" validate:"omitempty,oneof=low medium high"`
	Status      *string    `json:"status,omitempty" validate:"omitempty,oneof=pending in_progress completed cancelled"`
	DueDate     *time.Time `json:"due_date,omitempty"`
}

// TaskResponse represents the response payload for task data
type TaskResponse struct {
	ID          uint         `json:"id"`
	Title       string       `json:"title"`
	Description string       `json:"description"`
	Priority    string       `json:"priority"`
	Status      string       `json:"status"`
	DueDate     time.Time    `json:"due_date"`
	UserID      uint         `json:"user_id"`
	User        UserResponse `json:"user,omitempty"`
	CreatedAt   time.Time    `json:"created_at"`
	UpdatedAt   time.Time    `json:"updated_at"`
}

// ToResponse converts Task to TaskResponse
func (t *Task) ToResponse() TaskResponse {
	response := TaskResponse{
		ID:          t.ID,
		Title:       t.Title,
		Description: t.Description,
		Priority:    t.Priority,
		Status:      t.Status,
		DueDate:     t.DueDate,
		UserID:      t.UserID,
		CreatedAt:   t.CreatedAt,
		UpdatedAt:   t.UpdatedAt,
	}
	
	// Include user data if loaded
	if t.User.ID != 0 {
		response.User = t.User.ToResponse()
	}
	
	return response
}