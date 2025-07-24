# การติดตั้งบน Linux

## ภาพรวม

คู่มือนี้จะพาคุณติดตั้งเครื่องมือทั้งหมดที่จำเป็นสำหรับการเขียนโปรแกรมบน Linux ทีละขั้นตอน รองรับ Ubuntu, Debian, CentOS, Fedora และ distributions อื่นๆ

## ขั้นตอนที่ 1: อัพเดทระบบ

### สำหรับ Ubuntu/Debian
```bash
sudo apt update && sudo apt upgrade -y
```

### สำหรับ CentOS/RHEL/Fedora
```bash
# CentOS/RHEL
sudo yum update -y

# Fedora
sudo dnf update -y
```

### สำหรับ Arch Linux
```bash
sudo pacman -Syu
```

## ขั้นตอนที่ 2: ติดตั้งเครื่องมือพื้นฐาน

### Ubuntu/Debian
```bash
sudo apt install -y curl wget git build-essential
```

### CentOS/RHEL
```bash
sudo yum groupinstall -y "Development Tools"
sudo yum install -y curl wget git
```

### Fedora
```bash
sudo dnf groupinstall -y "Development Tools"
sudo dnf install -y curl wget git
```

### Arch Linux
```bash
sudo pacman -S curl wget git base-devel
```

## ขั้นตอนที่ 3: ติดตั้ง Visual Studio Code

### วิธีที่ 1: ดาวน์โหลดจากเว็บไซต์
1. ไปที่ https://code.visualstudio.com/
2. เลือก "Download for Linux"
3. เลือกไฟล์ที่เหมาะสมกับ distribution ของคุณ

### วิธีที่ 2: ติดตั้งผ่าน Package Manager

#### Ubuntu/Debian
```bash
# เพิ่ม Microsoft GPG key
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg
sudo install -o root -g root -m 644 packages.microsoft.gpg /etc/apt/trusted.gpg.d/
sudo sh -c 'echo "deb [arch=amd64,arm64,armhf signed-by=/etc/apt/trusted.gpg.d/packages.microsoft.gpg] https://packages.microsoft.com/repos/code stable main" > /etc/apt/sources.list.d/vscode.list'

# ติดตั้ง VS Code
sudo apt update
sudo apt install code
```

#### Fedora
```bash
sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
sudo sh -c 'echo -e "[code]\nname=Visual Studio Code\nbaseurl=https://packages.microsoft.com/yumrepos/vscode\nenabled=1\ngpgcheck=1\ngpgkey=https://packages.microsoft.com/keys/microsoft.asc" > /etc/yum.repos.d/vscode.repo'

sudo dnf check-update
sudo dnf install code
```

#### Arch Linux
```bash
# ใช้ AUR helper เช่น yay
yay -S visual-studio-code-bin
```

### วิธีที่ 3: ใช้ Snap (Universal)
```bash
sudo snap install --classic code
```

## ขั้นตอนที่ 4: ติดตั้ง Node.js (สำหรับ JavaScript)

### วิธีที่ 1: ใช้ NodeSource Repository (แนะนำ)

#### Ubuntu/Debian
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### CentOS/RHEL/Fedora
```bash
curl -fsSL https://rpm.nodesource.com/setup_lts.x | sudo bash -
sudo yum install -y nodejs  # CentOS/RHEL
sudo dnf install -y nodejs  # Fedora
```

### วิธีที่ 2: ใช้ Package Manager ของระบบ

#### Ubuntu/Debian
```bash
sudo apt install -y nodejs npm
```

#### Fedora
```bash
sudo dnf install -y nodejs npm
```

#### Arch Linux
```bash
sudo pacman -S nodejs npm
```

### ทดสอบการติดตั้ง Node.js
```bash
node --version
npm --version
```

## ขั้นตอนที่ 5: ติดตั้ง Python

### Ubuntu/Debian
```bash
sudo apt install -y python3 python3-pip python3-venv
```

