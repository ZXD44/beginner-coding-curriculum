// File Browser JavaScript for File Server

let currentPath = '/';
let selectedFile = null;
let viewMode = 'list'; // 'list' or 'grid'

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!FileServerUtils.requireAuth()) {
        return;
    }
    
    // Initialize page
    initializePage();
    setupEventListeners();
    loadFiles(currentPath);
});

function initializePage() {
    // Get current path from URL
    const urlPath = window.location.pathname.replace('/browse', '') || '/';
    currentPath = urlPath;
    
    // Update breadcrumb
    updateBreadcrumb();
}

function setupEventListeners() {
    // Upload button
    document.getElementById('uploadBtn').addEventListener('click', openUploadModal);
    
    // New folder button
    document.getElementById('newFolderBtn').addEventListener('click', openNewFolderModal);
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Search
    document.getElementById('searchBtn').addEventListener('click', performSearch);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // View mode buttons
    document.getElementById('listViewBtn').addEventListener('click', () => setViewMode('list'));
    document.getElementById('gridViewBtn').addEventListener('click', () => setViewMode('grid'));
    
    // File input change
    document.getElementById('fileInput').addEventListener('change', handleFileSelect);
    
    // New folder form
    document.getElementById('newFolderForm').addEventListener('submit', createNewFolder);
    
    // Upload area drag and drop
    const uploadArea = document.getElementById('uploadArea');
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);
    
    // Context menu
    document.addEventListener('click', hideContextMenu);
    document.addEventListener('contextmenu', function(e) {
        if (e.target.closest('.file-item')) {
            e.preventDefault();
            showContextMenu(e);
        }
    });
}

async function loadFiles(path) {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const fileList = document.getElementById('fileList');
    
    loadingSpinner.style.display = 'block';
    fileList.innerHTML = '';
    
    try {
        const response = await FileServerUtils.apiRequest(`/api/files${path}`);
        if (!response) return;
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            displayFiles(data.files || []);
            currentPath = path;
            updateBreadcrumb();
            updateURL();
        } else {
            FileServerUtils.showMessage(data.message || 'ไม่สามารถโหลดไฟล์ได้', 'error');
        }
    } catch (error) {
        console.error('Load files error:', error);
        FileServerUtils.showMessage('เกิดข้อผิดพลาดในการโหลดไฟล์', 'error');
    } finally {
        loadingSpinner.style.display = 'none';
    }
}

function displayFiles(files) {
    const fileList = document.getElementById('fileList');
    fileList.innerHTML = '';
    
    // Add parent directory link if not at root
    if (currentPath !== '/') {
        const parentItem = createFileItem({
            name: '..',
            isDirectory: true,
            path: getParentPath(currentPath)
        }, true);
        fileList.appendChild(parentItem);
    }
    
    // Sort files: directories first, then by name
    files.sort((a, b) => {
        if (a.isDirectory && !b.isDirectory) return -1;
        if (!a.isDirectory && b.isDirectory) return 1;
        return a.name.localeCompare(b.name);
    });
    
    // Create file items
    files.forEach(file => {
        const fileItem = createFileItem(file);
        fileList.appendChild(fileItem);
    });
    
    // Apply view mode
    fileList.className = `file-list ${viewMode}-view`;
}

function createFileItem(file, isParent = false) {
    const item = document.createElement('div');
    item.className = 'file-item';
    item.dataset.path = file.path || file.name;
    item.dataset.isDirectory = file.isDirectory;
    
    const icon = document.createElement('div');
    icon.className = 'file-icon';
    icon.textContent = isParent ? '📁' : FileServerUtils.getFileIcon(file.name, file.isDirectory);
    
    const info = document.createElement('div');
    info.className = 'file-info';
    
    const name = document.createElement('div');
    name.className = 'file-name';
    name.textContent = file.name;
    
    const details = document.createElement('div');
    details.className = 'file-details';
    
    if (!isParent) {
        let detailText = '';
        if (file.isDirectory) {
            detailText = 'โฟลเดอร์';
        } else {
            detailText = FileServerUtils.formatFileSize(file.size || 0);
        }
        if (file.modTime) {
            detailText += ' • ' + FileServerUtils.formatDate(file.modTime);
        }
        details.textContent = detailText;
    }
    
    info.appendChild(name);
    info.appendChild(details);
    
    const actions = document.createElement('div');
    actions.className = 'file-actions';
    
    if (!isParent) {
        if (!file.isDirectory) {
            const downloadBtn = document.createElement('button');
            downloadBtn.className = 'btn btn-small btn-primary';
            downloadBtn.textContent = '📥';
            downloadBtn.title = 'ดาวน์โหลด';
            downloadBtn.onclick = (e) => {
                e.stopPropagation();
                downloadFile(file);
            };
            actions.appendChild(downloadBtn);
        }
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-small btn-danger';
        deleteBtn.textContent = '🗑️';
        deleteBtn.title = 'ลบ';
        deleteBtn.onclick = (e) => {
            e.stopPropagation();
            deleteFile(file);
        };
        actions.appendChild(deleteBtn);
    }
    
    item.appendChild(icon);
    item.appendChild(info);
    item.appendChild(actions);
    
    // Click handler
    item.addEventListener('click', () => {
        if (file.isDirectory || isParent) {
            const newPath = isParent ? file.path : joinPath(currentPath, file.name);
            loadFiles(newPath);
        } else {
            selectFile(item, file);
        }
    });
    
    return item;
}

