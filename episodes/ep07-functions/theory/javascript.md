# JavaScript Functions - ฟังก์ชันใน JavaScript

## ฟังก์ชันคืออะไร?

ฟังก์ชัน (Function) คือกลุ่มของโค้ดที่ทำงานเฉพาะอย่างหนึ่ง เราสามารถเรียกใช้ฟังก์ชันได้หลายครั้งโดยไม่ต้องเขียนโค้ดซ้ำ

**ประโยชน์ของฟังก์ชัน:**
- ลดการเขียนโค้ดซ้ำ
- ทำให้โค้ดเป็นระเบียบ
- ง่ายต่อการแก้ไขและดูแล
- สามารถทดสอบได้ง่าย

## การสร้างฟังก์ชัน

### 1. Function Declaration

```javascript
function sayHello() {
    console.log("สวัสดี!");
}

// เรียกใช้ฟังก์ชัน
sayHello(); // แสดงผล: สวัสดี!
```
### 2. Function Expression

```javascript
const sayGoodbye = function() {
    console.log("ลาก่อน!");
};

// เรียกใช้ฟังก์ชัน
sayGoodbye(); // แสดงผล: ลาก่อน!
```
### 3. Arrow Function (ES6)

```javascript
const greet = () => {
    console.log("หวัดดี!");
};

// หรือแบบสั้น
const greetShort = () => console.log("หวัดดี!");

greet(); // แสดงผล: หวัดดี!
```
## Parameters และ Arguments

### Parameters คืออะไร?
Parameters คือตัวแปรที่เราประกาศในฟังก์ชันเพื่อรับค่าจากภายนอก

### Arguments คืออะไร?
Arguments คือค่าจริงที่เราส่งเข้าไปในฟังก์ชันตอนเรียกใช้

```javascript
// name เป็น parameter
function sayHelloTo(name) {
    console.log("สวัสดี " + name + "!");
}

// "สมชาย" เป็น argument
sayHelloTo("สมชาย"); // แสดงผล: สวัสดี สมชาย!
```
### หลาย Parameters

```javascript
function introduce(name, age, city) {
    console.log(`ฉันชื่อ ${name} อายุ ${age} ปี อยู่ที่ ${city}`);
}

introduce("สมหญิง", 25, "กรุงเทพ");
// แสดงผล: ฉันชื่อ สมหญิง อายุ 25 ปี อยู่ที่ กรุงเทพ
```
### Default Parameters

```javascript
function greetWithTime(name, time = "วันนี้") {
    console.log(`สวัสดี ${name} ${time}!`);
}

greetWithTime("สมศักดิ์"); // แสดงผล: สวัสดี สมศักดิ์ วันนี้!
greetWithTime("สมศักดิ์", "เช้านี้"); // แสดงผล: สวัสดี สมศักดิ์ เช้านี้!
```
## Return Values

ฟังก์ชันสามารถส่งค่ากลับมาได้โดยใช้คำสั่ง `return`

```javascript
function add(a, b) {
    return a + b;
}

const result = add(5, 3);
console.log(result); // แสดงผล: 8

// ใช้ได้เลย
console.log(add(10, 20)); // แสดงผล: 30
```
### ฟังก์ชันที่ไม่มี return

```javascript
function printMessage(message) {
    console.log(message);
    // ไม่มี return จะส่งกลับ undefined
}

const result = printMessage("Hello");
console.log(result); // แสดงผล: undefined
```
### Return หลายค่า (ใช้ Object หรือ Array)

```javascript
// ใช้ Array
function getNameAndAge() {
    return ["สมชาย", 30];
}

const [name, age] = getNameAndAge();
console.log(name, age); // แสดงผล: สมชาย 30

// ใช้ Object
function getPersonInfo() {
    return {
        name: "สมหญิง",
        age: 25,
        city: "เชียงใหม่"
    };
}

const person = getPersonInfo();
console.log(person.name); // แสดงผล: สมหญิง
```
## Scope (ขอบเขตของตัวแปร)

### Local Scope

```javascript
function myFunction() {
    let localVar = "ฉันอยู่ในฟังก์ชัน";
    console.log(localVar); // ใช้ได้
}

myFunction();
// console.log(localVar); // Error! ไม่สามารถเข้าถึงได้
```
### Global Scope