### CentOS/RHEL
```bash
sudo yum install -y python3 python3-pip
```

### Fedora
```bash
sudo dnf install -y python3 python3-pip
```

### Arch Linux
```bash
sudo pacman -S python python-pip
```

### ทดสอบการติดตั้ง Python
```bash
python3 --version
pip3 --version
```

### สร้าง alias สำหรับ python (ถ้าต้องการ)
เพิ่มบรรทัดนี้ใน `~/.bashrc` หรือ `~/.zshrc`:
```bash
alias python=python3
alias pip=pip3
```

จากนั้นรันคำสั่ง:
```bash
source ~/.bashrc
```

## ขั้นตอนที่ 6: ติดตั้ง Golang

### วิธีที่ 1: ดาวน์โหลดจากเว็บไซต์ (แนะนำ)
```bash
# ดาวน์โหลด Go
wget https://golang.org/dl/go1.20.5.linux-amd64.tar.gz

# ลบเวอร์ชันเก่า (ถ้ามี)
sudo rm -rf /usr/local/go

# แตกไฟล์
sudo tar -C /usr/local -xzf go1.20.5.linux-amd64.tar.gz

# เพิ่ม PATH
echo 'export PATH=$PATH:/usr/local/go/bin' >> ~/.bashrc
source ~/.bashrc
```

### วิธีที่ 2: ใช้ Package Manager

#### Ubuntu/Debian
```bash
sudo apt install -y golang-go
```

#### Fedora
```bash
sudo dnf install -y golang
```

#### Arch Linux
```bash
sudo pacman -S go
```

### ทดสอบการติดตั้ง Go
```bash
go version
```

### ตั้งค่า GOPATH
เพิ่มบรรทัดนี้ใน `~/.bashrc`:
```bash
export GOPATH=$HOME/go
export PATH=$PATH:$GOPATH/bin
```

## ขั้นตอนที่ 7: ติดตั้ง Extensions สำหรับ VS Code

### เปิด VS Code
```bash
code
```

### ติดตั้ง Extensions ผ่าน Command Line
```bash
# JavaScript Extensions
code --install-extension xabikos.JavaScriptSnippets
code --install-extension esbenp.prettier-vscode
code --install-extension ritwickdey.LiveServer

# Python Extensions
code --install-extension ms-python.python
code --install-extension njpwerner.autodocstring

# Go Extensions
code --install-extension golang.go
```

### หรือติดตั้งผ่าน GUI
1. เปิด Extensions panel (Ctrl + Shift + X)
2. ค้นหาและติดตั้ง Extensions ที่ต้องการ

## ขั้นตอนที่ 8: การตั้งค่าเพิ่มเติม

### ติดตั้ง Git (ถ้ายังไม่มี)
```bash
# Ubuntu/Debian
sudo apt install -y git

# Fedora
sudo dnf install -y git

# Arch Linux
sudo pacman -S git
```

### สร้างโฟลเดอร์สำหรับโปรเจกต์
```bash
mkdir ~/coding-projects
cd ~/coding-projects
```

### ตั้งค่า Git
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## การทดสอบการติดตั้งทั้งหมด

### ทดสอบ JavaScript
```bash
cd ~/coding-projects
cat > test.js << 'EOF'
console.log("สวัสดี JavaScript!");
console.log("Node.js version:", process.version);
EOF

node test.js
```

### ทดสอบ Python
```bash
cat > test.py << 'EOF'
import sys
print("สวัสดี Python!")
print("Python version:", sys.version)
EOF

python3 test.py
```

### ทดสอบ Go
```bash
cat > test.go << 'EOF'
package main

import (
    "fmt"
    "runtime"
)

func main() {
    fmt.Println("สวัสดี Golang!")
    fmt.Println("Go version:", runtime.Version())
}
EOF

go run test.go
```

## การแก้ไขปัญหาที่พบบ่อย

### ปัญหา: Permission denied
**วิธีแก้**: ใช้ `sudo` หน้าคำสั่ง
```bash
sudo command-name
```

