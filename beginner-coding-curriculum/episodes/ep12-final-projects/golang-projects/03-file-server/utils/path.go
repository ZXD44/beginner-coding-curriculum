package utils

import (
	"path/filepath"
	"strings"
)

// SanitizePath sanitizes a file path to prevent directory traversal attacks
func SanitizePath(path string) string {
	// Clean the path
	path = filepath.Clean(path)
	
	// Remove any leading slashes or dots
	path = strings.TrimPrefix(path, "/")
	path = strings.TrimPrefix(path, "./")
	
	// Prevent directory traversal
	if strings.Contains(path, "..") {
		return ""
	}
	
	return path
}

// IsValidPath checks if a path is valid and safe
func IsValidPath(path string) bool {
	// Check for directory traversal attempts
	if strings.Contains(path, "..") {
		return false
	}
	
	// Check for absolute paths
	if filepath.IsAbs(path) {
		return false
	}
	
	// Check for invalid characters (Windows)
	invalidChars := []string{"<", ">", ":", "\"", "|", "?", "*"}
	for _, char := range invalidChars {
		if strings.Contains(path, char) {
			return false
		}
	}
	
	return true
}

// GetFileExtension returns the file extension
func GetFileExtension(filename string) string {
	return strings.ToLower(filepath.Ext(filename))
}

// IsAllowedExtension checks if file extension is allowed
func IsAllowedExtension(filename string, allowedExtensions []string) bool {
	if len(allowedExtensions) == 0 {
		return true // Allow all if no restrictions
	}
	
	ext := GetFileExtension(filename)
	for _, allowed := range allowedExtensions {
		if ext == strings.ToLower(allowed) {
			return true
		}
	}
	
	return false
}