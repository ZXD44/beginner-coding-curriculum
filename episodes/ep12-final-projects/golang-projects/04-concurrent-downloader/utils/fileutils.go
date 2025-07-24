package utils

import (
	"encoding/json"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
	"time"

	"concurrent-downloader/models"
)

// EnsureDir creates directory if it doesn't exist
func EnsureDir(path string) error {
	if _, err := os.Stat(path); os.IsNotExist(err) {
		return os.MkdirAll(path, 0755)
	}
	return nil
}

// FileExists checks if a file exists
func FileExists(path string) bool {
	_, err := os.Stat(path)
	return !os.IsNotExist(err)
}

// GetFileSize returns the size of a file
func GetFileSize(path string) (int64, error) {
	info, err := os.Stat(path)
	if err != nil {
		return 0, err
	}
	return info.Size(), nil
}

// CreateTempFile creates a temporary file for downloading
func CreateTempFile(outputPath string) (*os.File, error) {
	tempPath := outputPath + ".tmp"
	
	// Ensure directory exists
	dir := filepath.Dir(tempPath)
	if err := EnsureDir(dir); err != nil {
		return nil, fmt.Errorf("failed to create directory: %w", err)
	}
	
	// Create or open temp file
	file, err := os.OpenFile(tempPath, os.O_CREATE|os.O_WRONLY, 0644)
	if err != nil {
		return nil, fmt.Errorf("failed to create temp file: %w", err)
	}
	
	return file, nil
}

// MoveTempFile moves temporary file to final location
func MoveTempFile(tempPath, finalPath string) error {
	// Ensure final directory exists
	dir := filepath.Dir(finalPath)
	if err := EnsureDir(dir); err != nil {
		return fmt.Errorf("failed to create final directory: %w", err)
	}
	
	// Move file
	if err := os.Rename(tempPath, finalPath); err != nil {
		return fmt.Errorf("failed to move temp file: %w", err)
	}
	
	return nil
}

// CleanupTempFile removes temporary file
func CleanupTempFile(tempPath string) error {
	if FileExists(tempPath) {
		return os.Remove(tempPath)
	}
	return nil
}

// SaveResumeInfo saves resume information to file
func SaveResumeInfo(outputPath string, info *models.ResumeInfo) error {
	resumePath := outputPath + ".resume"
	
	data, err := json.MarshalIndent(info, "", "  ")
	if err != nil {
		return fmt.Errorf("failed to marshal resume info: %w", err)
	}
	
	if err := os.WriteFile(resumePath, data, 0644); err != nil {
		return fmt.Errorf("failed to write resume file: %w", err)
	}
	
	return nil
}

// LoadResumeInfo loads resume information from file
func LoadResumeInfo(outputPath string) (*models.ResumeInfo, error) {
	resumePath := outputPath + ".resume"
	
	if !FileExists(resumePath) {
		return nil, nil // No resume file
	}
	
	data, err := os.ReadFile(resumePath)
	if err != nil {
		return nil, fmt.Errorf("failed to read resume file: %w", err)
	}
	
	var info models.ResumeInfo
	if err := json.Unmarshal(data, &info); err != nil {
		return nil, fmt.Errorf("failed to unmarshal resume info: %w", err)
	}
	
	return &info, nil
}

// CleanupResumeInfo removes resume information file
func CleanupResumeInfo(outputPath string) error {
	resumePath := outputPath + ".resume"
	if FileExists(resumePath) {
		return os.Remove(resumePath)
	}
	return nil
}

// CopyFile copies a file from src to dst
func CopyFile(src, dst string) error {
	sourceFile, err := os.Open(src)
	if err != nil {
		return fmt.Errorf("failed to open source file: %w", err)
	}
	defer sourceFile.Close()
	
	// Ensure destination directory exists
	dir := filepath.Dir(dst)
	if err := EnsureDir(dir); err != nil {
		return fmt.Errorf("failed to create destination directory: %w", err)
	}
	
	destFile, err := os.Create(dst)
	if err != nil {
		return fmt.Errorf("failed to create destination file: %w", err)
	}
	defer destFile.Close()
	
	_, err = io.Copy(destFile, sourceFile)
	if err != nil {
		return fmt.Errorf("failed to copy file: %w", err)
	}
	
	return nil
}

