// ตัวอย่างที่ 2: ฟังก์ชันขั้นสูง
// Advanced Functions in JavaScript

console.log("=== Return หลายค่า ===");

// 1. Return Array
function getNameAndAge() {
    return ["สมชาย", 30];
}

const [name, age] = getNameAndAge();
console.log(`ชื่อ: ${name}, อายุ: ${age}`);

// 2. Return Object
function getPersonInfo() {
    return {
        name: "สมหญิng",
        age: 25,
        city: "เชียงใหม่",
        job: "วิศวกร"
    };
}

const person = getPersonInfo();
console.log(`${person.name} อายุ ${person.age} ปี ทำงานเป็น${person.job}`);

console.log("\n=== Scope (ขอบเขตตัวแปร) ===");

// 3. Global vs Local Scope
let globalMessage = "ฉันเป็น global variable";

function testScope() {
    let localMessage = "ฉันเป็น local variable";
    
    console.log(globalMessage); // เข้าถึงได้
    console.log(localMessage);  // เข้าถึงได้
}

testScope();
console.log(globalMessage); // เข้าถึงได้
// console.log(localMessage); // Error! ไม่สามารถเข้าถึงได้

console.log("\n=== Higher-Order Functions ===");

// 4. ฟังก์ชันที่รับฟังก์ชันอื่นเป็น parameter
function processNumbers(numbers, operation) {
    const result = [];
    for (let num of numbers) {
        result.push(operation(num));
    }
    return result;
}

function double(x) {
    return x * 2;
}

function square(x) {
    return x * x;
}

const numbers = [1, 2, 3, 4, 5];
const doubled = processNumbers(numbers, double);
const squared = processNumbers(numbers, square);

console.log(`ตัวเลขเดิม: ${numbers}`);
console.log(`คูณ 2: ${doubled}`);
console.log(`ยกกำลัง 2: ${squared}`);

console.log("\n=== Built-in Array Methods ===");

// 5. ใช้ built-in methods
const fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม", "มะม่วง"];

// map - แปลงทุกตัว
const upperFruits = fruits.map(fruit => fruit.toUpperCase());
console.log(`ผลไม้ตัวใหญ่: ${upperFruits}`);

// filter - กรองเฉพาะที่ต้องการ
const longNames = fruits.filter(fruit => fruit.length > 3);
console.log(`ชื่อยาว: ${longNames}`);

// find - หาตัวแรกที่ตรงเงื่อนไข
const foundFruit = fruits.find(fruit => fruit.includes("ม"));
console.log(`ผลไม้ที่มี 'ม': ${foundFruit}`);

console.log("\n=== Anonymous Functions & Callbacks ===");

// 6. Anonymous function
setTimeout(function() {
    console.log("3 วินาทีผ่านไปแล้ว!");
}, 3000);

// 7. Arrow function callback
const nums = [1, 2, 3, 4, 5];
const evens = nums.filter(n => n % 2 === 0);
console.log(`เลขคู่: ${evens}`);

// 8. Callback function
function fetchData(callback) {
    console.log("กำลังดึงข้อมูล...");
    setTimeout(() => {
        const data = "ข้อมูลที่ได้รับจากเซิร์ฟเวอร์";
        callback(data);
    }, 2000);
}

fetchData(function(data) {
    console.log(`ได้รับ: ${data}`);
});

console.log("\n=== Closure ===");

// 9. Closure example
function createCounter() {
    let count = 0;
    
    return function() {
        count++;
        return count;
    };
}

const counter1 = createCounter();
const counter2 = createCounter();

console.log(`Counter 1: ${counter1()}`); // 1
console.log(`Counter 1: ${counter1()}`); // 2
console.log(`Counter 2: ${counter2()}`); // 1
console.log(`Counter 1: ${counter1()}`); // 3