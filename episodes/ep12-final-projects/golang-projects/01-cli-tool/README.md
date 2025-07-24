# CLI Tool - เครื่องมือ Command Line ที่ใช้งานได้จริง

## 📖 ภาพรวมโปรเจกต์

สร้างเครื่องมือ command line ที่มีประโยชน์และใช้งานได้จริง ชื่อ "FileManager" ที่สามารถจัดการไฟล์, ค้นหาข้อมูล, และแสดงสถิติต่างๆ

## 🎯 ฟีเจอร์หลัก

- **File Operations**: สร้าง, ลบ, คัดลอก, ย้ายไฟล์
- **Directory Management**: สร้างและจัดการโฟลเดอร์
- **Search Functions**: ค้นหาไฟล์ตามชื่อหรือนามสกุล
- **Statistics**: แสดงสถิติไฟล์และโฟลเดอร์
- **File Info**: แสดงข้อมูลรายละเอียดของไฟล์

## 🚀 การใช้งาน

```bash
# แสดงความช่วยเหลือ
./filemanager help

# แสดงรายการไฟล์
./filemanager list [directory]

# ค้นหาไฟล์
./filemanager search --name "*.txt" --dir /path/to/search

# แสดงสถิติ
./filemanager stats [directory]

# สร้างไฟล์
./filemanager create --file "example.txt" --content "Hello World"

# คัดลอกไฟล์
./filemanager copy --src "file1.txt" --dst "file2.txt"

# ลบไฟล์
./filemanager delete --file "unwanted.txt"

# แสดงข้อมูลไฟล์
./filemanager info --file "document.pdf"
```

## 📁 โครงสร้างโปรเจกต์

```
01-cli-tool/
├── main.go              # Entry point
├── cmd/                 # Command definitions
│   ├── root.go         # Root command
│   ├── list.go         # List command
│   ├── search.go       # Search command
│   ├── stats.go        # Statistics command
│   ├── create.go       # Create command
│   ├── copy.go         # Copy command
│   ├── delete.go       # Delete command
│   └── info.go         # Info command
├── internal/           # Internal packages
│   ├── fileops/        # File operations
│   │   ├── operations.go
│   │   └── utils.go
│   └── stats/          # Statistics
│       └── calculator.go
├── go.mod              # Go module
├── go.sum              # Dependencies
└── README.md           # Documentation
```

## 🛠️ การติดตั้งและรัน

### 1. สร้างโปรเจกต์
```bash
# สร้าง directory
mkdir filemanager-cli
cd filemanager-cli

# Initialize Go module
go mod init filemanager

# สร้างไฟล์ตามโครงสร้าง
```

### 2. ติดตั้ง Dependencies
```bash
# ติดตั้ง Cobra สำหรับ CLI
go get github.com/spf13/cobra@latest

# ติดตั้ง color output
go get github.com/fatih/color@latest

# Update dependencies
go mod tidy
```

### 3. Build และ Run
```bash
# Build executable
go build -o filemanager

# Run with arguments
./filemanager list
./filemanager help
```

## 💻 การพัฒนาทีละขั้น

### ขั้นที่ 1: สร้าง Basic Structure
1. สร้าง main.go และ root command
2. ทดสอบการรัน `./filemanager help`

### ขั้นที่ 2: Implement List Command
1. สร้าง list.go
2. แสดงรายการไฟล์ในโฟลเดอร์

### ขั้นที่ 3: Add File Operations
1. สร้าง create, copy, delete commands
2. ทดสอบการสร้าง, คัดลอก, และลบไฟล์

### ขั้นที่ 4: Search Functionality
1. สร้าง search command
2. ค้นหาไฟล์ตามเงื่อนไขต่างๆ

### ขั้นที่ 5: Statistics และ Info
1. สร้าง stats และ info commands
2. แสดงข้อมูลสถิติและรายละเอียด

## 🎨 ฟีเจอร์เพิ่มเติม (Optional)

- **Colored Output**: ใช้สีในการแสดงผล
- **Progress Bars**: แสดง progress สำหรับการคัดลอกไฟล์ใหญ่
- **Configuration File**: บันทึกการตั้งค่า
- **Logging**: บันทึก log การทำงาน
- **Interactive Mode**: โหมดโต้ตอบ

## 📚 แนวคิดที่จะได้เรียนรู้

### 1. Command Line Interface
- การใช้ Cobra framework
- การจัดการ flags และ arguments
- การสร้าง subcommands

### 2. File System Operations
- การอ่านและเขียนไฟล์
- การจัดการ directories
- File permissions และ metadata

### 3. Error Handling
- Go error patterns
- Custom error messages
- Graceful error handling

### 4. Package Organization
- การแบ่ง code เป็น packages
- Internal packages
- Code reusability

## 🧪 การทดสอบ

### Manual Testing
```bash
# ทดสอบ list command
./filemanager list

# ทดสอบ create file
./filemanager create --file "test.txt" --content "Hello Go!"

# ทดสอบ search
./filemanager search --name "*.txt"

# ทดสอบ stats
./filemanager stats .
```

### Unit Testing
```bash
# รัน tests
go test ./...

# รัน tests พร้อม coverage
go test -cover ./...
```

## 🚀 การ Deploy

### Build สำหรับ OS ต่างๆ
```bash
# Windows
GOOS=windows GOARCH=amd64 go build -o filemanager.exe

# macOS
GOOS=darwin GOARCH=amd64 go build -o filemanager-mac

# Linux
GOOS=linux GOARCH=amd64 go build -o filemanager-linux
```

### การติดตั้งใน System
```bash
# Copy to PATH
sudo cp filemanager /usr/local/bin/

# หรือเพิ่ม alias
echo 'alias fm="./filemanager"' >> ~/.bashrc
```

## 💡 เทคนิคการเรียนรู้

1. **เริ่มจาก Simple Command** - ทำ help และ list ก่อน
2. **ทดสอบทุกฟีเจอร์** - ลองใช้งานจริงทุกคำสั่ง
3. **อ่าน Error Messages** - เข้าใจข้อผิดพลาดและวิธีแก้
4. **ศึกษา Cobra Documentation** - เรียนรู้ advanced features
5. **ปรับปรุงอย่างต่อเนื่อง** - เพิ่มฟีเจอร์ใหม่ๆ

## 🌟 การพัฒนาต่อ

หลังจากเสร็จสิ้นโปรเจกต์นี้ คุณสามารถ:

- เพิ่ม GUI ด้วย Fyne หรือ Wails
- สร้าง web interface
- เพิ่ม database สำหรับ indexing
- สร้าง plugin system
- เชื่อมต่อกับ cloud storage

---

**เริ่มต้นได้เลย!** ลองสร้างไฟล์ main.go และเริ่มต้นการเขียน CLI tool แรกของคุณ