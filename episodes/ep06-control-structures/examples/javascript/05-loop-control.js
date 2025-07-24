// ตัวอย่าง loop control (break, continue) ใน JavaScript

console.log("=== ตัวอย่าง loop control ===");

// 1. Break statement ใน for loop
console.log("1. Break ใน for loop:");
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        console.log(`   หยุดที่ ${i}`);
        break; // ออกจาก loop ทันที
    }
    console.log(`   ${i}`);
}
console.log("   จบ for loop");

// 2. Continue statement ใน for loop
console.log("\n2. Continue ใน for loop:");
for (let i = 1; i <= 8; i++) {
    if (i % 2 === 0) {
        continue; // ข้ามรอบนี้ไปรอบถัดไป
    }
    console.log(`   เลขคี่: ${i}`);
}

// 3. Break ใน while loop
console.log("\n3. Break ใน while loop:");
let count = 0;
while (true) { // infinite loop
    count++;
    console.log(`   รอบที่ ${count}`);
    
    if (count === 4) {
        console.log("   ถึงเงื่อนไขแล้ว - หยุด");
        break;
    }
}

// 4. Continue ใน while loop
console.log("\n4. Continue ใน while loop:");
let num = 0;
while (num < 8) {
    num++;
    
    if (num === 3 || num === 6) {
        console.log(`   ข้าม ${num}`);
        continue;
    }
    
    console.log(`   ประมวลผล ${num}`);
}

// 5. Break กับ nested loops (ปกติ)
console.log("\n5. Break ใน nested loops (break เฉพาะ inner loop):");
for (let i = 1; i <= 3; i++) {
    console.log(`   Outer loop: ${i}`);
    
    for (let j = 1; j <= 5; j++) {
        if (j === 3) {
            console.log(`     Break inner loop ที่ j=${j}`);
            break; // ออกจาก inner loop เท่านั้น
        }
        console.log(`     Inner loop: ${j}`);
    }
}

// 6. Labels สำหรับ break/continue nested loops
console.log("\n6. Labels กับ nested loops:");
outer: for (let i = 1; i <= 3; i++) {
    console.log(`   Outer loop: ${i}`);
    
    for (let j = 1; j <= 5; j++) {
        if (i === 2 && j === 3) {
            console.log(`     Break outer loop ที่ i=${i}, j=${j}`);
            break outer; // ออกจาก outer loop
        }
        console.log(`     Inner loop: ${j}`);
    }
}

// 7. Continue กับ labels
console.log("\n7. Continue กับ labels:");
outer2: for (let i = 1; i <= 3; i++) {
    console.log(`   เริ่ม outer loop: ${i}`);
    
    for (let j = 1; j <= 4; j++) {
        if (j === 2) {
            console.log(`     Continue outer loop ที่ i=${i}, j=${j}`);
            continue outer2; // ไปรอบถัดไปของ outer loop
        }
        console.log(`     Inner loop: ${j}`);
    }
    
    console.log(`   จบ outer loop: ${i}`); // จะไม่ทำงานเมื่อมี continue outer2
}

// 8. การใช้ break ในการหาค่า
console.log("\n8. ใช้ break ในการหาค่า:");
let numbers = [2, 4, 7, 8, 12, 15, 20];
let target = 12;
let found = false;
let foundIndex = -1;

for (let i = 0; i < numbers.length; i++) {
    console.log(`   ตรวจสอบ index ${i}: ${numbers[i]}`);
    
    if (numbers[i] === target) {
        found = true;
        foundIndex = i;
        console.log(`   พบ ${target} ที่ index ${i}`);
        break; // หยุดหาเมื่อเจอแล้ว
    }
}

if (!found) {
    console.log(`   ไม่พบ ${target} ใน array`);
}

// 9. การใช้ continue ในการกรองข้อมูล
console.log("\n9. ใช้ continue ในการกรองข้อมูล:");
let scores = [85, -1, 92, 0, 78, 150, 88, -5];
let validScores = [];

for (let score of scores) {
    // ข้ามคะแนนที่ไม่ถูกต้อง
    if (score < 0 || score > 100) {
        console.log(`   ข้ามคะแนนไม่ถูกต้อง: ${score}`);
        continue;
    }
    
    validScores.push(score);
    console.log(`   คะแนนถูกต้อง: ${score}`);
}

console.log(`   คะแนนที่ถูกต้องทั้งหมด: ${validScores}`);

// 10. Break กับ switch ใน loop
console.log("\n10. Break กับ switch ใน loop:");
let commands = ["start", "pause", "resume", "stop", "invalid"];

for (let command of commands) {
    console.log(`   คำสั่ง: ${command}`);
    
    switch (command) {
        case "start":
            console.log("     เริ่มการทำงาน");
            break;
        case "pause":
            console.log("     หยุดชั่วคราว");
            break;
        case "resume":
            console.log("     ทำงานต่อ");
            break;
        case "stop":
            console.log("     หยุดการทำงาน");
            break; // break ของ switch ไม่ใช่ของ for loop
        default:
            console.log("     คำสั่งไม่ถูกต้อง");
    }
    
    // ถ้าต้องการหยุด loop เมื่อเจอ stop
    if (command === "stop") {
        console.log("   หยุด loop เพราะเจอคำสั่ง stop");
        break; // break ของ for loop
    }
}

// 11. การใช้ return ใน function แทน break
console.log("\n11. การใช้ return ใน function:");

function findFirstEven(numbers) {
    console.log("   หาเลขคู่ตัวแรก:");
    
    for (let num of numbers) {
        console.log(`     ตรวจสอบ: ${num}`);
        
        if (num % 2 === 0) {
            console.log(`     พบเลขคู่: ${num}`);
            return num; // return จะออกจาก function ทันที
        }
    }
    
    console.log("     ไม่พบเลขคู่");
    return null;
}

let testNumbers = [1, 3, 5, 8, 9, 12];
let firstEven = findFirstEven(testNumbers);
console.log(`   ผลลัพธ์: ${firstEven}`);

// 12. การจัดการ error กับ continue
console.log("\n12. การจัดการ error กับ continue:");
let data = ["10", "abc", "20", "", "30", "xyz"];

for (let item of data) {
    console.log(`   ประมวลผล: "${item}"`);
    
    // ข้ามข้อมูลที่ว่าง
    if (item === "") {
        console.log("     ข้ามข้อมูลว่าง");
        continue;
    }
    
    // พยายามแปลงเป็นตัวเลข
    let number = parseInt(item);
    
    if (isNaN(number)) {
        console.log("     ไม่ใช่ตัวเลข - ข้าม");
        continue;
    }
    
    console.log(`     ตัวเลข: ${number}, กำลังสอง: ${number * number}`);
}