# File Server - เซิร์ฟเวอร์ไฟล์ที่มีประสิทธิภาพ

## 📖 ภาพรวมโปรเจกต์

สร้าง HTTP File Server ที่มีประสิทธิภาพด้วย Go สำหรับการจัดการไฟล์ รองรับการอัพโหลด ดาวน์โหลด และจัดการไฟล์ผ่านเว็บ interface พร้อมระบบ authentication และ authorization

## 🎯 ฟีเจอร์หลัก

- **Static File Serving**: Serve static files ด้วยประสิทธิภาพสูง
- **File Upload**: อัพโหลดไฟล์ผ่าน web interface และ API
- **File Download**: ดาวน์โหลดไฟล์พร้อม resume capability
- **Directory Browsing**: เรียกดูโครงสร้างไฟล์และโฟลเดอร์
- **Authentication**: ระบบ login สำหรับการเข้าถึง
- **File Management**: สร้าง, ลบ, เปลี่ยนชื่อไฟล์และโฟลเดอร์
- **File Information**: แสดงข้อมูลไฟล์ เช่น ขนาด, วันที่แก้ไข
- **Search**: ค้นหาไฟล์ในระบบ

## 🚀 API Endpoints

### Authentication
```
POST   /api/auth/login      # เข้าสู่ระบบ
POST   /api/auth/logout     # ออกจากระบบ
GET    /api/auth/status     # ตรวจสอบสถานะการ login
```

### File Operations
```
GET    /api/files           # ดูรายการไฟล์
GET    /api/files/*path     # ดูไฟล์/โฟลเดอร์ตาม path
POST   /api/files/upload    # อัพโหลดไฟล์
POST   /api/files/mkdir     # สร้างโฟลเดอร์
DELETE /api/files/*path     # ลบไฟล์/โฟลเดอร์
PUT    /api/files/rename    # เปลี่ยนชื่อไฟล์/โฟลเดอร์
GET    /api/files/info/*path # ดูข้อมูลไฟล์
GET    /api/files/search    # ค้นหาไฟล์
```

### File Serving
```
GET    /files/*path         # ดาวน์โหลดไฟล์
GET    /browse/*path        # เรียกดูโฟลเดอร์ผ่าน web
```

## 📁 โครงสร้างโปรเจกต์

```
03-file-server/
├── main.go                 # Entry point
├── config/                 # Configuration
│   └── config.go
├── handlers/               # HTTP handlers
│   ├── auth.go
│   ├── files.go
│   └── web.go
├── middleware/             # Middleware functions
│   ├── auth.go
│   ├── cors.go
│   └── logger.go
├── models/                 # Data models
│   ├── user.go
│   ├── file.go
│   └── response.go
├── services/               # Business logic
│   ├── auth.go
│   └── filemanager.go
├── utils/                  # Utility functions
│   ├── hash.go
│   ├── path.go
│   └── validator.go
├── web/                    # Web interface
│   ├── static/
│   │   ├── css/
│   │   ├── js/
│   │   └── images/
│   └── templates/
│       ├── index.html
│       ├── login.html
│       └── browse.html
├── uploads/                # Upload directory
├── go.mod                  # Go module
├── go.sum                  # Dependencies
├── .env.example            # Environment variables example
└── README.md               # Documentation
```

## 🛠️ การติดตั้งและรัน

### 1. สร้างโปรเจกต์
```bash
# สร้าง directory
mkdir file-server
cd file-server

# Initialize Go module
go mod init file-server
```

### 2. ติดตั้ง Dependencies
```bash
# HTTP framework
go get github.com/gin-gonic/gin

# File upload
go get github.com/gin-contrib/multitemplate

# CORS
go get github.com/gin-contrib/cors

# Environment variables
go get github.com/joho/godotenv

# Password hashing
go get golang.org/x/crypto/bcrypt

# File utilities
go get github.com/gabriel-vasile/mimetype

# Update dependencies
go mod tidy
```

### 3. สร้างไฟล์ Environment
```bash
# สร้าง .env file
cp .env.example .env

# แก้ไขค่าต่างๆ ใน .env
```

### 4. รันเซิร์ฟเวอร์
```bash
# Development mode
go run main.go

# Build และ run
go build -o file-server
./file-server
```

## 💻 ตัวอย่างการใช้งาน

### 1. เข้าสู่ระบบ
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

### 2. อัพโหลดไฟล์
```bash
curl -X POST http://localhost:8080/api/files/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@example.txt" \
  -F "path=/documents/"
```

