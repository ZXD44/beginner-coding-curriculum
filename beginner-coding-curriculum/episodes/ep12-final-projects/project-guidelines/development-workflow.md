# Development Workflow Guide - คู่มือกระบวนการพัฒนา

## ทำไมต้องมี Workflow?

Development Workflow คือขั้นตอนการทำงานที่เป็นระบบ ช่วยให้:
- **ทำงานมีประสิทธิภาพ** - รู้ว่าต้องทำอะไรในแต่ละขั้นตอน
- **ลดข้อผิดพลาด** - มีการตรวจสอบในทุกขั้นตอน
- **ง่ายต่อการแก้ไข** - สามารถย้อนกลับไปแก้ไขได้
- **เตรียมพร้อมสำหรับการทำงานจริง** - ใช้วิธีการแบบมืออาชีพ

## Git Workflow พื้นฐาน

### 1. การตั้งค่าเริ่มต้น

```bash
# สร้าง repository ใหม่
git init
git add README.md
git commit -m "Initial commit"

# เชื่อมต่อกับ GitHub
git remote add origin https://github.com/username/project-name.git
git push -u origin main
```

### 2. Feature Branch Workflow

```bash
# สร้าง branch ใหม่สำหรับฟีเจอร์
git checkout -b feature/add-todo-functionality

# ทำงานและ commit เป็นระยะ
git add .
git commit -m "Add basic todo structure"

# Push branch ขึ้น GitHub
git push origin feature/add-todo-functionality

# เมื่อเสร็จแล้ว merge กลับ main
git checkout main
git merge feature/add-todo-functionality
git push origin main

# ลบ branch ที่ไม่ใช้แล้ว
git branch -d feature/add-todo-functionality
```

### 3. Commit Message Best Practices

#### รูปแบบ Commit Message:
```
type(scope): description

[optional body]

[optional footer]
```

#### ประเภท Commit:
- **feat**: ฟีเจอร์ใหม่
- **fix**: แก้ไข bug
- **docs**: เปลี่ยนแปลงเอกสาร
- **style**: เปลี่ยนแปลง formatting (ไม่กระทบโค้ด)
- **refactor**: ปรับปรุงโค้ดโดยไม่เพิ่มฟีเจอร์หรือแก้ bug
- **test**: เพิ่มหรือแก้ไขการทดสอบ
- **chore**: งานบำรุงรักษา

#### ตัวอย่าง:
```bash
git commit -m "feat: add todo item creation functionality"
git commit -m "fix: resolve localStorage data persistence issue"
git commit -m "docs: update README with installation instructions"
git commit -m "style: improve button hover effects"
git commit -m "refactor: extract todo item component"
```

## Development Cycle

### 1. Planning Phase (วางแผน)

```markdown
## Daily Planning Checklist
- [ ] ทบทวนเป้าหมายของวัน
- [ ] เลือกงานที่จะทำ (1-3 งาน)
- [ ] ประมาณเวลาที่ใช้
- [ ] เตรียม environment และ tools
```

### 2. Development Phase (พัฒนา)

#### Red-Green-Refactor Cycle (TDD):
```
🔴 Red: เขียน test ที่ fail
🟢 Green: เขียนโค้ดให้ test ผ่าน
🔵 Refactor: ปรับปรุงโค้ดให้ดีขึ้น
```

#### Development Loop:
```
1. เขียนโค้ด (15-30 นาที)
2. ทดสอบการทำงาน
3. Commit การเปลี่ยนแปลง
4. ทำซ้ำ
```

### 3. Testing Phase (ทดสอบ)

#### ประเภทการทดสอบ:
```markdown
## Testing Checklist
### Unit Testing
- [ ] ทดสอบฟังก์ชันแต่ละตัว
- [ ] ทดสอบ edge cases
- [ ] ทดสอบ error handling

### Integration Testing
- [ ] ทดสอบการทำงานร่วมกันของส่วนต่างๆ
- [ ] ทดสอบ API calls
- [ ] ทดสอบ database operations

### User Acceptance Testing
- [ ] ทดสอบการใช้งานจริง
- [ ] ทดสอบใน browser ต่างๆ
- [ ] ทดสอบใน device ต่างๆ
```

### 4. Code Review Phase (ตรวจสอบโค้ด)

#### Self Code Review Checklist:
```markdown
## Code Quality
- [ ] โค้ดอ่านง่าย มีความหมายชัดเจน
- [ ] ตัวแปรและฟังก์ชันมีชื่อที่เหมาะสม
- [ ] ไม่มีโค้ดที่ซ้ำซ้อน (DRY principle)
- [ ] มี comments ในส่วนที่ซับซ้อน

## Functionality
- [ ] ฟีเจอร์ทำงานตามที่กำหนด
- [ ] จัดการ error cases ได้
- [ ] Performance ยอมรับได้
- [ ] Security considerations

## Standards
- [ ] ใช้ coding style ที่สม่ำเสมอ
- [ ] ตาม best practices ของภาษา
- [ ] ไม่มี console.log หรือ debug code
- [ ] ไฟล์มีการจัดระเบียบดี
```

## Project Structure Best Practices

### JavaScript Project Structure:
```
project-name/
├── src/
│   ├── components/
│   ├── utils/
│   ├── styles/
│   └── main.js
├── tests/
├── docs/
├── public/
├── package.json
├── README.md
└── .gitignore
```

