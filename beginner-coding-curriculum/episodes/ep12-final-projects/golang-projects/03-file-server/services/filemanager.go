package services

import (
	"file-server/config"
	"file-server/models"
	"file-server/utils"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/gabriel-vasile/mimetype"
)

// FileManager handles file operations
type FileManager struct {
	config    *config.Config
	uploadDir string
}

// NewFileManager creates a new file manager
func NewFileManager(cfg *config.Config) *FileManager {
	return &FileManager{
		config:    cfg,
		uploadDir: cfg.UploadDir,
	}
}

// ListFiles returns a list of files and directories in the specified path
func (fm *FileManager) ListFiles(path string) (*models.DirectoryListing, error) {
	// Sanitize path
	safePath := utils.SanitizePath(path)
	fullPath := filepath.Join(fm.uploadDir, safePath)
	
	// Check if path exists
	if _, err := os.Stat(fullPath); os.IsNotExist(err) {
		return nil, fmt.Errorf("path does not exist: %s", path)
	}
	
	// Read directory
	entries, err := os.ReadDir(fullPath)
	if err != nil {
		return nil, fmt.Errorf("failed to read directory: %v", err)
	}
	
	var files []models.FileInfo
	var directories []models.FileInfo
	var totalSize int64
	
	for _, entry := range entries {
		info, err := entry.Info()
		if err != nil {
			continue
		}
		
		fileInfo := models.FileInfo{
			Name:        info.Name(),
			Path:        filepath.Join(safePath, info.Name()),
			Size:        info.Size(),
			IsDirectory: info.IsDir(),
			ModTime:     info.ModTime(),
			Permissions: info.Mode().String(),
		}
		
		if !info.IsDir() {
			// Get content type for files
			filePath := filepath.Join(fullPath, info.Name())
			if mtype, err := mimetype.DetectFile(filePath); err == nil {
				fileInfo.ContentType = mtype.String()
			}
			files = append(files, fileInfo)
			totalSize += info.Size()
		} else {
			directories = append(directories, fileInfo)
		}
	}
	
	return &models.DirectoryListing{
		Path:        safePath,
		Files:       files,
		Directories: directories,
		TotalFiles:  len(files),
		TotalSize:   totalSize,
	}, nil
}

// GetFileInfo returns information about a specific file or directory
func (fm *FileManager) GetFileInfo(path string) (*models.FileInfo, error) {
	safePath := utils.SanitizePath(path)
	fullPath := filepath.Join(fm.uploadDir, safePath)
	
	info, err := os.Stat(fullPath)
	if err != nil {
		if os.IsNotExist(err) {
			return nil, fmt.Errorf("file not found: %s", path)
		}
		return nil, fmt.Errorf("failed to get file info: %v", err)
	}
	
	fileInfo := &models.FileInfo{
		Name:        info.Name(),
		Path:        safePath,
		Size:        info.Size(),
		IsDirectory: info.IsDir(),
		ModTime:     info.ModTime(),
		Permissions: info.Mode().String(),
	}
	
	if !info.IsDir() {
		// Get content type for files
		if mtype, err := mimetype.DetectFile(fullPath); err == nil {
			fileInfo.ContentType = mtype.String()
		}
	}
	
	return fileInfo, nil
}

// SaveFile saves an uploaded file to the specified path
func (fm *FileManager) SaveFile(src io.Reader, filename, path string) error {
	// Sanitize path and filename
	safePath := utils.SanitizePath(path)
	safeFilename := filepath.Base(filename)
	
	// Create full path
	fullDir := filepath.Join(fm.uploadDir, safePath)
	fullPath := filepath.Join(fullDir, safeFilename)
	
	// Create directory if it doesn't exist
	if err := os.MkdirAll(fullDir, 0755); err != nil {
		return fmt.Errorf("failed to create directory: %v", err)
	}
	
	// Create destination file
	dst, err := os.Create(fullPath)
	if err != nil {
		return fmt.Errorf("failed to create file: %v", err)
	}
	defer dst.Close()
	
	// Copy file content
	_, err = io.Copy(dst, src)
	if err != nil {
		return fmt.Errorf("failed to save file: %v", err)
	}
	
	return nil
}

// CreateDirectory creates a new directory
func (fm *FileManager) CreateDirectory(path string) error {
	safePath := utils.SanitizePath(path)
	fullPath := filepath.Join(fm.uploadDir, safePath)
	
	// Check if directory already exists
	if _, err := os.Stat(fullPath); err == nil {
		return fmt.Errorf("directory already exists: %s", path)
	}
	
	// Create directory
	if err := os.MkdirAll(fullPath, 0755); err != nil {
		return fmt.Errorf("failed to create directory: %v", err)
	}
	
	return nil
}

