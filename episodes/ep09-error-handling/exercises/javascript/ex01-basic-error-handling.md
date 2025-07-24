# Exercise 1: Basic Error Handling

## วัตถุประสงค์
ฝึกการใช้ try/catch statements และการจัดการ error พื้นฐานใน JavaScript

## โจทย์

### 1. Safe Division Function
สร้างฟังก์ชัน `safeDivide(a, b)` ที่:
- รับพารามิเตอร์ 2 ตัว (a, b)
- ตรวจสอบว่า b ไม่เป็น 0
- ถ้า b เป็น 0 ให้ throw Error พร้อมข้อความ "Cannot divide by zero"
- ถ้าไม่มีปัญหาให้ return ผลการหาร

```javascript
function safeDivide(a, b) {
    // เขียนโค้ดที่นี่
}

// ทดสอบ
try {
    console.log(safeDivide(10, 2)); // ควรได้ 5
    console.log(safeDivide(10, 0)); // ควรเกิด error
} catch (error) {
    console.log("Error:", error.message);
}
```

### 2. JSON Parser with Error Handling
สร้างฟังก์ชัน `parseJSON(jsonString)` ที่:
- พยายาม parse JSON string
- ถ้า parse สำเร็จให้ return object
- ถ้า parse ไม่สำเร็จให้ return null และ log error message

```javascript
function parseJSON(jsonString) {
    // เขียนโค้ดที่นี่
}

// ทดสอบ
console.log(parseJSON('{"name": "John", "age": 25}')); // ควรได้ object
console.log(parseJSON('{"name": "John", "age":}')); // ควรได้ null
```

### 3. User Validation Function
สร้างฟังก์ชัน `validateUser(user)` ที่:
- ตรวจสอบว่า user object มี property name, email, age
- ถ้าขาด property ใดให้ throw Error พร้อมข้อความที่เหมาะสม
- ถ้า age ไม่ใช่ตัวเลขหรือน้อยกว่า 0 ให้ throw Error
- ถ้า email ไม่มี @ ให้ throw Error
- ถ้าผ่านทุกเงื่อนไขให้ return true

```javascript
function validateUser(user) {
    // เขียนโค้ดที่นี่
}

// ทดสอบ
const users = [
    { name: "John", email: "john@example.com", age: 25 },
    { name: "Jane", email: "jane@example.com" }, // ขาด age
    { name: "Bob", email: "invalid-email", age: 30 }, // email ผิด
    { email: "alice@example.com", age: 28 } // ขาด name
];

users.forEach((user, index) => {
    try {
        validateUser(user);
        console.log(`User ${index + 1}: Valid`);
    } catch (error) {
        console.log(`User ${index + 1}: ${error.message}`);
    }
});
```

## คำใบ้
1. ใช้ `throw new Error("message")` เพื่อสร้าง error
2. ใช้ `try/catch` เพื่อจับ error
3. ใช้ `typeof` เพื่อตรวจสอบประเภทข้อมูล
4. ใช้ `hasOwnProperty()` หรือ `in` operator เพื่อตรวจสอบ property
5. ใช้ `includes()` เพื่อตรวจสอบว่า string มีตัวอักษรที่ต้องการหรือไม่

## เฉลย

<details>
<summary>คลิกเพื่อดูเฉลย</summary>

```javascript
// 1. Safe Division Function
function safeDivide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

// 2. JSON Parser with Error Handling
function parseJSON(jsonString) {
    try {
        return JSON.parse(jsonString);
    } catch (error) {
        console.log("JSON parsing failed:", error.message);
        return null;
    }
}

// 3. User Validation Function
function validateUser(user) {
    if (!user.hasOwnProperty('name') || user.name === '') {
        throw new Error("Name is required");
    }
    
    if (!user.hasOwnProperty('email') || user.email === '') {
        throw new Error("Email is required");
    }
    
    if (!user.hasOwnProperty('age')) {
        throw new Error("Age is required");
    }
    
    if (typeof user.age !== 'number' || user.age < 0) {
        throw new Error("Age must be a positive number");
    }
    
    if (!user.email.includes('@')) {
        throw new Error("Invalid email format");
    }
    
    return true;
}
```

</details>