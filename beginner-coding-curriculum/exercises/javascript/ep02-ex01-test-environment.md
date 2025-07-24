# Exercise 2.1 - Test JavaScript Environment

## Exercise Information
- **ID**: ep02-ex01
- **Episode**: 2
- **Title**: Test JavaScript Environment - ทดสอบสภาพแวดล้อม JavaScript
- **Difficulty**: easy
- **Estimated Time**: 10 minutes

## Description
ทดสอบว่าสภาพแวดล้อม JavaScript ของคุณทำงานได้ถูกต้อง

## Instructions
1. สร้างไฟล์ test-environment.js
2. แสดงข้อความ "JavaScript is working!"
3. แสดงเวอร์ชันของ Node.js (ถ้าใช้ Node.js)
4. รันไฟล์และตรวจสอบผลลัพธ์

## Starter Code
```javascript
// ทดสอบสภาพแวดล้อม JavaScript
// Test JavaScript environment

```

## Expected Output
```
JavaScript is working!
Node.js version: [version]
```

## Hints
- ใช้ `console.log()` แสดงข้อความ
- ใช้ `process.version` เพื่อดูเวอร์ชัน Node.js
- รันด้วยคำสั่ง `node test-environment.js`

## Solution
```javascript
// คำตอบ - Solution
console.log("JavaScript is working!");
console.log("Node.js version:", process.version);
console.log("Environment test completed successfully!");
```

## Explanation
- `process.version` แสดงเวอร์ชันของ Node.js
- การทดสอบนี้ยืนยันว่า JavaScript environment ทำงานได้
- ถ้าเห็นผลลัพธ์แสดงว่าการติดตั้งสำเร็จ

## Related Concepts
- Environment testing
- Node.js process object
- Basic debugging