// Main JavaScript file for File Server

// Utility functions
const utils = {
    // Show message to user
    showMessage: function(message, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        // Insert at top of container
        const container = document.querySelector('.container');
        container.insertBefore(messageDiv, container.firstChild);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 5000);
    },

    // Format file size
    formatFileSize: function(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },

    // Format date
    formatDate: function(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('th-TH') + ' ' + date.toLocaleTimeString('th-TH');
    },

    // Get file icon based on extension
    getFileIcon: function(filename, isDirectory = false) {
        if (isDirectory) return '📁';
        
        const ext = filename.split('.').pop().toLowerCase();
        const iconMap = {
            // Images
            'jpg': '🖼️', 'jpeg': '🖼️', 'png': '🖼️', 'gif': '🖼️', 'bmp': '🖼️', 'svg': '🖼️',
            // Documents
            'pdf': '📄', 'doc': '📝', 'docx': '📝', 'txt': '📄', 'rtf': '📄',
            // Spreadsheets
            'xls': '📊', 'xlsx': '📊', 'csv': '📊',
            // Presentations
            'ppt': '📊', 'pptx': '📊',
            // Archives
            'zip': '📦', 'rar': '📦', '7z': '📦', 'tar': '📦', 'gz': '📦',
            // Code
            'js': '📜', 'html': '📜', 'css': '📜', 'php': '📜', 'py': '📜', 'go': '📜',
            'java': '📜', 'cpp': '📜', 'c': '📜', 'json': '📜', 'xml': '📜',
            // Media
            'mp3': '🎵', 'wav': '🎵', 'flac': '🎵', 'aac': '🎵',
            'mp4': '🎬', 'avi': '🎬', 'mkv': '🎬', 'mov': '🎬', 'wmv': '🎬',
            // Default
            'default': '📄'
        };
        
        return iconMap[ext] || iconMap['default'];
    },

    // Make API request with authentication
    apiRequest: async function(url, options = {}) {
        const token = localStorage.getItem('authToken');
        
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` })
            }
        };
        
        const mergedOptions = {
            ...defaultOptions,
            ...options,
            headers: {
                ...defaultOptions.headers,
                ...options.headers
            }
        };
        
        try {
            const response = await fetch(url, mergedOptions);
            
            if (response.status === 401) {
                // Token expired or invalid
                localStorage.removeItem('authToken');
                window.location.href = '/login';
                return null;
            }
            
            return response;
        } catch (error) {
            console.error('API Request Error:', error);
            utils.showMessage('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
            return null;
        }
    },

    // Check if user is authenticated
    isAuthenticated: function() {
        return localStorage.getItem('authToken') !== null;
    },

    // Redirect to login if not authenticated
    requireAuth: function() {
        if (!this.isAuthenticated()) {
            window.location.href = '/login';
            return false;
        }
        return true;
    }
};

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication status for protected pages
    const currentPath = window.location.pathname;
    const protectedPaths = ['/browse'];
    
    if (protectedPaths.some(path => currentPath.startsWith(path))) {
        if (!utils.requireAuth()) {
            return;
        }
    }
    
    // Add smooth scrolling to anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add loading states to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function() {
            if (this.type === 'submit' || this.classList.contains('loading-btn')) {
                const originalText = this.textContent;
                this.textContent = 'กำลังโหลด...';
                this.disabled = true;
                
                // Re-enable after 3 seconds (fallback)
                setTimeout(() => {
                    this.textContent = originalText;
                    this.disabled = false;
                }, 3000);
            }
        });
    });
});

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global Error:', e.error);
    utils.showMessage('เกิดข้อผิดพลาดที่ไม่คาดคิด', 'error');
});

// Export utils for other scripts
window.FileServerUtils = utils;