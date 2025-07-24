# Variables Fundamentals
## พื้นฐานเรื่องตัวแปร

### ตัวแปร (Variables) คืออะไร?

**ตัวแปร** คือ "กล่องเก็บข้อมูล" ในโปรแกรม ที่เราสามารถ:
- เก็บข้อมูลไว้ใช้งาน
- เปลี่ยนแปลงข้อมูลได้
- เรียกใช้ข้อมูลเมื่อต้องการ
- ส่งผ่านข้อมูลระหว่างส่วนต่างๆ ของโปรแกรม

### เปรียบเทียบกับชีวิตจริง

#### ตัวอย่าง: กล่องเก็บของ
```text
📦 กล่อง "เสื้อผ้า" → เก็บเสื้อผ้า
📦 กล่อง "หนังสือ" → เก็บหนังสือ  
📦 กล่อง "ของเล่น" → เก็บของเล่น
```
ในโปรแกรม:
```text
📦 ตัวแปร "name" → เก็บชื่อ
📦 ตัวแปร "age" → เก็บอายุ
📦 ตัวแปร "score" → เก็บคะแนน
```
#### ตัวอย่าง: ป้ายชื่อ
เหมือนการติดป้ายชื่อบนกล่อง เพื่อให้รู้ว่าข้างในมีอะไร

```text
ป้าย "ชื่อ" → กล่องที่เก็บ "สมชาย"
ป้าย "อายุ" → กล่องที่เก็บ 25
ป้าย "คะแนน" → กล่องที่เก็บ 85.5
```
### ทำไมต้องใช้ตัวแปร?

#### 1. เก็บข้อมูลเพื่อใช้ซ้ำ
```javascript
// ไม่ใช้ตัวแปร - ไม่ดี
console.log("สวัสดี สมชาย");
console.log("อายุของ สมชาย คือ 25 ปี");
console.log("สมชาย ได้คะแนน 85.5");

// ใช้ตัวแปร - ดี
let name = "สมชาย";
console.log("สวัสดี " + name);
console.log("อายุของ " + name + " คือ 25 ปี");
console.log(name + " ได้คะแนน 85.5");
```
#### 2. ทำให้โค้ดอ่านง่าย
```javascript
// ไม่ใช้ตัวแปร - อ่านยาก
let result = 3.14159 * 5 * 5;

// ใช้ตัวแปร - อ่านง่าย
let pi = 3.14159;
let radius = 5;
let area = pi * radius * radius;
```
#### 3. ง่ายต่อการแก้ไข
```javascript
// ถ้าต้องเปลี่ยนชื่อ เปลี่ยนแค่ที่เดียว
let studentName = "สมชาย"; // เปลี่ยนแค่ตรงนี้
console.log("สวัสดี " + studentName);
console.log(studentName + " เป็นนักเรียนดี");
```
#### 4. คำนวณและประมวลผล
```javascript
let price = 100;
let discount = 0.1;
let finalPrice = price - (price * discount);
console.log("ราคาหลังหักส่วนลด: " + finalPrice);
```
### องค์ประกอบของตัวแปร

#### 1. ชื่อตัวแปร (Variable Name)
เป็นป้ายชื่อที่เราใช้เรียกตัวแปร

```javascript
let studentName;  // "studentName" คือชื่อตัวแปร
let age;          // "age" คือชื่อตัวแปร
```
#### 2. ค่าของตัวแปร (Variable Value)
เป็นข้อมูลที่เก็บอยู่ในตัวแปร

```javascript
let studentName = "สมชาย";  // "สมชาย" คือค่าของตัวแปร
let age = 25;               // 25 คือค่าของตัวแปร
```
#### 3. ชนิดข้อมูล (Data Type)
เป็นประเภทของข้อมูลที่เก็บในตัวแปร

```javascript
let name = "สมชาย";     // String (ข้อความ)
let age = 25;           // Number (ตัวเลข)
let isStudent = true;   // Boolean (ค่าความจริง)
```
### การทำงานของตัวแปรในหน่วยความจำ

#### 1. การประกาศตัวแปร (Declaration)
```text
📦 สร้างกล่องใหม่ในหน่วยความจำ
🏷️ ติดป้ายชื่อ "name"
```
#### 2. การกำหนดค่า (Assignment)
```text
📦 ใส่ข้อมูล "สมชาย" ลงในกล่อง "name"
```
#### 3. การเรียกใช้ (Access)
```text
📦 เปิดกล่อง "name" และดูข้อมูลข้างใน
📤 ได้ข้อมูล "สมชาย"
```
#### 4. การเปลี่ยนค่า (Modification)
```text
📦 เปิดกล่อง "name"
🗑️ เอาข้อมูลเก่า "สมชาย" ออก
📥 ใส่ข้อมูลใหม่ "สมหญิง" เข้าไป
```
### กฎการตั้งชื่อตัวแปร

