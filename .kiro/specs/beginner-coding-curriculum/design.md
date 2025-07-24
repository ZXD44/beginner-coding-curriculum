# Design Document - หลักสูตรการเรียนเขียนโค้ดพื้นฐานสำหรับมือใหม่

## Overview

หลักสูตรนี้ออกแบบมาเพื่อสอนการเขียนโค้ดพื้นฐานสำหรับผู้เริ่มต้นที่มีความรู้ 0% โดยใช้วิธีการสอนแบบ Progressive Learning ที่แบ่งเป็น Episode ต่างๆ พร้อมระบบติดตามความคืบหน้าและโจทย์ฝึกหัด เน้นภาษา JavaScript, Python และ Golang พร้อมโปรเจกต์จริงที่สามารถนำไปใช้งานได้ทันที

## Architecture

### โครงสร้างหลักสูตร (Curriculum Structure)

```
beginner-coding-curriculum/
├── progress-tracker/
│   ├── overall-progress.json
│   ├── javascript-progress.json
│   ├── python-progress.json
│   └── golang-progress.json
├── episodes/
│   ├── ep01-introduction/
│   ├── ep02-setup-environment/
│   ├── ep03-basic-concepts/
│   ├── ep04-variables-datatypes/
│   ├── ep05-operators/
│   ├── ep06-control-structures/
│   ├── ep07-functions/
│   ├── ep08-data-structures/
│   ├── ep09-error-handling/
│   ├── ep10-file-operations/
│   ├── ep11-ai-vibe-coding/
│   └── ep12-final-projects/
├── languages/
│   ├── javascript/
│   ├── python/
│   └── golang/
├── exercises/
│   ├── javascript/
│   ├── python/
│   └── golang/
└── resources/
    ├── glossary.md
    ├── cheat-sheets/
    └── references/
```

### Episode Structure

แต่ละ Episode จะมีโครงสร้างดังนี้:

```
epXX-topic-name/
├── README.md (ภาพรวมและวัตถุประสงค์)
├── theory/
│   ├── javascript.md
│   ├── python.md
│   └── golang.md
├── examples/
│   ├── javascript/
│   ├── python/
│   └── golang/
├── exercises/
│   ├── javascript/
│   ├── python/
│   └── golang/
└── progress.json
```

## Components and Interfaces

### 1. Progress Tracking System

**ไฟล์:** `progress-tracker/`

- **overall-progress.json**: ติดตามความคืบหน้าโดยรวม
- **javascript-progress.json**: ติดตามความคืบหน้าเฉพาะ JavaScript
- **python-progress.json**: ติดตามความคืบหน้าเฉพาะ Python
- **golang-progress.json**: ติดตามความคืบหน้าเฉพาะ Golang

**โครงสร้างข้อมูล:**
```json
{
  "totalEpisodes": 12,
  "completedEpisodes": 0,
  "currentEpisode": 1,
  "overallProgress": 0,
  "episodeProgress": {
    "ep01": { "completed": false, "score": 0, "exercises": 0 },
    "ep02": { "completed": false, "score": 0, "exercises": 0 }
  },
  "lastUpdated": "2025-01-21"
}
```

### 2. Episode Content System

**ไฟล์:** `episodes/`

