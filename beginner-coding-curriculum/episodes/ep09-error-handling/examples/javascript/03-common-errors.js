// ข้อผิดพลาดที่พบบ่อยใน JavaScript และวิธีแก้ไข

console.log("=== ข้อผิดพลาดที่พบบ่อยใน JavaScript ===");

// 1. ReferenceError - ตัวแปรไม่มีอยู่
console.log("\n1. ReferenceError");

function demonstrateReferenceError() {
    try {
        // ❌ ผิด - ใช้ตัวแปรที่ไม่ได้ประกาศ
        console.log(undeclaredVariable);
    } catch (error) {
        console.log("Error:", error.name, "-", error.message);
    }
    
    // ✅ ถูก - ประกาศตัวแปรก่อนใช้
    let declaredVariable = "Hello World";
    console.log("ถูกต้อง:", declaredVariable);
    
    // ✅ ตรวจสอบก่อนใช้
    if (typeof someVariable !== 'undefined') {
        console.log(someVariable);
    } else {
        console.log("ตัวแปร someVariable ไม่ได้ถูกประกาศ");
    }
}

demonstrateReferenceError();

// 2. TypeError - ใช้ข้อมูลผิดประเภท
console.log("\n2. TypeError");

function demonstrateTypeError() {
    try {
        // ❌ ผิด - เรียก method บน null
        let nullValue = null;
        console.log(nullValue.length);
    } catch (error) {
        console.log("Error:", error.name, "-", error.message);
    }
    
    // ✅ ถูก - ตรวจสอบก่อนใช้
    let value = null;
    if (value !== null && value !== undefined) {
        console.log("ความยาว:", value.length);
    } else {
        console.log("ค่าเป็น null หรือ undefined");
    }
    
    // ✅ ใช้ optional chaining
    let user = null;
    console.log("ชื่อผู้ใช้:", user?.name || "ไม่มีข้อมูล");
}

demonstrateTypeError();

// 3. SyntaxError - ไวยากรณ์ผิด
console.log("\n3. SyntaxError");

function demonstrateSyntaxError() {
    console.log("SyntaxError จะเกิดขึ้นตอน parsing ไม่สามารถจับด้วย try/catch ได้");
    
    // ตัวอย่าง SyntaxError ที่พบบ่อย:
    console.log(`
    ❌ ข้อผิดพลาดที่พบบ่อย:
    - ขาด closing bracket: if (true { ... }
    - ขาด comma ใน object: {name: "John" age: 25}
    - ขาด quotes: let name = John;
    - ใช้ keyword ผิด: let class = "MyClass";
    `);
    
    // ✅ ถูกต้อง
    let person = {
        name: "John",
        age: 25
    };
    console.log("Object ที่ถูกต้อง:", person);
}

demonstrateSyntaxError();

// 4. RangeError - ค่าเกินช่วงที่กำหนด
console.log("\n4. RangeError");

function demonstrateRangeError() {
    try {
        // ❌ ผิด - สร้าง array ขนาดใหญ่เกินไป
        let hugeArray = new Array(-1); // ขนาดติดลบ
    } catch (error) {
        console.log("Error:", error.name, "-", error.message);
    }
    
    try {
        // ❌ ผิด - toFixed() ด้วยจำนวนทศนิยมที่ไม่ถูกต้อง
        let number = 123.456;
        console.log(number.toFixed(101)); // เกิน 100
    } catch (error) {
        console.log("Error:", error.name, "-", error.message);
    }
    
    // ✅ ถูก - ตรวจสอบค่าก่อนใช้
    let size = 10;
    if (size >= 0 && size <= 1000000) {
        let array = new Array(size);
        console.log("สร้าง array ขนาด", size, "สำเร็จ");
    }
}

demonstrateRangeError();

// 5. Array Index Out of Bounds
console.log("\n5. Array Index Out of Bounds");

