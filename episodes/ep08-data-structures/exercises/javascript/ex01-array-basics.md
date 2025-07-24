# Exercise 1: Array Basics

## จุดประสงค์
ฝึกการใช้งาน Arrays พื้นฐานใน JavaScript รวมถึงการสร้าง เข้าถึง แก้ไข และวนลูปผ่านข้อมูล

## โจทย์

### 1.1 การสร้างและเข้าถึง Array
สร้าง Array ของผลไม้ และทำการเข้าถึงข้อมูล

```javascript
// สร้าง Array ของผลไม้ 5 ชนิด
let fruits = // เขียนโค้ดที่นี่

// แสดงผลไม้ตัวแรกและตัวสุดท้าย
console.log("First fruit:", /* เขียนโค้ดที่นี่ */);
console.log("Last fruit:", /* เขียนโค้ดที่นี่ */);

// แสดงจำนวนผลไม้ทั้งหมด
console.log("Total fruits:", /* เขียนโค้ดที่นี่ */);
```

### 1.2 การแก้ไขและเพิ่มข้อมูล
แก้ไขและเพิ่มข้อมูลใน Array

```javascript
let numbers = [1, 2, 3, 4, 5];

// แก้ไขตัวเลขตำแหน่งที่ 2 (index 2) เป็น 10
// เขียนโค้ดที่นี่

// เพิ่มเลข 6 ท้าย Array
// เขียนโค้ดที่นี่

// เพิ่มเลข 0 หน้า Array
// เขียนโค้ดที่นี่

console.log("Modified array:", numbers);
```

### 1.3 การลบข้อมูล
ฝึกการลบข้อมูลจาก Array

```javascript
let colors = ['red', 'green', 'blue', 'yellow', 'purple'];

// ลบสีสุดท้าย
let removedColor = // เขียนโค้ดที่นี่
console.log("Removed color:", removedColor);

// ลบสีแรก
let firstColor = // เขียนโค้ดที่นี่
console.log("Removed first color:", firstColor);

// ลบสีตำแหน่งที่ 1 (green)
// เขียนโค้ดที่นี่

console.log("Final colors:", colors);
```

### 1.4 การวนลูปผ่าน Array
ใช้วิธีการต่างๆ ในการวนลูปผ่าน Array

```javascript
let scores = [85, 92, 78, 96, 88];

// วนลูปด้วย for loop แบบดั้งเดิม
console.log("Using for loop:");
// เขียนโค้ดที่นี่

// วนลูปด้วย for...of
console.log("Using for...of:");
// เขียนโค้ดที่นี่

// วนลูปด้วย forEach
console.log("Using forEach:");
// เขียนโค้ดที่นี่
```

### 1.5 การใช้ Array Methods
ใช้ methods ต่างๆ ของ Array

```javascript
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// ใช้ map เพื่อสร้าง Array ใหม่ที่มีค่าเป็นกำลังสอง
let squares = // เขียนโค้ดที่นี่

// ใช้ filter เพื่อกรองเลขคู่
let evenNumbers = // เขียนโค้ดที่นี่

// ใช้ find เพื่อหาเลขแรกที่มากกว่า 5
let firstGreaterThan5 = // เขียนโค้ดที่นี่

// ใช้ includes เพื่อตรวจสอบว่ามีเลข 7 หรือไม่
let hasNumber7 = // เขียนโค้ดที่นี่

console.log("Squares:", squares);
console.log("Even numbers:", evenNumbers);
console.log("First > 5:", firstGreaterThan5);
console.log("Has 7:", hasNumber7);
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

### 1.1 การสร้างและเข้าถึง Array
```javascript
// สร้าง Array ของผลไม้ 5 ชนิด
let fruits = ['apple', 'banana', 'orange', 'mango', 'grape'];

// แสดงผลไม้ตัวแรกและตัวสุดท้าย
console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

// แสดงจำนวนผลไม้ทั้งหมด
console.log("Total fruits:", fruits.length);
```

### 1.2 การแก้ไขและเพิ่มข้อมูล
```javascript
let numbers = [1, 2, 3, 4, 5];

// แก้ไขตัวเลขตำแหน่งที่ 2 (index 2) เป็น 10
numbers[2] = 10;

// เพิ่มเลข 6 ท้าย Array
numbers.push(6);

// เพิ่มเลข 0 หน้า Array
numbers.unshift(0);

console.log("Modified array:", numbers); // [0, 1, 2, 10, 4, 5, 6]
```

### 1.3 การลบข้อมูล
```javascript
let colors = ['red', 'green', 'blue', 'yellow', 'purple'];

// ลบสีสุดท้าย
let removedColor = colors.pop();
console.log("Removed color:", removedColor); // purple

// ลบสีแรก
let firstColor = colors.shift();
console.log("Removed first color:", firstColor); // red

// ลบสีตำแหน่งที่ 1 (green)
colors.splice(1, 1);

console.log("Final colors:", colors); // ['blue', 'yellow']
```

### 1.4 การวนลูปผ่าน Array
```javascript
let scores = [85, 92, 78, 96, 88];

// วนลูปด้วย for loop แบบดั้งเดิม
console.log("Using for loop:");
for (let i = 0; i < scores.length; i++) {
    console.log(`Score ${i + 1}: ${scores[i]}`);
}

// วนลูปด้วย for...of
console.log("Using for...of:");
for (let score of scores) {
    console.log(`Score: ${score}`);
}

// วนลูปด้วย forEach
console.log("Using forEach:");
scores.forEach((score, index) => {
    console.log(`Score ${index + 1}: ${score}`);
});
```

### 1.5 การใช้ Array Methods
```javascript
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// ใช้ map เพื่อสร้าง Array ใหม่ที่มีค่าเป็นกำลังสอง
let squares = numbers.map(num => num * num);

// ใช้ filter เพื่อกรองเลขคู่
let evenNumbers = numbers.filter(num => num % 2 === 0);

// ใช้ find เพื่อหาเลขแรกที่มากกว่า 5
let firstGreaterThan5 = numbers.find(num => num > 5);

// ใช้ includes เพื่อตรวจสอบว่ามีเลข 7 หรือไม่
let hasNumber7 = numbers.includes(7);

console.log("Squares:", squares); // [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
console.log("Even numbers:", evenNumbers); // [2, 4, 6, 8, 10]
console.log("First > 5:", firstGreaterThan5); // 6
console.log("Has 7:", hasNumber7); // true
```

</details>

## เคล็ดลับ
- Array ใน JavaScript เริ่มนับ index จาก 0
- ใช้ `array.length` เพื่อหาจำนวนสมาชิกใน Array
- Methods เช่น `push()`, `pop()`, `shift()`, `unshift()` จะแก้ไข Array เดิม
- Methods เช่น `map()`, `filter()`, `find()` จะสร้าง Array ใหม่หรือคืนค่าใหม่
- ใช้ `forEach()` เมื่อต้องการวนลูปโดยไม่ต้องการค่าคืน