# การติดตั้งบน macOS

## ภาพรวม

คู่มือนี้จะพาคุณติดตั้งเครื่องมือทั้งหมดที่จำเป็นสำหรับการเขียนโปรแกรมบน macOS ทีละขั้นตอน

## ขั้นตอนที่ 1: ติดตั้ง Homebrew (Package Manager)

Homebrew จะช่วยให้การติดตั้งโปรแกรมต่างๆ ง่ายขึ้น

### 1.1 ติดตั้ง Homebrew
1. เปิด Terminal (กด Cmd + Space, พิมพ์ "Terminal")
2. พิมพ์คำสั่งนี้:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```
3. กด Enter และรอให้การติดตั้งเสร็จ (อาจใช้เวลา 5-10 นาที)
4. ทำตามคำแนะนำที่ปรากฏหลังการติดตั้ง

### 1.2 ทดสอบ Homebrew
```bash
brew --version
```
ควรแสดงเลขเวอร์ชัน เช่น `Homebrew 4.0.28`

## ขั้นตอนที่ 2: ติดตั้ง Visual Studio Code

### 2.1 ติดตั้งผ่าน Homebrew
```bash
brew install --cask visual-studio-code
```

### 2.2 หรือดาวน์โหลดจากเว็บไซต์
1. ไปที่ https://code.visualstudio.com/
2. คลิก "Download for Mac"
3. เปิดไฟล์ .zip ที่ดาวน์โหลดมา
4. ลาก VS Code ไปที่โฟลเดอร์ Applications

### 2.3 เพิ่ม code command ใน Terminal
1. เปิด VS Code
2. กด Cmd + Shift + P
3. พิมพ์ "Shell Command: Install 'code' command in PATH"
4. กด Enter

## ขั้นตอนที่ 3: ติดตั้ง Node.js (สำหรับ JavaScript)

### 3.1 ติดตั้งผ่าน Homebrew
```bash
brew install node
```

### 3.2 ทดสอบการติดตั้ง Node.js
```bash
node --version
```
ควรแสดงเลขเวอร์ชัน เช่น `v18.17.0`

```bash
npm --version
```
ควรแสดงเลขเวอร์ชัน เช่น `9.6.7`

## ขั้นตอนที่ 4: ติดตั้ง Python

### 4.1 ติดตั้งผ่าน Homebrew
```bash
brew install python
```

### 4.2 ทดสอบการติดตั้ง Python
```bash
python3 --version
```
ควรแสดงเลขเวอร์ชัน เช่น `Python 3.11.4`

```bash
pip3 --version
```
ควรแสดงเลขเวอร์ชัน เช่น `pip 23.1.2`

### 4.3 สร้าง alias สำหรับ python (ถ้าต้องการ)
เพิ่มบรรทัดนี้ใน `~/.zshrc` หรือ `~/.bash_profile`:
```bash
alias python=python3
alias pip=pip3
```

จากนั้นรันคำสั่ง:
```bash
source ~/.zshrc
```

## ขั้นตอนที่ 5: ติดตั้ง Golang

### 5.1 ติดตั้งผ่าน Homebrew
```bash
brew install go
```

### 5.2 ทดสอบการติดตั้ง Go
```bash
go version
```
ควรแสดงเลขเวอร์ชัน เช่น `go version go1.20.5 darwin/amd64`

### 5.3 ตั้งค่า GOPATH (ถ้าจำเป็น)
เพิ่มบรรทัดนี้ใน `~/.zshrc` หรือ `~/.bash_profile`:
```bash
export GOPATH=$HOME/go
export PATH=$PATH:$GOPATH/bin
```

## ขั้นตอนที่ 6: ติดตั้ง Extensions สำหรับ VS Code

### 6.1 เปิด VS Code
```bash
code
```

### 6.2 ติดตั้ง Extensions สำหรับ JavaScript
เปิด Extensions panel (Cmd + Shift + X) และติดตั้ง:

1. **JavaScript (ES6) code snippets**
   - ผู้พัฒนา: charalampos karypidis

2. **Prettier - Code formatter**
   - ผู้พัฒนา: Prettier

3. **Live Server**
   - ผู้พัฒนา: Ritwick Dey

### 6.3 ติดตั้ง Extensions สำหรับ Python
1. **Python**
   - ผู้พัฒนา: Microsoft

2. **Python Docstring Generator**
   - ผู้พัฒนา: Nils Werner

### 6.4 ติดตั้ง Extensions สำหรับ Go
1. **Go**
   - ผู้พัฒนา: Google

## ขั้นตอนที่ 7: การตั้งค่าเพิ่มเติม

### 7.1 ติดตั้ง Git (ถ้ายังไม่มี)
Git มักจะติดตั้งมาให้แล้วใน macOS แต่ถ้าไม่มี:
```bash
brew install git
```

ทดสอบ:
```bash
git --version
```

### 7.2 ติดตั้ง Xcode Command Line Tools
```bash
xcode-select --install
```

### 7.3 สร้างโฟลเดอร์สำหรับโปรเจกต์
```bash
mkdir ~/coding-projects
cd ~/coding-projects
```

## การทดสอบการติดตั้งทั้งหมด

### ทดสอบ JavaScript
1. สร้างไฟล์ทดสอบ:
```bash
cd ~/coding-projects
touch test.js
code test.js
```

2. พิมพ์โค้ดนี้:
```javascript
console.log("สวัสดี JavaScript!");
console.log("Node.js version:", process.version);
```

3. รันใน Terminal:
```bash
node test.js
```

### ทดสอบ Python
1. สร้างไฟล์ทดสอบ:
```bash
touch test.py
code test.py
```

2. พิมพ์โค้ดนี้:
```python
import sys
print("สวัสดี Python!")
print("Python version:", sys.version)
```

3. รันใน Terminal:
```bash
python3 test.py
```

### ทดสอบ Go
1. สร้างไฟล์ทดสอบ:
```bash
touch test.go
code test.go
```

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

3. รันใน Terminal:
```bash
go run test.go
```

## การแก้ไขปัญหาที่พบบ่อย

### ปัญหา: Permission denied
**วิธีแก้**: ใช้ `sudo` หน้าคำสั่ง
```bash
sudo brew install package-name
```

### ปัญหา: Command not found หลังติดตั้ง
**วิธีแก้**: Restart Terminal หรือรันคำสั่ง:
```bash
source ~/.zshrc
```

### ปัญหา: Python ใช้เวอร์ชันเก่า
**วิธีแก้**: ใช้ `python3` แทน `python`

### ปัญหา: VS Code ไม่เจอ Python interpreter
**วิธีแก้**:
1. เปิด VS Code
2. กด Cmd + Shift + P
3. พิมพ์ "Python: Select Interpreter"
4. เลือก Python interpreter ที่ติดตั้ง

### ปัญหา: Homebrew ติดตั้งไม่ได้
**วิธีแก้**:
1. ตรวจสอบ internet connection
2. ลองรันคำสั่งนี้:
```bash
/usr/bin/ruby -e "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/install)"
```

## เคล็ดลับการใช้งาน

### Terminal Shortcuts ที่ควรรู้
- `Cmd + T`: เปิด tab ใหม่
- `Cmd + W`: ปิด tab
- `Ctrl + C`: หยุดโปรแกรมที่กำลังรัน
- `Ctrl + L`: ล้างหน้าจอ

### VS Code Shortcuts สำหรับ Mac
- `Cmd + `` `: เปิด/ปิด Terminal
- `Cmd + Shift + P`: Command Palette
- `Cmd + /`: Comment/Uncomment
- `Option + Shift + F`: Format โค้ด

### การตั้งค่า VS Code
1. ไปที่ Code > Preferences > Settings
2. ค้นหา "format on save" และเปิดใช้งาน
3. ค้นหา "auto save" และตั้งเป็น "afterDelay"

### การใช้ Homebrew
```bash
# ค้นหา package
brew search package-name

