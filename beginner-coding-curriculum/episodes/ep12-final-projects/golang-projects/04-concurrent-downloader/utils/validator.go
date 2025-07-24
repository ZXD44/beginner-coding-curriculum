package utils

import (
	"fmt"
	"net/url"
	"path/filepath"
	"regexp"
	"strings"
)

// ValidateURL validates if a string is a valid URL
func ValidateURL(rawURL string) error {
	if rawURL == "" {
		return fmt.Errorf("URL cannot be empty")
	}

	parsedURL, err := url.Parse(rawURL)
	if err != nil {
		return fmt.Errorf("invalid URL format: %w", err)
	}

	if parsedURL.Scheme == "" {
		return fmt.Errorf("URL must include a scheme (http:// or https://)")
	}

	if parsedURL.Scheme != "http" && parsedURL.Scheme != "https" {
		return fmt.Errorf("only HTTP and HTTPS URLs are supported")
	}

	if parsedURL.Host == "" {
		return fmt.Errorf("URL must include a host")
	}

	return nil
}

// ValidateURLs validates multiple URLs
func ValidateURLs(urls []string) []error {
	var errors []error
	
	for i, url := range urls {
		if err := ValidateURL(url); err != nil {
			errors = append(errors, fmt.Errorf("URL %d: %w", i+1, err))
		}
	}
	
	return errors
}

// ValidateFilename validates if a filename is valid for the current OS
func ValidateFilename(filename string) error {
	if filename == "" {
		return fmt.Errorf("filename cannot be empty")
	}

	// Check for invalid characters (Windows + Unix)
	invalidChars := []string{"<", ">", ":", "\"", "|", "?", "*"}
	for _, char := range invalidChars {
		if strings.Contains(filename, char) {
			return fmt.Errorf("filename contains invalid character: %s", char)
		}
	}

	// Check for reserved names (Windows)
	reservedNames := []string{
		"CON", "PRN", "AUX", "NUL",
		"COM1", "COM2", "COM3", "COM4", "COM5", "COM6", "COM7", "COM8", "COM9",
		"LPT1", "LPT2", "LPT3", "LPT4", "LPT5", "LPT6", "LPT7", "LPT8", "LPT9",
	}
	
	baseName := strings.ToUpper(strings.TrimSuffix(filename, filepath.Ext(filename)))
	for _, reserved := range reservedNames {
		if baseName == reserved {
			return fmt.Errorf("filename uses reserved name: %s", reserved)
		}
	}

	// Check length (255 is common limit)
	if len(filename) > 255 {
		return fmt.Errorf("filename too long (max 255 characters)")
	}

	// Check for leading/trailing spaces or dots
	if strings.HasPrefix(filename, " ") || strings.HasSuffix(filename, " ") {
		return fmt.Errorf("filename cannot start or end with spaces")
	}
	
	if strings.HasSuffix(filename, ".") {
		return fmt.Errorf("filename cannot end with a dot")
	}

	return nil
}

// ValidateOutputPath validates if an output path is valid
func ValidateOutputPath(path string) error {
	if path == "" {
		return fmt.Errorf("output path cannot be empty")
	}

	// Check if path is absolute or relative
	if !filepath.IsAbs(path) {
		// Convert to absolute path for validation
		absPath, err := filepath.Abs(path)
		if err != nil {
			return fmt.Errorf("invalid output path: %w", err)
		}
		path = absPath
	}

	// Validate directory components
	dir := filepath.Dir(path)
	if dir != "." {
		// Check if we can create the directory
		if err := ValidateDirectoryPath(dir); err != nil {
			return fmt.Errorf("invalid output directory: %w", err)
		}
	}

	// Validate filename component
	filename := filepath.Base(path)
	if filename != "." && filename != ".." {
		if err := ValidateFilename(filename); err != nil {
			return fmt.Errorf("invalid filename in path: %w", err)
		}
	}

	return nil
}

// ValidateDirectoryPath validates if a directory path is valid
func ValidateDirectoryPath(path string) error {
	if path == "" {
		return fmt.Errorf("directory path cannot be empty")
	}

	// Check for invalid characters
	invalidChars := []string{"<", ">", ":", "\"", "|", "?", "*"}
	for _, char := range invalidChars {
		if strings.Contains(path, char) {
			return fmt.Errorf("directory path contains invalid character: %s", char)
		}
	}

	// Check path length
	if len(path) > 260 { // Windows MAX_PATH limit
		return fmt.Errorf("directory path too long (max 260 characters)")
	}

	return nil
}

// ValidateWorkerCount validates the number of concurrent workers
func ValidateWorkerCount(count int) error {
	if count <= 0 {
		return fmt.Errorf("worker count must be greater than 0")
	}
	
	if count > 100 {
		return fmt.Errorf("worker count should not exceed 100")
	}
	
	return nil
}

// ValidateRetryCount validates the retry count
func ValidateRetryCount(count int) error {
	if count < 0 {
		return fmt.Errorf("retry count cannot be negative")
	}
	
	if count > 10 {
		return fmt.Errorf("retry count should not exceed 10")
	}
	
	return nil
}

// SanitizeFilename sanitizes a filename by removing or replacing invalid characters
func SanitizeFilename(filename string) string {
	// Replace invalid characters with underscores
	invalidChars := []string{"<", ">", ":", "\"", "|", "?", "*", "/", "\\"}
	sanitized := filename
	
	for _, char := range invalidChars {
		sanitized = strings.ReplaceAll(sanitized, char, "_")
	}
	
	// Remove leading/trailing spaces and dots
	sanitized = strings.Trim(sanitized, " .")
	
	// Ensure it's not empty
	if sanitized == "" {
		sanitized = "download"
	}
	
	// Truncate if too long
	if len(sanitized) > 200 { // Leave some room for extensions
		sanitized = sanitized[:200]
	}
	
	return sanitized
}

// ExtractFilenameFromURL extracts filename from URL
func ExtractFilenameFromURL(rawURL string) (string, error) {
	parsedURL, err := url.Parse(rawURL)
	if err != nil {
		return "", fmt.Errorf("failed to parse URL: %w", err)
	}
	
	// Get filename from path
	filename := filepath.Base(parsedURL.Path)
	
	// If no filename in path, generate one
	if filename == "." || filename == "/" || filename == "" {
		filename = "download"
	}
	
	// Remove query parameters from filename if present
	if strings.Contains(filename, "?") {
		filename = strings.Split(filename, "?")[0]
	}
	
	// Sanitize the filename
	filename = SanitizeFilename(filename)
	
	// Add default extension if none
	if filepath.Ext(filename) == "" {
		filename += ".bin"
	}
	
	return filename, nil
}

// IsValidHTTPMethod checks if HTTP method is valid for downloading
func IsValidHTTPMethod(method string) bool {
	validMethods := []string{"GET", "HEAD"}
	method = strings.ToUpper(method)
	
	for _, valid := range validMethods {
		if method == valid {
			return true
		}
	}
	
	return false
}

// ValidateUserAgent validates user agent string
func ValidateUserAgent(userAgent string) error {
	if userAgent == "" {
		return fmt.Errorf("user agent cannot be empty")
	}
	
	// Check for reasonable length
	if len(userAgent) > 500 {
		return fmt.Errorf("user agent too long (max 500 characters)")
	}
	
	// Check for control characters
	controlCharRegex := regexp.MustCompile(`[\x00-\x1f\x7f]`)
	if controlCharRegex.MatchString(userAgent) {
		return fmt.Errorf("user agent contains invalid control characters")
	}
	
	return nil
}