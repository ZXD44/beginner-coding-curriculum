# การติดตั้งบน Windows

## ภาพรวม

คู่มือนี้จะพาคุณติดตั้งเครื่องมือทั้งหมดที่จำเป็นสำหรับการเขียนโปรแกรมบน Windows ทีละขั้นตอน

## ขั้นตอนที่ 1: ติดตั้ง Visual Studio Code

### 1.1 ดาวน์โหลด VS Code
1. ไปที่ https://code.visualstudio.com/
2. คลิก "Download for Windows"
3. รอให้ไฟล์ดาวน์โหลดเสร็จ (ประมาณ 80MB)

### 1.2 ติดตั้ง VS Code
1. เปิดไฟล์ที่ดาวน์โหลดมา (VSCodeUserSetup-x64-x.x.x.exe)
2. คลิก "Next" ตลอด (ใช้การตั้งค่าเริ่มต้น)
3. ✅ เลือก "Add to PATH" (สำคัญ!)
4. ✅ เลือก "Create a desktop icon"
5. คลิก "Install" และรอให้เสร็จ

## ขั้นตอนที่ 2: ติดตั้ง Node.js (สำหรับ JavaScript)

### 2.1 ดาวน์โหลด Node.js
1. ไปที่ https://nodejs.org/
2. คลิก "Download" ปุ่มสีเขียว (LTS version)
3. รอให้ไฟล์ดาวน์โหลดเสร็จ (ประมาณ 50MB)

### 2.2 ติดตั้ง Node.js
1. เปิดไฟล์ที่ดาวน์โหลดมา (node-vxx.x.x-x64.msi)
2. คลิก "Next" ตลอด
3. ✅ เลือก "Add to PATH" (ควรเลือกอยู่แล้ว)
4. คลิก "Install" และรอให้เสร็จ

### 2.3 ทดสอบการติดตั้ง Node.js
1. เปิด Command Prompt (กด Win + R, พิมพ์ "cmd", Enter)
2. พิมพ์คำสั่งนี้:
```cmd
node --version
```
3. ควรแสดงเลขเวอร์ชัน เช่น `v18.17.0`

4. ทดสอบ npm:
```cmd
npm --version
```
5. ควรแสดงเลขเวอร์ชัน เช่น `9.6.7`

## ขั้นตอนที่ 3: ติดตั้ง Python

### 3.1 ดาวน์โหลด Python
1. ไปที่ https://www.python.org/downloads/
2. คลิก "Download Python 3.x.x" (เวอร์ชันล่าสุด)
3. รอให้ไฟล์ดาวน์โหลดเสร็จ (ประมาณ 30MB)

### 3.2 ติดตั้ง Python
1. เปิดไฟล์ที่ดาวน์โหลดมา (python-3.x.x-amd64.exe)
2. ⚠️ **สำคัญ**: เลือก "Add Python to PATH" ก่อนคลิก Install
3. คลิก "Install Now"
4. รอให้การติดตั้งเสร็จ

### 3.3 ทดสอบการติดตั้ง Python
1. เปิด Command Prompt ใหม่
2. พิมพ์คำสั่งนี้:
```cmd
python --version
```
3. ควรแสดงเลขเวอร์ชัน เช่น `Python 3.11.4`

4. ทดสอบ pip:
```cmd
pip --version
```
5. ควรแสดงเลขเวอร์ชัน เช่น `pip 23.1.2`

## ขั้นตอนที่ 4: ติดตั้ง Golang

### 4.1 ดาวน์โหลด Go
1. ไปที่ https://golang.org/dl/
2. คลิกไฟล์สำหรับ Windows (go1.x.x.windows-amd64.msi)
3. รอให้ไฟล์ดาวน์โหลดเสร็จ (ประมาณ 130MB)

### 4.2 ติดตั้ง Go
1. เปิดไฟล์ที่ดาวน์โหลดมา (go1.x.x.windows-amd64.msi)
2. คลิก "Next" ตลอด (ใช้การตั้งค่าเริ่มต้น)
3. Go จะถูกติดตั้งที่ `C:\Program Files\Go`
4. PATH จะถูกตั้งค่าอัตโนมัติ

### 4.3 ทดสอบการติดตั้ง Go
1. เปิด Command Prompt ใหม่
2. พิมพ์คำสั่งนี้:
```cmd
go version
```
3. ควรแสดงเลขเวอร์ชัน เช่น `go version go1.20.5 windows/amd64`

## ขั้นตอนที่ 5: ติดตั้ง Extensions สำหรับ VS Code

### 5.1 เปิด VS Code
1. เปิด Visual Studio Code
2. คลิกไอคอน Extensions ทางซ้าย (หรือกด Ctrl+Shift+X)

### 5.2 ติดตั้ง Extensions สำหรับ JavaScript
ค้นหาและติดตั้ง Extensions เหล่านี้:

