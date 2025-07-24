# Control Structures ใน JavaScript

## บทนำ (Introduction)

Control Structures ใน JavaScript เป็นเครื่องมือที่ช่วยให้เราควบคุมการทำงานของโปรแกรมได้ เราสามารถสั่งให้โปรแกรมตัดสินใจ ทำงานซ้ำ หรือกระโดดไปยังส่วนต่างๆ ของโค้ดได้

## 1. Conditional Statements (คำสั่งเงื่อนไข)

### 1.1 if Statement

```javascript
if (condition) {
    // โค้ดที่จะทำงานเมื่อเงื่อนไขเป็นจริง
}
```
**ตัวอย่าง:**
```javascript
let age = 18;

if (age >= 18) {
    console.log("คุณสามารถออกเสียงเลือกตั้งได้");
}
```
### 1.2 if-else Statement

```javascript
if (condition) {
    // โค้ดเมื่อเงื่อนไขเป็นจริง
} else {
    // โค้ดเมื่อเงื่อนไขเป็นเท็จ
}
```
**ตัวอย่าง:**
```javascript
let score = 75;

if (score >= 80) {
    console.log("เกรด A");
} else {
    console.log("เกรด B หรือต่ำกว่า");
}
```
### 1.3 else if Statement

```javascript
if (condition1) {
    // โค้ดสำหรับเงื่อนไขที่ 1
} else if (condition2) {
    // โค้ดสำหรับเงื่อนไขที่ 2
} else {
    // โค้ดเมื่อไม่มีเงื่อนไขไหนเป็นจริง
}
```
**ตัวอย่าง:**
```javascript
let score = 85;

if (score >= 90) {
    console.log("เกรด A+");
} else if (score >= 80) {
    console.log("เกรด A");
} else if (score >= 70) {
    console.log("เกรด B");
} else if (score >= 60) {
    console.log("เกรด C");
} else {
    console.log("เกรด F");
}
```
### 1.4 Ternary Operator (เงื่อนไขแบบสั้น)

```javascript
condition ? valueIfTrue : valueIfFalse
```
**ตัวอย่าง:**
```javascript
let age = 20;
let status = age >= 18 ? "ผู้ใหญ่" : "เด็ก";
console.log(status); // ผู้ใหญ่
```
### 1.5 switch Statement

```javascript
switch (expression) {
    case value1:
        // โค้ดสำหรับ value1
        break;
    case value2:
        // โค้ดสำหรับ value2
        break;
    default:
        // โค้ดเมื่อไม่ตรงกับ case ไหน
}
```
**ตัวอย่าง:**
```javascript
let day = "จันทร์";

switch (day) {
    case "จันทร์":
        console.log("วันแรกของสัปดาห์");
        break;
    case "ศุกร์":
        console.log("วันสุดท้ายของสัปดาห์ทำงาน");
        break;
    case "เสาร์":
    case "อาทิตย์":
        console.log("วันหยุดสุดสัปดาห์");
        break;
    default:
        console.log("วันธรรมดา");
}
```
## 2. Loops (การวนซ้ำ)

### 2.1 for Loop

```javascript
for (initialization; condition; increment) {
    // โค้ดที่จะทำซ้ำ
}
```
**ตัวอย่าง:**
```javascript
// นับจาก 1 ถึง 5
for (let i = 1; i <= 5; i++) {
    console.log("รอบที่ " + i);
}

// วนลูปผ่าน array
let fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"];
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
```
### 2.2 for...of Loop (สำหรับ arrays และ iterables)

```javascript
for (let item of iterable) {
    // โค้ดที่จะทำซ้ำ
}
```
**ตัวอย่าง:**
```javascript
let numbers = [1, 2, 3, 4, 5];

for (let number of numbers) {
    console.log(number * 2);
}
```
### 2.3 for...in Loop (สำหรับ objects)

```javascript
for (let key in object) {
    // โค้ดที่จะทำซ้ำ
}
```
**ตัวอย่าง:**
```javascript
let person = {
    name: "สมชาย",
    age: 25,
    city: "กรุงเทพ"
};

for (let key in person) {
    console.log(key + ": " + person[key]);
}
```
### 2.4 while Loop

```javascript
while (condition) {
    // โค้ดที่จะทำซ้ำ
}
```
**ตัวอย่าง:**
```javascript
let count = 1;

while (count <= 5) {
    console.log("นับ: " + count);
    count++; // สำคัญ! ต้องอัพเดทตัวแปรไม่งั้นจะเป็น infinite loop
}
```
### 2.5 do...while Loop

```javascript
do {
    // โค้ดที่จะทำซ้ำ (ทำอย่างน้อย 1 ครั้ง)
} while (condition);
```
**ตัวอย่าง:**
```javascript
let input;

do {
    input = prompt("กรุณาใส่ตัวเลข (หรือ 'quit' เพื่อออก):");
    if (input !== "quit") {
        console.log("คุณใส่: " + input);
    }
} while (input !== "quit");
```
## 3. Loop Control (การควบคุม Loop)

### 3.1 break Statement

ใช้เพื่อออกจาก loop ทันที

```javascript
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break; // ออกจาก loop เมื่อ i เท่ากับ 5
    }
    console.log(i);
}
// จะพิมพ์: 1, 2, 3, 4
```
### 3.2 continue Statement

ใช้เพื่อข้ามรอบปัจจุบันและไปรอบถัดไป

```javascript
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue; // ข้ามรอบที่ i เท่ากับ 3
    }
    console.log(i);
}
// จะพิมพ์: 1, 2, 4, 5
```
## 4. Nested Structures (โครงสร้างซ้อน)

