// ตัวอย่างที่ 3: ฟังก์ชันที่ใช้งานได้จริง
// Practical Functions in JavaScript

console.log("=== ฟังก์ชันคำนวณ ===");

// 1. เครื่องคิดเลขง่ายๆ
function calculator(operation, a, b) {
    switch(operation) {
        case 'add':
            return a + b;
        case 'subtract':
            return a - b;
        case 'multiply':
            return a * b;
        case 'divide':
            return b !== 0 ? a / b : "ไม่สามารถหารด้วย 0 ได้";
        default:
            return "การดำเนินการไม่ถูกต้อง";
    }
}

console.log(`10 + 5 = ${calculator('add', 10, 5)}`);
console.log(`10 - 5 = ${calculator('subtract', 10, 5)}`);
console.log(`10 × 5 = ${calculator('multiply', 10, 5)}`);
console.log(`10 ÷ 5 = ${calculator('divide', 10, 5)}`);

// 2. คำนวณดอกเบี้ย
function calculateInterest(principal, rate, time) {
    const interest = (principal * rate * time) / 100;
    const total = principal + interest;
    
    return {
        principal: principal,
        interest: interest,
        total: total
    };
}

const loan = calculateInterest(100000, 5, 2);
console.log(`\nเงินต้น: ${loan.principal} บาท`);
console.log(`ดอกเบี้ย: ${loan.interest} บาท`);
console.log(`รวมทั้งหมด: ${loan.total} บาท`);

console.log("\n=== ฟังก์ชันจัดการข้อความ ===");

// 3. ตรวจสอบรหัสผ่าน
function validatePassword(password) {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*]/.test(password);
    
    const errors = [];
    
    if (password.length < minLength) {
        errors.push(`รหัสผ่านต้องมีอย่างน้อย ${minLength} ตัวอักษร`);
    }
    if (!hasUpperCase) {
        errors.push("ต้องมีตัวอักษรใหญ่");
    }
    if (!hasLowerCase) {
        errors.push("ต้องมีตัวอักษรเล็ก");
    }
    if (!hasNumbers) {
        errors.push("ต้องมีตัวเลข");
    }
    if (!hasSpecialChar) {
        errors.push("ต้องมีอักขระพิเศษ");
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

const password1 = validatePassword("123456");
const password2 = validatePassword("MyPass123!");

console.log("รหัสผ่าน '123456':");
console.log(`ถูกต้อง: ${password1.isValid}`);
if (!password1.isValid) {
    password1.errors.forEach(error => console.log(`- ${error}`));
}

console.log("\nรหัสผ่าน 'MyPass123!':");
console.log(`ถูกต้อง: ${password2.isValid}`);

// 4. จัดรูปแบบชื่อ
function formatName(firstName, lastName) {
    const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    
    return {
        full: `${capitalize(firstName)} ${capitalize(lastName)}`,
        initials: `${firstName.charAt(0).toUpperCase()}.${lastName.charAt(0).toUpperCase()}.`,
        reversed: `${capitalize(lastName)}, ${capitalize(firstName)}`
    };
}

const name = formatName("สมชาย", "ใจดี");
console.log(`\nชื่อเต็ม: ${name.full}`);
console.log(`ชื่อย่อ: ${name.initials}`);
console.log(`นามสกุลก่อน: ${name.reversed}`);

console.log("\n=== ฟังก์ชันจัดการอาร์เรย์ ===");

// 5. หาค่าสถิติ
function getStatistics(numbers) {
    if (numbers.length === 0) {
        return { error: "อาร์เรย์ว่าง" };
    }
    
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const average = sum / numbers.length;
    const max = Math.max(...numbers);
    const min = Math.min(...numbers);
    
    // หา median
    const sorted = [...numbers].sort((a, b) => a - b);
    const median = sorted.length % 2 === 0
        ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
        : sorted[Math.floor(sorted.length / 2)];
    
    return {
        count: numbers.length,
        sum: sum,
        average: Math.round(average * 100) / 100,
        median: median,
        max: max,
        min: min
    };
}

const scores = [85, 92, 78, 96, 88, 79, 94];
const stats = getStatistics(scores);

console.log("คะแนนสอบ:", scores);
console.log(`จำนวน: ${stats.count} คน`);
console.log(`รวม: ${stats.sum} คะแนน`);
console.log(`เฉลี่ย: ${stats.average} คะแนน`);
console.log(`มัธยฐาน: ${stats.median} คะแนน`);
console.log(`สูงสุด: ${stats.max} คะแนน`);
console.log(`ต่ำสุด: ${stats.min} คะแนน`);

// 6. จัดกลุ่มข้อมูล
function groupBy(array, key) {
    return array.reduce((groups, item) => {
        const group = item[key];
        if (!groups[group]) {
            groups[group] = [];
        }
        groups[group].push(item);
        return groups;
    }, {});
}

const students = [
    { name: "สมชาย", grade: "A", subject: "คณิต" },
    { name: "สมหญิง", grade: "B", subject: "คณิต" },
    { name: "สมศักดิ์", grade: "A", subject: "วิทย์" },
    { name: "สมพร", grade: "B", subject: "วิทย์" },
    { name: "สมใจ", grade: "A", subject: "คณิต" }
];

const groupedByGrade = groupBy(students, 'grade');
const groupedBySubject = groupBy(students, 'subject');

console.log("\nจัดกลุ่มตามเกรด:");
console.log(groupedByGrade);

console.log("\nจัดกลุ่มตามวิชา:");
console.log(groupedBySubject);

console.log("\n=== ฟังก์ชัน Utility ===");

// 7. สุ่มเลข
function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(`เลขสุ่ม 1-10: ${randomBetween(1, 10)}`);
console.log(`เลขสุ่ม 50-100: ${randomBetween(50, 100)}`);

// 8. หน่วงเวลา (Promise-based)
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ใช้งาน (ต้องใช้ใน async function)
async function demo() {
    console.log("เริ่มต้น");
    await delay(2000);
    console.log("ผ่านไป 2 วินาที");
}

demo();