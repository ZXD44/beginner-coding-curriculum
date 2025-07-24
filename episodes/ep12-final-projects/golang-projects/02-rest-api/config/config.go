package config

import (
	"os"
	"strconv"
)

// Config holds all configuration for the application
type Config struct {
	Port         string
	GinMode      string
	DatabasePath string
	JWTSecret    string
	JWTExpireHours int
	RateLimitRequests int
	RateLimitWindow   int
}

// Load loads configuration from environment variables
func Load() *Config {
	return &Config{
		Port:              getEnv("PORT", "8080"),
		GinMode:           getEnv("GIN_MODE", "debug"),
		DatabasePath:      getEnv("DB_PATH", "./database.db"),
		JWTSecret:         getEnv("JWT_SECRET", "your-super-secret-jwt-key-change-in-production"),
		JWTExpireHours:    getEnvAsInt("JWT_EXPIRE_HOURS", 24),
		RateLimitRequests: getEnvAsInt("RATE_LIMIT_REQUESTS", 100),
		RateLimitWindow:   getEnvAsInt("RATE_LIMIT_WINDOW", 3600),
	}
}

// getEnv gets an environment variable with a fallback value
func getEnv(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return fallback
}

// getEnvAsInt gets an environment variable as integer with a fallback value
func getEnvAsInt(key string, fallback int) int {
	if value := os.Getenv(key); value != "" {
		if intValue, err := strconv.Atoi(value); err == nil {
			return intValue
		}
	}
	return fallback
}