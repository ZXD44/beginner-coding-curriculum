# JavaScript Cheat Sheet

## ตัวแปรและชนิดข้อมูล

### การประกาศตัวแปร
```javascript
// ตัวแปรที่เปลี่ยนค่าได้
let name = "John";
let age = 25;

// ตัวแปรที่เปลี่ยนค่าไม่ได้
const PI = 3.14159;
const API_URL = "https://api.example.com";

// ตัวแปรแบบเก่า (หลีกเลี่ยง)
var oldVariable = "avoid using var";
```
### ชนิดข้อมูลพื้นฐาน
```javascript
// String (ข้อความ)
let firstName = "สมชาย";
let lastName = 'ใจดี';
let fullName = `${firstName} ${lastName}`; // Template literal

// Number (ตัวเลข)
let integer = 42;
let decimal = 3.14;
let negative = -10;

// Boolean (จริง/เท็จ)
let isActive = true;
let isComplete = false;

// Array (อาร์เรย์)
let fruits = ["apple", "banana", "orange"];
let numbers = [1, 2, 3, 4, 5];

// Object (วัตถุ)
let person = {
    name: "สมชาย",
    age: 30,
    city: "กรุงเทพ"
};
```
## ตัวดำเนินการ (Operators)

### ตัวดำเนินการทางคณิตศาสตร์
```javascript
let a = 10, b = 3;

console.log(a + b);  // 13 (บวก)
console.log(a - b);  // 7  (ลบ)
console.log(a * b);  // 30 (คูณ)
console.log(a / b);  // 3.333... (หาร)
console.log(a % b);  // 1  (หารเอาเศษ)
console.log(a ** b); // 1000 (ยกกำลัง)
```
### ตัวดำเนินการเปรียบเทียบ
```javascript
let x = 5, y = "5";

console.log(x == y);  // true (เปรียบเทียบค่า)
console.log(x === y); // false (เปรียบเทียบค่าและชนิด)
console.log(x != y);  // false
console.log(x !== y); // true
console.log(x > 3);   // true
console.log(x <= 5);  // true
```
### ตัวดำเนินการทางตรรกะ
```javascript
let isAdult = true;
let hasLicense = false;

console.log(isAdult && hasLicense); // false (AND)
console.log(isAdult || hasLicense); // true (OR)
console.log(!isAdult);              // false (NOT)
```
## โครงสร้างควบคุม

### เงื่อนไข (if/else)
```javascript
let score = 85;

if (score >= 90) {
    console.log("เกรด A");
} else if (score >= 80) {
    console.log("เกรด B");
} else if (score >= 70) {
    console.log("เกรด C");
} else {
    console.log("ต้องปรับปรุง");
}

// Ternary operator
let result = score >= 60 ? "ผ่าน" : "ไม่ผ่าน";
```
### ลูป (Loops)
```javascript
// For loop
for (let i = 0; i < 5; i++) {
    console.log(`รอบที่ ${i + 1}`);
}

// While loop
let count = 0;
while (count < 3) {
    console.log(`Count: ${count}`);
    count++;
}

// For...of (สำหรับ array)
let colors = ["แดง", "เขียว", "น้ำเงิน"];
for (let color of colors) {
    console.log(color);
}

// For...in (สำหรับ object)
let student = {name: "สมชาย", age: 20, grade: "A"};
for (let key in student) {
    console.log(`${key}: ${student[key]}`);
}
```
## ฟังก์ชัน (Functions)

### การประกาศฟังก์ชัน
```javascript
// Function declaration
function greet(name) {
    return `สวัสดี ${name}`;
}

// Function expression
const add = function(a, b) {
    return a + b;
};

// Arrow function
const multiply = (a, b) => a * b;

// Arrow function with block
const divide = (a, b) => {
    if (b === 0) {
        return "ไม่สามารถหารด้วยศูนย์ได้";
    }
    return a / b;
};
```
### การเรียกใช้ฟังก์ชัน
```javascript
console.log(greet("สมชาย"));        // สวัสดี สมชาย
console.log(add(5, 3));             // 8
console.log(multiply(4, 6));        // 24
console.log(divide(10, 2));         // 5
```
## การจัดการ Array

### Methods ที่ใช้บ่อย
```javascript
let fruits = ["apple", "banana"];

// เพิ่มข้อมูล
fruits.push("orange");              // เพิ่มท้าย
fruits.unshift("grape");            // เพิ่มหน้า

// ลบข้อมูล
fruits.pop();                       // ลบท้าย
fruits.shift();                     // ลบหน้า

// ค้นหา
console.log(fruits.indexOf("banana")); // หา index
console.log(fruits.includes("apple")); // ตรวจสอบว่ามีหรือไม่

// การวนลูป
fruits.forEach(fruit => console.log(fruit));

// การแปลงข้อมูล
let upperFruits = fruits.map(fruit => fruit.toUpperCase());
let longNames = fruits.filter(fruit => fruit.length > 5);
```
## การจัดการ Object

