# Data Types Overview
## ภาพรวมชนิดข้อมูล

### ชนิดข้อมูล (Data Types) คืออะไร?

**ชนิดข้อมูล** คือการจำแนกประเภทของข้อมูลที่เก็บในตัวแปร เพื่อให้คอมพิวเตอร์รู้ว่า:
- ข้อมูลนี้เป็นประเภทใด
- สามารถทำอะไรกับข้อมูลนี้ได้บ้าง
- ใช้หน่วยความจำเท่าไหร่
- วิธีการจัดเก็บในหน่วยความจำ

### เปรียบเทียบกับชีวิตจริง

#### ตัวอย่าง: ประเภทของกล่อง
```text
📦 กล่องกระดาษ → เก็บของเบา (หนังสือ, เอกสาร)
📦 กล่องไม้ → เก็บของหนัก (เครื่องมือ)
📦 กล่องแก้ว → เก็บของเปราะ (แก้ว, จาน)
📦 กล่องเหล็ก → เก็บของมีค่า (เงิน, เครื่องประดับ)
```
ในโปรแกรม:
```text
📦 String → เก็บข้อความ ("สวัสดี", "123")
📦 Number → เก็บตัวเลข (42, 3.14)
📦 Boolean → เก็บค่าความจริง (true, false)
📦 Array → เก็บรายการ ([1, 2, 3])
```
### ทำไมชนิดข้อมูลจึงสำคัญ?

#### 1. ป้องกันข้อผิดพลาด
```javascript
// ❌ ปัญหา: ไม่รู้ชนิดข้อมูล
let result = "5" + 3;  // "53" (string) ไม่ใช่ 8 (number)

// ✅ แก้ไข: รู้ชนิดข้อมูล
let num1 = parseInt("5");  // แปลงเป็น number
let num2 = 3;
let result = num1 + num2;  // 8 (number)
```
#### 2. ใช้หน่วยความจำอย่างมีประสิทธิภาพ
```javascript
let smallNumber = 5;        // ใช้หน่วยความจำน้อย
let bigNumber = 1000000;    // ใช้หน่วยความจำมากกว่า
let text = "Hello World";   // ใช้หน่วยความจำตามความยาว
```
#### 3. เลือกการดำเนินการที่เหมาะสม
```javascript
let age = 25;           // Number - สามารถคำนวณได้
let name = "สมชาย";      // String - สามารถต่อข้อความได้
let isStudent = true;   // Boolean - สามารถใช้ใน if ได้
```
### ประเภทของชนิดข้อมูล

## 1. Primitive Data Types (ชนิดข้อมูลพื้นฐาน)

### 1.1 Numbers (ตัวเลข)

#### จำนวนเต็ม (Integers)
```javascript
let age = 25;
let temperature = -5;
let score = 0;
```
#### จำนวนทศนิยม (Floating Point)
```javascript
let price = 99.99;
let pi = 3.14159;
let percentage = 0.85;
```
#### จำนวนพิเศษ
```javascript
let infinity = Infinity;
let negativeInfinity = -Infinity;
let notANumber = NaN;  // Not a Number
```
### 1.2 Strings (ข้อความ)

#### ข้อความพื้นฐาน
```javascript
let name = "สมชาย";
let message = 'สวัสดีครับ';
let empty = "";
```
#### ข้อความหลายบรรทัด
```javascript
let poem = `กุหลาบแดง
ใบไผ่เขียว
ดวงใจฉัน
รักเธอเท่านั้น`;
```
#### การต่อข้อความ
```javascript
let firstName = "สม";
let lastName = "ชาย";
let fullName = firstName + lastName;  // "สมชาย"
```
### 1.3 Booleans (ค่าความจริง)

```javascript
let isStudent = true;
let isGraduated = false;
let hasLicense = true;
```
#### การใช้งานใน conditions
```javascript
if (isStudent) {
    console.log("เป็นนักเรียน");
}

if (!isGraduated) {
    console.log("ยังไม่จบการศึกษา");
}
```
### 1.4 Null และ Undefined

#### Null - ค่าว่างที่ตั้งใจ
```javascript
let data = null;  // ตั้งใจให้เป็นค่าว่าง
```
#### Undefined - ไม่ได้กำหนดค่า
```javascript
let value;  // undefined (ไม่ได้กำหนดค่า)
```
## 2. Complex Data Types (ชนิดข้อมูลซับซ้อน)

### 2.1 Arrays (อาร์เรย์)

#### อาร์เรย์ตัวเลข
```javascript
let scores = [85, 92, 78, 96, 88];
let temperatures = [-5, 0, 15, 25, 30];
```
#### อาร์เรย์ข้อความ
```javascript
let fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"];
let colors = ["แดง", "เขียว", "น้ำเงิน"];
```
#### อาร์เรย์ผสม
```javascript
let student = ["สมชาย", 25, true, 85.5];
```
### 2.2 Objects (อ็อบเจกต์)

