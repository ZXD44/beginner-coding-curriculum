# Data Structures ใน JavaScript

## ภาพรวม

JavaScript มีโครงสร้างข้อมูลหลักที่สำคัญ 2 แบบ คือ **Arrays** และ **Objects** ซึ่งเป็นพื้นฐานในการจัดเก็บและจัดการข้อมูลในแอปพลิเคชัน

## 1. Arrays (อาร์เรย์)

### 1.1 แนวคิดพื้นฐาน

Array เป็นโครงสร้างข้อมูลที่เก็บข้อมูลหลายตัวในตัวแปรเดียว โดยเรียงลำดับกันและสามารถเข้าถึงได้ด้วย index (เริ่มจาก 0)

```javascript
// การสร้าง Array
let fruits = ['apple', 'banana', 'orange'];
let numbers = [1, 2, 3, 4, 5];
let mixed = ['hello', 42, true, null];
```
### 1.2 การเข้าถึงข้อมูล

```javascript
let fruits = ['apple', 'banana', 'orange'];

// เข้าถึงข้อมูลด้วย index
console.log(fruits[0]); // 'apple'
console.log(fruits[1]); // 'banana'
console.log(fruits[2]); // 'orange'

// หาความยาวของ Array
console.log(fruits.length); // 3

// เข้าถึงตัวสุดท้าย
console.log(fruits[fruits.length - 1]); // 'orange'
```
### 1.3 การแก้ไขข้อมูล

```javascript
let fruits = ['apple', 'banana', 'orange'];

// แก้ไขข้อมูล
fruits[1] = 'grape';
console.log(fruits); // ['apple', 'grape', 'orange']

// เพิ่มข้อมูลท้าย Array
fruits.push('mango');
console.log(fruits); // ['apple', 'grape', 'orange', 'mango']

// เพิ่มข้อมูลหน้า Array
fruits.unshift('strawberry');
console.log(fruits); // ['strawberry', 'apple', 'grape', 'orange', 'mango']
```
### 1.4 การลบข้อมูล

```javascript
let fruits = ['apple', 'banana', 'orange', 'mango'];

// ลบข้อมูลท้าย Array
let lastFruit = fruits.pop();
console.log(lastFruit); // 'mango'
console.log(fruits); // ['apple', 'banana', 'orange']

// ลบข้อมูลหน้า Array
let firstFruit = fruits.shift();
console.log(firstFruit); // 'apple'
console.log(fruits); // ['banana', 'orange']

// ลบข้อมูลตำแหน่งที่กำหนด
fruits.splice(1, 1); // ลบ 1 ตัว จากตำแหน่งที่ 1
console.log(fruits); // ['banana']
```
### 1.5 การวนลูปผ่าน Array

```javascript
let numbers = [1, 2, 3, 4, 5];

// วิธีที่ 1: for loop แบบดั้งเดิม
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// วิธีที่ 2: for...of loop
for (let number of numbers) {
    console.log(number);
}

// วิธีที่ 3: forEach method
numbers.forEach(function(number, index) {
    console.log(`Index ${index}: ${number}`);
});

// วิธีที่ 4: forEach แบบ arrow function
numbers.forEach((number, index) => {
    console.log(`Index ${index}: ${number}`);
});
```
### 1.6 Array Methods ที่สำคัญ

```javascript
let numbers = [1, 2, 3, 4, 5];

// map - แปลงข้อมูลทุกตัว
let doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// filter - กรองข้อมูล
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // [2, 4]

// find - หาข้อมูลตัวแรกที่ตรงเงื่อนไข
let found = numbers.find(num => num > 3);
console.log(found); // 4

// includes - ตรวจสอบว่ามีข้อมูลหรือไม่
console.log(numbers.includes(3)); // true
console.log(numbers.includes(10)); // false

// join - รวมเป็น string
console.log(numbers.join(', ')); // '1, 2, 3, 4, 5'
```
## 2. Objects (อ็อบเจกต์)

### 2.1 แนวคิดพื้นฐาน