function demonstrateArrayIndexError() {
    let fruits = ["แอปเปิล", "กล้วย", "ส้ม"];
    
    // ❌ ปัญหา - เข้าถึง index ที่ไม่มี
    console.log("ผลไม้ที่ index 10:", fruits[10]); // undefined
    
    // ✅ ถูก - ตรวจสอบ index ก่อน
    let index = 10;
    if (index >= 0 && index < fruits.length) {
        console.log(`ผลไม้ที่ index ${index}:`, fruits[index]);
    } else {
        console.log(`Index ${index} เกินขอบเขต (array มี ${fruits.length} elements)`);
    }
    
    // ✅ ใช้ at() method (ES2022)
    console.log("ผลไม้ตัวสุดท้าย:", fruits.at(-1));
    console.log("ผลไม้ที่ index 10 (ปลอดภัย):", fruits.at(10) || "ไม่มี");
}

demonstrateArrayIndexError();

// 6. Object Property Access Errors
console.log("\n6. Object Property Access Errors");

function demonstrateObjectPropertyError() {
    let user = {
        name: "สมชาย",
        profile: {
            email: "somchai@example.com"
        }
    };
    
    // ❌ ปัญหา - เข้าถึง property ที่ไม่มี
    try {
        console.log(user.address.street); // user.address เป็น undefined
    } catch (error) {
        console.log("Error:", error.message);
    }
    
    // ✅ ถูก - ตรวจสอบทีละขั้น
    if (user.address && user.address.street) {
        console.log("ที่อยู่:", user.address.street);
    } else {
        console.log("ไม่มีข้อมูลที่อยู่");
    }
    
    // ✅ ใช้ optional chaining
    console.log("ที่อยู่:", user.address?.street || "ไม่มีข้อมูล");
    console.log("อีเมล:", user.profile?.email || "ไม่มีข้อมูล");
}

demonstrateObjectPropertyError();

// 7. Function Call Errors
console.log("\n7. Function Call Errors");

function demonstrateFunctionCallError() {
    // ❌ ปัญหา - เรียกใช้สิ่งที่ไม่ใช่ function
    let notAFunction = "Hello";
    
    try {
        notAFunction(); // TypeError
    } catch (error) {
        console.log("Error:", error.message);
    }
    
    // ✅ ถูก - ตรวจสอบก่อนเรียกใช้
    if (typeof notAFunction === 'function') {
        notAFunction();
    } else {
        console.log("notAFunction ไม่ใช่ function");
    }
    
    // ✅ ตรวจสอบ method ก่อนเรียกใช้
    let obj = { name: "Test" };
    if (obj.someMethod && typeof obj.someMethod === 'function') {
        obj.someMethod();
    } else {
        console.log("obj.someMethod ไม่มีอยู่หรือไม่ใช่ function");
    }
}

demonstrateFunctionCallError();

// 8. JSON Parsing Errors
console.log("\n8. JSON Parsing Errors");

function demonstrateJSONError() {
    let validJSON = '{"name": "John", "age": 25}';
    let invalidJSON = '{"name": "John", "age":}'; // ขาดค่า age
    
    // ❌ ปัญหา - parse JSON ที่ไม่ถูกต้อง
    try {
        let data = JSON.parse(invalidJSON);
        console.log(data);
    } catch (error) {
        console.log("JSON Parse Error:", error.message);
    }
    
    // ✅ ถูก - สร้าง helper function
    function safeJSONParse(jsonString, defaultValue = null) {
        try {
            return JSON.parse(jsonString);
        } catch (error) {
            console.log("JSON parsing failed:", error.message);
            return defaultValue;
        }
    }
    
    let result1 = safeJSONParse(validJSON);
    let result2 = safeJSONParse(invalidJSON, { error: "Invalid JSON" });
    
    console.log("Valid JSON result:", result1);
    console.log("Invalid JSON result:", result2);
}

demonstrateJSONError();

// 9. Async/Await Errors
console.log("\n9. Async/Await Errors");

async function demonstrateAsyncError() {
    // ❌ ปัญหา - ไม่จัดการ error ใน async function
    async function riskyAsyncOperation() {
        throw new Error("Async operation failed");
    }
    
    // ไม่ดี - ไม่มี error handling
    // await riskyAsyncOperation(); // จะทำให้ function หยุดทำงาน
    
    // ✅ ถูก - ใช้ try/catch กับ async/await
    try {
        await riskyAsyncOperation();
    } catch (error) {
        console.log("Async Error:", error.message);
    }
    
    // ✅ หรือใช้ .catch() กับ Promise
    riskyAsyncOperation().catch(error => {
        console.log("Promise Error:", error.message);
    });
}

