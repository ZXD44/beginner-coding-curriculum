# Concurrent Downloader - โปรแกรมดาวน์โหลดไฟล์แบบ Concurrent

## ภาพรวมโปรเจกต์

Concurrent Downloader เป็นเครื่องมือ CLI ที่ใช้ดาวน์โหลดไฟล์หลายไฟล์พร้อมกันด้วย Goroutines ของ Golang พร้อมฟีเจอร์ progress tracking, resume capability, error handling และ retry mechanism

## ฟีเจอร์หลัก

- **Concurrent Downloads**: ดาวน์โหลดหลายไฟล์พร้อมกัน
- **Progress Tracking**: แสดงความคืบหน้าแบบ real-time
- **Resume Capability**: สามารถดาวน์โหลดต่อจากจุดที่หยุดได้
- **Retry Mechanism**: ลองใหม่อัตโนมัติเมื่อเกิดข้อผิดพลาด
- **Configuration**: ตั้งค่าต่างๆ ผ่านไฟล์ config
- **Logging**: บันทึก log ของการทำงาน

## โครงสร้างโปรเจกต์

```
04-concurrent-downloader/
├── main.go                 # Entry point
├── config/
│   ├── config.go          # Configuration management
│   └── config.yaml        # Default configuration
├── downloader/
│   ├── downloader.go      # Core download logic
│   ├── progress.go        # Progress tracking
│   └── resume.go          # Resume functionality
├── utils/
│   ├── logger.go          # Logging utilities
│   ├── validator.go       # URL validation
│   └── fileutils.go       # File utilities
├── models/
│   └── download.go        # Download models
├── cli/
│   └── commands.go        # CLI commands
├── go.mod
├── go.sum
└── README.md
```

## การติดตั้งและใช้งาน

### 1. ติดตั้ง Dependencies

```bash
go mod init concurrent-downloader
go mod tidy
```

### 2. การใช้งานพื้นฐาน

```bash
# ดาวน์โหลดไฟล์เดียว
go run main.go download -u "https://example.com/file.zip"

# ดาวน์โหลดหลายไฟล์
go run main.go download -u "https://example.com/file1.zip,https://example.com/file2.zip"

# ดาวน์โหลดจากไฟล์ URL list
go run main.go download -f urls.txt

# ตั้งค่า concurrent workers
go run main.go download -u "https://example.com/file.zip" -w 5

# ตั้งค่า output directory
go run main.go download -u "https://example.com/file.zip" -o ./downloads
```

### 3. Configuration

สร้างไฟล์ `config.yaml`:

```yaml
downloader:
  max_workers: 3
  timeout: 30s
  retry_count: 3
  retry_delay: 5s
  output_dir: "./downloads"
  resume_enabled: true
  
logging:
  level: "info"
  file: "downloader.log"
  
progress:
  update_interval: 1s
  show_speed: true
```

## ตัวอย่างการใช้งาน

### ดาวน์โหลดไฟล์เดียว
```bash
go run main.go download -u "https://releases.ubuntu.com/20.04/ubuntu-20.04.6-desktop-amd64.iso"
```

### ดาวน์โหลดหลายไฟล์พร้อมกัน
```bash
go run main.go download -u "https://example.com/file1.zip,https://example.com/file2.zip,https://example.com/file3.zip" -w 3
```

### ดาวน์โหลดจากไฟล์ URL list
สร้างไฟล์ `urls.txt`:
```
https://example.com/file1.zip
https://example.com/file2.zip
https://example.com/file3.zip
```

จากนั้นรัน:
```bash
go run main.go download -f urls.txt
```

## การทำงานของ Goroutines

โปรแกรมใช้ worker pool pattern:
- สร้าง channel สำหรับ download jobs
- สร้าง goroutines ตามจำนวน workers ที่กำหนด
- แต่ละ worker จะรับ job จาก channel และดาวน์โหลด
- ใช้ WaitGroup เพื่อรอให้ทุก goroutine เสร็จสิ้น

## Resume Capability

- เก็บข้อมูล partial downloads ในไฟล์ `.resume`
- ตรวจสอบ Content-Length และ Accept-Ranges headers
- ใช้ HTTP Range requests เพื่อดาวน์โหลดต่อ

## Error Handling และ Retry

- Retry อัตโนมัติเมื่อเกิด network errors
- Exponential backoff สำหรับ retry delay
- Log ข้อผิดพลาดทั้งหมด
- Skip ไฟล์ที่ดาวน์โหลดไม่ได้หลังจาก retry หมด

## การเรียนรู้จากโปรเจกต์นี้

1. **Goroutines และ Channels**: การใช้งาน concurrent programming
2. **HTTP Client**: การทำงานกับ HTTP requests และ responses
3. **File I/O**: การอ่านเขียนไฟล์อย่างมีประสิทธิภาพ
4. **CLI Development**: การสร้าง command-line tools
5. **Error Handling**: การจัดการข้อผิดพลาดอย่างเหมาะสม
6. **Configuration Management**: การจัดการ config files
7. **Logging**: การบันทึก log ที่มีประโยชน์

## การพัฒนาต่อ

- เพิ่ม GUI interface
- รองรับ FTP และ protocols อื่นๆ
- เพิ่ม bandwidth limiting
- เพิ่ม checksum verification
- สร้าง web interface สำหรับจัดการ downloads