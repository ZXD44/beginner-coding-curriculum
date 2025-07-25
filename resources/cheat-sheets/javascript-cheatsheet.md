# 🟨 JavaScript Cheat Sheet

> สรุปคำสั่งและ syntax ที่ใช้บ่อยใน JavaScript สำหรับมือใหม่

---

## 📦 ตัวแปร (Variables)

### การประกาศตัวแปร
```javascript
// let - สามารถเปลี่ยนค่าได้
let name = "สมชาย";
let age = 25;

// const - ไม่สามารถเปลี่ยนค่าได้
const PI = 3.14159;
const website = "example.com";

// var - วิธีเก่า (ไม่แนะนำ)
var oldStyle = "ไม่ควรใช้";
```

### ชนิดข้อมูล (Data Types)
```javascript
// String (ข้อความ)
let firstName = "จอห์น";
let lastName = 'สมิธ';
let fullName = `${firstName} ${lastName}`;

// Number (ตัวเลข)
let integer = 42;
let decimal = 3.14;
let negative = -10;

// Boolean (จริง/เท็จ)
let isStudent = true;
let isWorking = false;

// Array (รายการ)
let fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"];
let numbers = [1, 2, 3, 4, 5];

// Object (วัตถุ)
let person = {
    name: "สมชาย",
    age: 25,
    city: "กรุงเทพ"
};

// null และ undefined
let empty = null;
let notDefined = undefined;
```

---

## 🖨️ การแสดงผล (Output)

### Console Output
```javascript
// แสดงข้อความ
console.log("สวัสดีโลก!");
console.log("อายุ:", age);

// แสดงหลายค่า
console.log("ชื่อ:", name, "อายุ:", age);

// แสดงข้อมูลแบบตาราง
console.table(fruits);

// แสดงข้อผิดพลาด
console.error("เกิดข้อผิดพลาด!");

// แสดงคำเตือน
console.warn("คำเตือน: ตรวจสอบข้อมูล");
```

### DOM Output (หน้าเว็บ)
```javascript
// เปลี่ยนข้อความใน HTML
document.getElementById("myText").innerHTML = "ข้อความใหม่";

// เปลี่ยนค่าใน input
document.getElementById("myInput").value = "ค่าใหม่";

// แสดง popup
alert("ข้อความแจ้งเตือน");
```

---

## ⚡ ตัวดำเนินการ (Operators)

### ตัวดำเนินการทางคณิตศาสตร์
```javascript
let a = 10;
let b = 3;

console.log(a + b);  // 13 (บวก)
console.log(a - b);  // 7  (ลบ)
console.log(a * b);  // 30 (คูณ)
console.log(a / b);  // 3.333... (หาร)
console.log(a % b);  // 1  (หารเอาเศษ)
console.log(a ** b); // 1000 (ยกกำลัง)

// การเพิ่ม/ลดค่า
let count = 0;
count++;        // เพิ่ม 1 (count = 1)
count--;        // ลด 1 (count = 0)
count += 5;     // เพิ่ม 5 (count = 5)
count -= 2;     // ลด 2 (count = 3)
```

### ตัวดำเนินการเปรียบเทียบ
```javascript
let x = 5;
let y = "5";

console.log(x == y);   // true (เท่ากัน - ไม่เช็คชนิด)
console.log(x === y);  // false (เท่ากันทุกอย่าง - เช็คชนิดด้วย)
console.log(x != y);   // false (ไม่เท่ากัน)
console.log(x !== y);  // true (ไม่เท่ากันทุกอย่าง)
console.log(x > 3);    // true (มากกว่า)
console.log(x < 10);   // true (น้อยกว่า)
console.log(x >= 5);   // true (มากกว่าหรือเท่ากับ)
console.log(x <= 5);   // true (น้อยกว่าหรือเท่ากับ)
```

### ตัวดำเนินการทางตรรกะ
```javascript
let isAdult = true;
let hasLicense = false;

console.log(isAdult && hasLicense);  // false (และ - ทั้งคู่ต้องจริง)
console.log(isAdult || hasLicense);  // true (หรือ - อย่างใดอย่างหนึ่งจริง)
console.log(!isAdult);               // false (ไม่ - กลับค่า)
```