#### กฎพื้นฐาน (ใช้ได้กับทุกภาษา)

1. **ขึ้นต้นด้วยตัวอักษรหรือ underscore**
```javascript
// ✅ ถูกต้อง
let name;
let _private;
let userName;

// ❌ ผิด
let 1name;    // ขึ้นต้นด้วยตัวเลข
let @email;   // ขึ้นต้นด้วยสัญลักษณ์
```
2. **ใช้ได้เฉพาะตัวอักษร ตัวเลข และ underscore**
```javascript
// ✅ ถูกต้อง
let user_name;
let score2;
let MAX_SIZE;

// ❌ ผิด
let user-name;    // มี dash
let user name;    // มี space
let user@name;    // มีสัญลักษณ์
```
3. **ห้ามใช้คำสงวน (Reserved Words)**
```javascript
// ❌ ผิด - เป็นคำสงวน
let if;
let for;
let function;
let class;

// ✅ ถูกต้อง
let condition;
let loop;
let myFunction;
let myClass;
```
#### Best Practices (แนวปฏิบัติที่ดี)

1. **ใช้ชื่อที่มีความหมาย**
```javascript
// ❌ ไม่ดี
let a = "สมชาย";
let b = 25;
let c = true;

// ✅ ดี
let studentName = "สมชาย";
let studentAge = 25;
let isEnrolled = true;
```
2. **ใช้ camelCase สำหรับ JavaScript**
```javascript
// ✅ ดี
let firstName;
let lastName;
let phoneNumber;
let isLoggedIn;
```
3. **ใช้ snake_case สำหรับ Python**
```python
# ✅ ดี
first_name = "สมชาย"
last_name = "ใจดี"
phone_number = "081-234-5678"
is_logged_in = True
```
4. **ใช้ camelCase หรือ snake_case สำหรับ Go**
```go
// ✅ ดี (camelCase)
var firstName string
var lastName string

// ✅ ดี (snake_case)
var first_name string
var last_name string
```
5. **ใช้ UPPER_CASE สำหรับค่าคงที่**
```javascript
const MAX_STUDENTS = 30;
const PI = 3.14159;
const API_URL = "https://api.example.com";
```
### ประเภทของตัวแปร

#### 1. ตัวแปรท้องถิ่น (Local Variables)
ใช้ได้เฉพาะในขอบเขตที่ประกาศ

```javascript
function calculateArea() {
    let radius = 5;  // ตัวแปรท้องถิ่น
    let area = 3.14 * radius * radius;
    return area;
}
// radius และ area ใช้ได้เฉพาะใน function นี้
```
#### 2. ตัวแปรส่วนกลาง (Global Variables)
ใช้ได้ทุกที่ในโปรแกรม

```javascript
let globalCounter = 0;  // ตัวแปรส่วนกลาง

function increment() {
    globalCounter++;    // เข้าถึงได้จากทุก function
}

function getCounter() {
    return globalCounter;
}
```
#### 3. ค่าคงที่ (Constants)
ตัวแปรที่ไม่สามารถเปลี่ยนค่าได้

```javascript
const PI = 3.14159;     // ค่าคงที่
const MAX_SIZE = 100;

// PI = 3.14;  // ❌ Error! ไม่สามารถเปลี่ยนค่าได้
```
### การจัดการหน่วยความจำ

#### 1. Stack Memory
เก็บตัวแปรพื้นฐาน (primitive types)

```text
Stack:
┌─────────────┐
│ age: 25     │
│ score: 85.5 │
│ name: ptr   │ → ชี้ไปที่ Heap
└─────────────┘
```
#### 2. Heap Memory
เก็บข้อมูลที่ซับซ้อน (objects, arrays)

```text
Heap:
┌─────────────────┐
│ "สมชาย"         │ ← name ชี้มาที่นี่
│ [1, 2, 3, 4]   │ ← array ชี้มาที่นี่
└─────────────────┘
```
### ตัวอย่างการใช้งานตัวแปร

#### 1. โปรแกรมคำนวณเกรด
```javascript
// ข้อมูลนักเรียน
let studentName = "สมชาย";
let mathScore = 85;
let englishScore = 78;
let scienceScore = 92;

// คำนวณคะแนนเฉลี่ย
let totalScore = mathScore + englishScore + scienceScore;
let averageScore = totalScore / 3;

// กำหนดเกรด
let grade;
if (averageScore >= 80) {
    grade = "A";
} else if (averageScore >= 70) {
    grade = "B";
} else if (averageScore >= 60) {
    grade = "C";
} else {
    grade = "F";
}

// แสดงผล
console.log("ชื่อ: " + studentName);
console.log("คะแนนเฉลี่ย: " + averageScore.toFixed(2));
console.log("เกรด: " + grade);
```
#### 2. โปรแกรมคำนวณราคา
```javascript
// ข้อมูลสินค้า
let productName = "เสื้อยืด";
let originalPrice = 500;
let discountPercent = 20;
let quantity = 3;

// คำนวณราคา
let discountAmount = originalPrice * (discountPercent / 100);
let priceAfterDiscount = originalPrice - discountAmount;
let totalPrice = priceAfterDiscount * quantity;

// แสดงผล
console.log("สินค้า: " + productName);
console.log("ราคาต้น: " + originalPrice + " บาท");
console.log("ส่วนลด: " + discountPercent + "%");
console.log("ราคาหลังหักส่วนลด: " + priceAfterDiscount + " บาท");
console.log("จำนวน: " + quantity + " ชิ้น");
console.log("ราคารวม: " + totalPrice + " บาท");
```
### ข้อผิดพลาดที่พบบ่อย

