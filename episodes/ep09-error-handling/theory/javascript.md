# JavaScript Error Handling and Debugging

## ประเภทของ Errors ใน JavaScript

### 1. Syntax Errors
ข้อผิดพลาดในการเขียน syntax

```javascript
// ผิด - ขาด closing bracket
if (true) {
    console.log("Hello");
}

// ถูก
if (true) {
    console.log("Hello");
}
```
### 2. Reference Errors
ข้อผิดพลาดเมื่อเรียกใช้ตัวแปรที่ไม่มีอยู่

```javascript
// ผิด - ตัวแปร myVariable ไม่ได้ประกาศ
console.log(myVariable);

// ถูก
let myVariable = "Hello";
console.log(myVariable);
```
### 3. Type Errors
ข้อผิดพลาดเมื่อใช้ข้อมูลผิดประเภท

```javascript
// ผิด - ไม่สามารถเรียก method บน null
let data = null;
data.length; // TypeError

// ถูก - ตรวจสอบก่อนใช้
let data = null;
if (data !== null) {
    console.log(data.length);
}
```
## Try/Catch Statements

### พื้นฐาน Try/Catch

```javascript
try {
    // โค้ดที่อาจเกิด error
    let result = riskyOperation();
    console.log(result);
} catch (error) {
    // จัดการ error
    console.log("เกิดข้อผิดพลาด:", error.message);
}
```
### Try/Catch/Finally

```javascript
try {
    // โค้ดที่อาจเกิด error
    let data = JSON.parse(jsonString);
    console.log(data);
} catch (error) {
    // จัดการ error
    console.log("JSON parsing failed:", error.message);
} finally {
    // โค้ดที่จะรันเสมอ
    console.log("การประมวลผลเสร็จสิ้น");
}
```
### การ Throw Error เอง

```javascript
function divide(a, b) {
    if (b === 0) {
        throw new Error("ไม่สามารถหารด้วยศูนย์ได้");
    }
    return a / b;
}

try {
    let result = divide(10, 0);
    console.log(result);
} catch (error) {
    console.log("Error:", error.message);
}
```
## ประเภทของ Error Objects

### 1. Error (ทั่วไป)
```javascript
throw new Error("ข้อผิดพลาดทั่วไป");
```
### 2. TypeError
```javascript
throw new TypeError("ประเภทข้อมูลไม่ถูกต้อง");
```
### 3. RangeError
```javascript
throw new RangeError("ค่าอยู่นอกช่วงที่กำหนด");
```
### 4. ReferenceError
```javascript
throw new ReferenceError("ตัวแปรไม่มีอยู่");
```
## เทคนิคการ Debug

### 1. Console Logging

```javascript
function calculateTotal(items) {
    console.log("Input items:", items); // Debug: ดูข้อมูลที่เข้ามา
    
    let total = 0;
    for (let item of items) {
        console.log("Processing item:", item); // Debug: ดูแต่ละ item
        total += item.price;
        console.log("Current total:", total); // Debug: ดู total ปัจจุบัน
    }
    
    console.log("Final total:", total); // Debug: ดูผลลัพธ์สุดท้าย
    return total;
}
```
### 2. Debugger Statement

```javascript
function complexCalculation(x, y) {
    let step1 = x * 2;
    debugger; // หยุดที่นี่เพื่อตรวจสอบ
    
    let step2 = step1 + y;
    debugger; // หยุดที่นี่อีกครั้ง
    
    return step2 / 2;
}
```
### 3. Console Methods อื่นๆ

```javascript
// console.warn - แสดงคำเตือน
console.warn("นี่คือคำเตือน");

// console.error - แสดง error
console.error("นี่คือ error");

// console.table - แสดงข้อมูลในรูปแบบตาราง
let users = [
    {name: "John", age: 25},
    {name: "Jane", age: 30}
];
console.table(users);

// console.time - วัดเวลา
console.time("calculation");
// โค้ดที่ต้องการวัดเวลา
console.timeEnd("calculation");
```
## การจัดการ Async Errors

### Promise Error Handling

```javascript
// ใช้ .catch()
fetch('/api/data')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => {
        console.error("API Error:", error);
    });
```
### Async/Await Error Handling

