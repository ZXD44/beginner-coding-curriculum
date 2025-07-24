# เครื่องมือสำหรับการพัฒนาโปรแกรม

## Code Editors และ IDEs

### Visual Studio Code (แนะนำ)
**ดาวน์โหลด**: https://code.visualstudio.com/

**ข้อดี**:
- ฟรี และ open source
- รองรับทุกภาษาโปรแกรมมิ่ง
- Extensions มากมาย
- Built-in Git support
- Integrated terminal

**Extensions ที่แนะนำ**:

#### สำหรับ JavaScript
- **ES7+ React/Redux/React-Native snippets**: Code snippets
- **Prettier**: Code formatter
- **ESLint**: Code linting
- **Live Server**: Local development server
- **Bracket Pair Colorizer**: ทำให้วงเล็บมีสี

#### สำหรับ Python
- **Python**: Official Python extension
- **Python Docstring Generator**: สร้าง docstrings
- **autoDocstring**: Auto-generate docstrings
- **Python Indent**: Auto-indent Python code

#### สำหรับ Golang
- **Go**: Official Go extension
- **Go Outliner**: Code outline
- **Go Test Explorer**: Run tests easily

#### ทั่วไป
- **GitLens**: Enhanced Git capabilities
- **Material Icon Theme**: ไอคอนสวยงาม
- **One Dark Pro**: Color theme
- **Auto Rename Tag**: Rename HTML tags
- **Indent Rainbow**: แสดงระดับ indentation

### อื่นๆ ที่น่าสนใจ

#### Sublime Text
**ดาวน์โหลด**: https://www.sublimetext.com/
- เร็วและเบา
- มี package control
- รองรับ multiple cursors

#### Atom (หยุดพัฒนาแล้ว)
- จาก GitHub
- Hackable text editor
- มี packages มากมาย

#### WebStorm (เสียเงิน)
**ดาวน์โหลด**: https://www.jetbrains.com/webstorm/
- IDE เต็มรูปแบบสำหรับ JavaScript
- มี debugging tools ที่ดี
- Smart code completion

#### PyCharm (เสียเงิน/Community ฟรี)
**ดาวน์โหลด**: https://www.jetbrains.com/pycharm/
- IDE เฉพาะสำหรับ Python
- มี debugging และ testing tools
- Database tools

#### GoLand (เสียเงิน)
**ดาวน์โหลด**: https://www.jetbrains.com/go/
- IDE เฉพาะสำหรับ Golang
- Smart code completion
- Built-in debugger

## Version Control

### Git
**ดาวน์โหลด**: https://git-scm.com/

**คำสั่งพื้นฐาน**:
```bash
git init                    # เริ่มต้น repository
git add .                   # เพิ่มไฟล์ทั้งหมด
git commit -m "message"     # บันทึกการเปลี่ยนแปลง
git push origin main        # อัพโหลดไปยัง remote
git pull origin main        # ดาวน์โหลดจาก remote
git status                  # ดูสถานะ
git log                     # ดูประวัติ
```
**GUI Tools**:
- **GitHub Desktop**: https://desktop.github.com/
- **SourceTree**: https://www.sourcetreeapp.com/
- **GitKraken**: https://www.gitkraken.com/

### GitHub
**เว็บไซต์**: https://github.com/

**การใช้งาน**:
- เก็บโค้ดออนไลน์
- Collaboration
- Portfolio สำหรับ developer
- GitHub Pages สำหรับ hosting

## Package Managers

### Node.js และ npm (สำหรับ JavaScript)
**ดาวน์โหลด**: https://nodejs.org/

**คำสั่งพื้นฐาน**:
```bash
npm init                    # สร้าง package.json
npm install package-name    # ติดตั้ง package
npm install -g package-name # ติดตั้งแบบ global
npm start                   # รันโปรแกรม
npm test                    # รัน tests
```
**ทางเลือก**:
- **Yarn**: https://yarnpkg.com/
- **pnpm**: https://pnpm.io/

### pip (สำหรับ Python)
**มาพร้อม Python แล้ว**

**คำสั่งพื้นฐาน**:
```bash
pip install package-name    # ติดตั้ง package
pip install -r requirements.txt  # ติดตั้งจากไฟล์
pip freeze > requirements.txt    # สร้างรายการ packages
pip list                    # ดู packages ที่ติดตั้ง
```
**Virtual Environment**:
```bash
python -m venv myenv        # สร้าง virtual environment
myenv\Scripts\activate      # เปิดใช้งาน (Windows)
source myenv/bin/activate   # เปิดใช้งาน (Mac/Linux)
deactivate                  # ปิดใช้งาน
```
### Go Modules (สำหรับ Golang)
**มาพร้อม Go แล้ว**

**คำสั่งพื้นฐาน**:
```bash
go mod init project-name    # เริ่มต้น module
go get package-name         # ติดตั้ง package
go mod tidy                 # จัดการ dependencies
go mod download             # ดาวน์โหลด dependencies
```
## Browsers และ Developer Tools

### Chrome DevTools
**การเปิด**: F12 หรือ Ctrl+Shift+I

**Features**:
- **Elements**: ดู HTML/CSS
- **Console**: รัน JavaScript
- **Sources**: Debug JavaScript
- **Network**: ดู HTTP requests
- **Performance**: วิเคราะห์ประสิทธิภาพ

### Firefox Developer Tools
**การเปิด**: F12

**Features คล้าย Chrome**:
- Grid Inspector
- Flexbox Inspector
- CSS Grid tools

## Database Tools

