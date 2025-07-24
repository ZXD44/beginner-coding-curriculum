# การแก้ไขปัญหาที่พบบ่อย (Troubleshooting)

## ปัญหาทั่วไป (Common Issues)

### 1. คำสั่งไม่รู้จัก (Command not found)

#### อาการ:
```bash
'node' is not recognized as an internal or external command
'python' is not recognized as an internal or external command
'go' is not recognized as an internal or external command
```

#### สาเหตุ:
- โปรแกรมไม่ได้ถูกเพิ่มใน PATH environment variable
- โปรแกรมติดตั้งไม่สำเร็จ

#### วิธีแก้ไข:

**Windows:**
1. เปิด System Properties (Win + Pause)
2. คลิก "Advanced system settings"
3. คลิก "Environment Variables"
4. ใน System Variables หา "Path" และคลิก "Edit"
5. เพิ่ม path ของโปรแกรม:
   - Node.js: `C:\Program Files\nodejs\`
   - Python: `C:\Users\[username]\AppData\Local\Programs\Python\Python3x\`
   - Go: `C:\Program Files\Go\bin`

**macOS/Linux:**
เพิ่มบรรทัดนี้ใน `~/.bashrc` หรือ `~/.zshrc`:
```bash
export PATH=$PATH:/usr/local/go/bin
export PATH=$PATH:/usr/local/bin
```

### 2. Python ปัญหา

#### ปัญหา: Python 2 vs Python 3
**อาการ:** `python --version` แสดง Python 2.x

**วิธีแก้:**
- ใช้ `python3` แทน `python`
- ใช้ `pip3` แทน `pip`
- หรือสร้าง alias:
```bash
alias python=python3
alias pip=pip3
```

#### ปัญหา: pip ไม่ทำงาน
**อาการ:** `pip: command not found`

**วิธีแก้:**
```bash
# ติดตั้ง pip
python3 -m ensurepip --upgrade

# หรือใช้ get-pip.py
curl https://bootstrap.pypa.io/get-pip.py -o get-pip.py
python3 get-pip.py
```

#### ปัญหา: Permission denied เมื่อติดตั้ง package
**วิธีแก้:**
```bash
# ใช้ --user flag
pip3 install --user package_name

# หรือใช้ virtual environment
python3 -m venv myenv
source myenv/bin/activate  # Linux/Mac
myenv\Scripts\activate     # Windows
```

### 3. Node.js ปัญหา

#### ปัญหา: npm permission errors
**อาการ:** `EACCES: permission denied`

**วิธีแก้:**
```bash
# เปลี่ยน npm default directory
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

#### ปัญหา: Node.js เวอร์ชันเก่า
**วิธีแก้:** ใช้ Node Version Manager (nvm)
```bash
# ติดตั้ง nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# ติดตั้ง Node.js เวอร์ชันล่าสุด
nvm install node
nvm use node
```

### 4. Go ปัญหา

#### ปัญหา: GOPATH ไม่ถูกตั้งค่า
**วิธีแก้:**
```bash
# เพิ่มใน ~/.bashrc หรือ ~/.zshrc
export GOPATH=$HOME/go
export PATH=$PATH:$GOPATH/bin
```

#### ปัญหา: go mod ไม่ทำงาน
**วิธีแก้:**
```bash
# สร้าง module ใหม่
go mod init myproject

# ทำความสะอาด module cache
go clean -modcache
```

### 5. VS Code ปัญหา

#### ปัญหา: Extensions ไม่ทำงาน
**วิธีแก้:**
1. Reload VS Code (Ctrl+Shift+P → "Developer: Reload Window")
2. ตรวจสอบ interpreter path:
   - Python: Ctrl+Shift+P → "Python: Select Interpreter"
   - Go: ตรวจสอบ GOPATH และ GOROOT

#### ปัญหา: Terminal ไม่เปิด
**วิธีแก้:**
1. ไปที่ File → Preferences → Settings
2. ค้นหา "terminal.integrated.shell"
3. ตั้งค่า shell ที่ถูกต้อง

#### ปัญหา: Code formatting ไม่ทำงาน
**วิธีแก้:**
1. ติดตั้ง formatter extensions (Prettier, Black, gofmt)
2. เปิด "Format on Save" ใน settings
3. ตั้งค่า default formatter

### 6. Git ปัญหา

