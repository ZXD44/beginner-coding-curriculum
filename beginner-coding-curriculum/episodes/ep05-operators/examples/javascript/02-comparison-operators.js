// ตัวอย่างการใช้งาน Comparison Operators

console.log("=== Comparison Operators ===");

let x = 10;
let y = 5;
let z = "10";

// เท่ากับ (== และ ===)
console.log(`${x} == ${y}:`, x == y);        // false
console.log(`${x} == "${z}":`, x == z);      // true (แปลงชนิดข้อมูล)
console.log(`${x} === "${z}":`, x === z);    // false (เปรียบเทียบทั้งค่าและชนิด)

// ไม่เท่ากับ (!= และ !==)
console.log(`${x} != ${y}:`, x != y);        // true
console.log(`${x} !== "${z}":`, x !== z);    // true

// มากกว่าและน้อยกว่า
console.log(`${x} > ${y}:`, x > y);          // true
console.log(`${x} < ${y}:`, x < y);          // false
console.log(`${x} >= ${y}:`, x >= y);        // true
console.log(`${x} <= ${y}:`, x <= y);        // false

console.log("\n=== String Comparison ===");

let name1 = "Alice";
let name2 = "Bob";
let name3 = "Alice";

console.log(`"${name1}" == "${name3}":`, name1 == name3);  // true
console.log(`"${name1}" < "${name2}":`, name1 < name2);    // true (A มาก่อน B)

console.log("\n=== Practical Examples ===");

// ตัวอย่างการตรวจสอบอายุ
let userAge = 18;
let minimumAge = 18;

if (userAge >= minimumAge) {
    console.log("อายุพอสำหรับการสมัคร");
} else {
    console.log("อายุไม่พอสำหรับการสมัคร");
}

// ตัวอย่างการตรวจสอบคะแนน
let testScore = 85;

if (testScore >= 80) {
    console.log("เกรด A - ดีเยี่ยม");
} else if (testScore >= 70) {
    console.log("เกรด B - ดี");
} else if (testScore >= 60) {
    console.log("เกรด C - พอใช้");
} else {
    console.log("ต้องปรับปรุง");
}

// ตัวอย่างการเปรียบเทียบราคา
let price1 = 150.50;
let price2 = 200.00;
let budget = 180.00;

console.log(`ราคาสินค้า 1: ${price1} บาท`);
console.log(`ราคาสินค้า 2: ${price2} บาท`);
console.log(`งบประมาณ: ${budget} บาท`);

if (price1 <= budget) {
    console.log("สามารถซื้อสินค้า 1 ได้");
} else {
    console.log("ไม่สามารถซื้อสินค้า 1 ได้");
}

if (price2 <= budget) {
    console.log("สามารถซื้อสินค้า 2 ได้");
} else {
    console.log("ไม่สามารถซื้อสินค้า 2 ได้");
}