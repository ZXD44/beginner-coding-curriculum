# คู่มือการติดตั้งและใช้งาน IDE และ Tools

## การติดตั้ง Visual Studio Code

### ขั้นตอนการติดตั้ง

#### Windows
1. ไปที่ https://code.visualstudio.com/
2. คลิก "Download for Windows"
3. รันไฟล์ที่ดาวน์โหลดมา
4. ทำตามขั้นตอนการติดตั้ง
5. เลือก "Add to PATH" ในขั้นตอนการติดตั้ง

#### Mac
1. ไปที่ https://code.visualstudio.com/
2. คลิก "Download for Mac"
3. เปิดไฟล์ .zip ที่ดาวน์โหลดมา
4. ลาก Visual Studio Code ไปยังโฟลเดอร์ Applications

#### Linux (Ubuntu/Debian)
```bash
# วิธีที่ 1: ดาวน์โหลด .deb package
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg
sudo install -o root -g root -m 644 packages.microsoft.gpg /etc/apt/trusted.gpg.d/
sudo sh -c 'echo "deb [arch=amd64,arm64,armhf signed-by=/etc/apt/trusted.gpg.d/packages.microsoft.gpg] https://packages.microsoft.com/repos/code stable main" > /etc/apt/sources.list.d/vscode.list'
sudo apt update
sudo apt install code

# วิธีที่ 2: Snap
sudo snap install --classic code
```
### การตั้งค่าเบื้องต้น

#### 1. เปลี่ยน Theme
- กด `Ctrl+Shift+P` (Windows/Linux) หรือ `Cmd+Shift+P` (Mac)
- พิมพ์ "Preferences: Color Theme"
- เลือก theme ที่ชอบ (แนะนำ: Dark+ หรือ One Dark Pro)

#### 2. ตั้งค่า Font
```json
{
    "editor.fontFamily": "Fira Code, Consolas, 'Courier New', monospace",
    "editor.fontLigatures": true,
    "editor.fontSize": 14
}
```
#### 3. ตั้งค่าทั่วไป
```json
{
    "editor.tabSize": 2,
    "editor.insertSpaces": true,
    "editor.wordWrap": "on",
    "editor.minimap.enabled": true,
    "editor.lineNumbers": "on",
    "files.autoSave": "afterDelay",
    "files.autoSaveDelay": 1000
}
```
## การติดตั้ง Extensions

### Extensions สำหรับ JavaScript

#### 1. ES7+ React/Redux/React-Native snippets
- **ติดตั้ง**: ค้นหา "ES7+ React" ใน Extensions
- **ประโยชน์**: Code snippets สำหรับ JavaScript และ React
- **การใช้งาน**: พิมพ์ `rfc` แล้วกด Tab เพื่อสร้าง React component

#### 2. Prettier - Code formatter
- **ติดตั้ง**: ค้นหา "Prettier" ใน Extensions
- **การตั้งค่า**:
```json
{
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true,
    "prettier.singleQuote": true,
    "prettier.semi": true
}
```
#### 3. ESLint
- **ติดตั้ง**: ค้นหา "ESLint" ใน Extensions
- **ประโยชน์**: ตรวจสอบข้อผิดพลาดในโค้ด JavaScript
- **การตั้งค่า**: สร้างไฟล์ `.eslintrc.json` ในโปรเจกต์

#### 4. Live Server
- **ติดตั้ง**: ค้นหา "Live Server" ใน Extensions
- **การใช้งาน**: คลิกขวาที่ไฟล์ HTML แล้วเลือก "Open with Live Server"

### Extensions สำหรับ Python

#### 1. Python (Microsoft)
- **ติดตั้ง**: ค้นหา "Python" จาก Microsoft
- **ประโยชน์**: IntelliSense, debugging, code formatting
- **การตั้งค่า**:
```json
{
    "python.defaultInterpreterPath": "python",
    "python.linting.enabled": true,
    "python.linting.pylintEnabled": true,
    "python.formatting.provider": "black"
}
```
#### 2. Python Docstring Generator
- **ติดตั้ง**: ค้นหา "Python Docstring Generator"
- **การใช้งาน**: พิมพ์ `"""` แล้วกด Enter ใต้ function

