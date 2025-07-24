package handlers

import (
	"file-server/models"
	"file-server/services"
	"net/http"
	"path/filepath"
	"strconv"

	"github.com/gin-gonic/gin"
)

// FileHandler handles file operations
type FileHandler struct {
	fileManager *services.FileManager
}

// NewFileHandler creates a new file handler
func NewFileHandler(fileManager *services.FileManager) *FileHandler {
	return &FileHandler{
		fileManager: fileManager,
	}
}

// ListFiles handles listing files in a directory
func (h *FileHandler) ListFiles(c *gin.Context) {
	path := c.DefaultQuery("path", "")
	
	listing, err := h.fileManager.ListFiles(path)
	if err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	c.JSON(http.StatusOK, models.SuccessResponse{
		Success: true,
		Message: "Files retrieved successfully",
		Data:    listing,
	})
}

// GetFileInfo handles getting information about a specific file
func (h *FileHandler) GetFileInfo(c *gin.Context) {
	path := c.Param("path")
	
	fileInfo, err := h.fileManager.GetFileInfo(path)
	if err != nil {
		c.JSON(http.StatusNotFound, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
			Code:    http.StatusNotFound,
		})
		return
	}
	
	c.JSON(http.StatusOK, models.SuccessResponse{
		Success: true,
		Message: "File info retrieved successfully",
		Data:    fileInfo,
	})
}

// UploadFile handles file upload
func (h *FileHandler) UploadFile(c *gin.Context) {
	// Parse multipart form
	err := c.Request.ParseMultipartForm(32 << 20) // 32 MB max memory
	if err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   "Failed to parse form data",
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	// Get file from form
	file, header, err := c.Request.FormFile("file")
	if err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   "No file provided",
			Code:    http.StatusBadRequest,
		})
		return
	}
	defer file.Close()
	
	// Get upload path
	uploadPath := c.DefaultPostForm("path", "")
	
	// Validate file
	if err := h.fileManager.ValidateFile(header.Filename, header.Size); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	// Save file
	if err := h.fileManager.SaveFile(file, header.Filename, uploadPath); err != nil {
		c.JSON(http.StatusInternalServerError, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
			Code:    http.StatusInternalServerError,
		})
		return
	}
	
	// Get file info for response
	filePath := filepath.Join(uploadPath, header.Filename)
	fileInfo, _ := h.fileManager.GetFileInfo(filePath)
	
	c.JSON(http.StatusOK, models.SuccessResponse{
		Success: true,
		Message: "File uploaded successfully",
		Data:    fileInfo,
	})
}

// CreateDirectory handles directory creation
func (h *FileHandler) CreateDirectory(c *gin.Context) {
	var req models.CreateDirectoryRequest
	
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   "Invalid request format",
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	if err := h.fileManager.CreateDirectory(req.Path); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	c.JSON(http.StatusOK, models.SuccessResponse{
		Success: true,
		Message: "Directory created successfully",
	})
}

// DeleteFile handles file/directory deletion
func (h *FileHandler) DeleteFile(c *gin.Context) {
	path := c.Param("path")
	
	if err := h.fileManager.DeleteFile(path); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	c.JSON(http.StatusOK, models.SuccessResponse{
		Success: true,
		Message: "File deleted successfully",
	})
}

// RenameFile handles file/directory renaming
func (h *FileHandler) RenameFile(c *gin.Context) {
	var req models.RenameRequest
	
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   "Invalid request format",
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	if err := h.fileManager.RenameFile(req.OldPath, req.NewPath); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	c.JSON(http.StatusOK, models.SuccessResponse{
		Success: true,
		Message: "File renamed successfully",
	})
}

// SearchFiles handles file search
func (h *FileHandler) SearchFiles(c *gin.Context) {
	query := c.Query("query")
	if query == "" {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   "Search query is required",
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	path := c.DefaultQuery("path", "")
	extension := c.Query("extension")
	
	results, err := h.fileManager.SearchFiles(query, path, extension)
	if err != nil {
		c.JSON(http.StatusInternalServerError, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
			Code:    http.StatusInternalServerError,
		})
		return
	}
	
	c.JSON(http.StatusOK, models.SuccessResponse{
		Success: true,
		Message: "Search completed successfully",
		Data:    results,
	})
}

// ServeFile handles file serving/download
func (h *FileHandler) ServeFile(c *gin.Context) {
	path := c.Param("path")
	
	// Get file info first
	fileInfo, err := h.fileManager.GetFileInfo(path)
	if err != nil {
		c.JSON(http.StatusNotFound, models.ErrorResponse{
			Success: false,
			Error:   "File not found",
			Code:    http.StatusNotFound,
		})
		return
	}
	
	// Don't serve directories
	if fileInfo.IsDirectory {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   "Cannot serve directory",
			Code:    http.StatusBadRequest,
		})
		return
	}
	
	// Get full file path
	fullPath := h.fileManager.GetFilePath(path)
	
	// Check if client wants to download the file
	download := c.DefaultQuery("download", "false")
	if download == "true" {
		c.Header("Content-Disposition", "attachment; filename=\""+fileInfo.Name+"\"")
	}
	
	// Set content type if available
	if fileInfo.ContentType != "" {
		c.Header("Content-Type", fileInfo.ContentType)
	}
	
	// Set content length
	c.Header("Content-Length", strconv.FormatInt(fileInfo.Size, 10))
	
	// Serve the file
	c.File(fullPath)
}