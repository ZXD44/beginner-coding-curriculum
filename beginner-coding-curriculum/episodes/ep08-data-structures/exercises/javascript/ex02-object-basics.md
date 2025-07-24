# Exercise 2: Object Basics

## จุดประสงค์
ฝึกการใช้งาน Objects พื้นฐานใน JavaScript รวมถึงการสร้าง เข้าถึง แก้ไข และวนลูปผ่าน properties

## โจทย์

### 2.1 การสร้างและเข้าถึง Object
สร้าง Object ของข้อมูลนักเรียน

```javascript
// สร้าง Object ของนักเรียน
let student = {
    // เขียนโค้ดที่นี่ - ให้มี properties: name, age, grade, subjects (array)
};

// แสดงชื่อและอายุของนักเรียน
console.log("Student name:", /* เขียนโค้ดที่นี่ */);
console.log("Student age:", /* เขียนโค้ดที่นี่ */);

// แสดงวิชาแรกที่เรียน
console.log("First subject:", /* เขียนโค้ดที่นี่ */);
```

### 2.2 การแก้ไขและเพิ่ม Properties
แก้ไขและเพิ่มข้อมูลใน Object

```javascript
let car = {
    brand: 'Toyota',
    model: 'Camry',
    year: 2020
};

// แก้ไขปีเป็น 2023
// เขียนโค้ดที่นี่

// เพิ่ม property color เป็น 'red'
// เขียนโค้ดที่นี่

// เพิ่ม property price เป็น 800000
// เขียนโค้ดที่นี่

console.log("Updated car:", car);
```

### 2.3 การลบ Properties และตรวจสอบ
ฝึกการลบและตรวจสอบ properties

```javascript
let book = {
    title: 'JavaScript Guide',
    author: 'John Doe',
    pages: 300,
    isbn: '978-1234567890',
    available: true
};

// ลบ property isbn
// เขียนโค้ดที่นี่

// ตรวจสอบว่ามี property author หรือไม่
let hasAuthor = // เขียนโค้ดที่นี่

// ตรวจสอบว่ามี property isbn หรือไม่ (หลังจากลบแล้ว)
let hasIsbn = // เขียนโค้ดที่นี่

console.log("Book after deletion:", book);
console.log("Has author:", hasAuthor);
console.log("Has ISBN:", hasIsbn);
```

### 2.4 การวนลูปผ่าน Object
ใช้วิธีการต่างๆ ในการวนลูปผ่าน Object

```javascript
let product = {
    name: 'Laptop',
    price: 25000,
    category: 'Electronics',
    inStock: true,
    rating: 4.5
};

// วนลูปด้วย for...in
console.log("Using for...in:");
// เขียนโค้ดที่นี่

// วนลูปด้วย Object.keys()
console.log("Using Object.keys():");
// เขียนโค้ดที่นี่

// วนลูปด้วย Object.entries()
console.log("Using Object.entries():");
// เขียนโค้ดที่นี่
```

### 2.5 Object Methods และการใช้งาน
ใช้ methods ต่างๆ ของ Object

```javascript
let person = {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    city: 'Bangkok'
};

// ใช้ Object.keys() เพื่อได้ array ของ keys
let keys = // เขียนโค้ดที่นี่

// ใช้ Object.values() เพื่อได้ array ของ values
let values = // เขียนโค้ดที่นี่

// ใช้ Object.entries() เพื่อได้ array ของ [key, value] pairs
let entries = // เขียนโค้ดที่นี่

// สร้าง Object ใหม่โดยรวม person กับข้อมูลเพิ่มเติม
let additionalInfo = { country: 'Thailand', job: 'Developer' };
let fullInfo = // เขียนโค้ดที่นี่ (ใช้ Object.assign หรือ spread operator)

console.log("Keys:", keys);
console.log("Values:", values);
console.log("Entries:", entries);
console.log("Full info:", fullInfo);
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

### 2.1 การสร้างและเข้าถึง Object
```javascript
// สร้าง Object ของนักเรียน
let student = {
    name: 'Alice Johnson',
    age: 20,
    grade: 'A',
    subjects: ['Math', 'Physics', 'Chemistry']
};