1. **JavaScript (ES6) code snippets**
   - ผู้พัฒนา: charalampos karypidis
   - ให้ code snippets สำหรับ JavaScript

2. **Prettier - Code formatter**
   - ผู้พัฒนา: Prettier
   - จัดรูปแบบโค้ดอัตโนมัติ

3. **Live Server**
   - ผู้พัฒนา: Ritwick Dey
   - รันเว็บไซต์ในเครื่อง

### 5.3 ติดตั้ง Extensions สำหรับ Python
1. **Python**
   - ผู้พัฒนา: Microsoft
   - Extension หลักสำหรับ Python

2. **Python Docstring Generator**
   - ผู้พัฒนา: Nils Werner
   - สร้าง docstring อัตโนมัติ

### 5.4 ติดตั้ง Extensions สำหรับ Go
1. **Go**
   - ผู้พัฒนา: Google
   - Extension หลักสำหรับ Go

## ขั้นตอนที่ 6: การตั้งค่าเพิ่มเติม

### 6.1 ตั้งค่า Git (ถ้ายังไม่มี)
1. ดาวน์โหลดจาก https://git-scm.com/download/win
2. ติดตั้งด้วยการตั้งค่าเริ่มต้น
3. ทดสอบ:
```cmd
git --version
```

### 6.2 สร้างโฟลเดอร์สำหรับโปรเจกต์
1. สร้างโฟลเดอร์ `C:\coding-projects`
2. หรือที่ Desktop สร้างโฟลเดอร์ `coding-projects`

## การทดสอบการติดตั้งทั้งหมด

### ทดสอบ JavaScript
1. เปิด VS Code
2. สร้างไฟล์ใหม่ชื่อ `test.js`
3. พิมพ์โค้ดนี้:
```javascript
console.log("สวัสดี JavaScript!");
console.log("Node.js version:", process.version);
```
4. เปิด Terminal ใน VS Code (Ctrl + `)
5. รันคำสั่ง:
```cmd
node test.js
```

### ทดสอบ Python
1. สร้างไฟล์ใหม่ชื่อ `test.py`
2. พิมพ์โค้ดนี้:
```python
import sys
print("สวัสดี Python!")
print("Python version:", sys.version)
```
3. รันคำสั่ง:
```cmd
python test.py
```

### ทดสอบ Go
1. สร้างไฟล์ใหม่ชื่อ `test.go`
2. พิมพ์โค้ดนี้:
```go
package main

import (
    "fmt"
    "runtime"
)

func main() {
    fmt.Println("สวัสดี Golang!")
    fmt.Println("Go version:", runtime.Version())
}
```
3. รันคำสั่ง:
```cmd
go run test.go
```

## การแก้ไขปัญหาที่พบบ่อย

### ปัญหา: คำสั่งไม่รู้จัก (command not found)
**สาเหตุ**: PATH ไม่ถูกตั้งค่า

**วิธีแก้**:
1. เปิด System Properties (กด Win + Pause)
2. คลิก "Advanced system settings"
3. คลิก "Environment Variables"
4. เพิ่ม path ของโปรแกรมใน PATH variable

### ปัญหา: Python ไม่ทำงาน
**วิธีแก้**:
1. ลองใช้ `python3` แทน `python`
2. หรือ `py` แทน `python`

### ปัญหา: VS Code ไม่เจอ Python
**วิธีแก้**:
1. เปิด VS Code
2. กด Ctrl+Shift+P
3. พิมพ์ "Python: Select Interpreter"
4. เลือก Python interpreter ที่ติดตั้ง

## เคล็ดลับการใช้งาน

### Keyboard Shortcuts ที่ควรรู้
- `Ctrl + `` `: เปิด/ปิด Terminal
- `Ctrl + Shift + P`: Command Palette
- `Ctrl + /`: Comment/Uncomment
- `Alt + Shift + F`: Format โค้ด

### การตั้งค่า VS Code
1. ไปที่ File > Preferences > Settings
2. ค้นหา "format on save" และเปิดใช้งาน
3. ค้นหา "auto save" และตั้งเป็น "afterDelay"

## สรุป

หลังจากทำตามขั้นตอนทั้งหมดแล้ว คุณควรมี:

✅ Visual Studio Code พร้อม Extensions  
✅ Node.js และ npm สำหรับ JavaScript  
✅ Python และ pip สำหรับ Python  
✅ Go compiler สำหรับ Golang  
✅ Git สำหรับ version control  

คุณพร้อมที่จะเริ่มเขียนโค้ดแล้ว! 🎉

**ขั้นตอนต่อไป**: ไปที่ Episode 3 เพื่อเรียนรู้แนวคิดพื้นฐานของการเขียนโปรแกรม

---

💡 **เคล็ดลับ**: หากมีปัญหาใดๆ ให้ restart คอมพิวเตอร์และลองใหม่ บางครั้ง PATH จะอัพเดทหลังจาก restart