Object เป็นโครงสร้างข้อมูลที่เก็บข้อมูลในรูปแบบ key-value pairs โดย key เป็นชื่อ property และ value เป็นค่าของ property นั้น

```javascript
// การสร้าง Object
let person = {
    name: 'John',
    age: 25,
    city: 'Bangkok',
    isStudent: true
};

// Object ว่าง
let emptyObject = {};
```
### 2.2 การเข้าถึงข้อมูล

```javascript
let person = {
    name: 'John',
    age: 25,
    city: 'Bangkok'
};

// วิธีที่ 1: Dot notation
console.log(person.name); // 'John'
console.log(person.age); // 25

// วิธีที่ 2: Bracket notation
console.log(person['name']); // 'John'
console.log(person['age']); // 25

// ใช้ตัวแปรเป็น key
let propertyName = 'city';
console.log(person[propertyName]); // 'Bangkok'
```
### 2.3 การแก้ไขและเพิ่มข้อมูล

```javascript
let person = {
    name: 'John',
    age: 25
};

// แก้ไขข้อมูลที่มีอยู่
person.age = 26;
person['name'] = 'Jane';

// เพิ่ม property ใหม่
person.city = 'Bangkok';
person['country'] = 'Thailand';

console.log(person);
// { name: 'Jane', age: 26, city: 'Bangkok', country: 'Thailand' }
```
### 2.4 การลบข้อมูล

```javascript
let person = {
    name: 'John',
    age: 25,
    city: 'Bangkok'
};

// ลบ property
delete person.age;
console.log(person); // { name: 'John', city: 'Bangkok' }

// ตรวจสอบว่า property มีอยู่หรือไม่
console.log('age' in person); // false
console.log('name' in person); // true
```
### 2.5 การวนลูปผ่าน Object

```javascript
let person = {
    name: 'John',
    age: 25,
    city: 'Bangkok'
};

// วิธีที่ 1: for...in loop
for (let key in person) {
    console.log(`${key}: ${person[key]}`);
}

// วิธีที่ 2: Object.keys()
Object.keys(person).forEach(key => {
    console.log(`${key}: ${person[key]}`);
});

// วิธีที่ 3: Object.entries()
Object.entries(person).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
});

// วิธีที่ 4: Object.values()
Object.values(person).forEach(value => {
    console.log(value);
});
```
### 2.6 Object Methods ที่สำคัญ

```javascript
let person = {
    name: 'John',
    age: 25,
    city: 'Bangkok'
};

// Object.keys() - ได้ array ของ keys
console.log(Object.keys(person)); // ['name', 'age', 'city']

// Object.values() - ได้ array ของ values
console.log(Object.values(person)); // ['John', 25, 'Bangkok']

// Object.entries() - ได้ array ของ [key, value] pairs
console.log(Object.entries(person));
// [['name', 'John'], ['age', 25], ['city', 'Bangkok']]

// Object.assign() - คัดลอกและรวม objects
let additionalInfo = { country: 'Thailand', job: 'Developer' };
let fullInfo = Object.assign({}, person, additionalInfo);
console.log(fullInfo);
```
## 3. Nested Structures (โครงสร้างซ้อนกัน)

### 3.1 Array ของ Objects

```javascript
let students = [
    { name: 'John', age: 20, grade: 'A' },
    { name: 'Jane', age: 19, grade: 'B' },
    { name: 'Bob', age: 21, grade: 'A' }
];

// เข้าถึงข้อมูล
console.log(students[0].name); // 'John'
console.log(students[1].grade); // 'B'

// วนลูปผ่าน array ของ objects
students.forEach(student => {
    console.log(`${student.name} is ${student.age} years old`);
});

// กรองข้อมูล
let gradeAStudents = students.filter(student => student.grade === 'A');
console.log(gradeAStudents);
```
### 3.2 Object ที่มี Arrays

