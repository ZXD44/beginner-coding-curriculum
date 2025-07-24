// เทคนิคการ Debug ใน JavaScript

// 1. Console Logging พื้นฐาน
console.log("=== Console Logging ===");

function calculateTotal(items) {
    console.log("🔍 Debug: รายการสินค้าที่ได้รับ:", items);
    
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        console.log(`🔍 Debug: กำลังประมวลผลสินค้าที่ ${i}:`, items[i]);
        
        total += items[i].price;
        console.log(`🔍 Debug: ยอดรวมปัจจุบัน: ${total}`);
    }
    
    console.log("🔍 Debug: ยอดรวมสุดท้าย:", total);
    return total;
}

let products = [
    { name: "หนังสือ", price: 250 },
    { name: "ปากกา", price: 50 },
    { name: "สมุด", price: 80 }
];

calculateTotal(products);

// 2. Console Methods ต่างๆ
console.log("\n=== Console Methods ===");

console.log("ข้อความปกติ");
console.warn("⚠️ นี่คือคำเตือน");
console.error("❌ นี่คือข้อผิดพลาด");
console.info("ℹ️ นี่คือข้อมูล");

// แสดงข้อมูลในรูปแบบตาราง
let users = [
    { name: "สมชาย", age: 25, city: "กรุงเทพ" },
    { name: "สมหญิง", age: 30, city: "เชียงใหม่" },
    { name: "สมศักดิ์", age: 35, city: "ภูเก็ต" }
];
console.table(users);

// 3. การวัดเวลา
console.log("\n=== การวัดเวลา ===");

console.time("การคำนวณ");

// จำลองการคำนวณที่ใช้เวลานาน
let sum = 0;
for (let i = 0; i < 1000000; i++) {
    sum += i;
}

console.timeEnd("การคำนวณ");
console.log("ผลรวม:", sum);

// 4. การใช้ debugger statement
console.log("\n=== Debugger Statement ===");

function complexCalculation(x, y) {
    let step1 = x * 2;
    console.log("Step 1:", step1);
    
    // debugger; // เปิด comment เพื่อใช้งาน (ต้องเปิด DevTools)
    
    let step2 = step1 + y;
    console.log("Step 2:", step2);
    
    // debugger; // หยุดอีกครั้ง
    
    let result = step2 / 2;
    console.log("Result:", result);
    
    return result;
}

complexCalculation(10, 5);

// 5. การ Debug ข้อผิดพลาดที่พบบ่อย
console.log("\n=== Debug ข้อผิดพลาดที่พบบ่อย ===");

// ปัญหา: Undefined variable
function debugUndefinedVariable() {
    console.log("=== Debug: Undefined Variable ===");
    
    try {
        // console.log(myUndefinedVar); // จะเกิด ReferenceError
        
        // วิธีตรวจสอบ
        if (typeof myUndefinedVar !== 'undefined') {
            console.log(myUndefinedVar);
        } else {
            console.log("ตัวแปร myUndefinedVar ไม่ได้ถูกประกาศ");
        }
    } catch (error) {
        console.log("จับ error ได้:", error.message);
    }
}

debugUndefinedVariable();

// ปัญหา: Null/Undefined access
function debugNullAccess() {
    console.log("\n=== Debug: Null Access ===");
    
    let user = null;
    
    // วิธีที่ผิด
    try {
        console.log(user.name); // TypeError
    } catch (error) {
        console.log("Error:", error.message);
    }
    
    // วิธีที่ถูก
    if (user && user.name) {
        console.log("ชื่อผู้ใช้:", user.name);
    } else {
        console.log("ไม่มีข้อมูลผู้ใช้หรือไม่มีชื่อ");
    }
    
    // ใช้ optional chaining (ES2020)
    console.log("ชื่อผู้ใช้ (optional chaining):", user?.name || "ไม่มีข้อมูล");
}

debugNullAccess();

// 6. การ Debug Array และ Object
console.log("\n=== Debug Array และ Object ===");