### 3. ดูรายการไฟล์
```bash
curl -X GET http://localhost:8080/api/files \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 4. ดาวน์โหลดไฟล์
```bash
curl -X GET http://localhost:8080/files/documents/example.txt \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -o downloaded_file.txt
```

### 5. สร้างโฟลเดอร์
```bash
curl -X POST http://localhost:8080/api/files/mkdir \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"path": "/new-folder"}'
```

## 📚 แนวคิดที่จะได้เรียนรู้

### 1. HTTP File Serving
- Static file serving ด้วย Go
- Content-Type detection
- Range requests สำหรับ resume downloads
- File streaming สำหรับไฟล์ขนาดใหญ่

### 2. File System Operations
- File และ directory operations
- Path manipulation และ validation
- File permissions และ security
- File metadata handling

### 3. Web Interface
- HTML templates ด้วย Go
- JavaScript สำหรับ file operations
- Drag & drop file upload
- Progress bars และ UI feedback

### 4. Security
- Path traversal prevention
- File type validation
- Access control และ permissions
- CSRF protection

### 5. Performance Optimization
- File caching strategies
- Concurrent file operations
- Memory-efficient file streaming
- Connection pooling

## 🧪 การทดสอบ

### Manual Testing
```bash
# Health check
curl http://localhost:8080/health

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Upload file
curl -X POST http://localhost:8080/api/files/upload \
  -H "Authorization: Bearer TOKEN" \
  -F "file=@test.txt"

# List files
curl -X GET http://localhost:8080/api/files \
  -H "Authorization: Bearer TOKEN"
```

### Web Interface Testing
1. เปิด http://localhost:8080
2. Login ด้วย admin/admin123
3. ทดสอบ upload files
4. ทดสอบ browse directories
5. ทดสอบ download files

### Load Testing
```bash
# ใช้ ab (Apache Bench) สำหรับ load testing
ab -n 1000 -c 10 http://localhost:8080/files/test.txt
```

## 🔧 Configuration

### Environment Variables (.env)
```env
# Server
PORT=8080
HOST=localhost

# File Storage
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=100MB
ALLOWED_EXTENSIONS=.txt,.pdf,.jpg,.png,.gif,.zip

# Authentication
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
JWT_SECRET=your-secret-key
SESSION_TIMEOUT=3600

# Security
ENABLE_CORS=true
ENABLE_HTTPS=false
CERT_FILE=
KEY_FILE=
```

## 🚀 การ Deploy

### 1. Build สำหรับ Production
```bash
# Build binary
CGO_ENABLED=0 go build -o file-server

# Build สำหรับ different OS
GOOS=linux GOARCH=amd64 go build -o file-server-linux
```

### 2. Docker Deployment
```dockerfile
FROM golang:1.19-alpine AS builder
WORKDIR /app
COPY . .
RUN go build -o file-server

FROM alpine:latest
RUN apk --no-cache add ca-certificates
WORKDIR /root/
COPY --from=builder /app/file-server .
COPY --from=builder /app/web ./web
EXPOSE 8080
CMD ["./file-server"]
```

### 3. Systemd Service
```ini
[Unit]
Description=File Server
After=network.target

[Service]
Type=simple
User=fileserver
WorkingDirectory=/opt/file-server
ExecStart=/opt/file-server/file-server
Restart=always

[Install]
WantedBy=multi-user.target
```

## 💡 ฟีเจอร์เพิ่มเติม (Advanced)

- **File Versioning**: เก็บ version ของไฟล์
- **File Sharing**: สร้าง share links
- **Thumbnail Generation**: สร้าง thumbnails สำหรับรูปภาพ
- **File Compression**: บีบอัดไฟล์อัตโนมัติ
- **Backup System**: สำรองข้อมูลอัตโนมัติ
- **User Management**: ระบบ user หลายคน
- **File Synchronization**: ซิงค์ไฟล์ระหว่าง clients
- **WebDAV Support**: รองรับ WebDAV protocol

## 🌟 การพัฒนาต่อ

หลังจากเสร็จสิ้นโปรเจกต์นี้ คุณสามารถ:

- เพิ่ม database สำหรับ metadata
- สร้าง mobile app สำหรับ file management
- เพิ่ม cloud storage integration
- สร้าง file collaboration features
- เพิ่ม real-time notifications
- สร้าง file analytics และ reporting
- เพิ่ม API rate limiting
- สร้าง admin dashboard

---

**เริ่มต้นได้เลย!** ลองสร้าง File Server แรกของคุณและเรียนรู้ file handling ด้วย Go