function selectFile(element, file) {
    // Remove previous selection
    document.querySelectorAll('.file-item.selected').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Add selection
    element.classList.add('selected');
    selectedFile = file;
}

function updateBreadcrumb() {
    const breadcrumb = document.getElementById('breadcrumb');
    const parts = currentPath.split('/').filter(part => part);
    
    let html = '<a href="#" onclick="loadFiles(\'/\')">Home</a>';
    let path = '';
    
    parts.forEach(part => {
        path += '/' + part;
        html += ` / <a href="#" onclick="loadFiles('${path}')">${part}</a>`;
    });
    
    breadcrumb.innerHTML = html;
}

function updateURL() {
    const newURL = `/browse${currentPath}`;
    window.history.pushState({path: currentPath}, '', newURL);
}

function setViewMode(mode) {
    viewMode = mode;
    const fileList = document.getElementById('fileList');
    fileList.className = `file-list ${mode}-view`;
    
    // Update button states
    document.getElementById('listViewBtn').classList.toggle('active', mode === 'list');
    document.getElementById('gridViewBtn').classList.toggle('active', mode === 'grid');
}

// Upload functions
function openUploadModal() {
    document.getElementById('uploadModal').style.display = 'flex';
}

function closeUploadModal() {
    document.getElementById('uploadModal').style.display = 'none';
    document.getElementById('fileInput').value = '';
    document.getElementById('uploadList').innerHTML = '';
    document.getElementById('uploadProgress').style.display = 'none';
}

function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    displaySelectedFiles(files);
}

function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    
    const files = Array.from(e.dataTransfer.files);
    displaySelectedFiles(files);
}

function displaySelectedFiles(files) {
    const uploadList = document.getElementById('uploadList');
    uploadList.innerHTML = '';
    
    files.forEach(file => {
        const item = document.createElement('div');
        item.className = 'upload-item';
        item.innerHTML = `
            <span>${file.name} (${FileServerUtils.formatFileSize(file.size)})</span>
            <button class="btn btn-small btn-primary" onclick="uploadFile(this, '${file.name}')">อัพโหลด</button>
        `;
        uploadList.appendChild(item);
    });
    
    // Store files for upload
    window.selectedFiles = files;
}

