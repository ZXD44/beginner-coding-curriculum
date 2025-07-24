// ตัวอย่างการใช้งาน Arrays พื้นฐานใน JavaScript

console.log("=== การสร้าง Arrays ===");

// การสร้าง Array หลายแบบ
let fruits = ['apple', 'banana', 'orange'];
let numbers = [1, 2, 3, 4, 5];
let mixed = ['hello', 42, true, null];
let empty = [];

console.log("Fruits:", fruits);
console.log("Numbers:", numbers);
console.log("Mixed:", mixed);
console.log("Empty:", empty);

console.log("\n=== การเข้าถึงข้อมูล ===");

// เข้าถึงข้อมูลด้วย index
console.log("First fruit:", fruits[0]);        // 'apple'
console.log("Last fruit:", fruits[fruits.length - 1]); // 'orange'
console.log("Array length:", fruits.length);   // 3

// ตรวจสอบ index ที่ไม่มีข้อมูล
console.log("Index 10:", fruits[10]);          // undefined

console.log("\n=== การแก้ไขข้อมูล ===");

// แก้ไขข้อมูลที่มีอยู่
fruits[1] = 'grape';
console.log("After change:", fruits);          // ['apple', 'grape', 'orange']

// เพิ่มข้อมูลท้าย Array
fruits.push('mango');
console.log("After push:", fruits);            // ['apple', 'grape', 'orange', 'mango']

// เพิ่มข้อมูลหน้า Array
fruits.unshift('strawberry');
console.log("After unshift:", fruits);         // ['strawberry', 'apple', 'grape', 'orange', 'mango']

console.log("\n=== การลบข้อมูล ===");

// ลบข้อมูลท้าย Array
let lastFruit = fruits.pop();
console.log("Removed:", lastFruit);            // 'mango'
console.log("After pop:", fruits);             // ['strawberry', 'apple', 'grape', 'orange']

// ลบข้อมูลหน้า Array
let firstFruit = fruits.shift();
console.log("Removed:", firstFruit);           // 'strawberry'
console.log("After shift:", fruits);           // ['apple', 'grape', 'orange']

// ลบข้อมูลตำแหน่งที่กำหนด (splice)
let removed = fruits.splice(1, 1);             // ลบ 1 ตัว จากตำแหน่งที่ 1
console.log("Removed by splice:", removed);    // ['grape']
console.log("After splice:", fruits);          // ['apple', 'orange']

console.log("\n=== การวนลูปผ่าน Array ===");

let colors = ['red', 'green', 'blue', 'yellow'];

// วิธีที่ 1: for loop แบบดั้งเดิม
console.log("For loop:");
for (let i = 0; i < colors.length; i++) {
    console.log(`  Index ${i}: ${colors[i]}`);
}

// วิธีที่ 2: for...of loop
console.log("For...of loop:");
for (let color of colors) {
    console.log(`  Color: ${color}`);
}

// วิธีที่ 3: forEach method
console.log("forEach method:");
colors.forEach((color, index) => {
    console.log(`  Index ${index}: ${color}`);
});

console.log("\n=== Array Methods ที่สำคัญ ===");

let nums = [1, 2, 3, 4, 5];

// map - แปลงข้อมูลทุกตัว
let doubled = nums.map(num => num * 2);
console.log("Original:", nums);                // [1, 2, 3, 4, 5]
console.log("Doubled:", doubled);              // [2, 4, 6, 8, 10]

// filter - กรองข้อมูล
let evenNumbers = nums.filter(num => num % 2 === 0);
console.log("Even numbers:", evenNumbers);     // [2, 4]

// find - หาข้อมูลตัวแรกที่ตรงเงื่อนไข
let found = nums.find(num => num > 3);
console.log("First number > 3:", found);       // 4

// includes - ตรวจสอบว่ามีข้อมูลหรือไม่
console.log("Includes 3:", nums.includes(3));  // true
console.log("Includes 10:", nums.includes(10)); // false

// join - รวมเป็น string
console.log("Joined:", nums.join(' - '));      // '1 - 2 - 3 - 4 - 5'

// reduce - รวมค่าทั้งหมด
let sum = nums.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);                       // 15

console.log("\n=== ตัวอย่างการใช้งานจริง ===");

// จัดการรายการสินค้า
let shoppingCart = [
    { name: 'Apple', price: 30, quantity: 3 },
    { name: 'Banana', price: 20, quantity: 5 },
    { name: 'Orange', price: 25, quantity: 2 }
];

// คำนวณราคารวม
let totalPrice = shoppingCart.reduce((total, item) => {
    return total + (item.price * item.quantity);
}, 0);

console.log("Shopping cart:", shoppingCart);
console.log("Total price:", totalPrice, "บาท");

// หาสินค้าที่ราคาแพงกว่า 20 บาท
let expensiveItems = shoppingCart.filter(item => item.price > 20);
console.log("Expensive items:", expensiveItems);

// สร้างรายการชื่อสินค้า
let itemNames = shoppingCart.map(item => item.name);
console.log("Item names:", itemNames);