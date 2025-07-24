// ตัวอย่าง if statements ใน JavaScript

console.log("=== ตัวอย่าง if statements ===");

// 1. if statement พื้นฐาน
let age = 20;
if (age >= 18) {
    console.log("1. คุณสามารถออกเสียงเลือกตั้งได้");
}

// 2. if-else statement
let score = 75;
if (score >= 80) {
    console.log("2. เกรด A");
} else {
    console.log("2. เกรด B หรือต่ำกว่า");
}

// 3. else if statement
let grade = 85;
if (grade >= 90) {
    console.log("3. เกรด A+");
} else if (grade >= 80) {
    console.log("3. เกรด A");
} else if (grade >= 70) {
    console.log("3. เกรด B");
} else if (grade >= 60) {
    console.log("3. เกรด C");
} else {
    console.log("3. เกรด F");
}

// 4. Ternary operator
let temperature = 30;
let weather = temperature > 25 ? "ร้อน" : "เย็น";
console.log(`4. อากาศ${weather} (${temperature}°C)`);

// 5. Multiple conditions
let isWeekend = true;
let hasWork = false;

if (isWeekend && !hasWork) {
    console.log("5. วันหยุด ไม่มีงาน - พักผ่อนได้!");
} else if (isWeekend && hasWork) {
    console.log("5. วันหยุดแต่มีงาน - ต้องทำงาน");
} else {
    console.log("5. วันทำงาน");
}

// 6. Checking for null/undefined
let userName = null;
if (userName) {
    console.log(`6. สวัสดี ${userName}`);
} else {
    console.log("6. กรุณาเข้าสู่ระบบ");
}

// 7. Checking array length
let items = ["แอปเปิ้ล", "กล้วย"];
if (items.length > 0) {
    console.log(`7. มีสินค้า ${items.length} รายการ`);
} else {
    console.log("7. ไม่มีสินค้า");
}

// 8. Complex condition
let userAge = 25;
let hasLicense = true;
let hasInsurance = true;

if (userAge >= 18 && hasLicense && hasInsurance) {
    console.log("8. สามารถขับรถได้");
} else {
    let missing = [];
    if (userAge < 18) missing.push("อายุไม่ถึง 18");
    if (!hasLicense) missing.push("ไม่มีใบขับขี่");
    if (!hasInsurance) missing.push("ไม่มีประกัน");
    console.log(`8. ไม่สามารถขับรถได้: ${missing.join(", ")}`);
}