// DeleteFile deletes a file or directory
func (fm *FileManager) DeleteFile(path string) error {
	safePath := utils.SanitizePath(path)
	fullPath := filepath.Join(fm.uploadDir, safePath)
	
	// Check if file/directory exists
	if _, err := os.Stat(fullPath); os.IsNotExist(err) {
		return fmt.Errorf("file not found: %s", path)
	}
	
	// Delete file/directory
	if err := os.RemoveAll(fullPath); err != nil {
		return fmt.Errorf("failed to delete: %v", err)
	}
	
	return nil
}

// RenameFile renames a file or directory
func (fm *FileManager) RenameFile(oldPath, newPath string) error {
	safeOldPath := utils.SanitizePath(oldPath)
	safeNewPath := utils.SanitizePath(newPath)
	
	fullOldPath := filepath.Join(fm.uploadDir, safeOldPath)
	fullNewPath := filepath.Join(fm.uploadDir, safeNewPath)
	
	// Check if source exists
	if _, err := os.Stat(fullOldPath); os.IsNotExist(err) {
		return fmt.Errorf("source file not found: %s", oldPath)
	}
	
	// Check if destination already exists
	if _, err := os.Stat(fullNewPath); err == nil {
		return fmt.Errorf("destination already exists: %s", newPath)
	}
	
	// Create destination directory if needed
	destDir := filepath.Dir(fullNewPath)
	if err := os.MkdirAll(destDir, 0755); err != nil {
		return fmt.Errorf("failed to create destination directory: %v", err)
	}
	
	// Rename file/directory
	if err := os.Rename(fullOldPath, fullNewPath); err != nil {
		return fmt.Errorf("failed to rename: %v", err)
	}
	
	return nil
}

// SearchFiles searches for files matching the query
func (fm *FileManager) SearchFiles(query, searchPath, extension string) (*models.SearchResult, error) {
	startTime := time.Now()
	
	safePath := utils.SanitizePath(searchPath)
	fullPath := filepath.Join(fm.uploadDir, safePath)
	
	var results []models.FileInfo
	query = strings.ToLower(query)
	
	err := filepath.Walk(fullPath, func(path string, info os.FileInfo, err error) error {
		if err != nil {
			return nil // Skip files with errors
		}
		
		// Skip directories if we're looking for files
		if info.IsDir() {
			return nil
		}
		
		// Check extension filter
		if extension != "" && !strings.HasSuffix(strings.ToLower(info.Name()), strings.ToLower(extension)) {
			return nil
		}
		
		// Check if filename matches query
		if strings.Contains(strings.ToLower(info.Name()), query) {
			// Get relative path
			relPath, _ := filepath.Rel(fm.uploadDir, path)
			
			fileInfo := models.FileInfo{
				Name:        info.Name(),
				Path:        relPath,
				Size:        info.Size(),
				IsDirectory: false,
				ModTime:     info.ModTime(),
				Permissions: info.Mode().String(),
			}
			
			// Get content type
			if mtype, err := mimetype.DetectFile(path); err == nil {
				fileInfo.ContentType = mtype.String()
			}
			
			results = append(results, fileInfo)
		}
		
		return nil
	})
	
	if err != nil {
		return nil, fmt.Errorf("search failed: %v", err)
	}
	
	timeTaken := time.Since(startTime)
	
	return &models.SearchResult{
		Files:     results,
		Total:     len(results),
		Query:     query,
		TimeTaken: timeTaken.String(),
	}, nil
}

// GetFilePath returns the full path to a file
func (fm *FileManager) GetFilePath(path string) string {
	safePath := utils.SanitizePath(path)
	return filepath.Join(fm.uploadDir, safePath)
}

// ValidateFile validates if a file can be uploaded
func (fm *FileManager) ValidateFile(filename string, size int64) error {
	// Parse max file size
	maxSize, err := utils.ParseFileSize(fm.config.MaxFileSize)
	if err != nil {
		return fmt.Errorf("invalid max file size configuration: %v", err)
	}
	
	// Check file size
	if size > maxSize {
		return fmt.Errorf("file too large: %s (max: %s)", 
			utils.FormatFileSize(size), 
			utils.FormatFileSize(maxSize))
	}
	
	// Check filename
	if filename == "" {
		return fmt.Errorf("filename cannot be empty")
	}
	
	// Check for invalid characters
	if !utils.IsValidPath(filename) {
		return fmt.Errorf("invalid filename: %s", filename)
	}
	
	return nil
}