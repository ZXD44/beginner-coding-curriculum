# โปรเจกต์ Golang ที่ใช้งานได้จริง

ยินดีต้อนรับสู่โปรเจกต์จบหลักสูตรสำหรับภาษา Golang! ในส่วนนี้คุณจะได้สร้างแอปพลิเคชันจริงที่สามารถนำไปใช้งานได้ทันที

## 📋 รายการโปรเจกต์

### 1. CLI Tool - เครื่องมือ Command Line
**ไฟล์:** `01-cli-tool/`
- **คำอธิบาย:** สร้างเครื่องมือ command line ที่ใช้งานได้จริง
- **ฟีเจอร์:** จัดการไฟล์, ค้นหาข้อมูล, และแสดงสถิติ
- **ระดับความยาก:** ⭐⭐⭐

### 2. REST API Server - เซิร์ฟเวอร์ API
**ไฟล์:** `02-rest-api/`
- **คำอธิบาย:** สร้าง REST API server ด้วย Gin framework
- **ฟีเจอร์:** CRUD operations, middleware, JSON responses
- **ระดับความยาก:** ⭐⭐⭐⭐

### 3. File Server - เซิร์ฟเวอร์ไฟล์
**ไฟล์:** `03-file-server/`
- **คำอธิบาย:** สร้างเซิร์ฟเวอร์ไฟล์ที่มีประสิทธิภาพสูง
- **ฟีเจอร์:** อัพโหลด, ดาวน์โหลด, จัดการไฟล์
- **ระดับความยาก:** ⭐⭐⭐

### 4. Concurrent Downloader - ดาวน์โหลดแบบ Concurrent
**ไฟล์:** `04-concurrent-downloader/`
- **คำอธิบาย:** โปรแกรมดาวน์โหลดไฟล์แบบ concurrent
- **ฟีเจอร์:** goroutines, channels, progress tracking
- **ระดับความยาก:** ⭐⭐⭐⭐⭐

## 🚀 การเริ่มต้น

### ข้อกำหนดเบื้องต้น
- Go 1.19 หรือใหม่กว่า
- Git สำหรับ version control
- Text editor หรือ IDE (แนะนำ VS Code)

### การติดตั้ง Go
```bash
# ตรวจสอบเวอร์ชัน Go
go version

# หากยังไม่มี Go ให้ดาวน์โหลดจาก
# https://golang.org/dl/
```

### การสร้างโปรเจกต์ใหม่
```bash
# สร้าง Go module
go mod init project-name

# ติดตั้ง dependencies
go mod tidy

# รันโปรแกรม
go run main.go

# Build executable
go build -o app-name
```

## 📚 แนวคิดสำคัญที่จะได้เรียนรู้

### 1. Go Modules และ Dependencies
- การจัดการ packages
- การใช้ external libraries
- Version management

### 2. Goroutines และ Concurrency
- การทำงานแบบ concurrent
- Channels สำหรับการสื่อสาร
- Synchronization patterns

### 3. HTTP และ Web Development
- HTTP server และ client
- REST API design
- Middleware patterns

### 4. File Operations
- การอ่านและเขียนไฟล์
- File system operations
- Stream processing

### 5. Error Handling
- Go error patterns
- Custom error types
- Error wrapping

## 🎯 เป้าหมายการเรียนรู้

หลังจากทำโปรเจกต์เหล่านี้เสร็จ คุณจะสามารถ:

✅ สร้าง CLI applications ที่ใช้งานได้จริง
✅ พัฒนา REST API servers
✅ จัดการ concurrent operations
✅ ทำงานกับ file systems
✅ Handle errors อย่างมีประสิทธิภาพ
✅ ใช้ Go modules และ dependencies
✅ Deploy Go applications

## 📖 ลำดับการทำโปรเจกต์

แนะนำให้ทำตามลำดับนี้:

1. **CLI Tool** - เรียนรู้พื้นฐาน Go และ command line
2. **File Server** - เรียนรู้ HTTP และ file operations
3. **REST API** - เรียนรู้ web development และ JSON
4. **Concurrent Downloader** - เรียนรู้ concurrency และ goroutines

## 🔧 เครื่องมือที่แนะนำ

- **VS Code** พร้อม Go extension
- **Postman** สำหรับทดสอบ API
- **curl** สำหรับทดสอบ HTTP requests
- **Git** สำหรับ version control

## 💡 เทคนิคการเรียนรู้

1. **อ่านโค้ดทีละส่วน** - เข้าใจทีละฟังก์ชัน
2. **ทดลองแก้ไข** - ลองเปลี่ยนค่าต่างๆ ดู
3. **เพิ่มฟีเจอร์** - ขยายความสามารถของโปรแกรม
4. **ศึกษา documentation** - อ่าน Go docs และ package docs
5. **ฝึกเขียนเอง** - ลองเขียนโปรแกรมใหม่จากศูนย์

## 🌟 การพัฒนาต่อ

หลังจากเสร็จสิ้นโปรเจกต์เหล่านี้ คุณสามารถศึกษาต่อใน:

- **Database Integration** (PostgreSQL, MongoDB)
- **Microservices Architecture**
- **Docker และ Containerization**
- **Testing และ Benchmarking**
- **Cloud Deployment** (AWS, GCP, Azure)
- **gRPC และ Protocol Buffers**

---

**หมายเหตุ:** โปรเจกต์เหล่านี้ออกแบบมาให้ใช้งานได้จริง คุณสามารถนำไปต่อยอดหรือใช้เป็นส่วนหนึ่งของ portfolio ได้เลย!