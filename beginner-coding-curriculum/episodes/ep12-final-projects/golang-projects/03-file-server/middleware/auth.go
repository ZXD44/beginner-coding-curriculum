package middleware

import (
	"file-server/models"
	"file-server/services"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

// AuthMiddleware validates JWT tokens
func AuthMiddleware(authService *services.AuthService) gin.HandlerFunc {
	return func(c *gin.Context) {
		var token string
		
		// Try to get token from Authorization header
		authHeader := c.GetHeader("Authorization")
		if authHeader != "" {
			// Bearer token format
			parts := strings.SplitN(authHeader, " ", 2)
			if len(parts) == 2 && parts[0] == "Bearer" {
				token = parts[1]
			}
		}
		
		// If no token in header, try cookie
		if token == "" {
			var err error
			token, err = c.Cookie("token")
			if err != nil {
				c.JSON(http.StatusUnauthorized, models.ErrorResponse{
					Success: false,
					Error:   "Authentication required",
					Code:    http.StatusUnauthorized,
				})
				c.Abort()
				return
			}
		}
		
		// Validate token
		claims, err := authService.ValidateToken(token)
		if err != nil {
			c.JSON(http.StatusUnauthorized, models.ErrorResponse{
				Success: false,
				Error:   "Invalid or expired token",
				Code:    http.StatusUnauthorized,
			})
			c.Abort()
			return
		}
		
		// Set user info in context
		c.Set("username", claims.Username)
		c.Set("role", claims.Role)
		
		c.Next()
	}
}