แต่ละ Episode จะมี:
- **README.md**: ภาพรวม วัตถุประสงค์ และแผนการเรียน
- **theory/**: เนื้อหาทฤษฎีแยกตามภาษา
- **examples/**: ตัวอย่างโค้ดพร้อมคำอธิบาย
- **exercises/**: โจทย์ฝึกหัดและเฉลย

### 3. Language-Specific Content

**ไฟล์:** `languages/`

- **javascript/**: เนื้อหาเฉพาะ JavaScript
- **python/**: เนื้อหาเฉพาะ Python
- **golang/**: เนื้อหาเฉพาะ Golang

แต่ละภาษาจะมี:
- **basics.md**: พื้นฐานของภาษา
- **syntax-guide.md**: คู่มือ syntax
- **best-practices.md**: แนวปฏิบัติที่ดี
- **common-errors.md**: ข้อผิดพลาดที่พบบ่อย

## Data Models

### Episode Model
```json
{
  "id": "ep01",
  "title": "Introduction to Programming",
  "description": "เรียนรู้พื้นฐานการเขียนโปรแกรม",
  "difficulty": "beginner",
  "estimatedTime": "2 hours",
  "prerequisites": [],
  "objectives": ["เข้าใจแนวคิดการเขียนโปรแกรม", "รู้จักภาษาโปรแกรมมิ่ง"],
  "languages": ["javascript", "python", "golang"],
  "exercises": 5,
  "unlocked": true
}
```

### Progress Model
```json
{
  "userId": "learner",
  "episodeId": "ep01",
  "completed": false,
  "progress": 60,
  "exercisesCompleted": 3,
  "totalExercises": 5,
  "timeSpent": 90,
  "lastAccessed": "2025-01-21T10:30:00Z"
}
```

### Exercise Model
```json
{
  "id": "ex01",
  "episodeId": "ep01",
  "language": "javascript",
  "title": "สร้างตัวแปรแรก",
  "description": "ฝึกสร้างตัวแปรและแสดงผล",
  "difficulty": "easy",
  "instructions": "สร้างตัวแปร name และใส่ชื่อของคุณ",
  "starterCode": "// เขียนโค้ดที่นี่",
  "solution": "let name = 'Your Name';\nconsole.log(name);",
  "hints": ["ใช้ let หรือ const", "อย่าลืม semicolon"],
  "testCases": []
}
```

## Error Handling

### 1. Content Loading Errors
- ตรวจสอบไฟล์ที่หายไปหรือเสียหาย
- แสดงข้อความแจ้งเตือนที่เป็นมิตร
- ให้ทางเลือกในการดาวน์โหลดเนื้อหาใหม่

### 2. Progress Tracking Errors
- สำรองข้อมูลความคืบหน้าอัตโนมัติ
- กู้คืนข้อมูลเมื่อเกิดข้อผิดพลาด
- แจ้งเตือนเมื่อไม่สามารถบันทึกความคืบหน้าได้

### 3. Exercise Validation Errors
- ตรวจสอบ syntax ก่อนรันโค้ด
- แสดงข้อผิดพลาดที่เข้าใจง่าย
- ให้คำแนะนำในการแก้ไข

## Testing Strategy

### 1. Content Testing
- **Unit Tests**: ทดสอบการโหลดเนื้อหาแต่ละ Episode
- **Integration Tests**: ทดสอบการเชื่อมโยงระหว่าง Episode
- **Content Validation**: ตรวจสอบความถูกต้องของเนื้อหาและตัวอย่างโค้ด

### 2. Progress Tracking Testing
- **Data Persistence Tests**: ทดสอบการบันทึกและโหลดความคืบหน้า
- **Calculation Tests**: ทดสอบการคำนวณเปอร์เซ็นต์ความคืบหน้า
- **Synchronization Tests**: ทดสอบการซิงค์ข้อมูลระหว่างภาษา

### 3. Exercise Testing
- **Code Execution Tests**: ทดสอบการรันโค้ดของผู้เรียน
- **Validation Tests**: ทดสอบการตรวจสอบคำตอบ
- **Hint System Tests**: ทดสอบระบบให้คำใบ้

### 4. User Experience Testing
- **Navigation Tests**: ทดสอบการเดินทางระหว่าง Episode
- **Accessibility Tests**: ทดสอบการเข้าถึงสำหรับผู้ใช้ทุกกลุ่ม
- **Performance Tests**: ทดสอบความเร็วในการโหลดเนื้อหา

## Episode Breakdown

### Phase 1: Foundation (Episodes 1-4)
- **EP01**: Introduction to Programming
- **EP02**: Setting Up Development Environment  
- **EP03**: Basic Programming Concepts
- **EP04**: Variables and Data Types

### Phase 2: Core Concepts (Episodes 5-8)
- **EP05**: Operators and Expressions
- **EP06**: Control Structures (if/else, loops)
- **EP07**: Functions and Methods
- **EP08**: Data Structures (Arrays, Objects)

### Phase 3: Advanced Basics (Episodes 9-10)
- **EP09**: Error Handling and Debugging
- **EP10**: File Operations and I/O

### Phase 4: Modern Development (Episodes 11-12)
- **EP11**: AI-Vibe Coding and Tool Integration
- **EP12**: Final Projects and Portfolio

## AI-Vibe Coding Integration

### Learning Path
1. **Episode 11**: แนะนำ AI tools และ prompt engineering
2. **Practical Examples**: ตัวอย่างการใช้ AI ในการเขียนโค้ด
3. **Best Practices**: แนวทางการใช้ AI อย่างมีประสิทธิภาพ
4. **Hands-on Practice**: ฝึกใช้ AI tools จริง

### Tools Coverage
- **Code Generation**: การใช้ AI สร้างโค้ด
- **Code Review**: การใช้ AI ตรวจสอบโค้ด
- **Debugging**: การใช้ AI ช่วยแก้ไขข้อผิดพลาด
- **Documentation**: การใช้ AI เขียนเอกสาร

## Real-World Projects (การใช้งานจริง)

### Project Categories
หลักสูตรจะมีโปรเจกต์จริงที่สามารถนำไปใช้งานได้ทันที:

#### JavaScript Projects
- **Web Calculator**: เครื่องคิดเลขบนเว็บที่ใช้งานได้จริง
- **Todo List App**: แอปจัดการงานพร้อม localStorage
- **Weather Dashboard**: แดชบอร์ดสภาพอากาศที่เชื่อมต่อ API จริง
- **Personal Portfolio**: เว็บไซต์ส่วนตัวที่พร้อม deploy

#### Python Projects
- **File Organizer**: โปรแกรมจัดระเบียบไฟล์อัตโนมัติ
- **Data Analyzer**: เครื่องมือวิเคราะห์ข้อมูล CSV
- **Web Scraper**: โปรแกรมดึงข้อมูลจากเว็บไซต์
- **API Server**: เซิร์ฟเวอร์ API ง่ายๆ ด้วย Flask

#### Golang Projects
- **CLI Tool**: เครื่องมือ command line ที่ใช้งานได้จริง
- **REST API**: API server ด้วย Gin framework
- **File Server**: เซิร์ฟเวอร์ไฟล์ที่มีประสิทธิภาพ
- **Concurrent Downloader**: โปรแกรมดาวน์โหลดไฟล์แบบ concurrent

### Project Progression
1. **Mini Projects**: โปรเจกต์เล็กๆ ในแต่ละ Episode
2. **Integration Projects**: โปรเจกต์ที่รวมหลายแนวคิด
3. **Capstone Projects**: โปรเจกต์จบหลักสูตรที่ครบถ้วน
4. **Portfolio Ready**: โปรเจกต์ที่พร้อมใส่ใน portfolio

## Golang-Specific Features

### Why Golang for Beginners
- **Simple Syntax**: ไวยากรณ์ที่เรียนรู้ง่าย
- **Fast Compilation**: คอมไพล์เร็ว เหมาะสำหรับการเรียนรู้
- **Built-in Concurrency**: เรียนรู้ concurrent programming
- **Industry Demand**: ความต้องการในตลาดงานสูง

### Golang Learning Path
1. **Basic Syntax**: ตัวแปร, ฟังก์ชัน, structs
2. **Interfaces**: การใช้งาน interfaces
3. **Goroutines**: concurrent programming พื้นฐาน
4. **Web Development**: สร้าง web server และ API
5. **Testing**: การเขียน unit tests
6. **Deployment**: การ deploy แอปพลิเคชัน

### Golang Advantages for Career
- **Backend Development**: เหมาะสำหรับ backend services
- **DevOps Tools**: หลาย tools ใน DevOps เขียนด้วย Go
- **Cloud Native**: ใช้กันมากใน cloud applications
- **High Performance**: ประสิทธิภาพสูงเหมาะสำหรับ production

## Career Readiness Features

### Job Market Preparation
- **Resume Building**: คำแนะนำการเขียน resume สำหรับ developer
- **Interview Prep**: เตรียมตัวสัมภาษณ์งาน
- **Portfolio Creation**: สร้าง portfolio ที่น่าสนใจ
- **GitHub Best Practices**: การใช้ Git และ GitHub อย่างมืออาชีพ

### Industry Standards
- **Code Quality**: มาตรฐานการเขียนโค้ดที่ดี
- **Documentation**: การเขียนเอกสารที่ชัดเจน
- **Testing**: การเขียน tests ที่มีประสิทธิภาพ
- **Version Control**: การใช้ Git อย่างถูกต้อง

### Next Steps Guidance
- **Advanced Learning Paths**: เส้นทางการเรียนรู้ต่อ
- **Specialization Areas**: สาขาที่สามารถเชี่ยวชาญ
- **Community Resources**: ชุมชนและแหล่งเรียนรู้
- **Continuous Learning**: การเรียนรู้ตลอดชีวิต