async function uploadFile(button, filename) {
    const file = Array.from(window.selectedFiles).find(f => f.name === filename);
    if (!file) return;
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('path', currentPath);
    
    button.textContent = 'กำลังอัพโหลด...';
    button.disabled = true;
    
    try {
        const response = await fetch('/api/files/upload', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('authToken')}`
            },
            body: formData
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            button.textContent = 'สำเร็จ ✓';
            button.className = 'btn btn-small btn-secondary';
            FileServerUtils.showMessage(`อัพโหลด ${filename} สำเร็จ`, 'success');
            
            // Refresh file list
            setTimeout(() => {
                loadFiles(currentPath);
                closeUploadModal();
            }, 1000);
        } else {
            button.textContent = 'ล้มเหลว ✗';
            button.className = 'btn btn-small btn-danger';
            FileServerUtils.showMessage(data.message || 'อัพโหลดล้มเหลว', 'error');
        }
    } catch (error) {
        console.error('Upload error:', error);
        button.textContent = 'ล้มเหลว ✗';
        button.className = 'btn btn-small btn-danger';
        FileServerUtils.showMessage('เกิดข้อผิดพลาดในการอัพโหลด', 'error');
    }
}

// New folder functions
function openNewFolderModal() {
    document.getElementById('newFolderModal').style.display = 'flex';
    document.getElementById('folderName').focus();
}

function closeNewFolderModal() {
    document.getElementById('newFolderModal').style.display = 'none';
    document.getElementById('folderName').value = '';
}

async function createNewFolder(e) {
    e.preventDefault();
    
    const folderName = document.getElementById('folderName').value.trim();
    if (!folderName) return;
    
    try {
        const response = await FileServerUtils.apiRequest('/api/files/mkdir', {
            method: 'POST',
            body: JSON.stringify({
                path: joinPath(currentPath, folderName)
            })
        });
        
        if (!response) return;
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            FileServerUtils.showMessage(`สร้างโฟลเดอร์ ${folderName} สำเร็จ`, 'success');
            closeNewFolderModal();
            loadFiles(currentPath);
        } else {
            FileServerUtils.showMessage(data.message || 'ไม่สามารถสร้างโฟลเดอร์ได้', 'error');
        }
    } catch (error) {
        console.error('Create folder error:', error);
        FileServerUtils.showMessage('เกิดข้อผิดพลาดในการสร้างโฟลเดอร์', 'error');
    }
}

// File operations
async function downloadFile(file) {
    const filePath = joinPath(currentPath, file.name);
    const downloadUrl = `/files${filePath}`;
    
    try {
        const response = await fetch(downloadUrl, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('authToken')}`
            }
        });
        
        if (response.ok) {
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = file.name;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            
            FileServerUtils.showMessage(`ดาวน์โหลด ${file.name} สำเร็จ`, 'success');
        } else {
            FileServerUtils.showMessage('ไม่สามารถดาวน์โหลดไฟล์ได้', 'error');
        }
    } catch (error) {
        console.error('Download error:', error);
        FileServerUtils.showMessage('เกิดข้อผิดพลาดในการดาวน์โหลด', 'error');
    }
}

async function deleteFile(file) {
    if (!confirm(`คุณต้องการลบ "${file.name}" หรือไม่?`)) {
        return;
    }
    
    const filePath = joinPath(currentPath, file.name);
    
    try {
        const response = await FileServerUtils.apiRequest(`/api/files${filePath}`, {
            method: 'DELETE'
        });
        
        if (!response) return;
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            FileServerUtils.showMessage(`ลบ ${file.name} สำเร็จ`, 'success');
            loadFiles(currentPath);
        } else {
            FileServerUtils.showMessage(data.message || 'ไม่สามารถลบไฟล์ได้', 'error');
        }
    } catch (error) {
        console.error('Delete error:', error);
        FileServerUtils.showMessage('เกิดข้อผิดพลาดในการลบไฟล์', 'error');
    }
}

async function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    if (!query) return;
    
    try {
        const response = await FileServerUtils.apiRequest(`/api/files/search?q=${encodeURIComponent(query)}&path=${encodeURIComponent(currentPath)}`);
        if (!response) return;
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            displayFiles(data.files || []);
            FileServerUtils.showMessage(`พบ ${data.files.length} ไฟล์`, 'info');
        } else {
            FileServerUtils.showMessage(data.message || 'ไม่พบไฟล์ที่ค้นหา', 'error');
        }
    } catch (error) {
        console.error('Search error:', error);
        FileServerUtils.showMessage('เกิดข้อผิดพลาดในการค้นหา', 'error');
    }
}

// Context menu functions
function showContextMenu(e) {
    const contextMenu = document.getElementById('contextMenu');
    const fileItem = e.target.closest('.file-item');
    
    if (fileItem) {
        selectedFile = {
            name: fileItem.querySelector('.file-name').textContent,
            isDirectory: fileItem.dataset.isDirectory === 'true'
        };
        
        contextMenu.style.display = 'block';
        contextMenu.style.left = e.pageX + 'px';
        contextMenu.style.top = e.pageY + 'px';
    }
}

function hideContextMenu() {
    document.getElementById('contextMenu').style.display = 'none';
}

// Utility functions
function joinPath(...parts) {
    return parts
        .join('/')
        .replace(/\/+/g, '/')
        .replace(/\/$/, '') || '/';
}

function getParentPath(path) {
    const parts = path.split('/').filter(part => part);
    parts.pop();
    return '/' + parts.join('/');
}

// Handle browser back/forward
window.addEventListener('popstate', function(e) {
    if (e.state && e.state.path) {
        loadFiles(e.state.path);
    }
});