---

## 🔀 เงื่อนไข (Conditionals)

### if/else Statement
```javascript
let score = 85;

if (score >= 80) {
    console.log("เกรด A");
} else if (score >= 70) {
    console.log("เกรด B");
} else if (score >= 60) {
    console.log("เกรด C");
} else {
    console.log("ไม่ผ่าน");
}

// แบบสั้น (Ternary Operator)
let result = score >= 60 ? "ผ่าน" : "ไม่ผ่าน";
console.log(result);
```

### Switch Statement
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

---

## 🔄 การวนซ้ำ (Loops)

### for Loop
```javascript
// วนซ้ำ 5 รอบ
for (let i = 0; i < 5; i++) {
    console.log("รอบที่", i + 1);
}

// วนซ้ำใน Array
let colors = ["แดง", "เขียว", "น้ำเงิน"];
for (let i = 0; i < colors.length; i++) {
    console.log("สี:", colors[i]);
}

// for...of (วนซ้ำค่าใน Array)
for (let color of colors) {
    console.log("สี:", color);
}

// for...in (วนซ้ำ key ใน Object)
let person = {name: "สมชาย", age: 25, city: "กรุงเทพ"};
for (let key in person) {
    console.log(key + ":", person[key]);
}
```

### while Loop
```javascript
let count = 0;
while (count < 3) {
    console.log("นับ:", count);
    count++;
}

// do...while (ทำอย่างน้อย 1 รอบ)
let number;
do {
    number = prompt("ใส่เลข 1-10:");
} while (number < 1 || number > 10);
```

---

## ⚡ ฟังก์ชัน (Functions)

### การประกาศฟังก์ชัน
```javascript
// Function Declaration
function greet(name) {
    return "สวัสดี " + name;
}

// Function Expression
const add = function(a, b) {
    return a + b;
};

// Arrow Function (ES6)
const multiply = (a, b) => a * b;

// Arrow Function แบบหลายบรรทัด
const calculateArea = (width, height) => {
    const area = width * height;
    return area;
};

// เรียกใช้ฟังก์ชัน
console.log(greet("สมชาย"));        // "สวัสดี สมชาย"
console.log(add(5, 3));             // 8
console.log(multiply(4, 6));        // 24
console.log(calculateArea(10, 5));  // 50
```

### ฟังก์ชันขั้นสูง
```javascript
// Default Parameters
function introduce(name = "ไม่ระบุชื่อ", age = 0) {
    return `ชื่อ: ${name}, อายุ: ${age} ปี`;
}

// Rest Parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(introduce());                    // "ชื่อ: ไม่ระบุชื่อ, อายุ: 0 ปี"
console.log(introduce("สมชาย", 25));         // "ชื่อ: สมชาย, อายุ: 25 ปี"
console.log(sum(1, 2, 3, 4, 5));           // 15
```

---

## 📋 Array Methods

### เมธอดพื้นฐาน
```javascript
let fruits = ["แอปเปิ้ล", "กล้วย"];

// เพิ่มข้อมูล
fruits.push("ส้ม");           // เพิ่มท้าย
fruits.unshift("มะม่วง");     // เพิ่มหน้า
console.log(fruits);          // ["มะม่วง", "แอปเปิ้ล", "กล้วย", "ส้ม"]

// ลบข้อมูล
fruits.pop();                 // ลบท้าย
fruits.shift();               // ลบหน้า
console.log(fruits);          // ["แอปเปิ้ล", "กล้วย"]

// หาข้อมูล
console.log(fruits.indexOf("กล้วย"));     // 1
console.log(fruits.includes("ส้ม"));      // false
console.log(fruits.length);              // 2
```

### เมธอดขั้นสูง
```javascript
let numbers = [1, 2, 3, 4, 5];

// map - แปลงข้อมูลทุกตัว
let doubled = numbers.map(num => num * 2);
console.log(doubled);         // [2, 4, 6, 8, 10]

// filter - กรองข้อมูล
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);     // [2, 4]

// reduce - รวมข้อมูล
let sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum);             // 15

// forEach - วนซ้ำทำงาน
numbers.forEach(num => console.log("เลข:", num));

// find - หาข้อมูลตัวแรกที่ตรงเงื่อนไข
let found = numbers.find(num => num > 3);
console.log(found);           // 4
```

