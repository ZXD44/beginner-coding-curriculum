package config

import (
	"os"
	"strconv"
	"time"
)

type Config struct {
	// Server
	Host    string
	Port    string
	GinMode string

	// File Storage
	UploadDir   string
	MaxFileSize string

	// Authentication
	AdminUsername   string
	AdminPassword   string
	JWTSecret      string
	SessionTimeout time.Duration

	// Security
	EnableCORS  bool
	EnableHTTPS bool
	CertFile    string
	KeyFile     string
}

func Load() *Config {
	return &Config{
		// Server
		Host:    getEnv("HOST", "localhost"),
		Port:    getEnv("PORT", "8080"),
		GinMode: getEnv("GIN_MODE", "debug"),

		// File Storage
		UploadDir:   getEnv("UPLOAD_DIR", "./uploads"),
		MaxFileSize: getEnv("MAX_FILE_SIZE", "100MB"),

		// Authentication
		AdminUsername:   getEnv("ADMIN_USERNAME", "admin"),
		AdminPassword:   getEnv("ADMIN_PASSWORD", "admin123"),
		JWTSecret:      getEnv("JWT_SECRET", "your-secret-key-change-this-in-production"),
		SessionTimeout: getDurationEnv("SESSION_TIMEOUT", 3600*time.Second),

		// Security
		EnableCORS:  getBoolEnv("ENABLE_CORS", true),
		EnableHTTPS: getBoolEnv("ENABLE_HTTPS", false),
		CertFile:    getEnv("CERT_FILE", ""),
		KeyFile:     getEnv("KEY_FILE", ""),
	}
}

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}

func getBoolEnv(key string, defaultValue bool) bool {
	if value := os.Getenv(key); value != "" {
		if parsed, err := strconv.ParseBool(value); err == nil {
			return parsed
		}
	}
	return defaultValue
}

func getDurationEnv(key string, defaultValue time.Duration) time.Duration {
	if value := os.Getenv(key); value != "" {
		if seconds, err := strconv.Atoi(value); err == nil {
			return time.Duration(seconds) * time.Second
		}
	}
	return defaultValue
}