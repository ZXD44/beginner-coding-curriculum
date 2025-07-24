// ตัวอย่าง switch statements ใน JavaScript

console.log("=== ตัวอย่าง switch statements ===");

// 1. Basic switch statement
let day = "จันทร์";
switch (day) {
    case "จันทร์":
        console.log("1. วันแรกของสัปดาห์");
        break;
    case "ศุกร์":
        console.log("1. วันสุดท้ายของสัปดาห์ทำงาน");
        break;
    case "เสาร์":
    case "อาทิตย์":
        console.log("1. วันหยุดสุดสัปดาห์");
        break;
    default:
        console.log("1. วันธรรมดา");
}

// 2. Switch with numbers
let month = 3;
switch (month) {
    case 1:
        console.log("2. มกราคม");
        break;
    case 2:
        console.log("2. กุมภาพันธ์");
        break;
    case 3:
        console.log("2. มีนาคม");
        break;
    case 4:
        console.log("2. เมษายน");
        break;
    default:
        console.log("2. เดือนอื่นๆ");
}

// 3. Switch for grade calculation
let score = 85;
let letterGrade;

switch (true) {
    case score >= 90:
        letterGrade = "A+";
        break;
    case score >= 80:
        letterGrade = "A";
        break;
    case score >= 70:
        letterGrade = "B";
        break;
    case score >= 60:
        letterGrade = "C";
        break;
    default:
        letterGrade = "F";
}
console.log(`3. คะแนน ${score} ได้เกรด ${letterGrade}`);

// 4. Switch for menu system
let menuChoice = "2";
switch (menuChoice) {
    case "1":
        console.log("4. เลือกเมนู: ดูข้อมูลส่วนตัว");
        break;
    case "2":
        console.log("4. เลือกเมนู: แก้ไขข้อมูล");
        break;
    case "3":
        console.log("4. เลือกเมนู: ออกจากระบบ");
        break;
    default:
        console.log("4. เมนูไม่ถูกต้อง กรุณาเลือกใหม่");
}

// 5. Switch with fall-through (ไม่มี break)
let animal = "สุนัข";
console.log("5. ข้อมูลสัตว์:");
switch (animal) {
    case "สุนัข":
        console.log("   - เป็นสัตว์เลี้ยงที่ซื่อสัตย์");
    case "แมว":
        console.log("   - เป็นสัตว์เลี้ยงที่น่ารัก");
    case "หนู":
        console.log("   - เป็นสัตว์เลี้ยงขนาดเล็ก");
        console.log("   - ต้องดูแลเป็นพิเศษ");
        break;
    default:
        console.log("   - ไม่ทราบข้อมูล");
}

// 6. Switch with function calls
function getSeasonInfo(month) {
    switch (month) {
        case 12:
        case 1:
        case 2:
            return "ฤดูหนาว - อากาศเย็น";
        case 3:
        case 4:
        case 5:
            return "ฤดูร้อน - อากาศร้อน";
        case 6:
        case 7:
        case 8:
        case 9:
            return "ฤดูฝน - มีฝนตก";
        case 10:
        case 11:
            return "ฤดูหนาว - อากาศเริ่มเย็น";
        default:
            return "เดือนไม่ถูกต้อง";
    }
}

console.log(`6. เดือน ${month}: ${getSeasonInfo(month)}`);

// 7. Switch vs if-else comparison
let userType = "admin";

// แบบ switch
switch (userType) {
    case "admin":
        console.log("7a. Switch: ผู้ดูแลระบบ - สิทธิ์เต็ม");
        break;
    case "user":
        console.log("7a. Switch: ผู้ใช้ทั่วไป - สิทธิ์จำกัด");
        break;
    case "guest":
        console.log("7a. Switch: ผู้เยี่ยมชม - สิทธิ์อ่านอย่างเดียว");
        break;
    default:
        console.log("7a. Switch: ประเภทผู้ใช้ไม่ถูกต้อง");
}

// แบบ if-else (เปรียบเทียบ)
if (userType === "admin") {
    console.log("7b. If-else: ผู้ดูแลระบบ - สิทธิ์เต็ม");
} else if (userType === "user") {
    console.log("7b. If-else: ผู้ใช้ทั่วไป - สิทธิ์จำกัด");
} else if (userType === "guest") {
    console.log("7b. If-else: ผู้เยี่ยมชม - สิทธิ์อ่านอย่างเดียว");
} else {
    console.log("7b. If-else: ประเภทผู้ใช้ไม่ถูกต้อง");
}

// 8. Switch with expressions
let operation = "+";
let a = 10;
let b = 5;
let result;

switch (operation) {
    case "+":
        result = a + b;
        console.log(`8. ${a} + ${b} = ${result}`);
        break;
    case "-":
        result = a - b;
        console.log(`8. ${a} - ${b} = ${result}`);
        break;
    case "*":
        result = a * b;
        console.log(`8. ${a} × ${b} = ${result}`);
        break;
    case "/":
        if (b !== 0) {
            result = a / b;
            console.log(`8. ${a} ÷ ${b} = ${result}`);
        } else {
            console.log("8. ไม่สามารถหารด้วย 0 ได้");
        }
        break;
    default:
        console.log("8. การดำเนินการไม่ถูกต้อง");
}