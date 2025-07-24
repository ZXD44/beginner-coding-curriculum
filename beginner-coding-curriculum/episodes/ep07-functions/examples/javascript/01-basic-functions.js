// ตัวอย่างที่ 1: ฟังก์ชันพื้นฐาน
// Basic Functions in JavaScript

console.log("=== ฟังก์ชันพื้นฐาน ===");

// 1. Function Declaration
function sayHello() {
    console.log("สวัสดี! ฉันเป็นฟังก์ชัน");
}

// เรียกใช้ฟังก์ชัน
sayHello();

// 2. Function Expression
const sayGoodbye = function() {
    console.log("ลาก่อน!");
};

sayGoodbye();

// 3. Arrow Function
const greet = () => {
    console.log("หวัดดี!");
};

greet();

// 4. Arrow Function แบบสั้น
const quickGreet = () => console.log("สวัสดีแบบเร็ว!");
quickGreet();

console.log("\n=== ฟังก์ชันที่มี Parameters ===");

// 5. ฟังก์ชันที่รับ parameter
function greetPerson(name) {
    console.log(`สวัสดี ${name}!`);
}

greetPerson("สมชาย");
greetPerson("สมหญิง");

// 6. หลาย parameters
function introduce(name, age, city) {
    console.log(`ฉันชื่อ ${name} อายุ ${age} ปี อยู่ที่ ${city}`);
}

introduce("สมศักดิ์", 25, "กรุงเทพ");

// 7. Default parameters
function greetWithTime(name, time = "วันนี้") {
    console.log(`สวัสดี ${name} ${time}!`);
}

greetWithTime("สมพร");
greetWithTime("สมพร", "เช้านี้");

console.log("\n=== ฟังก์ชันที่ Return ค่า ===");

// 8. ฟังก์ชันที่ return ค่า
function add(a, b) {
    return a + b;
}

const result = add(5, 3);
console.log(`5 + 3 = ${result}`);

// 9. ฟังก์ชันคำนวณพื้นที่
function calculateArea(width, height) {
    const area = width * height;
    return area;
}

console.log(`พื้นที่ 5x3 = ${calculateArea(5, 3)} ตารางหน่วย`);

// 10. ฟังก์ชันตรวจสอบเลขคู่คี่
function isEven(number) {
    return number % 2 === 0;
}

console.log(`4 เป็นเลขคู่หรือไม่? ${isEven(4)}`);
console.log(`7 เป็นเลขคู่หรือไม่? ${isEven(7)}`);