### 4.1 Nested if Statements

```javascript
let weather = "แดด";
let temperature = 35;

if (weather === "แดด") {
    if (temperature > 30) {
        console.log("อากาศร้อนมาก ควรอยู่ในร่ม");
    } else {
        console.log("อากาศดี เหมาะสำหรับออกไปข้างนอก");
    }
} else if (weather === "ฝน") {
    console.log("ควรพกร่ม");
}
```
### 4.2 Nested Loops

```javascript
// สร้างตารางคูณ
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }
    console.log("---"); // แยกแต่ละชุด
}
```
## 5. Practical Examples (ตัวอย่างการใช้งานจริง)

### 5.1 Input Validation

```javascript
function validateAge(age) {
    if (age < 0) {
        return "อายุไม่สามารถเป็นลบได้";
    } else if (age > 150) {
        return "อายุไม่สามารถมากกว่า 150 ปี";
    } else if (age >= 18) {
        return "ผู้ใหญ่";
    } else {
        return "เด็ก";
    }
}

console.log(validateAge(25)); // ผู้ใหญ่
console.log(validateAge(-5)); // อายุไม่สามารถเป็นลบได้
```
### 5.2 Menu System

```javascript
function showMenu() {
    let choice;
    
    do {
        console.log("\n=== เมนูหลัก ===");
        console.log("1. ดูข้อมูลส่วนตัว");
        console.log("2. แก้ไขข้อมูล");
        console.log("3. ออกจากระบบ");
        
        choice = prompt("เลือกเมนู (1-3):");
        
        switch (choice) {
            case "1":
                console.log("แสดงข้อมูลส่วนตัว...");
                break;
            case "2":
                console.log("แก้ไขข้อมูล...");
                break;
            case "3":
                console.log("ออกจากระบบ");
                break;
            default:
                console.log("กรุณาเลือกเมนู 1-3 เท่านั้น");
        }
    } while (choice !== "3");
}
```
### 5.3 Array Processing

```javascript
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = [];
let oddNumbers = [];

for (let number of numbers) {
    if (number % 2 === 0) {
        evenNumbers.push(number);
    } else {
        oddNumbers.push(number);
    }
}

console.log("เลขคู่:", evenNumbers);
console.log("เลขคี่:", oddNumbers);
```
## 6. Best Practices (แนวปฏิบัติที่ดี)

### 6.1 ใช้ Curly Braces เสมอ

```javascript
// ดี
if (condition) {
    doSomething();
}

// หลีกเลี่ยง (แม้ว่าจะทำงานได้)
if (condition)
    doSomething();
```
### 6.2 ใช้ === แทน ==

```javascript
// ดี
if (value === 5) {
    // ...
}

// หลีกเลี่ยง
if (value == 5) {
    // ...
}
```
### 6.3 ตั้งชื่อตัวแปรให้มีความหมาย

```javascript
// ดี
for (let studentIndex = 0; studentIndex < students.length; studentIndex++) {
    // ...
}

// หลีกเลี่ยง
for (let i = 0; i < s.length; i++) {
    // ...
}
```
### 6.4 หลีกเลี่ยง Nested Loops ที่ลึกเกินไป

```javascript
// หลีกเลี่ยง
for (let i = 0; i < 100; i++) {
    for (let j = 0; j < 100; j++) {
        for (let k = 0; k < 100; k++) {
            // โค้ดซับซ้อนเกินไป
        }
    }
}

// ดีกว่า - แยกเป็นฟังก์ชัน
function processData(i, j) {
    for (let k = 0; k < 100; k++) {
        // ...
    }
}

for (let i = 0; i < 100; i++) {
    for (let j = 0; j < 100; j++) {
        processData(i, j);
    }
}
```
## 7. Common Mistakes (ข้อผิดพลาดที่พบบ่อย)

### 7.1 Assignment vs Comparison

```javascript
// ผิด
if (x = 5) { // ใช้ = แทน ===
    // ...
}

// ถูก
if (x === 5) {
    // ...
}
```
### 7.2 Infinite Loops

```javascript
// ผิด - infinite loop
let i = 0;
while (i < 10) {
    console.log(i);
    // ลืมเพิ่มค่า i
}

// ถูก
let i = 0;
while (i < 10) {
    console.log(i);
    i++; // อย่าลืมเพิ่มค่า
}
```
### 7.3 Missing Break in Switch

```javascript
// ผิด
switch (day) {
    case "จันทร์":
        console.log("วันจันทร์");
        // ลืม break จะทำให้ทำงานต่อไปเรื่อยๆ
    case "อังคาร":
        console.log("วันอังคาร");
        break;
}

// ถูก
switch (day) {
    case "จันทร์":
        console.log("วันจันทร์");
        break; // อย่าลืม break
    case "อังคาร":
        console.log("วันอังคาร");
        break;
}
```
## สรุป (Summary)

Control Structures ใน JavaScript ประกอบด้วย:

1. **Conditional Statements**: if, else, else if, switch, ternary operator
2. **Loops**: for, for...of, for...in, while, do...while
3. **Loop Control**: break, continue
4. **Best Practices**: ใช้ curly braces, ใช้ ===, ตั้งชื่อตัวแปรให้ดี

การเรียนรู้ Control Structures เป็นพื้นฐานสำคัญที่จะช่วยให้คุณเขียนโปรแกรมที่ซับซ้อนและมีประสิทธิภาพได้ ฝึกฝนให้มากๆ เพื่อให้เกิดความชำนาญ!