### SQLite Browser
**ดาวน์โหลด**: https://sqlitebrowser.org/
- GUI สำหรับ SQLite
- ฟรีและใช้งานง่าย

### MySQL Workbench
**ดาวน์โหลด**: https://www.mysql.com/products/workbench/
- GUI สำหรับ MySQL
- Database design tools

### pgAdmin
**ดาวน์โหลด**: https://www.pgadmin.org/
- GUI สำหรับ PostgreSQL
- Web-based interface

## API Testing Tools

### Postman
**ดาวน์โหลด**: https://www.postman.com/
- ทดสอบ REST APIs
- สร้าง collections
- Automated testing

### Insomnia
**ดาวน์โหลด**: https://insomnia.rest/
- ทางเลือกของ Postman
- Interface ที่สวยงาม

### Thunder Client (VS Code Extension)
- ใช้ใน VS Code
- เบาและรวดเร็ว

## Command Line Tools

### Windows
- **Command Prompt**: มาพร้อม Windows
- **PowerShell**: มาพร้อม Windows
- **Git Bash**: มาพร้อม Git
- **Windows Terminal**: ดาวน์โหลดจาก Microsoft Store

### Mac/Linux
- **Terminal**: มาพร้อมระบบ
- **iTerm2** (Mac): https://iterm2.com/
- **Zsh**: Shell ที่ทันสมัย

**เครื่องมือเสริม**:
- **Oh My Zsh**: https://ohmyz.sh/
- **Starship**: https://starship.rs/ (Cross-platform prompt)

## Containerization

### Docker
**ดาวน์โหลด**: https://www.docker.com/

**คำสั่งพื้นฐาน**:
```bash
docker build -t myapp .     # Build image
docker run -p 8080:80 myapp # Run container
docker ps                   # ดู containers ที่รันอยู่
docker images               # ดู images
```
**ประโยชน์**:
- Environment consistency
- Easy deployment
- Isolation

## Cloud Platforms

### Hosting สำหรับ Static Sites
- **Netlify**: https://www.netlify.com/
- **Vercel**: https://vercel.com/
- **GitHub Pages**: https://pages.github.com/
- **Surge.sh**: https://surge.sh/

### Cloud Providers
- **AWS**: https://aws.amazon.com/
- **Google Cloud**: https://cloud.google.com/
- **Microsoft Azure**: https://azure.microsoft.com/
- **DigitalOcean**: https://www.digitalocean.com/

### Backend as a Service
- **Firebase**: https://firebase.google.com/
- **Supabase**: https://supabase.com/
- **Appwrite**: https://appwrite.io/

## Design Tools

### UI/UX Design
- **Figma**: https://www.figma.com/ (ฟรี)
- **Adobe XD**: https://www.adobe.com/products/xd.html
- **Sketch**: https://www.sketch.com/ (Mac only)

### Icons และ Images
- **Unsplash**: https://unsplash.com/ (ภาพฟรี)
- **Pexels**: https://www.pexels.com/ (ภาพฟรี)
- **Heroicons**: https://heroicons.com/ (ไอคอนฟรี)
- **Font Awesome**: https://fontawesome.com/ (ไอคอน)

## Performance และ Monitoring

### Web Performance
- **Lighthouse**: มาพร้อม Chrome
- **GTmetrix**: https://gtmetrix.com/
- **PageSpeed Insights**: https://developers.google.com/speed/pagespeed/insights/

### Application Monitoring
- **Sentry**: https://sentry.io/ (Error tracking)
- **LogRocket**: https://logrocket.com/ (Session replay)
- **New Relic**: https://newrelic.com/ (APM)

## Learning และ Documentation

### Documentation Generators
- **JSDoc**: สำหรับ JavaScript
- **Sphinx**: สำหรับ Python
- **GoDoc**: สำหรับ Golang

### Note Taking
- **Notion**: https://www.notion.so/
- **Obsidian**: https://obsidian.md/
- **Markdown editors**: Typora, Mark Text

## Security Tools

### Code Security
- **Snyk**: https://snyk.io/ (Vulnerability scanning)
- **OWASP ZAP**: https://www.zaproxy.org/ (Security testing)

### Password Management
- **1Password**: https://1password.com/
- **Bitwarden**: https://bitwarden.com/
- **LastPass**: https://www.lastpass.com/

## Productivity Tools

### Time Management
- **Pomodoro Timer**: เทคนิคการจัดการเวลา
- **RescueTime**: ติดตามการใช้เวลา
- **Toggl**: Time tracking

### Communication
- **Slack**: Team communication
- **Discord**: Community และ voice chat
- **Zoom**: Video conferencing

## การตั้งค่าสภาพแวดล้อมการพัฒนา

### สำหรับ JavaScript
1. ติดตั้ง Node.js
2. ติดตั้ง VS Code + Extensions
3. ตั้งค่า Git
4. สร้าง GitHub account

### สำหรับ Python
1. ติดตั้ง Python
2. ติดตั้ง VS Code + Python extension
3. เรียนรู้การใช้ virtual environments
4. ติดตั้ง pip packages ที่จำเป็น

### สำหรับ Golang
1. ติดตั้ง Go
2. ติดตั้ง VS Code + Go extension
3. ตั้งค่า GOPATH และ GOROOT
4. เรียนรู้ Go modules

---

*หมายเหตุ: เครื่องมือเหล่านี้จะช่วยให้การพัฒนาโปรแกรมเป็นไปอย่างมีประสิทธิภาพมากขึ้น เลือกใช้ตามความเหมาะสมและความต้องการของโปรเจกต์*
</content>