# Exercise 4.2 - Variable Operations

## Exercise Information
- **ID**: ep04-ex02
- **Episode**: 4
- **Title**: Variable Operations - การดำเนินการกับตัวแปร
- **Difficulty**: easy
- **Estimated Time**: 20 minutes

## Description
ฝึกการทำงานกับตัวแปรและการเปลี่ยนแปลงค่า

## Instructions
1. สร้างตัวแปร score = 85
2. เพิ่มคะแนน 10 คะแนน
3. สร้างตัวแปร message เก็บข้อความ "Your score is: "
4. รวมข้อความกับคะแนน
5. แสดงผลลัพธ์

## Starter Code
```javascript
// การดำเนินการกับตัวแปร
// Variable operations

```

## Expected Output
```
Initial score: 85
After bonus: 95
Your score is: 95
```

## Solution
```javascript
// คำตอบ - Solution
let score = 85;
console.log("Initial score:", score);

score = score + 10;  // หรือ score += 10;
console.log("After bonus:", score);

let message = "Your score is: ";
console.log(message + score);
```

## Related Concepts
- Variable reassignment
- Arithmetic operations with variables
- String concatenation
- Compound assignment operators