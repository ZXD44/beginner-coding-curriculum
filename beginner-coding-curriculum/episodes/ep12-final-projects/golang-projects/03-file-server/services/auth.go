package services

import (
	"file-server/config"
	"file-server/models"
	"file-server/utils"
	"fmt"
	"time"

	"github.com/golang-jwt/jwt/v4"
)

// AuthService handles authentication logic
type AuthService struct {
	config *config.Config
	users  map[string]*models.User // Simple in-memory user store
}

// Claims represents JWT claims
type Claims struct {
	Username string `json:"username"`
	Role     string `json:"role"`
	jwt.RegisteredClaims
}

// NewAuthService creates a new auth service
func NewAuthService(cfg *config.Config) *AuthService {
	service := &AuthService{
		config: cfg,
		users:  make(map[string]*models.User),
	}
	
	// Create default admin user
	hashedPassword, _ := utils.HashPassword(cfg.AdminPassword)
	service.users[cfg.AdminUsername] = &models.User{
		ID:       1,
		Username: cfg.AdminUsername,
		Password: hashedPassword,
		Role:     "admin",
		Created:  time.Now(),
	}
	
	return service
}

// Login authenticates a user and returns a JWT token
func (s *AuthService) Login(username, password string) (*models.LoginResponse, error) {
	// Validate input
	if err := utils.ValidateUsername(username); err != nil {
		return nil, fmt.Errorf("invalid username: %v", err)
	}
	
	if err := utils.ValidatePassword(password); err != nil {
		return nil, fmt.Errorf("invalid password: %v", err)
	}
	
	// Find user
	user, exists := s.users[username]
	if !exists {
		return nil, fmt.Errorf("invalid credentials")
	}
	
	// Check password
	if !utils.CheckPasswordHash(password, user.Password) {
		return nil, fmt.Errorf("invalid credentials")
	}
	
	// Generate JWT token
	token, err := s.generateToken(user)
	if err != nil {
		return nil, fmt.Errorf("failed to generate token: %v", err)
	}
	
	return &models.LoginResponse{
		Token:   token,
		User:    *user,
		Message: "Login successful",
	}, nil
}

// ValidateToken validates a JWT token and returns the claims
func (s *AuthService) ValidateToken(tokenString string) (*Claims, error) {
	token, err := jwt.ParseWithClaims(tokenString, &Claims{}, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, fmt.Errorf("unexpected signing method: %v", token.Header["alg"])
		}
		return []byte(s.config.JWTSecret), nil
	})
	
	if err != nil {
		return nil, err
	}
	
	if claims, ok := token.Claims.(*Claims); ok && token.Valid {
		return claims, nil
	}
	
	return nil, fmt.Errorf("invalid token")
}

// GetUser returns user information by username
func (s *AuthService) GetUser(username string) (*models.User, error) {
	user, exists := s.users[username]
	if !exists {
		return nil, fmt.Errorf("user not found")
	}
	
	return user, nil
}

// generateToken generates a JWT token for a user
func (s *AuthService) generateToken(user *models.User) (string, error) {
	expirationTime := time.Now().Add(time.Duration(s.config.SessionTimeout) * time.Second)
	
	claims := &Claims{
		Username: user.Username,
		Role:     user.Role,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expirationTime),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			Issuer:    "file-server",
		},
	}
	
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(s.config.JWTSecret))
}