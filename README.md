# 🚀 หลักสูตรการเรียนเขียนโค้ดพื้นฐานสำหรับมือใหม่

เว็บไซต์เรียนเขียนโค้ดสำหรับผู้เริ่มต้นจากศูนย์ ครอบคลุม **JavaScript**, **Python** และ **Golang** ออกแบบให้เบา เร็ว ใช้งานง่าย และทำงานแบบออฟไลน์ได้ทันทีโดยไม่ต้องพึ่ง Framework หรือ CDN ภายนอก

🌐 **ออนไลน์:** https://zxd44.github.io/beginner-coding-curriculum/

---

## ✨ จุดเด่น

- **เบาและเร็ว** — ใช้ HTML + CSS + Vanilla JS ล้วน โหลดทันที
- **12 บทเรียน (3 Phase)** — ไล่จากพื้นฐานจนถึงโปรเจคจบหลักสูตร
- **3 ภาษาหลัก** — เปรียบเทียบแนวคิดเดียวกันใน JavaScript, Python และ Golang
- **บันทึกความคืบหน้าอัตโนมัติ** — เก็บสถานะแต่ละบทใน `localStorage` ของเบราว์เซอร์

---

## 🚀 วิธีใช้งาน

### 1. เปิดด้วยเว็บเซิร์ฟเวอร์ (แนะนำ)

```bash
# Windows
start-server.bat

# macOS / Linux
./start-server.sh

# หรือใช้ Python / Node.js โดยตรง
python -m http.server 8000
npx http-server -p 8000
```

จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:8000`

### 2. เปิดไฟล์ตรงๆ

สามารถดับเบิลคลิกเปิดไฟล์ `index.html` ในเบราว์เซอร์ได้ทันที

---

## 📚 เนื้อหาทั้ง 12 บทเรียน

| Phase | Episode | หัวข้อ |
| :--- | :--- | :--- |
| **Phase 1: พื้นฐาน** | Ep 01 | Introduction to Programming — แนะนำการเขียนโปรแกรม |
| | Ep 02 | Setting Up Environment — ติดตั้งเครื่องมือ |
| | Ep 03 | Basic Programming Concepts — แนวคิดพื้นฐาน |
| | Ep 04 | Variables & Data Types — ตัวแปรและชนิดข้อมูล |
| **Phase 2: โครงสร้าง** | Ep 05 | Operators & Expressions — ตัวดำเนินการ |
| | Ep 06 | Control Structures — เงื่อนไขและการวนซ้ำ |
| | Ep 07 | Functions & Methods — ฟังก์ชันและเมธอด |
| | Ep 08 | Data Structures — โครงสร้างข้อมูล |
| **Phase 3: ขั้นสูง** | Ep 09 | Error Handling — จัดการข้อผิดพลาด |
| | Ep 10 | File Operations — การทำงานกับไฟล์ |
| | Ep 11 | AI Vibe Coding — การเขียนโค้ดยุค AI |
| | Ep 12 | Final Projects — โปรเจคจบหลักสูตร |

---

## 📁 โครงสร้างโปรเจกต์

```text
beginner-coding-curriculum/
├── index.html              # หน้าหลักและตัวติดตามความคืบหน้า
├── css/
│   └── style.css           # สไตล์ชีตหลักของทั้งเว็บไซต์
├── js/
│   └── ep.js               # สคริปต์กลางสำหรับแท็บ แบบฝึกหัด และปุ่มคัดลอก
├── episodes/               # บทเรียน Ep 01 - Ep 12 (HTML + ทฤษฎี Markdown)
├── exercises/              # โจทย์ฝึกหัดแยกตามภาษา (javascript, python, golang)
├── languages/              # ตัวอย่างโค้ดและโครงสร้างแยกตามภาษา
├── resources/              # คำศัพท์เทคนิค 36 คำ (Glossary) และ Cheat Sheets
├── docs/                   # คู่มือการใช้งานและคำถามที่พบบ่อย
├── verify.mjs              # สคริปต์ตรวจสอบลิงก์และโครงสร้าง (npm test)
├── start-server.bat        # สคริปต์รันเซิร์ฟเวอร์ (Windows)
└── start-server.sh         # สคริปต์รันเซิร์ฟเวอร์ (macOS/Linux)
```

---

## 📖 เอกสารเพิ่มเติม

- [สารบัญเอกสารทั้งหมด](docs/README.md)
- [คู่มือการติดตั้งและเปิดใช้งาน](docs/installation-guide.md)
- [คู่มือผู้เรียน](docs/user-guide.md)
- [คำถามที่พบบ่อย (FAQ)](docs/faq.md)
- [การแก้ปัญหาเบื้องต้น](docs/troubleshooting.md)

---

จัดทำโดย **ZirconX** · สัญญาอนุญาต [MIT](package.json)