---

## 🏷️ Object Methods

### การทำงานกับ Object
```javascript
let student = {
    name: "สมชาย",
    age: 20,
    grades: [85, 90, 78],
    
    // Method ใน Object
    getAverage: function() {
        let sum = this.grades.reduce((total, grade) => total + grade, 0);
        return sum / this.grades.length;
    },
    
    // Arrow function ใน Object (ไม่แนะนำ)
    introduce: () => {
        return `ชื่อ: ${this.name}`; // this จะไม่ทำงาน
    }
};

// เข้าถึงข้อมูล
console.log(student.name);              // "สมชาย"
console.log(student["age"]);            // 20
console.log(student.getAverage());      // 84.33...

// เพิ่ม/แก้ไขข้อมูล
student.school = "มหาวิทยาลัยX";
student.age = 21;

// ลบข้อมูล
delete student.introduce;

// Object Methods
console.log(Object.keys(student));     // ["name", "age", "grades", "getAverage", "school"]
console.log(Object.values(student));   // ค่าทั้งหมดใน Object
console.log(Object.entries(student));  // [key, value] pairs
```

---

## 🎯 DOM Manipulation

### การเลือก Element
```javascript
// เลือกด้วย ID
let title = document.getElementById("title");

// เลือกด้วย Class
let buttons = document.getElementsByClassName("btn");
let firstButton = document.querySelector(".btn");
let allButtons = document.querySelectorAll(".btn");

// เลือกด้วย Tag
let paragraphs = document.getElementsByTagName("p");
```

### การแก้ไข Element
```javascript
// เปลี่ยนข้อความ
title.innerHTML = "หัวข้อใหม่";
title.textContent = "ข้อความธรรมดา";

// เปลี่ยน CSS
title.style.color = "red";
title.style.fontSize = "24px";

// เพิ่ม/ลบ Class
title.classList.add("highlight");
title.classList.remove("old-style");
title.classList.toggle("active");

// เปลี่ยน Attribute
let image = document.querySelector("img");
image.src = "new-image.jpg";
image.setAttribute("alt", "รูปภาพใหม่");
```

### Event Handling
```javascript
// การคลิก
button.addEventListener("click", function() {
    alert("ปุ่มถูกคลิก!");
});

// การส่งฟอร์ม
form.addEventListener("submit", function(event) {
    event.preventDefault(); // ป้องกันการส่งฟอร์ม
    console.log("ฟอร์มถูกส่ง");
});

// การพิมพ์
input.addEventListener("input", function(event) {
    console.log("ค่าที่พิมพ์:", event.target.value);
});

// การโหลดหน้า
window.addEventListener("load", function() {
    console.log("หน้าเว็บโหลดเสร็จแล้ว");
});
```

---

## 🔧 Error Handling

### try/catch
```javascript
try {
    // โค้ดที่อาจเกิด error
    let result = riskyFunction();
    console.log("ผลลัพธ์:", result);
} catch (error) {
    // จัดการ error
    console.error("เกิดข้อผิดพลาด:", error.message);
} finally {
    // ทำงานเสมอ ไม่ว่าจะมี error หรือไม่
    console.log("ทำความสะอาด");
}

// การโยน error
function divide(a, b) {
    if (b === 0) {
        throw new Error("ไม่สามารถหารด้วย 0 ได้");
    }
    return a / b;
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.log("Error:", error.message);
}
```

---

## 🌐 Async Programming

### Promises
```javascript
// สร้าง Promise
function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.5;
            if (success) {
                resolve("ข้อมูลสำเร็จ");
            } else {
                reject("เกิดข้อผิดพลาด");
            }
        }, 1000);
    });
}

// ใช้ Promise
fetchData()
    .then(data => console.log("สำเร็จ:", data))
    .catch(error => console.log("ผิดพลาด:", error));
```

### Async/Await
```javascript
async function getData() {
    try {
        const data = await fetchData();
        console.log("ได้ข้อมูล:", data);
        return data;
    } catch (error) {
        console.log("เกิดข้อผิดพลาด:", error);
    }
}

// เรียกใช้
getData();
```

