# 🛠️ คู่มือการติดตั้งและตั้งค่าระบบ

## 📋 ข้อกำหนดระบบ (System Requirements)

### ข้อกำหนดขั้นต่ำ
- **ระบบปฏิบัติการ**: Windows 10/11, macOS 10.14+, Linux (Ubuntu 18.04+)
- **RAM**: 4GB (แนะนำ 8GB)
- **พื้นที่ว่าง**: 10GB
- **Processor**: Intel i3 หรือเทียบเท่า
- **Internet**: สำหรับดาวน์โหลดเครื่องมือและ dependencies

### ข้อกำหนดที่แนะนำ
- **RAM**: 8GB หขึ้นไป
- **SSD**: สำหรับความเร็วในการโหลด
- **Processor**: Intel i5 หรือ AMD Ryzen 5 ขึ้นไป
- **Internet**: ความเร็วสูงสำหรับการดาวน์โหลด

---

## 🚀 การติดตั้งเครื่องมือพื้นฐาน

### 1. Text Editor/IDE

#### Visual Studio Code (แนะนำ)
```bash
# Windows (ใช้ Chocolatey)
choco install vscode

# macOS (ใช้ Homebrew)
brew install --cask visual-studio-code

# Linux (Ubuntu/Debian)
sudo snap install code --classic
```

หรือดาวน์โหลดจาก: https://code.visualstudio.com/

#### Extensions ที่แนะนำสำหรับ VS Code
```bash
# ติดตั้ง extensions ผ่าน command line
code --install-extension ms-python.python
code --install-extension golang.go
code --install-extension ms-vscode.vscode-json
code --install-extension bradlc.vscode-tailwindcss
code --install-extension esbenp.prettier-vscode
code --install-extension ms-vscode.live-server
```

### 2. Node.js (สำหรับ JavaScript)

#### Windows
```bash
# ใช้ Chocolatey
choco install nodejs

# หรือดาวน์โหลดจาก https://nodejs.org/
```

#### macOS
```bash
# ใช้ Homebrew
brew install node

# หรือใช้ nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install node
```

#### Linux
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs

# หรือใช้ nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install node
```

#### ตรวจสอบการติดตั้ง
```bash
node --version
npm --version
```

### 3. Python (สำหรับ Python)

#### Windows
```bash
# ใช้ Chocolatey
choco install python

# หรือดาวน์โหลดจาก https://python.org/
```

#### macOS
```bash
# ใช้ Homebrew
brew install python

# หรือใช้ pyenv
brew install pyenv
pyenv install 3.11.0
pyenv global 3.11.0
```

#### Linux
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install python3 python3-pip python3-venv

# CentOS/RHEL
sudo yum install python3 python3-pip
```

#### ตรวจสอบการติดตั้ง
```bash
python3 --version
pip3 --version
```

### 4. Go (สำหรับ Golang)

#### Windows
```bash
# ใช้ Chocolatey
choco install golang

# หรือดาวน์โหลดจาก https://golang.org/
```

#### macOS
```bash
# ใช้ Homebrew
brew install go
```

#### Linux
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install golang-go

# หรือดาวน์โหลด binary
wget https://go.dev/dl/go1.21.0.linux-amd64.tar.gz
sudo tar -C /usr/local -xzf go1.21.0.linux-amd64.tar.gz
echo 'export PATH=$PATH:/usr/local/go/bin' >> ~/.bashrc
source ~/.bashrc
```

#### ตรวจสอบการติดตั้ง
```bash
go version
```

### 5. Git (Version Control)

#### Windows
```bash
# ใช้ Chocolatey
choco install git

# หรือดาวน์โหลดจาก https://git-scm.com/
```

#### macOS
```bash
# ใช้ Homebrew
brew install git

# หรือใช้ Xcode Command Line Tools
xcode-select --install
```

#### Linux
```bash
# Ubuntu/Debian
sudo apt install git