demonstrateAsyncError();

// 10. Scope และ Hoisting Errors
console.log("\n10. Scope และ Hoisting Errors");

function demonstrateScopeError() {
    // ❌ ปัญหา - ใช้ var ทำให้เกิด hoisting issues
    console.log("ค่า x ก่อนประกาศ:", typeof x); // undefined (not error)
    var x = 5;
    console.log("ค่า x หลังประกาศ:", x);
    
    // ❌ ปัญหา - ใช้ let/const ก่อนประกาศ
    try {
        console.log(y); // ReferenceError: Cannot access 'y' before initialization
        let y = 10;
    } catch (error) {
        console.log("Let Error:", error.message);
    }
    
    // ✅ ถูก - ประกาศก่อนใช้
    let z = 15;
    console.log("ค่า z:", z);
    
    // ปัญหา scope ใน loop
    console.log("ปัญหา scope ใน loop:");
    
    // ❌ ปัญหา - ใช้ var ใน loop
    for (var i = 0; i < 3; i++) {
        setTimeout(() => {
            console.log("var i:", i); // จะแสดง 3 ทั้งหมด
        }, 100);
    }
    
    // ✅ ถูก - ใช้ let ใน loop
    for (let j = 0; j < 3; j++) {
        setTimeout(() => {
            console.log("let j:", j); // จะแสดง 0, 1, 2
        }, 200);
    }
}

demonstrateScopeError();

// 11. การสร้าง Error Handling Utility
console.log("\n11. Error Handling Utility");

class ErrorHandler {
    static handle(error, context = {}) {
        const errorInfo = {
            name: error.name,
            message: error.message,
            stack: error.stack,
            timestamp: new Date().toISOString(),
            context: context
        };
        
        console.error("🚨 Error Details:", errorInfo);
        
        // ส่ง error ไปยัง logging service (ในการใช้งานจริง)
        // this.sendToLoggingService(errorInfo);
    }
    
    static async safeExecute(asyncFunction, fallbackValue = null) {
        try {
            return await asyncFunction();
        } catch (error) {
            this.handle(error, { function: asyncFunction.name });
            return fallbackValue;
        }
    }
}

// ใช้งาน Error Handler
async function testErrorHandler() {
    // ทดสอบ error handling
    try {
        throw new Error("Test error for demonstration");
    } catch (error) {
        ErrorHandler.handle(error, { 
            userId: 123, 
            action: "testing error handler" 
        });
    }
    
    // ทดสอบ safe execute
    const result = await ErrorHandler.safeExecute(
        async () => {
            throw new Error("Async function failed");
        },
        "Default value"
    );
    
    console.log("Safe execute result:", result);
}

testErrorHandler();

// 12. สรุปและ Best Practices
console.log("\n=== สรุปและ Best Practices ===");

console.log(`
📋 ข้อผิดพลาดที่พบบ่อยและวิธีป้องกัน:

1. ReferenceError
   ✅ ประกาศตัวแปรก่อนใช้
   ✅ ใช้ typeof เพื่อตรวจสอบ

2. TypeError  
   ✅ ตรวจสอบ null/undefined ก่อนใช้
   ✅ ใช้ optional chaining (?.)

3. Array Index Errors
   ✅ ตรวจสอบ length ก่อนเข้าถึง
   ✅ ใช้ at() method

4. Object Property Errors
   ✅ ใช้ optional chaining
   ✅ ตรวจสอบ property ก่อนใช้

5. Function Call Errors
   ✅ ตรวจสอบ typeof === 'function'

6. JSON Parsing Errors
   ✅ ใช้ try/catch กับ JSON.parse()

7. Async Errors
   ✅ ใช้ try/catch กับ async/await
   ✅ ใช้ .catch() กับ Promise

8. Scope Issues
   ✅ ใช้ let/const แทน var
   ✅ ประกาศตัวแปรในขอบเขตที่เหมาะสม

💡 เทคนิคการป้องกัน Error:
- ใช้ TypeScript สำหรับ type safety
- ใช้ ESLint เพื่อตรวจสอบโค้ด
- เขียน unit tests
- ใช้ error boundaries ใน React
- Log errors อย่างมีระบบ
`);