```javascript
let person = {
    name: "สมชาย",
    age: 25,
    city: "กรุงเทพ"
};

// เข้าถึงข้อมูล
console.log(person.name);           // สมชาย
console.log(person["age"]);         // 25

// เพิ่ม/แก้ไขข้อมูล
person.email = "somchai@email.com";
person.age = 26;

// ลบข้อมูล
delete person.city;

// ดึง keys และ values
console.log(Object.keys(person));   // ["name", "age", "email"]
console.log(Object.values(person)); // ["สมชาย", 26, "somchai@email.com"]
```
## DOM Manipulation

### การเลือก Elements
```javascript
// เลือกด้วย ID
let element = document.getElementById("myId");

// เลือกด้วย Class
let elements = document.getElementsByClassName("myClass");

// เลือกด้วย CSS Selector
let element = document.querySelector(".myClass");
let elements = document.querySelectorAll("div.myClass");
```
### การจัดการ Content
```javascript
// เปลี่ยนข้อความ
element.textContent = "ข้อความใหม่";
element.innerHTML = "<strong>ข้อความตัวหนา</strong>";

// เปลี่ยน attributes
element.setAttribute("class", "newClass");
element.src = "newImage.jpg";

// เพิ่ม/ลบ CSS classes
element.classList.add("active");
element.classList.remove("inactive");
element.classList.toggle("highlight");
```
### Event Handling
```javascript
// การจัดการ events
button.addEventListener("click", function() {
    console.log("ปุ่มถูกคลิก!");
});

// Arrow function
button.addEventListener("click", () => {
    console.log("ปุ่มถูกคลิก!");
});

// Event object
input.addEventListener("input", (event) => {
    console.log("ค่าที่พิมพ์:", event.target.value);
});
```
## Asynchronous JavaScript

### Promises
```javascript
// สร้าง Promise
let myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("สำเร็จ!");
    }, 2000);
});

// ใช้ Promise
myPromise
    .then(result => console.log(result))
    .catch(error => console.error(error));
```
### Async/Await
```javascript
// Async function
async function fetchData() {
    try {
        let response = await fetch("https://api.example.com/data");
        let data = await response.json();
        return data;
    } catch (error) {
        console.error("เกิดข้อผิดพลาด:", error);
    }
}

// เรียกใช้
fetchData().then(data => console.log(data));
```
## Error Handling

```javascript
try {
    // โค้ดที่อาจเกิดข้อผิดพลาด
    let result = riskyOperation();
    console.log(result);
} catch (error) {
    // จัดการข้อผิดพลาด
    console.error("เกิดข้อผิดพลาด:", error.message);
} finally {
    // โค้ดที่จะทำงานเสมอ
    console.log("ทำความสะอาด");
}
```
## Local Storage

```javascript
// บันทึกข้อมูล
localStorage.setItem("username", "สมชาย");
localStorage.setItem("settings", JSON.stringify({theme: "dark"}));

// อ่านข้อมูล
let username = localStorage.getItem("username");
let settings = JSON.parse(localStorage.getItem("settings"));

// ลบข้อมูล
localStorage.removeItem("username");
localStorage.clear(); // ลบทั้งหมด
```
## เทคนิคที่ควรรู้

### Destructuring
```javascript
// Array destructuring
let [first, second] = ["apple", "banana"];

// Object destructuring
let {name, age} = {name: "สมชาย", age: 25};

// Function parameters
function greet({name, age}) {
    return `สวัสดี ${name} อายุ ${age} ปี`;
}
```
### Spread Operator
```javascript
// Array
let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]

// Object
let obj1 = {a: 1, b: 2};
let obj2 = {...obj1, c: 3}; // {a: 1, b: 2, c: 3}
```
### Template Literals
```javascript
let name = "สมชาย";
let age = 25;

// Multi-line string
let message = `สวัสดี ${name}
คุณอายุ ${age} ปี
ยินดีต้อนรับ!`;

// Expression in template
let total = `ราคารวม: ${price * quantity} บาท`;
```
## คำสั่งที่ใช้บ่อย

```javascript
// Console
console.log("ข้อความ");
console.error("ข้อผิดพลาด");
console.warn("คำเตือน");
console.table(array);

// Math
Math.random();          // สุ่มเลข 0-1
Math.floor(4.7);        // 4
Math.ceil(4.1);         // 5
Math.round(4.5);        // 5
Math.max(1, 2, 3);      // 3
Math.min(1, 2, 3);      // 1

// String methods
"hello".toUpperCase();   // "HELLO"
"HELLO".toLowerCase();   // "hello"
"hello world".split(" "); // ["hello", "world"]
"  hello  ".trim();      // "hello"
```
---

*หมายเหตุ: Cheat sheet นี้ครอบคลุมพื้นฐานที่จำเป็นสำหรับการเขียน JavaScript ควรฝึกฝนและทำความเข้าใจก่อนเรียนขั้นสูงต่อไป*