# CentOS/RHEL
sudo yum install git
```

#### ตรวจสอบการติดตั้ง
```bash
git --version
```

---

## 📁 การติดตั้งหลักสูตร

### วิธีที่ 1: ดาวน์โหลด ZIP
1. ดาวน์โหลดไฟล์ ZIP ของหลักสูตร
2. แตกไฟล์ไปยังโฟลเดอร์ที่ต้องการ
3. เปิด Terminal/Command Prompt
4. เข้าไปในโฟลเดอร์หลักสูตร

```bash
cd path/to/beginner-coding-curriculum
```

### วิธีที่ 2: ใช้ Git Clone (ถ้ามี repository)
```bash
git clone https://github.com/your-repo/beginner-coding-curriculum.git
cd beginner-coding-curriculum
```

### การตั้งค่าเริ่มต้น
```bash
# ติดตั้ง dependencies สำหรับ JavaScript
npm install

# สร้าง virtual environment สำหรับ Python
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# หรือ
venv\Scripts\activate     # Windows

# ติดตั้ง Python packages
pip install -r requirements.txt

# ตั้งค่า Go modules
go mod init beginner-coding-curriculum
go mod tidy
```

---

## ⚙️ การตั้งค่าระบบ

### 1. การตั้งค่า Environment Variables

#### Windows
```cmd
# เพิ่มใน System Environment Variables
GOPATH=C:\Users\%USERNAME%\go
GOROOT=C:\Program Files\Go
PATH=%PATH%;%GOROOT%\bin;%GOPATH%\bin
```

#### Linux/macOS
```bash
# เพิ่มใน ~/.bashrc หรือ ~/.zshrc
export GOPATH=$HOME/go
export GOROOT=/usr/local/go
export PATH=$PATH:$GOROOT/bin:$GOPATH/bin

# Reload shell
source ~/.bashrc
```

### 2. การตั้งค่า VS Code

#### สร้างไฟล์ .vscode/settings.json
```json
{
  "python.defaultInterpreterPath": "./venv/bin/python",
  "go.gopath": "~/go",
  "go.goroot": "/usr/local/go",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.organizeImports": true
  },
  "files.associations": {
    "*.md": "markdown"
  }
}
```

#### สร้างไฟล์ .vscode/launch.json
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Launch JavaScript",
      "type": "node",
      "request": "launch",
      "program": "${file}",
      "console": "integratedTerminal"
    },
    {
      "name": "Launch Python",
      "type": "python",
      "request": "launch",
      "program": "${file}",
      "console": "integratedTerminal"
    },
    {
      "name": "Launch Go",
      "type": "go",
      "request": "launch",
      "mode": "debug",
      "program": "${file}"
    }
  ]
}
```

### 3. การตั้งค่า Git
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global init.defaultBranch main
```

---

## 🧪 การทดสอบการติดตั้ง

### รันสคริปต์ทดสอบ
```bash
# ทดสอบ JavaScript
node -e "console.log('JavaScript works!')"

# ทดสอบ Python
python3 -c "print('Python works!')"

# ทดสอบ Go
go version

# ทดสอบระบบหลักสูตร
node testing/run-all-tests.js
```

### ตรวจสอบการทำงานของระบบ
```bash
# ทดสอบ progress tracker
node progress-tracker/test-progress.js

# ทดสอบ exercise validation
node exercises/validate.js

# ทดสอบ unlock system
open test-unlock-system.html
```

---

## 🔧 การแก้ไขปัญหาการติดตั้ง

### ปัญหา Node.js
```bash
# ล้าง npm cache
npm cache clean --force

# ติดตั้ง npm ใหม่
npm install -g npm@latest

# ใช้ nvm เปลี่ยน version
nvm install 18.17.0
nvm use 18.17.0
```

### ปัญหา Python
```bash
# สร้าง virtual environment ใหม่
python3 -m venv venv --clear

# อัพเกรด pip
pip install --upgrade pip

# ติดตั้ง packages ใหม่
pip install -r requirements.txt --force-reinstall
```

### ปัญหา Go
```bash
# ล้าง module cache
go clean -modcache

