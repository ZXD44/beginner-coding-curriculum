// ตัวอย่างการใช้งาน Arithmetic Operators พื้นฐาน

console.log("=== Arithmetic Operators ===");

// การบวก (+)
let a = 10;
let b = 5;
let sum = a + b;
console.log(`${a} + ${b} = ${sum}`);  // 10 + 5 = 15

// การลบ (-)
let difference = a - b;
console.log(`${a} - ${b} = ${difference}`);  // 10 - 5 = 5

// การคูณ (*)
let product = a * b;
console.log(`${a} * ${b} = ${product}`);  // 10 * 5 = 50

// การหาร (/)
let quotient = a / b;
console.log(`${a} / ${b} = ${quotient}`);  // 10 / 5 = 2

// การหารเอาเศษ (%)
let remainder = a % b;
console.log(`${a} % ${b} = ${remainder}`);  // 10 % 5 = 0

// การยกกำลัง (**)
let power = a ** 2;
console.log(`${a} ** 2 = ${power}`);  // 10 ** 2 = 100

console.log("\n=== String Concatenation ===");

// การบวก string
let firstName = "สม";
let lastName = "ชาย";
let fullName = firstName + lastName;
console.log("ชื่อเต็ม: " + fullName);  // ชื่อเต็ม: สมชาย

// การบวก string กับตัวเลข
let age = 25;
let message = "อายุ " + age + " ปี";
console.log(message);  // อายุ 25 ปี

console.log("\n=== Increment/Decrement ===");

// Pre-increment
let counter = 5;
console.log("ค่าเดิม:", counter);  // 5
console.log("++counter:", ++counter);  // 6
console.log("ค่าหลัง pre-increment:", counter);  // 6

// Post-increment
let score = 10;
console.log("score++:", score++);  // 10
console.log("ค่าหลัง post-increment:", score);  // 11

// Pre-decrement
let lives = 3;
console.log("--lives:", --lives);  // 2

// Post-decrement
console.log("lives--:", lives--);  // 2
console.log("ค่าสุดท้าย:", lives);  // 1