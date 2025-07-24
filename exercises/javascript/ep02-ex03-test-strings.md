# Exercise 2.3 - Test String Operations

## Exercise Information
- **ID**: ep02-ex03
- **Episode**: 2
- **Title**: Test String Operations - ทดสอบการจัดการข้อความ
- **Difficulty**: easy
- **Estimated Time**: 15 minutes

## Description
ทดสอบการทำงานของการจัดการข้อความ (string) ใน JavaScript

## Instructions
1. สร้างตัวแปรเก็บชื่อ "JavaScript"
2. สร้างตัวแปรเก็บข้อความ "Programming"
3. รวมข้อความทั้งสอง
4. แสดงความยาวของข้อความ
5. แปลงเป็นตัวพิมพ์ใหญ่และเล็ก

## Starter Code
```javascript
// ทดสอบการจัดการข้อความ
// Test string operations

```

## Expected Output
```
Language: JavaScript
Subject: Programming
Combined: JavaScript Programming
Length: 21
Uppercase: JAVASCRIPT PROGRAMMING
Lowercase: javascript programming
String operations test completed!
```

## Solution
```javascript
// คำตอบ - Solution
let language = "JavaScript";
let subject = "Programming";
let combined = language + " " + subject;

console.log("Language:", language);
console.log("Subject:", subject);
console.log("Combined:", combined);
console.log("Length:", combined.length);
console.log("Uppercase:", combined.toUpperCase());
console.log("Lowercase:", combined.toLowerCase());
console.log("String operations test completed!");
```

## Related Concepts
- String variables
- String concatenation
- String methods (length, toUpperCase, toLowerCase)
- Variable declaration