// GetUniqueFilename generates a unique filename if the original already exists
func GetUniqueFilename(outputPath string) string {
	if !FileExists(outputPath) {
		return outputPath
	}
	
	dir := filepath.Dir(outputPath)
	filename := filepath.Base(outputPath)
	ext := filepath.Ext(filename)
	nameWithoutExt := strings.TrimSuffix(filename, ext)
	
	counter := 1
	for {
		newFilename := fmt.Sprintf("%s (%d)%s", nameWithoutExt, counter, ext)
		newPath := filepath.Join(dir, newFilename)
		
		if !FileExists(newPath) {
			return newPath
		}
		
		counter++
	}
}

// ReadURLsFromFile reads URLs from a text file
func ReadURLsFromFile(filename string) ([]string, error) {
	data, err := os.ReadFile(filename)
	if err != nil {
		return nil, fmt.Errorf("failed to read file: %w", err)
	}
	
	content := string(data)
	lines := strings.Split(content, "\n")
	
	var urls []string
	for _, line := range lines {
		line = strings.TrimSpace(line)
		if line != "" && !strings.HasPrefix(line, "#") {
			urls = append(urls, line)
		}
	}
	
	return urls, nil
}

// WriteURLsToFile writes URLs to a text file
func WriteURLsToFile(filename string, urls []string) error {
	// Ensure directory exists
	dir := filepath.Dir(filename)
	if err := EnsureDir(dir); err != nil {
		return fmt.Errorf("failed to create directory: %w", err)
	}
	
	file, err := os.Create(filename)
	if err != nil {
		return fmt.Errorf("failed to create file: %w", err)
	}
	defer file.Close()
	
	// Write header
	header := fmt.Sprintf("# URL list generated on %s\n# One URL per line\n\n", time.Now().Format("2006-01-02 15:04:05"))
	if _, err := file.WriteString(header); err != nil {
		return fmt.Errorf("failed to write header: %w", err)
	}
	
	// Write URLs
	for _, url := range urls {
		if _, err := file.WriteString(url + "\n"); err != nil {
			return fmt.Errorf("failed to write URL: %w", err)
		}
	}
	
	return nil
}

// GetDiskSpace returns available disk space for a path
func GetDiskSpace(path string) (int64, error) {
	// This is a simplified implementation
	// In a real application, you might want to use syscalls for accurate disk space
	
	// For now, we'll just check if we can write to the directory
	testFile := filepath.Join(path, ".diskspace_test")
	file, err := os.Create(testFile)
	if err != nil {
		return 0, fmt.Errorf("cannot write to directory: %w", err)
	}
	file.Close()
	os.Remove(testFile)
	
	// Return a large number as placeholder
	// In production, implement proper disk space checking
	return 1024 * 1024 * 1024 * 100, nil // 100GB placeholder
}

// FormatFileSize formats file size in human readable format
func FormatFileSize(bytes int64) string {
	const unit = 1024
	if bytes < unit {
		return fmt.Sprintf("%d B", bytes)
	}
	
	div, exp := int64(unit), 0
	for n := bytes / unit; n >= unit; n /= unit {
		div *= unit
		exp++
	}
	
	units := []string{"KB", "MB", "GB", "TB", "PB"}
	return fmt.Sprintf("%.1f %s", float64(bytes)/float64(div), units[exp])
}

// FormatSpeed formats download speed in human readable format
func FormatSpeed(bytesPerSecond int64) string {
	return FormatFileSize(bytesPerSecond) + "/s"
}

// FormatDuration formats duration in human readable format
func FormatDuration(d time.Duration) string {
	if d < time.Minute {
		return fmt.Sprintf("%.0fs", d.Seconds())
	} else if d < time.Hour {
		return fmt.Sprintf("%.0fm %.0fs", d.Minutes(), d.Seconds()-60*d.Minutes())
	} else {
		hours := int(d.Hours())
		minutes := int(d.Minutes()) - 60*hours
		return fmt.Sprintf("%dh %dm", hours, minutes)
	}
}