# ติดตั้ง package
brew install package-name

# อัพเดท Homebrew
brew update

# อัพเกรด packages
brew upgrade

# ดู packages ที่ติดตั้ง
brew list
```

## การตั้งค่า Shell Profile

### สำหรับ Zsh (default ใน macOS Catalina+)
แก้ไขไฟล์ `~/.zshrc`:
```bash
nano ~/.zshrc
```

### สำหรับ Bash
แก้ไขไฟล์ `~/.bash_profile`:
```bash
nano ~/.bash_profile
```

### ตัวอย่างการตั้งค่า
```bash
# Aliases
alias ll='ls -la'
alias python=python3
alias pip=pip3

# Go environment
export GOPATH=$HOME/go
export PATH=$PATH:$GOPATH/bin

# Node.js
export PATH="/usr/local/bin:$PATH"
```

## สรุป

หลังจากทำตามขั้นตอนทั้งหมดแล้ว คุณควรมี:

✅ Homebrew สำหรับจัดการ packages  
✅ Visual Studio Code พร้อม Extensions  
✅ Node.js และ npm สำหรับ JavaScript  
✅ Python และ pip สำหรับ Python  
✅ Go compiler สำหรับ Golang  
✅ Git สำหรับ version control  

คุณพร้อมที่จะเริ่มเขียนโค้ดแล้ว! 🎉

**ขั้นตอนต่อไป**: ไปที่ Episode 3 เพื่อเรียนรู้แนวคิดพื้นฐานของการเขียนโปรแกรม

---

💡 **เคล็ดลับ**: macOS มี Terminal ที่ทรงพลัง ใช้เวลาเรียนรู้คำสั่งพื้นฐานจะช่วยให้การพัฒนาโปรแกรมง่ายขึ้น