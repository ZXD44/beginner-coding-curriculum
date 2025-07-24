// ตัวอย่าง while loops ใน JavaScript

console.log("=== ตัวอย่าง while loops ===");

// 1. Basic while loop
console.log("1. Basic while loop:");
let count = 1;
while (count <= 5) {
    console.log(`   นับ: ${count}`);
    count++; // สำคัญ! ต้องเพิ่มค่าไม่งั้นจะเป็น infinite loop
}

// 2. While loop กับ array
console.log("\n2. While loop กับ array:");
let fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"];
let i = 0;
while (i < fruits.length) {
    console.log(`   ${i + 1}. ${fruits[i]}`);
    i++;
}

// 3. While loop สำหรับหาค่า
console.log("\n3. หาตัวเลขที่หารด้วย 7 ลงตัว:");
let number = 1;
while (number % 7 !== 0) {
    number++;
}
console.log(`   ตัวเลขแรกที่หารด้วย 7 ลงตัว: ${number}`);

// 4. While loop กับเงื่อนไขซับซ้อน
console.log("\n4. While loop กับเงื่อนไขซับซ้อน:");
let balance = 1000;
let day = 1;

while (balance > 0 && day <= 10) {
    let expense = Math.floor(Math.random() * 200) + 50; // ค่าใช้จ่าย 50-250
    balance -= expense;
    console.log(`   วันที่ ${day}: ใช้จ่าย ${expense} บาท, เหลือ ${Math.max(0, balance)} บาท`);
    day++;
}

if (balance <= 0) {
    console.log("   เงินหมด!");
} else {
    console.log("   ครบ 10 วันแล้ว");
}

// 5. Do-while loop
console.log("\n5. Do-while loop:");
let userInput = "";
let attempts = 0;

do {
    attempts++;
    // จำลองการรับ input จากผู้ใช้
    let inputs = ["", "hello", "password123"];
    userInput = inputs[attempts - 1] || "password123";
    
    console.log(`   ครั้งที่ ${attempts}: ใส่รหัสผ่าน "${userInput}"`);
    
    if (userInput === "password123") {
        console.log("   รหัสผ่านถูกต้อง!");
    } else {
        console.log("   รหัสผ่านผิด ลองใหม่");
    }
} while (userInput !== "password123" && attempts < 3);

if (attempts >= 3 && userInput !== "password123") {
    console.log("   ล็อกอิน 3 ครั้งแล้ว บัญชีถูกล็อก");
}

// 6. While loop กับ break และ continue
console.log("\n6. While loop กับ break และ continue:");
let num = 0;
while (num < 10) {
    num++;
    
    if (num === 3) {
        console.log(`   ข้าม ${num}`);
        continue; // ข้ามรอบนี้
    }
    
    if (num === 7) {
        console.log(`   หยุดที่ ${num}`);
        break; // ออกจาก loop
    }
    
    console.log(`   ประมวลผล ${num}`);
}

// 7. While loop สำหรับ menu system
console.log("\n7. Menu system simulation:");
let menuChoice = "";
let menuCount = 0;
let menuOptions = ["1", "2", "invalid", "3"];

while (menuChoice !== "3" && menuCount < menuOptions.length) {
    menuChoice = menuOptions[menuCount];
    menuCount++;
    
    console.log(`   เลือกเมนู: ${menuChoice}`);
    
    switch (menuChoice) {
        case "1":
            console.log("   -> ดูข้อมูลส่วนตัว");
            break;
        case "2":
            console.log("   -> แก้ไขข้อมูล");
            break;
        case "3":
            console.log("   -> ออกจากระบบ");
            break;
        default:
            console.log("   -> เมนูไม่ถูกต้อง");
    }
}

// 8. While loop กับการประมวลผลข้อมูล
console.log("\n8. ประมวลผลข้อมูลจนกว่าจะเจอเงื่อนไข:");
let data = [5, 12, 8, 23, 15, 30, 7, 18];
let index = 0;
let sum = 0;

while (index < data.length && sum < 50) {
    sum += data[index];
    console.log(`   เพิ่ม ${data[index]}, รวม = ${sum}`);
    index++;
}

console.log(`   หยุดที่ index ${index}, ผลรวม = ${sum}`);

// 9. While loop กับ string processing
console.log("\n9. ประมวลผล string:");
let text = "Hello World";
let charIndex = 0;
let vowelCount = 0;
let vowels = "aeiouAEIOU";

while (charIndex < text.length) {
    let char = text[charIndex];
    if (vowels.includes(char)) {
        vowelCount++;
        console.log(`   พบสระ: '${char}' ที่ตำแหน่ง ${charIndex}`);
    }
    charIndex++;
}

console.log(`   รวมสระทั้งหมด: ${vowelCount} ตัว`);

// 10. While loop กับ nested structure
console.log("\n10. Nested while loop:");
let row = 1;
while (row <= 3) {
    let col = 1;
    let line = "";
    
    while (col <= 3) {
        line += `(${row},${col}) `;
        col++;
    }
    
    console.log(`   แถว ${row}: ${line}`);
    row++;
}

// 11. While loop กับ error handling
console.log("\n11. While loop กับ error handling:");
let attempts2 = 0;
let maxAttempts = 3;
let success = false;

while (attempts2 < maxAttempts && !success) {
    attempts2++;
    
    // จำลองการทำงานที่อาจจะล้มเหลว
    let randomSuccess = Math.random() > 0.5;
    
    console.log(`   ความพยายามครั้งที่ ${attempts2}`);
    
    if (randomSuccess) {
        console.log("   สำเร็จ!");
        success = true;
    } else {
        console.log("   ล้มเหลว");
        if (attempts2 < maxAttempts) {
            console.log("   ลองใหม่...");
        }
    }
}

if (!success) {
    console.log("   ล้มเหลวหลังจากพยายาม 3 ครั้ง");
}