#### 3. Pylance
- **ติดตั้ง**: ค้นหา "Pylance"
- **ประโยชน์**: Type checking และ IntelliSense ที่ดีขึ้น

### Extensions สำหรับ Golang

#### 1. Go (Google)
- **ติดตั้ง**: ค้นหา "Go" จาก Google
- **ประโยชน์**: IntelliSense, debugging, testing
- **การตั้งค่า**:
```json
{
    "go.useLanguageServer": true,
    "go.formatTool": "goimports",
    "go.lintOnSave": "package",
    "go.vetOnSave": "package"
}
```
#### 2. Go Test Explorer
- **ติดตั้ง**: ค้นหา "Go Test Explorer"
- **ประโยชน์**: รัน tests ได้ง่ายขึ้น

### Extensions ทั่วไป

#### 1. GitLens
- **ติดตั้ง**: ค้นหา "GitLens"
- **ประโยชน์**: ดู Git history และ blame information

#### 2. Material Icon Theme
- **ติดตั้ง**: ค้นหา "Material Icon Theme"
- **ประโยชน์**: ไอคอนสวยงามสำหรับไฟล์ต่างๆ

#### 3. Bracket Pair Colorizer 2
- **ติดตั้ง**: ค้นหา "Bracket Pair Colorizer 2"
- **ประโยชน์**: ทำให้วงเล็บมีสีต่างกัน

#### 4. Auto Rename Tag
- **ติดตั้ง**: ค้นหา "Auto Rename Tag"
- **ประโยชน์**: เปลี่ยนชื่อ HTML tag ทั้งคู่พร้อมกัน

## การใช้งาน Terminal ใน VS Code

### การเปิด Terminal
- กด `Ctrl+`` (backtick) หรือ
- ไปที่ View > Terminal

### การเปลี่ยน Default Terminal (Windows)
1. กด `Ctrl+Shift+P`
2. พิมพ์ "Terminal: Select Default Profile"
3. เลือก PowerShell, Command Prompt, หรือ Git Bash

### คำสั่งที่ใช้บ่อย
```bash
# การนำทาง
cd folder-name          # เข้าโฟลเดอร์
cd ..                   # กลับโฟลเดอร์ก่อนหน้า
ls                      # ดูไฟล์ในโฟลเดอร์ (Mac/Linux)
dir                     # ดูไฟล์ในโฟลเดอร์ (Windows)
pwd                     # ดูตำแหน่งปัจจุบัน