### ปัญหา: Package not found
**วิธีแก้**: อัพเดท package list
```bash
# Ubuntu/Debian
sudo apt update

# Fedora
sudo dnf check-update
```

### ปัญหา: Node.js เวอร์ชันเก่า
**วิธีแก้**: ใช้ NodeSource repository หรือ Node Version Manager (nvm)
```bash
# ติดตั้ง nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc

# ติดตั้ง Node.js เวอร์ชันล่าสุด
nvm install node
nvm use node
```

### ปัญหา: Python command not found
**วิธีแก้**: ใช้ `python3` แทน `python`

### ปัญหา: VS Code ไม่เปิด
**วิธีแก้**: ตรวจสอบการติดตั้ง
```bash
which code
code --version
```

## เคล็ดลับการใช้งาน

### Terminal Shortcuts
- `Ctrl + C`: หยุดโปรแกรมที่กำลังรัน
- `Ctrl + L`: ล้างหน้าจอ
- `Ctrl + R`: ค้นหาคำสั่งที่เคยใช้
- `Tab`: Auto-complete

### VS Code Shortcuts สำหรับ Linux
- `Ctrl + `` `: เปิด/ปิด Terminal
- `Ctrl + Shift + P`: Command Palette
- `Ctrl + /`: Comment/Uncomment
- `Ctrl + Shift + I`: Format โค้ด

### การจัดการ Packages

#### Ubuntu/Debian
```bash
# ค้นหา package
apt search package-name

# ติดตั้ง package
sudo apt install package-name

# ลบ package
sudo apt remove package-name

# ดู packages ที่ติดตั้ง
dpkg -l
```

#### Fedora
```bash
# ค้นหา package
dnf search package-name

# ติดตั้ง package
sudo dnf install package-name

# ลบ package
sudo dnf remove package-name
```

### การตั้งค่า Environment Variables
แก้ไขไฟล์ `~/.bashrc` หรือ `~/.zshrc`:
```bash
nano ~/.bashrc
```

เพิ่มบรรทัดเหล่านี้:
```bash
# Aliases
alias ll='ls -la'
alias la='ls -A'
alias l='ls -CF'

# Programming languages
export PATH=$PATH:/usr/local/go/bin
export GOPATH=$HOME/go
export PATH=$PATH:$GOPATH/bin

# Python
alias python=python3
alias pip=pip3
```

จากนั้นรันคำสั่ง:
```bash
source ~/.bashrc
```

## การติดตั้งเครื่องมือเพิ่มเติม

### ติดตั้ง Docker (ถ้าต้องการ)
```bash
# Ubuntu/Debian
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Fedora
sudo dnf install -y docker
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER
```

### ติดตั้ง Database
```bash
# PostgreSQL
sudo apt install -y postgresql postgresql-contrib  # Ubuntu/Debian
sudo dnf install -y postgresql postgresql-server   # Fedora

# MySQL
sudo apt install -y mysql-server  # Ubuntu/Debian
sudo dnf install -y mysql-server  # Fedora
```

## สรุป

หลังจากทำตามขั้นตอนทั้งหมดแล้ว คุณควรมี:

✅ Visual Studio Code พร้อม Extensions  
✅ Node.js และ npm สำหรับ JavaScript  
✅ Python และ pip สำหรับ Python  
✅ Go compiler สำหรับ Golang  
✅ Git สำหรับ version control  
✅ เครื่องมือพัฒนาพื้นฐาน  

คุณพร้อมที่จะเริ่มเขียนโค้ดแล้ว! 🎉

**ขั้นตอนต่อไป**: ไปที่ Episode 3 เพื่อเรียนรู้แนวคิดพื้นฐานของการเขียนโปรแกรม

---

💡 **เคล็ดลับ**: Linux เป็น OS ที่นิยมใช้ในการพัฒนาโปรแกรม การเรียนรู้คำสั่ง Terminal จะช่วยให้คุณทำงานได้อย่างมีประสิทธิภาพ