#### ปัญหา: Git ไม่ได้ติดตั้ง
**วิธีแก้:**
```bash
# Windows: ดาวน์โหลดจาก git-scm.com
# macOS: 
brew install git
# Ubuntu/Debian:
sudo apt install git
# Fedora:
sudo dnf install git
```

#### ปัญหา: Git configuration
**วิธีแก้:**
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## การทดสอบการติดตั้ง

### ตรวจสอบเวอร์ชัน
```bash
node --version
npm --version
python3 --version
pip3 --version
go version
git --version
code --version
```

### ทดสอบการทำงาน
```bash
# JavaScript
node -e "console.log('Hello JavaScript!')"

# Python
python3 -c "print('Hello Python!')"

# Go
echo 'package main; import "fmt"; func main() { fmt.Println("Hello Go!") }' > test.go
go run test.go
rm test.go
```

## ปัญหาเฉพาะระบบปฏิบัติการ

### Windows

#### ปัญหา: PowerShell Execution Policy
**อาการ:** `cannot be loaded because running scripts is disabled`

**วิธีแก้:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

#### ปัญหา: Long path names
**วิธีแก้:**
1. เปิด Group Policy Editor (gpedit.msc)
2. ไปที่ Computer Configuration → Administrative Templates → System → Filesystem
3. เปิด "Enable Win32 long paths"

### macOS

#### ปัญหา: Xcode Command Line Tools
**อาการ:** `xcrun: error: invalid active developer path`

**วิธีแก้:**
```bash
xcode-select --install
```

#### ปัญหา: Homebrew permission
**วิธีแก้:**
```bash
sudo chown -R $(whoami) /usr/local/share/zsh /usr/local/share/zsh/site-functions
```

### Linux

#### ปัญหา: Missing dependencies
**วิธีแก้:**
```bash
# Ubuntu/Debian
sudo apt install build-essential curl wget

# CentOS/RHEL
sudo yum groupinstall "Development Tools"

# Fedora
sudo dnf groupinstall "Development Tools"
```

## เครื่องมือช่วยแก้ปัญหา

### 1. ตรวจสอบ Environment Variables
```bash
# Windows
echo %PATH%
echo %GOPATH%

# macOS/Linux
echo $PATH
echo $GOPATH
```

### 2. ตรวจสอบ Process
```bash
# Windows
tasklist | findstr node
tasklist | findstr python

# macOS/Linux
ps aux | grep node
ps aux | grep python
```

### 3. ตรวจสอบ Port
```bash
# Windows
netstat -an | findstr :3000

# macOS/Linux
lsof -i :3000
```

## การขอความช่วยเหลือ

### 1. ข้อมูลที่ควรรวบรวม
- ระบบปฏิบัติการและเวอร์ชัน
- เวอร์ชันของโปรแกรมที่ติดตั้ง
- Error message ที่แน่นอน
- ขั้นตอนที่ทำก่อนเกิดปัญหา

### 2. แหล่งความช่วยเหลือ
- **Stack Overflow**: สำหรับปัญหาเทคนิค
- **GitHub Issues**: สำหรับปัญหาเฉพาะโปรแกรม
- **Official Documentation**: เอกสารอย่างเป็นทางการ
- **Community Forums**: ชุมชนของแต่ละภาษา

### 3. การถามคำถามที่ดี
1. อธิบายปัญหาอย่างชัดเจน
2. แนบ error message
3. บอกสิ่งที่ลองแล้ว
4. ให้ข้อมูลระบบ

## เคล็ดลับป้องกันปัญหา

### 1. การติดตั้ง
- อ่านคู่มือการติดตั้งอย่างละเอียด
- ติดตั้งทีละโปรแกรม
- ทดสอบหลังติดตั้งแต่ละโปรแกรม
- เก็บ backup ของการตั้งค่า

### 2. การใช้งาน
- ใช้ virtual environments สำหรับ Python
- ใช้ version managers (nvm, pyenv)
- อัพเดทโปรแกรมเป็นประจำ
- เก็บโปรเจกต์ในโฟลเดอร์ที่จัดระเบียบ

### 3. การบำรุงรักษา
- ทำความสะอาด cache เป็นประจำ
- ลบโปรแกรมที่ไม่ใช้
- สำรองข้อมูลสำคัญ
- ตรวจสอบ disk space

---

💡 **หมายเหตุ**: หากยังแก้ปัญหาไม่ได้ ให้ลองค้นหาใน Google ด้วยคำค้น "[โปรแกรม] [error message] [OS]" เช่น "node command not found windows"