# ดาวน์โหลด dependencies ใหม่
go mod download

# ตรวจสอบ GOPATH
echo $GOPATH
```

### ปัญหา Permission (Linux/macOS)
```bash
# เปลี่ยน ownership
sudo chown -R $USER:$USER /path/to/beginner-coding-curriculum

# เปลี่ยน permissions
chmod -R 755 /path/to/beginner-coding-curriculum
```

---

## 📱 การตั้งค่าสำหรับการใช้งานบนมือถือ

### Android
1. ติดตั้ง **Termux** จาก Google Play Store
2. ติดตั้ง packages:
```bash
pkg update
pkg install nodejs python git
```

### iOS
1. ติดตั้ง **iSH** จาก App Store
2. ติดตั้ง packages:
```bash
apk update
apk add nodejs python3 git
```

---

## 🌐 การตั้งค่า Web Server (Optional)

### สำหรับการใช้งานผ่าน Browser
```bash
# ใช้ Python built-in server
python3 -m http.server 8000

# ใช้ Node.js live-server
npm install -g live-server
live-server

# ใช้ VS Code Live Server extension
# ติดตั้ง extension แล้วคลิกขวาที่ index.md > Open with Live Server
```

---

## 🔄 การอัพเดทระบบ

### อัพเดท Dependencies
```bash
# Node.js
npm update

# Python
pip install --upgrade -r requirements.txt

# Go
go get -u all
go mod tidy
```

### อัพเดทเครื่องมือ
```bash
# Node.js (ใช้ nvm)
nvm install node --reinstall-packages-from=node

# Python (ใช้ pyenv)
pyenv install 3.11.0
pyenv global 3.11.0

# Go
# ดาวน์โหลด version ใหม่จาก https://golang.org/
```

---

## 📊 การตรวจสอบสถานะระบบ

### สคริปต์ตรวจสอบ
สร้างไฟล์ `check-system.js`:
```javascript
const { execSync } = require('child_process');

function checkCommand(command, name) {
  try {
    const result = execSync(command, { encoding: 'utf8' });
    console.log(`✅ ${name}: ${result.trim()}`);
    return true;
  } catch (error) {
    console.log(`❌ ${name}: Not installed or not working`);
    return false;
  }
}

console.log('🔍 Checking system requirements...\n');

checkCommand('node --version', 'Node.js');
checkCommand('npm --version', 'npm');
checkCommand('python3 --version', 'Python');
checkCommand('pip3 --version', 'pip');
checkCommand('go version', 'Go');
checkCommand('git --version', 'Git');

console.log('\n✨ System check completed!');
```

รันด้วย:
```bash
node check-system.js
```

---

## 🎯 การเตรียมพร้อมสำหรับการเรียน

### ขั้นตอนสุดท้าย
1. **ทดสอบทุกเครื่องมือ** - รันสคริปต์ตรวจสอบ
2. **เปิดหลักสูตร** - เปิดไฟล์ `index.md`
3. **ทดสอบ progress tracker** - เปิด `test-progress-tracker.html`
4. **เริ่มเรียน Episode 1** - ไปที่ `episodes/ep01-introduction/`

### เคล็ดลับการใช้งาน
- **ใช้ VS Code** เป็น editor หลัก
- **เปิด Terminal ใน VS Code** สำหรับรันโค้ด
- **ใช้ Git** สำหรับ backup ความคืบหน้า
- **ตั้งค่า auto-save** ใน editor

---

**การติดตั้งเสร็จสิ้น! พร้อมเริ่มต้นการเรียนรู้แล้ว 🚀**

*หากมีปัญหาการติดตั้ง ดู [คู่มือการแก้ไขปัญหา](troubleshooting.md) หรือ [FAQ](faq.md)*

**สร้างด้วย ❤️ สำหรับผู้ที่ต้องการเริ่มต้นเส้นทาง Developer**

*อัพเดทล่าสุด: 2025-07-23*