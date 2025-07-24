# Exercise 4.1 - Create Variables

## Exercise Information
- **ID**: ep04-ex01
- **Episode**: 4
- **Title**: Create Variables - สร้างตัวแปร
- **Difficulty**: easy
- **Estimated Time**: 15 minutes

## Description
เรียนรู้การสร้างและใช้งานตัวแปรประเภทต่างๆ ใน JavaScript

## Instructions
1. สร้างตัวแปรเก็บชื่อ (string)
2. สร้างตัวแปรเก็บอายุ (number)
3. สร้างตัวแปรเก็บสถานะนักเรียน (boolean)
4. แสดงค่าและชนิดของตัวแปรทั้งหมด

## Starter Code
```javascript
// สร้างตัวแปรประเภทต่างๆ
// Create different types of variables

```

## Expected Output
```
Name: สมชาย (type: string)
Age: 20 (type: number)
Is Student: true (type: boolean)
```

## Solution
```javascript
// คำตอบ - Solution
let name = "สมชาย";
let age = 20;
let isStudent = true;

console.log("Name:", name, "(type:", typeof name + ")");
console.log("Age:", age, "(type:", typeof age + ")");
console.log("Is Student:", isStudent, "(type:", typeof isStudent + ")");
```

## Related Concepts
- Variable declaration (let)
- Data types (string, number, boolean)
- typeof operator