# การจัดการไฟล์
mkdir folder-name       # สร้างโฟลเดอร์
touch file.txt          # สร้างไฟล์ (Mac/Linux)
echo. > file.txt        # สร้างไฟล์ (Windows)
rm file.txt             # ลบไฟล์ (Mac/Linux)
del file.txt            # ลบไฟล์ (Windows)
```
## การใช้งาน Debugger

### JavaScript Debugging

#### 1. การตั้งค่า launch.json
```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "type": "node",
            "request": "launch",
            "name": "Launch Program",
            "skipFiles": ["<node_internals>/**"],
            "program": "${workspaceFolder}/app.js"
        }
    ]
}
```
#### 2. การใช้งาน
- ใส่ breakpoint โดยคลิกที่หมายเลขบรรทัด
- กด F5 เพื่อเริ่ม debugging
- ใช้ F10 (Step Over), F11 (Step Into), Shift+F11 (Step Out)

### Python Debugging

#### 1. การตั้งค่า launch.json
```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Python: Current File",
            "type": "python",
            "request": "launch",
            "program": "${file}",
            "console": "integratedTerminal"
        }
    ]
}
```
### Golang Debugging

#### 1. การติดตั้ง Delve
```bash
go install github.com/go-delve/delve/cmd/dlv@latest
```
#### 2. การตั้งค่า launch.json
```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Launch Package",
            "type": "go",
            "request": "launch",
            "mode": "auto",
            "program": "${fileDirname}"
        }
    ]
}
```
## การใช้งาน Git ใน VS Code

### การเชื่อมต่อ Git Repository

#### 1. Clone Repository
- กด `Ctrl+Shift+P`
- พิมพ์ "Git: Clone"
- ใส่ URL ของ repository

#### 2. Initialize Repository
- เปิดโฟลเดอร์ที่ต้องการ
- กด `Ctrl+Shift+P`
- พิมพ์ "Git: Initialize Repository"

### การใช้งาน Source Control

#### 1. การ Commit
- ไปที่ Source Control panel (Ctrl+Shift+G)
- เขียน commit message
- กด Ctrl+Enter เพื่อ commit

#### 2. การ Push/Pull
- คลิกที่ "..." ใน Source Control panel
- เลือก Push หรือ Pull

### การแก้ไข Merge Conflicts
- VS Code จะแสดง conflicts ด้วยสีต่างๆ
- เลือก "Accept Current Change", "Accept Incoming Change", หรือ "Accept Both Changes"

## Keyboard Shortcuts ที่สำคัญ

### ทั่วไป
- `Ctrl+Shift+P`: Command Palette
- `Ctrl+P`: Quick Open (ค้นหาไฟล์)
- `Ctrl+Shift+E`: Explorer
- `Ctrl+Shift+F`: Search
- `Ctrl+Shift+G`: Source Control
- `Ctrl+Shift+D`: Debug
- `Ctrl+Shift+X`: Extensions

### การแก้ไขโค้ด
- `Ctrl+D`: Select next occurrence
- `Ctrl+Shift+L`: Select all occurrences
- `Alt+Click`: Multiple cursors
- `Ctrl+Shift+K`: Delete line
- `Alt+Up/Down`: Move line up/down
- `Shift+Alt+Up/Down`: Copy line up/down

### การนำทาง
- `Ctrl+G`: Go to line
- `Ctrl+Shift+O`: Go to symbol
- `F12`: Go to definition
- `Alt+F12`: Peek definition
- `Shift+F12`: Find all references

## การแก้ไขปัญหาที่พบบ่อย

### 1. Extensions ไม่ทำงาน
- Reload VS Code (Ctrl+Shift+P > "Developer: Reload Window")
- ตรวจสอบว่า extension เปิดใช้งานอยู่
- อัพเดท VS Code และ extensions

### 2. IntelliSense ไม่ทำงาน
- ตรวจสอบว่าติดตั้ง language extension แล้ว
- Reload window
- ตรวจสอบการตั้งค่า workspace

### 3. Terminal ไม่เปิด
- ตรวจสอบ default shell settings
- รีสตาร์ท VS Code
- ตรวจสอบ permissions

### 4. Git ไม่ทำงาน
- ตรวจสอบว่าติดตั้ง Git แล้ว
- ตั้งค่า Git config:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```
## การปรับแต่งขั้นสูง

### 1. Custom Snippets
- กด `Ctrl+Shift+P`
- พิมพ์ "Preferences: Configure User Snippets"
- เลือกภาษาที่ต้องการ
- เขียน snippet ตามรูปแบบ JSON

### 2. Tasks
- สร้างไฟล์ `.vscode/tasks.json`
- กำหนด tasks สำหรับ build, test, หรือ run

### 3. Workspace Settings
- สร้างไฟล์ `.vscode/settings.json` ในโปรเจกต์
- ตั้งค่าเฉพาะสำหรับโปรเจกต์นั้นๆ

---

*หมายเหตุ: การตั้งค่า IDE ให้เหมาะสมจะช่วยเพิ่มประสิทธิภาพในการเขียนโปรแกรมอย่างมาก ควรใช้เวลาในการเรียนรู้และปรับแต่งให้เหมาะกับการใช้งานของตนเอง*
</content>