function debugArrayOperations() {
    let numbers = [1, 2, 3, 4, 5];
    
    console.log("Array เริ่มต้น:", numbers);
    console.log("ความยาวของ Array:", numbers.length);
    
    // ตรวจสอบ index ก่อนเข้าถึง
    let index = 10;
    if (index < numbers.length) {
        console.log(`ค่าที่ index ${index}:`, numbers[index]);
    } else {
        console.log(`Index ${index} เกินขอบเขตของ Array (ความยาว: ${numbers.length})`);
    }
    
    // Debug การวนลูป
    console.log("การวนลูปผ่าน Array:");
    numbers.forEach((num, index) => {
        console.log(`  Index ${index}: ${num}`);
    });
}

debugArrayOperations();

// 7. การ Debug Function calls
console.log("\n=== Debug Function Calls ===");

function debugFunctionCalls() {
    console.log("เริ่มต้น debugFunctionCalls");
    
    function add(a, b) {
        console.log(`  add() ถูกเรียกด้วยพารามิเตอร์: a=${a}, b=${b}`);
        let result = a + b;
        console.log(`  add() ส่งคืนค่า: ${result}`);
        return result;
    }
    
    function multiply(x, y) {
        console.log(`  multiply() ถูกเรียกด้วยพารามิเตอร์: x=${x}, y=${y}`);
        let result = x * y;
        console.log(`  multiply() ส่งคืนค่า: ${result}`);
        return result;
    }
    
    let sum = add(5, 3);
    let product = multiply(sum, 2);
    
    console.log("ผลลัพธ์สุดท้าย:", product);
}

debugFunctionCalls();

// 8. การ Debug Async operations
console.log("\n=== Debug Async Operations ===");

async function debugAsyncOperations() {
    console.log("เริ่มต้น async operation");
    
    try {
        // จำลอง API call
        console.log("กำลังเรียก API...");
        
        let response = await new Promise((resolve, reject) => {
            setTimeout(() => {
                // จำลองการสำเร็จ/ล้มเหลวแบบสุ่ม
                if (Math.random() > 0.5) {
                    resolve({ data: "ข้อมูลจาก API", status: 200 });
                } else {
                    reject(new Error("API call ล้มเหลว"));
                }
            }, 1000);
        });
        
        console.log("API response:", response);
        
    } catch (error) {
        console.log("Error ใน async operation:", error.message);
    }
    
    console.log("จบ async operation");
}

// เรียกใช้ async function
debugAsyncOperations();

// 9. การสร้าง Debug utility function
console.log("\n=== Debug Utility Functions ===");

// สร้าง debug helper
const debug = {
    log: (message, data) => {
        console.log(`🔍 [DEBUG] ${message}`, data || '');
    },
    
    error: (message, error) => {
        console.error(`❌ [ERROR] ${message}`, error || '');
    },
    
    warn: (message, data) => {
        console.warn(`⚠️ [WARN] ${message}`, data || '');
    },
    
    time: (label) => {
        console.time(`⏱️ [TIME] ${label}`);
    },
    
    timeEnd: (label) => {
        console.timeEnd(`⏱️ [TIME] ${label}`);
    }
};

// ใช้งาน debug utility
debug.log("เริ่มต้นการประมวลผล");
debug.time("การคำนวณ");

let result = 0;
for (let i = 0; i < 100; i++) {
    result += i;
}

debug.timeEnd("การคำนวณ");
debug.log("ผลลัพธ์", result);

// 10. Tips สำหรับการ Debug
console.log("\n=== Debug Tips ===");

console.log(`
📝 เทคนิคการ Debug ที่มีประสิทธิภาพ:

1. ใช้ console.log() เพื่อตรวจสอบค่าตัวแปร
2. ใช้ console.table() สำหรับข้อมูลแบบตาราง
3. ใช้ console.time() เพื่อวัดประสิทธิภาพ
4. ใช้ debugger statement เพื่อหยุดการทำงาน
5. ตรวจสอบ typeof ก่อนใช้ตัวแปร
6. ใช้ optional chaining (?.) สำหรับ object
7. ตรวจสอบขอบเขตของ array ก่อนเข้าถึง
8. ใช้ try/catch สำหรับ async operations
9. สร้าง debug utility functions
10. ใช้ Browser DevTools อย่างเต็มประสิทธิภาพ
`);