```javascript
let classroom = {
    teacher: 'Mr. Smith',
    subject: 'Mathematics',
    students: ['John', 'Jane', 'Bob'],
    grades: [85, 92, 78]
};

// เข้าถึงข้อมูล
console.log(classroom.teacher); // 'Mr. Smith'
console.log(classroom.students[0]); // 'John'
console.log(classroom.grades[1]); // 92

// เพิ่มนักเรียนใหม่
classroom.students.push('Alice');
classroom.grades.push(95);
```
### 3.3 Object ซ้อน Object

```javascript
let company = {
    name: 'Tech Corp',
    address: {
        street: '123 Main St',
        city: 'Bangkok',
        country: 'Thailand'
    },
    employees: {
        count: 100,
        departments: ['IT', 'HR', 'Finance']
    }
};

// เข้าถึงข้อมูลซ้อน
console.log(company.name); // 'Tech Corp'
console.log(company.address.city); // 'Bangkok'
console.log(company.employees.count); // 100
console.log(company.employees.departments[0]); // 'IT'
```
## 4. การใช้งานจริง

### 4.1 ระบบจัดการสินค้า

```javascript
let products = [
    {
        id: 1,
        name: 'Laptop',
        price: 25000,
        category: 'Electronics',
        inStock: true
    },
    {
        id: 2,
        name: 'Book',
        price: 300,
        category: 'Education',
        inStock: false
    }
];

// ค้นหาสินค้าตาม id
function findProductById(id) {
    return products.find(product => product.id === id);
}

// กรองสินค้าที่มีในสต็อก
function getAvailableProducts() {
    return products.filter(product => product.inStock);
}

// คำนวณราคารวม
function calculateTotal() {
    return products.reduce((total, product) => total + product.price, 0);
}
```
### 4.2 ระบบจัดการผู้ใช้

```javascript
let users = {
    1: { name: 'John', email: 'john@email.com', role: 'admin' },
    2: { name: 'Jane', email: 'jane@email.com', role: 'user' },
    3: { name: 'Bob', email: 'bob@email.com', role: 'user' }
};

// เพิ่มผู้ใช้ใหม่
function addUser(id, userData) {
    users[id] = userData;
}

// ลบผู้ใช้
function removeUser(id) {
    delete users[id];
}

// หาผู้ใช้ตาม role
function getUsersByRole(role) {
    return Object.values(users).filter(user => user.role === role);
}
```
## 5. เทคนิคขั้นสูง

### 5.1 Destructuring

```javascript
// Array destructuring
let fruits = ['apple', 'banana', 'orange'];
let [first, second, third] = fruits;
console.log(first); // 'apple'

// Object destructuring
let person = { name: 'John', age: 25, city: 'Bangkok' };
let { name, age } = person;
console.log(name); // 'John'
console.log(age); // 25
```
### 5.2 Spread Operator

```javascript
// Array spread
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Object spread
let person = { name: 'John', age: 25 };
let updatedPerson = { ...person, city: 'Bangkok' };
console.log(updatedPerson); // { name: 'John', age: 25, city: 'Bangkok' }
```
### 5.3 JSON การแปลงข้อมูล

```javascript
let person = { name: 'John', age: 25 };

// Object เป็น JSON string
let jsonString = JSON.stringify(person);
console.log(jsonString); // '{"name":"John","age":25}'

// JSON string เป็น Object
let parsedObject = JSON.parse(jsonString);
console.log(parsedObject); // { name: 'John', age: 25 }
```
## สรุป

Data Structures ใน JavaScript ประกอบด้วย:

1. **Arrays** - เก็บข้อมูลแบบเรียงลำดับ เข้าถึงด้วย index
2. **Objects** - เก็บข้อมูลแบบ key-value pairs
3. **Nested Structures** - การรวมโครงสร้างข้อมูลหลายแบบ
4. **Methods และ Techniques** - เครื่องมือในการจัดการข้อมูล

การเข้าใจและใช้งาน Data Structures อย่างมีประสิทธิภาพจะช่วยให้เขียนโค้ดที่ดีและจัดการข้อมูลได้อย่างเป็นระบบ