#### อ็อบเจกต์พื้นฐาน
```javascript
let person = {
    name: "สมชาย",
    age: 25,
    isStudent: true,
    grade: 85.5
};
```
#### การเข้าถึงข้อมูล
```javascript
console.log(person.name);      // "สมชาย"
console.log(person["age"]);    // 25
```
#### อ็อบเจกต์ซ้อนกัน
```javascript
let student = {
    name: "สมชาย",
    contact: {
        email: "somchai@email.com",
        phone: "081-234-5678"
    },
    subjects: ["คณิต", "วิทย์", "อังกฤษ"]
};
```
### 2.3 Functions (ฟังก์ชัน)

```javascript
// Function เป็นข้อมูลชนิดหนึ่ง
let greet = function(name) {
    return "สวัสดี " + name;
};

// เรียกใช้ฟังก์ชัน
let message = greet("สมชาย");  // "สวัสดี สมชาย"
```
## ความแตกต่างระหว่างภาษา

### JavaScript
```javascript
// Dynamic typing - ไม่ต้องระบุชนิดข้อมูล
let value = 42;        // Number
value = "Hello";       // String (เปลี่ยนได้)
value = true;          // Boolean (เปลี่ยนได้)

// Type checking
console.log(typeof value);  // "boolean"
```
### Python
```python
# Dynamic typing - ไม่ต้องระบุชนิดข้อมูล
value = 42        # int
value = "Hello"   # str (เปลี่ยนได้)
value = True      # bool (เปลี่ยนได้)

# Type checking
print(type(value))  # <class 'bool'>
```
### Golang
```go
// Static typing - ต้องระบุชนิดข้อมูล
var age int = 25
var name string = "สมชาย"
var isStudent bool = true

// ไม่สามารถเปลี่ยนชนิดข้อมูลได้
// age = "Hello"  // Error!

// Type inference
value := 42  // Go รู้ว่าเป็น int
```
## การแปลงชนิดข้อมูล (Type Conversion)

### JavaScript

#### Automatic Conversion (แปลงอัตโนมัติ)
```javascript
let result1 = "5" + 3;      // "53" (string)
let result2 = "5" - 3;      // 2 (number)
let result3 = "5" * 3;      // 15 (number)
```
#### Manual Conversion (แปลงด้วยตนเอง)
```javascript
// String to Number
let num1 = parseInt("42");      // 42
let num2 = parseFloat("3.14");  // 3.14
let num3 = Number("123");       // 123

// Number to String
let str1 = String(42);          // "42"
let str2 = (42).toString();     // "42"

// Boolean Conversion
let bool1 = Boolean(1);         // true
let bool2 = Boolean(0);         // false
let bool3 = Boolean("");        // false
```
### Python

#### Explicit Conversion (แปลงชัดเจน)
```python
# String to Number
num1 = int("42")        # 42
num2 = float("3.14")    # 3.14

# Number to String
str1 = str(42)          # "42"
str2 = str(3.14)        # "3.14"

# Boolean Conversion
bool1 = bool(1)         # True
bool2 = bool(0)         # False
bool3 = bool("")        # False
```
### Golang

#### Explicit Conversion (ต้องแปลงชัดเจน)
```go
import "strconv"

// String to Number
num1, _ := strconv.Atoi("42")           // 42
num2, _ := strconv.ParseFloat("3.14", 64) // 3.14

// Number to String
str1 := strconv.Itoa(42)                // "42"
str2 := strconv.FormatFloat(3.14, 'f', 2, 64) // "3.14"

// Type Casting
var x int = 42
var y float64 = float64(x)  // แปลง int เป็น float64
```
## การตรวจสอบชนิดข้อมูล

### JavaScript
```javascript
let value = 42;

console.log(typeof value);              // "number"
console.log(Array.isArray([1, 2, 3])); // true
console.log(value instanceof Number);   // false (primitive)
```
### Python
```python
value = 42

print(type(value))                      # <class 'int'>
print(isinstance(value, int))           # True
print(isinstance([1, 2, 3], list))     # True
```
### Golang
```go
import "reflect"

var value int = 42

fmt.Printf("%T\n", value)               // int
fmt.Println(reflect.TypeOf(value))      // int
```
## ข้อผิดพลาดที่พบบ่อย

### 1. Type Mismatch
```javascript
// ❌ ปัญหา
let age = "25";
let nextYear = age + 1;  // "251" ไม่ใช่ 26

// ✅ แก้ไข
let age = parseInt("25");
let nextYear = age + 1;  // 26
```
### 2. Null/Undefined Errors
```javascript
// ❌ ปัญหา
let person = null;
console.log(person.name);  // Error!

// ✅ แก้ไข
if (person !== null) {
    console.log(person.name);
}
```
### 3. Array vs Object Confusion
```javascript
// ❌ ปัญหา
let data = [1, 2, 3];
data.name = "numbers";  // ทำได้แต่ไม่ควร

// ✅ แก้ไข
let data = {
    name: "numbers",
    values: [1, 2, 3]
};
```
## Best Practices

