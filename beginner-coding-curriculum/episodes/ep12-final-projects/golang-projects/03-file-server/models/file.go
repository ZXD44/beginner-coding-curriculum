package models

import "time"

// FileInfo represents file information
type FileInfo struct {
	Name         string    `json:"name"`
	Path         string    `json:"path"`
	Size         int64     `json:"size"`
	IsDirectory  bool      `json:"is_directory"`
	ModTime      time.Time `json:"mod_time"`
	ContentType  string    `json:"content_type,omitempty"`
	Permissions  string    `json:"permissions"`
}

// DirectoryListing represents a directory listing
type DirectoryListing struct {
	Path        string     `json:"path"`
	Files       []FileInfo `json:"files"`
	Directories []FileInfo `json:"directories"`
	TotalFiles  int        `json:"total_files"`
	TotalSize   int64      `json:"total_size"`
}

// UploadRequest represents file upload request
type UploadRequest struct {
	Path string `form:"path"`
}

// CreateDirectoryRequest represents directory creation request
type CreateDirectoryRequest struct {
	Path string `json:"path" binding:"required"`
}

// RenameRequest represents file/directory rename request
type RenameRequest struct {
	OldPath string `json:"old_path" binding:"required"`
	NewPath string `json:"new_path" binding:"required"`
}

// SearchRequest represents file search request
type SearchRequest struct {
	Query     string `form:"query" binding:"required"`
	Path      string `form:"path"`
	Extension string `form:"extension"`
}

// SearchResult represents search result
type SearchResult struct {
	Files   []FileInfo `json:"files"`
	Total   int        `json:"total"`
	Query   string     `json:"query"`
	TimeTaken string   `json:"time_taken"`
}