### Python Project Structure:
```
project-name/
├── src/
│   ├── models/
│   ├── services/
│   ├── utils/
│   └── main.py
├── tests/
├── docs/
├── requirements.txt
├── README.md
└── .gitignore
```

### Golang Project Structure:
```
project-name/
├── cmd/
├── internal/
├── pkg/
├── api/
├── web/
├── configs/
├── scripts/
├── tests/
├── docs/
├── go.mod
├── README.md
└── .gitignore
```

## Environment Management

### 1. Development Environment

```bash
# JavaScript
npm install
npm run dev

# Python
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py

# Golang
go mod init project-name
go mod tidy
go run main.go
```

### 2. Environment Variables

#### .env file:
```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=myproject

# API Keys
API_KEY=your-api-key-here
SECRET_KEY=your-secret-key

# Environment
NODE_ENV=development
DEBUG=true
```

#### .env.example:
```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your-database-name

# API Keys
API_KEY=your-api-key-here
SECRET_KEY=your-secret-key

# Environment
NODE_ENV=development
DEBUG=true
```

## Debugging Workflow

### 1. การแก้ไข Bug

```markdown
## Bug Fixing Process
1. **Reproduce the bug** - ทำให้ bug เกิดขึ้นซ้ำได้
2. **Isolate the problem** - หาจุดที่เป็นสาเหตุ
3. **Fix the issue** - แก้ไขปัญหา
4. **Test the fix** - ทดสอบว่าแก้ไขแล้ว
5. **Prevent regression** - เขียน test เพื่อป้องกันปัญหาซ้ำ
```

### 2. Debugging Tools

#### JavaScript:
```javascript
// Console debugging
console.log('Debug info:', variable);
console.table(arrayData);
console.error('Error:', error);

// Browser DevTools
debugger; // จุดหยุดใน browser

// Performance monitoring
console.time('operation');
// ... code to measure
console.timeEnd('operation');
```

#### Python:
```python
# Print debugging
print(f"Debug info: {variable}")

# Python debugger
import pdb; pdb.set_trace()

# Logging
import logging
logging.basicConfig(level=logging.DEBUG)
logging.debug("Debug message")
```

#### Golang:
```go
// Print debugging
fmt.Printf("Debug info: %+v\n", variable)

// Delve debugger
// go install github.com/go-delve/delve/cmd/dlv@latest
// dlv debug

// Logging
log.Printf("Debug info: %+v", variable)
```

## Performance Optimization

### 1. Code Performance

```markdown
## Performance Checklist
- [ ] ใช้ algorithms ที่มีประสิทธิภาพ
- [ ] หลีกเลี่ยง nested loops ที่ไม่จำเป็น
- [ ] ใช้ caching เมื่อเหมาะสม
- [ ] Optimize database queries
- [ ] Minimize API calls
```

### 2. Web Performance

```markdown
## Web Performance
- [ ] Optimize images (compress, proper format)
- [ ] Minify CSS/JavaScript
- [ ] Use CDN สำหรับ libraries
- [ ] Enable gzip compression
- [ ] Lazy loading สำหรับ images
```

## Documentation Workflow

### 1. Code Documentation

```javascript
/**
 * Calculates the total price including tax
 * @param {number} price - The base price
 * @param {number} taxRate - The tax rate (0.1 for 10%)
 * @returns {number} The total price including tax
 */
function calculateTotalPrice(price, taxRate) {
    return price * (1 + taxRate);
}
```

### 2. README Template

```markdown
# Project Name

Brief description of what this project does.

## Features

- Feature 1
- Feature 2
- Feature 3

## Installation

```bash
# Clone the repository
git clone https://github.com/username/project-name.git

# Install dependencies
npm install

# Run the project
npm start
```

## Usage

Explain how to use your project with examples.

## Contributing

Guidelines for contributing to the project.

## License

This project is licensed under the MIT License.
```

## Daily Workflow Example

### Morning Routine (15 นาที)
```markdown
- [ ] ดู GitHub notifications
- [ ] ทบทวนแผนงานของวัน
- [ ] Pull latest changes
- [ ] ตรวจสอบ development environment
```

### Development Session (2-4 ชั่วโมง)
```markdown
- [ ] เลือกงาน 1 งานจาก backlog
- [ ] สร้าง feature branch
- [ ] พัฒนาและทดสอบ
- [ ] Commit และ push
- [ ] สร้าง pull request (ถ้าทำงานเป็นทีม)
```

### End of Day (10 นาที)
```markdown
- [ ] Commit งานที่ทำค้างไว้
- [ ] อัพเดท progress
- [ ] วางแผนงานวันถัดไป
- [ ] Backup งานสำคัญ
```

## สรุป

Development Workflow ที่ดีจะช่วยให้:
- **ทำงานมีระบบ** และมีประสิทธิภาพ
- **ลดข้อผิดพลาด** และแก้ไขได้ง่าย
- **ติดตามความคืบหน้า** ได้ชัดเจน
- **เตรียมพร้อมสำหรับการทำงานจริง**

**จำไว้**: Workflow ที่ดีคือ workflow ที่คุณทำได้สม่ำเสมอ เริ่มจากง่ายๆ แล้วค่อยปรับปรุงไปเรื่อยๆ!

**ขั้นตอนถัดไป**: เลือก workflow ที่เหมาะกับโปรเจกต์ของคุณ และเริ่มใช้เลย! 🚀