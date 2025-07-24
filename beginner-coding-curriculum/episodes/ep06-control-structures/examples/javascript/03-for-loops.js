// ตัวอย่าง for loops ใน JavaScript

console.log("=== ตัวอย่าง for loops ===");

// 1. Basic for loop
console.log("1. Basic for loop:");
for (let i = 1; i <= 5; i++) {
    console.log(`   รอบที่ ${i}`);
}

// 2. For loop กับ array
console.log("\n2. For loop กับ array:");
let fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม", "มะม่วง"];
for (let i = 0; i < fruits.length; i++) {
    console.log(`   ${i + 1}. ${fruits[i]}`);
}

// 3. For...of loop (วนผ่าน values)
console.log("\n3. For...of loop:");
let colors = ["แดง", "เขียว", "น้ำเงิน"];
for (let color of colors) {
    console.log(`   สี: ${color}`);
}

// 4. For...in loop (วนผ่าน keys/indices)
console.log("\n4. For...in loop กับ array:");
let animals = ["สุนัข", "แมว", "นก"];
for (let index in animals) {
    console.log(`   Index ${index}: ${animals[index]}`);
}

// 5. For...in loop กับ object
console.log("\n5. For...in loop กับ object:");
let person = {
    name: "สมชาย",
    age: 25,
    city: "กรุงเทพ",
    job: "โปรแกรมเมอร์"
};

for (let key in person) {
    console.log(`   ${key}: ${person[key]}`);
}

// 6. Nested for loops
console.log("\n6. Nested for loops (ตารางคูณ):");
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`   ${i} × ${j} = ${i * j}`);
    }
    console.log("   ---");
}

// 7. For loop กับ step ที่ต่างกัน
console.log("\n7. For loop กับ step ต่างๆ:");

// นับเลขคู่
console.log("   เลขคู่ 2-10:");
for (let i = 2; i <= 10; i += 2) {
    console.log(`     ${i}`);
}

// นับถอยหลัง
console.log("   นับถอยหลัง 5-1:");
for (let i = 5; i >= 1; i--) {
    console.log(`     ${i}`);
}

// 8. For loop กับ string
console.log("\n8. For loop กับ string:");
let text = "Hello";
for (let i = 0; i < text.length; i++) {
    console.log(`   ตำแหน่ง ${i}: '${text[i]}'`);
}

// 9. For...of กับ string
console.log("\n9. For...of กับ string:");
let word = "สวัสดี";
for (let char of word) {
    console.log(`   ตัวอักษร: '${char}'`);
}

// 10. การใช้ for loop สร้าง array ใหม่
console.log("\n10. สร้าง array ใหม่ด้วย for loop:");
let numbers = [1, 2, 3, 4, 5];
let squares = [];

for (let num of numbers) {
    squares.push(num * num);
}
console.log(`   ตัวเลขเดิม: ${numbers}`);
console.log(`   ยกกำลังสอง: ${squares}`);

// 11. การหาค่าใน array
console.log("\n11. การหาค่าใน array:");
let scores = [85, 92, 78, 96, 88];
let maxScore = scores[0];
let minScore = scores[0];

for (let score of scores) {
    if (score > maxScore) {
        maxScore = score;
    }
    if (score < minScore) {
        minScore = score;
    }
}

console.log(`   คะแนนสูงสุด: ${maxScore}`);
console.log(`   คะแนนต่ำสุด: ${minScore}`);

// 12. การกรองข้อมูลด้วย for loop
console.log("\n12. การกรองข้อมูล:");
let allNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = [];
let oddNumbers = [];

for (let num of allNumbers) {
    if (num % 2 === 0) {
        evenNumbers.push(num);
    } else {
        oddNumbers.push(num);
    }
}

console.log(`   เลขคู่: ${evenNumbers}`);
console.log(`   เลขคี่: ${oddNumbers}`);

// 13. For loop กับ 2D array
console.log("\n13. For loop กับ 2D array:");
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

for (let i = 0; i < matrix.length; i++) {
    let row = "";
    for (let j = 0; j < matrix[i].length; j++) {
        row += matrix[i][j] + " ";
    }
    console.log(`   แถว ${i + 1}: ${row}`);
}