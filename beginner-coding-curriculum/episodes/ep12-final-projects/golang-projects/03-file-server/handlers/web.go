package handlers

import (
	"file-server/config"
	"net/http"
	"path/filepath"

	"github.com/gin-gonic/gin"
)

// WebHandler handles web interface routes
type WebHandler struct {
	config *config.Config
}

// NewWebHandler creates a new web handler
func NewWebHandler(cfg *config.Config) *WebHandler {
	return &WebHandler{
		config: cfg,
	}
}

// Index serves the main page
func (h *WebHandler) Index(c *gin.Context) {
	// Serve the index.html file
	c.File(filepath.Join("web", "templates", "index.html"))
}

// LoginPage serves the login page
func (h *WebHandler) LoginPage(c *gin.Context) {
	// Serve the login.html file
	c.File(filepath.Join("web", "templates", "login.html"))
}

// BrowsePage serves the file browser page
func (h *WebHandler) BrowsePage(c *gin.Context) {
	// Serve the browse.html file
	c.File(filepath.Join("web", "templates", "browse.html"))
}