```javascript
let globalVar = "ฉันเป็น global";

function showGlobal() {
    console.log(globalVar); // เข้าถึงได้
}

showGlobal(); // แสดงผล: ฉันเป็น global
console.log(globalVar); // แสดงผล: ฉันเป็น global
```
### Function Scope vs Block Scope

```javascript
function testScope() {
    var functionScoped = "var มี function scope";
    let blockScoped = "let มี block scope";
    
    if (true) {
        var functionScoped2 = "var ใน block";
        let blockScoped2 = "let ใน block";
        
        console.log(functionScoped2); // ใช้ได้
        console.log(blockScoped2); // ใช้ได้
    }
    
    console.log(functionScoped2); // ใช้ได้ (var)
    // console.log(blockScoped2); // Error! (let)
}
```
## Built-in Functions ที่ใช้บ่อย

### String Methods

```javascript
const text = "Hello World";

console.log(text.length); // 11
console.log(text.toUpperCase()); // HELLO WORLD
console.log(text.toLowerCase()); // hello world
console.log(text.substring(0, 5)); // Hello
console.log(text.includes("World")); // true
```
### Array Methods

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.length); // 5
numbers.push(6); // เพิ่มท้าย
console.log(numbers); // [1, 2, 3, 4, 5, 6]

const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10, 12]
```
### Math Functions

```javascript
console.log(Math.max(1, 5, 3)); // 5
console.log(Math.min(1, 5, 3)); // 1
console.log(Math.round(4.7)); // 5
console.log(Math.random()); // เลขสุ่ม 0-1
console.log(Math.floor(Math.random() * 10)); // เลขสุ่ม 0-9
```
## Higher-Order Functions

ฟังก์ชันที่รับฟังก์ชันอื่นเป็น parameter หรือส่งฟังก์ชันกลับมา

```javascript
// ฟังก์ชันที่รับฟังก์ชันอื่น
function processArray(arr, callback) {
    const result = [];
    for (let item of arr) {
        result.push(callback(item));
    }
    return result;
}

const numbers = [1, 2, 3, 4];
const doubled = processArray(numbers, x => x * 2);
console.log(doubled); // [2, 4, 6, 8]

// ใช้กับ built-in methods
const evens = numbers.filter(x => x % 2 === 0);
console.log(evens); // [2, 4]
```
## Anonymous Functions และ Callbacks

```javascript
// Anonymous function
setTimeout(function() {
    console.log("3 วินาทีผ่านไปแล้ว");
}, 3000);

// Arrow function callback
const button = document.getElementById('myButton');
button.addEventListener('click', () => {
    console.log("ปุ่มถูกคลิก!");
});

// Callback function
function fetchData(callback) {
    // จำลองการดึงข้อมูล
    setTimeout(() => {
        const data = "ข้อมูลที่ได้รับ";
        callback(data);
    }, 1000);
}

fetchData(function(data) {
    console.log("ได้รับ:", data);
});
```
## Best Practices

### 1. ตั้งชื่อฟังก์ชันให้ชัดเจน

```javascript
// ไม่ดี
function calc(x, y) {
    return x + y;
}

// ดี
function calculateSum(firstNumber, secondNumber) {
    return firstNumber + secondNumber;
}
```
### 2. ฟังก์ชันควรทำงานเดียว

```javascript
// ไม่ดี - ทำหลายอย่าง
function processUserAndSendEmail(user) {
    // validate user
    // save to database  
    // send email
    // log activity
}

// ดี - แยกเป็นฟังก์ชันย่อย
function validateUser(user) { /* ... */ }
function saveUser(user) { /* ... */ }
function sendWelcomeEmail(user) { /* ... */ }
function logUserActivity(user) { /* ... */ }
```
### 3. ใช้ const สำหรับ function expression

```javascript
// ดี
const calculateArea = function(width, height) {
    return width * height;
};

// หรือ arrow function
const calculateArea = (width, height) => width * height;
```
## สรุป

ฟังก์ชันเป็นเครื่องมือสำคัญที่ช่วยให้เราเขียนโค้ดที่:
- **นำกลับมาใช้ได้** (Reusable)
- **เป็นระเบียบ** (Organized)  
- **ง่ายต่อการดูแล** (Maintainable)
- **ทดสอบได้** (Testable)

การเข้าใจฟังก์ชันจะช่วยให้คุณเขียนโปรแกรมได้ดีขึ้นมาก!