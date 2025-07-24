# JavaScript Answer Format - รูปแบบคำตอบ JavaScript

## รูปแบบการส่งคำตอบ

### 1. ไฟล์คำตอบ
- **ชื่อไฟล์**: `ep[episode]-ex[number]-answer.js`
- **ตัวอย่าง**: `ep01-ex01-answer.js`

### 2. โครงสร้างไฟล์คำตอบ
```javascript
// ============================================
// Exercise: [ชื่อโจทย์]
// Episode: [หมายเลข Episode]
// Student: [ชื่อผู้เรียน] (ถ้าต้องการ)
// Date: [วันที่ทำ]
// ============================================

// คำตอบของคุณ - Your Answer
[โค้ดคำตอบที่นี่]

// ทดสอบการทำงาน - Test your code
console.log("Testing...");
[โค้ดทดสอบ]
```

### 3. ตัวอย่างไฟล์คำตอบ
```javascript
// ============================================
// Exercise: Hello World
// Episode: 1
// Student: นักเรียน A
// Date: 2025-01-21
// ============================================

// คำตอบของคุณ - Your Answer
console.log("Hello, World!");
console.log("สวัสดีชาวโลก!");

// ทดสอบการทำงาน - Test your code
console.log("Testing...");
// โค้ดจะแสดงข้อความทักทายออกมา
```

## การตรวจสอบคำตอบ

### 1. การรันโค้ด
```bash
# รันไฟล์ JavaScript
node ep01-ex01-answer.js
```

### 2. การตรวจสอบผลลัพธ์
- ตรวจสอบว่าผลลัพธ์ตรงกับที่โจทย์กำหนด
- ตรวจสอบว่าไม่มี error
- ตรวจสอบรูปแบบการเขียนโค้ด

### 3. เกณฑ์การให้คะแนน
- **ถูกต้อง 100%**: โค้ดทำงานได้ ผลลัพธ์ถูกต้อง
- **ถูกต้อง 80%**: โค้ดทำงานได้ แต่ผลลัพธ์ไม่สมบูรณ์
- **ถูกต้อง 60%**: โค้ดมีข้อผิดพลาดเล็กน้อย
- **ถูกต้อง 40%**: โค้ดมีแนวคิดถูก แต่ไม่ทำงาน
- **ถูกต้อง 0%**: โค้ดผิดหรือไม่ส่ง

## ข้อผิดพลาดที่พบบ่อย

### 1. Syntax Errors
```javascript
// ผิด - Missing semicolon
console.log("Hello")

// ถูก - With semicolon
console.log("Hello");
```

### 2. Variable Errors
```javascript
// ผิด - Using undefined variable
console.log(name);

// ถูก - Declare variable first
let name = "John";
console.log(name);
```

### 3. String Errors
```javascript
// ผิด - Mixed quotes
console.log('Hello World");

// ถูก - Consistent quotes
console.log("Hello World");
```

## คำแนะนำการเขียนโค้ด

### 1. Code Style
- ใช้ semicolon ปิดท้ายทุกบรรทัด
- ใช้ camelCase สำหรับชื่อตัวแปร
- เว้นวรรครอบ operators
- ใช้ indent 2 หรือ 4 spaces

### 2. Best Practices
- ตั้งชื่อตัวแปรให้มีความหมาย
- เขียน comment อธิบายโค้ดที่ซับซ้อน
- ทดสอบโค้ดก่อนส่ง
- ใช้ console.log() ช่วยในการ debug

### 3. Common Functions
```javascript
// แสดงผลลัพธ์
console.log("message");

// รับ input (ใน Node.js)
const readline = require('readline');

// ตัวแปรพื้นฐาน
let number = 42;
let text = "Hello";
let isTrue = true;
```