// แสดงชื่อและอายุของนักเรียน
console.log("Student name:", student.name);
console.log("Student age:", student.age);

// แสดงวิชาแรกที่เรียน
console.log("First subject:", student.subjects[0]);
```

### 2.2 การแก้ไขและเพิ่ม Properties
```javascript
let car = {
    brand: 'Toyota',
    model: 'Camry',
    year: 2020
};

// แก้ไขปีเป็น 2023
car.year = 2023;

// เพิ่ม property color เป็น 'red'
car.color = 'red';

// เพิ่ม property price เป็น 800000
car.price = 800000;

console.log("Updated car:", car);
// { brand: 'Toyota', model: 'Camry', year: 2023, color: 'red', price: 800000 }
```

### 2.3 การลบ Properties และตรวจสอบ
```javascript
let book = {
    title: 'JavaScript Guide',
    author: 'John Doe',
    pages: 300,
    isbn: '978-1234567890',
    available: true
};

// ลบ property isbn
delete book.isbn;

// ตรวจสอบว่ามี property author หรือไม่
let hasAuthor = 'author' in book;

// ตรวจสอบว่ามี property isbn หรือไม่ (หลังจากลบแล้ว)
let hasIsbn = 'isbn' in book;

console.log("Book after deletion:", book);
console.log("Has author:", hasAuthor); // true
console.log("Has ISBN:", hasIsbn); // false
```

### 2.4 การวนลูปผ่าน Object
```javascript
let product = {
    name: 'Laptop',
    price: 25000,
    category: 'Electronics',
    inStock: true,
    rating: 4.5
};

// วนลูปด้วย for...in
console.log("Using for...in:");
for (let key in product) {
    console.log(`${key}: ${product[key]}`);
}

// วนลูปด้วย Object.keys()
console.log("Using Object.keys():");
Object.keys(product).forEach(key => {
    console.log(`${key}: ${product[key]}`);
});

// วนลูปด้วย Object.entries()
console.log("Using Object.entries():");
Object.entries(product).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
});
```

### 2.5 Object Methods และการใช้งาน
```javascript
let person = {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    city: 'Bangkok'
};

// ใช้ Object.keys() เพื่อได้ array ของ keys
let keys = Object.keys(person);

// ใช้ Object.values() เพื่อได้ array ของ values
let values = Object.values(person);

// ใช้ Object.entries() เพื่อได้ array ของ [key, value] pairs
let entries = Object.entries(person);

// สร้าง Object ใหม่โดยรวม person กับข้อมูลเพิ่มเติม
let additionalInfo = { country: 'Thailand', job: 'Developer' };
let fullInfo = Object.assign({}, person, additionalInfo);
// หรือใช้ spread operator: let fullInfo = { ...person, ...additionalInfo };

console.log("Keys:", keys); // ['firstName', 'lastName', 'age', 'city']
console.log("Values:", values); // ['John', 'Doe', 30, 'Bangkok']
console.log("Entries:", entries); // [['firstName', 'John'], ['lastName', 'Doe'], ...]
console.log("Full info:", fullInfo);
```

</details>

## เคล็ดลับ
- Object properties สามารถเข้าถึงได้ด้วย dot notation (`obj.prop`) หรือ bracket notation (`obj['prop']`)
- ใช้ bracket notation เมื่อ property name เป็นตัวแปรหรือมีช่องว่าง
- `delete` operator ใช้สำหรับลบ properties
- `in` operator ใช้ตรวจสอบว่ามี property หรือไม่
- Object.keys(), Object.values(), Object.entries() คืน Array ที่สามารถใช้ Array methods ได้