#### 1. ใช้ตัวแปรก่อนประกาศ
```javascript
// ❌ ผิด
console.log(name);  // Error: name is not defined
let name = "สมชาย";

// ✅ ถูกต้อง
let name = "สมชาย";
console.log(name);
```
#### 2. ตั้งชื่อตัวแปรผิด
```javascript
// ❌ ผิด
let 1name = "สมชาย";        // ขึ้นต้นด้วยตัวเลข
let user-name = "สมชาย";    // มี dash
let if = "condition";       // ใช้คำสงวน

// ✅ ถูกต้อง
let name1 = "สมชาย";
let userName = "สมชาย";
let condition = "if statement";
```
#### 3. เปลี่ยนค่าคงที่
```javascript
// ❌ ผิด
const PI = 3.14159;
PI = 3.14;  // Error: Assignment to constant variable

// ✅ ถูกต้อง
let pi = 3.14159;
pi = 3.14;  // OK
```
#### 4. ใช้ตัวแปรนอกขอบเขต
```javascript
// ❌ ผิด
function test() {
    let localVar = "local";
}
console.log(localVar);  // Error: localVar is not defined

// ✅ ถูกต้อง
let globalVar = "global";
function test() {
    console.log(globalVar);  // OK
}
```
### เคล็ดลับการใช้ตัวแปร

#### 1. ตั้งชื่อให้มีความหมาย
```javascript
// ❌ ไม่ดี
let x = 25;
let y = "สมชาย";
let z = true;

// ✅ ดี
let age = 25;
let name = "สมชาย";
let isStudent = true;
```
#### 2. ใช้ const เมื่อไม่ต้องเปลี่ยนค่า
```javascript
// ✅ ดี
const TAX_RATE = 0.07;
const MAX_ATTEMPTS = 3;
const API_ENDPOINT = "https://api.example.com";
```
#### 3. ประกาศตัวแปรใกล้จุดที่ใช้
```javascript
// ✅ ดี
function calculateTotal(items) {
    let total = 0;  // ประกาศใกล้จุดที่ใช้
    
    for (let item of items) {
        total += item.price;
    }
    
    return total;
}
```
#### 4. หลีกเลี่ยงตัวแปรส่วนกลางมากเกินไป
```javascript
// ❌ ไม่ดี - ตัวแปรส่วนกลางเยอะ
let userName;
let userAge;
let userEmail;
let userPhone;

// ✅ ดี - ใช้ object รวมกัน
let user = {
    name: "",
    age: 0,
    email: "",
    phone: ""
};
```
### สรุป

ตัวแปรเป็นพื้นฐานสำคัญของการเขียนโปรแกรม:

✅ **ตัวแปรคือกล่องเก็บข้อมูล** ที่มีชื่อและค่า  
✅ **ช่วยให้โค้ดอ่านง่าย** และแก้ไขได้ง่าย  
✅ **มีกฎการตั้งชื่อ** ที่ต้องปฏิบัติตาม  
✅ **มีหลายประเภท** (local, global, constant)  
✅ **ต้องจัดการอย่างมีประสิทธิภาพ** เพื่อประสิทธิภาพโปรแกรม  

การเข้าใจตัวแปรจะทำให้คุณ:
- เขียนโค้ดได้อย่างมีประสิทธิภาพ
- จัดการข้อมูลได้ดีขึ้น
- หลีกเลี่ยงข้อผิดพลาดพื้นฐาน
- เตรียมพร้อมสำหรับการเรียนรู้ขั้นสูง

**ขั้นตอนต่อไป**: ไปเรียนรู้เรื่องชนิดข้อมูล (Data Types) เพื่อให้เข้าใจว่าตัวแปรสามารถเก็บข้อมูลประเภทใดได้บ้าง!

---

💡 **เคล็ดลับ**: ตัวแปรเป็นเหมือนกล่องเก็บของ ยิ่งจัดระเบียบดี ยิ่งหาของง่าย โค้ดก็จะอ่านง่ายและแก้ไขง่ายเช่นกัน