---

## 💡 เคล็ดลับและแนวปฏิบัติที่ดี

### 1. การตั้งชื่อตัวแปร
```javascript
// ดี - ชื่อที่มีความหมาย
let userName = "สมชาย";
let totalPrice = 1500;
let isLoggedIn = true;

// ไม่ดี - ชื่อที่ไม่มีความหมาย
let x = "สมชาย";
let a = 1500;
let flag = true;
```

### 2. การใช้ const และ let
```javascript
// ใช้ const สำหรับค่าที่ไม่เปลี่ยน
const API_URL = "https://api.example.com";
const MAX_USERS = 100;

// ใช้ let สำหรับค่าที่เปลี่ยนได้
let currentUser = null;
let counter = 0;
```

### 3. การเขียนฟังก์ชันที่ดี
```javascript
// ฟังก์ชันควรทำงานเดียว
function calculateTax(price) {
    return price * 0.07;
}

function formatCurrency(amount) {
    return amount.toLocaleString('th-TH', {
        style: 'currency',
        currency: 'THB'
    });
}

// ใช้งาน
let price = 1000;
let tax = calculateTax(price);
let total = price + tax;
console.log(formatCurrency(total)); // ฿1,070.00
```

### 4. การจัดการ Array และ Object
```javascript
// ใช้ Destructuring
let person = {name: "สมชาย", age: 25, city: "กรุงเทพ"};
let {name, age} = person;

let colors = ["แดง", "เขียว", "น้ำเงิน"];
let [first, second] = colors;

// ใช้ Spread Operator
let newColors = [...colors, "เหลือง"];
let newPerson = {...person, job: "โปรแกรมเมอร์"};
```

---

## 🚀 ตัวอย่างโปรเจคเล็กๆ

### เครื่องคิดเลขง่ายๆ
```javascript
function calculator() {
    const num1 = parseFloat(prompt("ใส่เลขที่ 1:"));
    const operator = prompt("ใส่เครื่องหมาย (+, -, *, /):");
    const num2 = parseFloat(prompt("ใส่เลขที่ 2:"));
    
    let result;
    
    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num2 !== 0 ? num1 / num2 : "ไม่สามารถหารด้วย 0 ได้";
            break;
        default:
            result = "เครื่องหมายไม่ถูกต้อง";
    }
    
    alert(`ผลลัพธ์: ${result}`);
}

// เรียกใช้
calculator();
```

### To-Do List แบบง่าย
```javascript
let todos = [];

function addTodo(task) {
    todos.push({
        id: Date.now(),
        task: task,
        completed: false
    });
    console.log(`เพิ่มงาน: ${task}`);
}

function completeTodo(id) {
    const todo = todos.find(item => item.id === id);
    if (todo) {
        todo.completed = true;
        console.log(`ทำงานเสร็จ: ${todo.task}`);
    }
}

function showTodos() {
    console.log("รายการงาน:");
    todos.forEach(todo => {
        const status = todo.completed ? "✅" : "❌";
        console.log(`${status} ${todo.task}`);
    });
}

// ใช้งาน
addTodo("เรียน JavaScript");
addTodo("ทำการบ้าน");
showTodos();
completeTodo(todos[0].id);
showTodos();
```

---

## 📚 แหล่งเรียนรู้เพิ่มเติม

### เว็บไซต์แนะนำ
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript) - เอกสารอย่างเป็นทางการ
- [JavaScript.info](https://javascript.info/) - บทเรียนที่ครอบคลุม
- [W3Schools](https://www.w3schools.com/js/) - ตัวอย่างและแบบฝึกหัด

### เครื่องมือออนไลน์
- [CodePen](https://codepen.io/) - เขียนและทดสอบโค้ด
- [JSFiddle](https://jsfiddle.net/) - แชร์โค้ดง่ายๆ
- [Repl.it](https://replit.com/) - IDE ออนไลน์

---

*อัปเดตล่าสุด: มกราคม 2025*  
*เวอร์ชัน: ES2024*

> 💡 **เคล็ดลับ**: ฝึกเขียนโค้ดทุกวัน แม้แค่ 15-30 นาที จะช่วยให้จำและเข้าใจได้ดีขึ้น!