### 1. ใช้ชนิดข้อมูลที่เหมาะสม
```javascript
// ✅ ดี
let count = 0;              // Number สำหรับนับ
let message = "";           // String สำหรับข้อความ
let isComplete = false;     // Boolean สำหรับสถานะ
let items = [];             // Array สำหรับรายการ
let config = {};            // Object สำหรับการตั้งค่า
```
### 2. ตรวจสอบชนิดข้อมูลก่อนใช้
```javascript
function processValue(value) {
    if (typeof value === 'string') {
        return value.toUpperCase();
    } else if (typeof value === 'number') {
        return value * 2;
    } else {
        return null;
    }
}
```
### 3. ใช้ const สำหรับค่าที่ไม่เปลี่ยน
```javascript
const PI = 3.14159;         // Number constant
const APP_NAME = "MyApp";   // String constant
const MAX_USERS = 100;      // Number constant
```
### 4. ระวังการแปลงชนิดข้อมูลอัตโนมัติ
```javascript
// ❌ อันตราย
if ("0") {  // "0" เป็น truthy ใน JavaScript
    console.log("This will run!");
}

// ✅ ปลอดภัย
if (parseInt("0") !== 0) {
    console.log("This won't run");
}
```
## ตัวอย่างการใช้งานจริง

### 1. ระบบจัดการนักเรียน
```javascript
// ข้อมูลนักเรียน
let student = {
    id: 12345,                    // Number
    name: "สมชาย ใจดี",           // String
    age: 20,                      // Number
    isActive: true,               // Boolean
    grades: [85, 92, 78, 96],     // Array of Numbers
    contact: {                    // Object
        email: "somchai@email.com",
        phone: "081-234-5678"
    },
    subjects: [                   // Array of Objects
        { name: "คณิตศาสตร์", grade: 85 },
        { name: "วิทยาศาสตร์", grade: 92 }
    ]
};

// การใช้งาน
console.log(`ชื่อ: ${student.name}`);
console.log(`อายุ: ${student.age} ปี`);
console.log(`สถานะ: ${student.isActive ? 'ใช้งาน' : 'ไม่ใช้งาน'}`);

// คำนวณเกรดเฉลี่ย
let total = student.grades.reduce((sum, grade) => sum + grade, 0);
let average = total / student.grades.length;
console.log(`เกรดเฉลี่ย: ${average.toFixed(2)}`);
```
### 2. ระบบคำนวณราคา
```javascript
// ข้อมูลสินค้า
let products = [
    { name: "เสื้อยืด", price: 299.00, quantity: 2 },
    { name: "กางเกง", price: 599.00, quantity: 1 },
    { name: "รองเท้า", price: 1299.00, quantity: 1 }
];

let taxRate = 0.07;  // 7%
let discountRate = 0.10;  // 10%

// คำนวณราคา
let subtotal = products.reduce((sum, product) => {
    return sum + (product.price * product.quantity);
}, 0);

let discount = subtotal * discountRate;
let afterDiscount = subtotal - discount;
let tax = afterDiscount * taxRate;
let total = afterDiscount + tax;

// แสดงผล
console.log(`ราคารวม: ${subtotal.toFixed(2)} บาท`);
console.log(`ส่วนลด: ${discount.toFixed(2)} บาท`);
console.log(`ภาษี: ${tax.toFixed(2)} บาท`);
console.log(`ยอดชำระ: ${total.toFixed(2)} บาท`);
```
## สรุป

ชนิดข้อมูลเป็นพื้นฐานสำคัญของการเขียนโปรแกรม:

✅ **Primitive Types**: Number, String, Boolean, Null/Undefined  
✅ **Complex Types**: Array, Object, Function  
✅ **Type Conversion**: การแปลงระหว่างชนิดข้อมูล  
✅ **Type Checking**: การตรวจสอบชนิดข้อมูล  
✅ **Best Practices**: การใช้งานอย่างมีประสิทธิภาพ  

การเข้าใจชนิดข้อมูลจะทำให้คุณ:
- เลือกใช้ชนิดข้อมูลที่เหมาะสม
- หลีกเลี่ยงข้อผิดพลาดเรื่อง type
- เขียนโค้ดที่มีประสิทธิภาพและปลอดภัย
- เข้าใจการทำงานของโปรแกรมลึกขึ้น

**ขั้นตอนต่อไป**: ไปศึกษาชนิดข้อมูลเฉพาะในแต่ละภาษาเพื่อเข้าใจรายละเอียดและความแตกต่าง!

---

💡 **เคล็ดลับ**: ชนิดข้อมูลเป็นเหมือนประเภทของกล่อง เลือกกล่องที่เหมาะสมกับของที่จะเก็บ จะทำให้จัดการได้ง่ายและปลอดภัย