```javascript
async function fetchData() {
    try {
        let response = await fetch('/api/data');
        let data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Fetch Error:", error);
    }
}
```
## Best Practices

### 1. การตั้งชื่อ Error ที่ชัดเจน

```javascript
// ไม่ดี
catch (e) {
    console.log(e);
}

// ดี
catch (error) {
    console.error("Database connection failed:", error.message);
}
```
### 2. การจัดการ Error แบบเฉพาะเจาะจง

```javascript
try {
    let data = JSON.parse(jsonString);
    processData(data);
} catch (error) {
    if (error instanceof SyntaxError) {
        console.error("Invalid JSON format");
    } else if (error instanceof TypeError) {
        console.error("Data processing error");
    } else {
        console.error("Unknown error:", error.message);
    }
}
```
### 3. การ Log Error อย่างมีประสิทธิภาพ

```javascript
function logError(error, context = {}) {
    console.error({
        message: error.message,
        stack: error.stack,
        timestamp: new Date().toISOString(),
        context: context
    });
}

try {
    riskyOperation();
} catch (error) {
    logError(error, { userId: 123, operation: 'data-processing' });
}
```
## ข้อผิดพลาดที่พบบ่อย

### 1. Undefined Variables
```javascript
// ปัญหา
console.log(myVar); // ReferenceError

// แก้ไข
let myVar = "Hello";
console.log(myVar);
```
### 2. Null/Undefined Access
```javascript
// ปัญหา
let user = null;
console.log(user.name); // TypeError

// แก้ไข
let user = null;
if (user && user.name) {
    console.log(user.name);
}
// หรือใช้ optional chaining
console.log(user?.name);
```
### 3. Array Index Out of Bounds
```javascript
// ปัญหา
let arr = [1, 2, 3];
console.log(arr[10]); // undefined

// แก้ไข
let arr = [1, 2, 3];
let index = 10;
if (index < arr.length) {
    console.log(arr[index]);
} else {
    console.log("Index out of bounds");
}
```
### 4. Function Not Defined
```javascript
// ปัญหา
myFunction(); // ReferenceError

// แก้ไข
function myFunction() {
    console.log("Hello");
}
myFunction();
```
## การใช้ Browser DevTools

### 1. Console Tab
- ดู error messages
- ทดสอบโค้ดแบบ interactive

### 2. Sources Tab
- ตั้ง breakpoints
- Step through code
- ดูค่าตัวแปร

### 3. Network Tab
- ตรวจสอบ API calls
- ดู response errors

## Error Handling Patterns

### 1. Early Return Pattern
```javascript
function processUser(user) {
    if (!user) {
        console.error("User is required");
        return;
    }
    
    if (!user.email) {
        console.error("User email is required");
        return;
    }
    
    // ประมวลผล user
    console.log("Processing user:", user.email);
}
```
### 2. Default Values Pattern
```javascript
function greetUser(name = "Guest") {
    console.log(`Hello, ${name}!`);
}

greetUser(); // "Hello, Guest!"
greetUser("John"); // "Hello, John!"
```
### 3. Validation Pattern
```javascript
function validateEmail(email) {
    if (typeof email !== 'string') {
        throw new TypeError("Email must be a string");
    }
    
    if (!email.includes('@')) {
        throw new Error("Invalid email format");
    }
    
    return true;
}

try {
    validateEmail("user@example.com");
    console.log("Email is valid");
} catch (error) {
    console.error("Validation failed:", error.message);
}
```
## สรุป

การจัดการ error และการ debug เป็นทักษะสำคัญในการเขียนโปรแกรม:

1. **ใช้ try/catch** เพื่อจัดการ error ที่คาดการณ์ได้
2. **Log error อย่างชัดเจน** เพื่อช่วยในการแก้ไข
3. **ใช้ debugger tools** เพื่อตรวจสอบโค้ด
4. **เขียนโค้ดแบบ defensive** เพื่อป้องกัน error
5. **ทดสอบโค้ดอย่างสม่ำเสมอ** เพื่อหา error ก่อนที่จะเป็นปัญหา