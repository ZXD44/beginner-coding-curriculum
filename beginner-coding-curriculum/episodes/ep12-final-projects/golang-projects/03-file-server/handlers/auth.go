package handlers

import (
	"file-server/models"
	"file-server/services"
	"net/http"

	"github.com/gin-gonic/gin"
)

// AuthHandler handles authentication endpoints
type AuthHandler struct {
	authService *services.AuthService
}

// NewAuthHandler creates a new auth handler
func NewAuthHandler(authService *services.AuthService) *AuthHandler {
	return &AuthHandler{
		authService: authService,
	}
}

// Login handles user login
func (h *AuthHandler) Login(c *gin.Context) {
	var req models.LoginRequest
	
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   "Invalid request format",
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	// Authenticate user
	response, err := h.authService.Login(req.Username, req.Password)
	if err != nil {
		c.JSON(http.StatusUnauthorized, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
			Code:    http.StatusUnauthorized,
		})
		return
	}
	
	// Set token in cookie for web interface
	c.SetCookie("token", response.Token, 3600, "/", "", false, true)
	
	c.JSON(http.StatusOK, models.SuccessResponse{
		Success: true,
		Message: response.Message,
		Data:    response,
	})
}

// Logout handles user logout
func (h *AuthHandler) Logout(c *gin.Context) {
	// Clear the token cookie
	c.SetCookie("token", "", -1, "/", "", false, true)
	
	c.JSON(http.StatusOK, models.SuccessResponse{
		Success: true,
		Message: "Logged out successfully",
	})
}

// Status returns the current authentication status
func (h *AuthHandler) Status(c *gin.Context) {
	// Get user from context (set by auth middleware)
	username, exists := c.Get("username")
	if !exists {
		c.JSON(http.StatusUnauthorized, models.ErrorResponse{
			Success: false,
			Error:   "Not authenticated",
			Code:    http.StatusUnauthorized,
		})
		return
	}
	
	role, _ := c.Get("role")
	
	c.JSON(http.StatusOK, models.SuccessResponse{
		Success: true,
		Message: "Authenticated",
		Data: models.StatusResponse{
			Authenticated: true,
			Username:      username.(string),
			Role:          role.(string),
		},
	})
}