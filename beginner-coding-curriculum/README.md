# 🚀 หลักสูตรการเรียนเขียนโค้ดพื้นฐานสำหรับมือใหม่

<div align="center">
  <img src="https://img.shields.io/badge/Version-2.0-blue.svg" alt="Version 2.0">
  <img src="https://img.shields.io/badge/Episodes-12-green.svg" alt="12 Episodes">
  <img src="https://img.shields.io/badge/Languages-3-orange.svg" alt="3 Languages">
  <img src="https://img.shields.io/badge/Author-ZirconX-purple.svg" alt="Author: ZirconX">
</div>

## 📖 ภาพรวม

หลักสูตรการเรียนเขียนโค้ดที่ออกแบบมาเพื่อผู้เริ่มต้นที่มีความรู้ 0% โดยใช้ธีม Modern Gradient ที่สวยงามและใช้งานง่าย

### 🎯 เป้าหมาย
- เรียนรู้ 3 ภาษา: **JavaScript**, **Python**, **Golang**
- สร้างโปรเจกต์จริงที่ใช้งานได้
- เตรียมความพร้อมสำหรับการทำงาน
- เรียนรู้การใช้ AI ช่วยเขียนโค้ด

## 🚀 วิธีเริ่มต้น

### ขั้นตอนที่ 1: เปิด Web Server
```bash
# Windows
start-server.bat

# Linux/Mac
./start-server.sh

# หรือ Manual
python -m http.server 8000
```

### ขั้นตอนที่ 2: เปิดเว็บเบราว์เซอร์
```
http://localhost:8000
```

### ขั้นตอนที่ 3: เริ่มเรียน
- คลิก "เริ่มที่ Episode 1"
- ทำแบบฝึกหัดและข้อสอบ
- ติดตามความคืบหน้า

## 📁 โครงสร้างไฟล์

```
beginner-coding-curriculum/
├── 🌐 Web Files
│   ├── index.html              # หน้าหลัก
│   ├── start-server.bat        # เปิด Server (Windows)
│   └── start-server.sh         # เปิด Server (Linux/Mac)
│
├── 🎨 Styles & Scripts
│   ├── css/
│   │   ├── main.css           # CSS หน้าหลัก (Modern Theme)
│   │   ├── navigation.css     # CSS Navigation
│   │   └── episode.css        # CSS Episode
│   └── js/
│       ├── main.js            # JavaScript หลัก
│       ├── navigation.js      # JavaScript Navigation
│       ├── progress.js        # ระบบติดตามความคืบหน้า
│       ├── user-session.js    # ระบบบันทึกข้อมูลผู้ใช้
│       ├── achievements.js    # ระบบรางวัล
│       └── resources.js       # ระบบทรัพยากรเสริม
│
├── � Epiusodes (12 Episodes)
│   ├── ep01-introduction/     # ✅ พร้อมใช้งาน
│   ├── ep02-setup-environment/
│   ├── ep03-basic-concepts/
│   └── ... (ep04-ep12)
│
├── 📖 Resources
│   ├── cheat-sheets/          # สรุปคำสั่งสำคัญ
│   ├── references/            # เอกสารอ้างอิง
│   └── glossary.md           # คำศัพท์เทคนิค
│
└── 📋 Documentation
    └── docs/                  # เอกสารต่างๆ
```

## 🎨 ธีม Modern Gradient

### สีหลัก
- **พื้นหลัง**: `linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)`
- **การ์ด**: `rgba(255, 255, 255, 0.95)` with `backdrop-filter: blur(10px)`
- **ไฮไลท์**: `linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)`
- **สำเร็จ**: `linear-gradient(135deg, #4CAF50 0%, #45a049 100%)`
- **เตือน**: `linear-gradient(135deg, #ff9800 0%, #f57c00 100%)`

### คุณสมบัติ
- ✅ Responsive Design
- ✅ Glassmorphism Effect
- ✅ Animation และ Transition
- ✅ Progress Circle แบบเรียลไทม์
- ✅ Interactive Elements
- ✅ ระบบบันทึกข้อมูลผู้ใช้
- ✅ ระบบรางวัล (Achievements)

## 📚 Episode ทั้งหมด

### Phase 1: Foundation (พื้นฐาน)
1. **EP01**: Introduction to Programming ✅
2. **EP02**: Setting Up Environment
3. **EP03**: Basic Programming Concepts
4. **EP04**: Variables and Data Types

### Phase 2: Core Concepts (แนวคิดหลัก)
5. **EP05**: Operators and Expressions
6. **EP06**: Control Structures
7. **EP07**: Functions and Methods
8. **EP08**: Data Structures

### Phase 3: Advanced Topics (หัวข้อขั้นสูง)
9. **EP09**: Error Handling
10. **EP10**: File Operations
11. **EP11**: AI-Vibe Coding
12. **EP12**: Final Projects

## 🎯 คุณสมบัติพิเศษ

### ✅ สำหรับมือใหม่
- เนื้อหาละเอียดมาก
- อธิบายทุกบรรทัดโค้ด
- ตัวอย่างที่เข้าใจง่าย
- แบบฝึกหัดเป็นขั้นตอน

### ✅ Interactive Learning
- Quiz และแบบฝึกหัด
- ข้อสอบเขียนโค้ดจริง
- ระบบตรวจคำตอบอัตโนมัติ
- Copy โค้ดได้

### ✅ Progress Tracking
- ติดตามความคืบหน้าแบบ %
- บันทึกอัตโนมัติใน localStorage
- ส่งออกและนำเข้าข้อมูลความคืบหน้า
- แสดงสถิติการเรียน

### ✅ User Session
- บันทึกเวลาเรียน
- ติดตาม Streak การเรียน
- บันทึกการเข้าชมล่าสุด
- ระบบ Achievements

## 🛠️ เทคโนโลยีที่ใช้

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Theme**: Modern Gradient with Glassmorphism
- **Icons**: Font Awesome + Emoji
- **Fonts**: Kanit (Thai-friendly)
- **Storage**: localStorage
- **Server**: Python HTTP Server / Node.js http-server

## 📱 รองรับอุปกรณ์

- ✅ Desktop (Windows, Mac, Linux)
- ✅ Tablet (iPad, Android)
- ✅ Mobile (iOS, Android)
- ✅ All Modern Browsers

## 🎓 หลังเรียนจบ

คุณจะสามารถ:
- ✅ เขียนโค้ดได้ 3 ภาษา
- ✅ สร้างโปรเจกต์จริง
- ✅ ใช้ AI ช่วยเขียนโค้ด
- ✅ มี Portfolio พร้อมหางาน
- ✅ เตรียมตัวสัมภาษณ์งาน

## 🤝 การสนับสนุน

หากมีปัญหาหรือข้อสงสัย:
1. ดูเอกสารใน `docs/`
2. ใช้ Cheat Sheets ใน `resources/`
3. ทบทวนเนื้อหาใน Episodes

## 📄 License

สร้างด้วย ❤️ โดย ZirconX สำหรับผู้ที่ต้องการเริ่มต้นเส้นทาง Developer

---

**🚀 พร้อมเริ่มต้นแล้วใช่ไหม? เปิด `start-server.bat` และไปที่ `http://localhost:8000`**