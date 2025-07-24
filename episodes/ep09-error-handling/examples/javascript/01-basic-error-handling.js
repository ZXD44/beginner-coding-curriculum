// ตัวอย่างการจัดการ Error พื้นฐานใน JavaScript

// 1. Try/Catch พื้นฐาน
console.log("=== Try/Catch พื้นฐาน ===");

try {
    let result = 10 / 0; // ใน JavaScript นี่จะได้ Infinity ไม่ใช่ error
    console.log("ผลลัพธ์:", result);
    
    // สร้าง error จริงๆ
    throw new Error("นี่คือ error ที่สร้างขึ้นเอง");
} catch (error) {
    console.log("จับ error ได้:", error.message);
}

// 2. การจัดการ Reference Error
console.log("\n=== Reference Error ===");

try {
    console.log(undefinedVariable); // ตัวแปรที่ไม่มีอยู่
} catch (error) {
    console.log("ประเภท error:", error.name);
    console.log("ข้อความ error:", error.message);
}

// 3. การจัดการ Type Error
console.log("\n=== Type Error ===");

try {
    let nullValue = null;
    console.log(nullValue.length); // พยายามเข้าถึง property ของ null
} catch (error) {
    console.log("Type Error:", error.message);
}

// 4. Try/Catch/Finally
console.log("\n=== Try/Catch/Finally ===");

try {
    console.log("กำลังประมวลผล...");
    throw new Error("เกิดข้อผิดพลาด!");
} catch (error) {
    console.log("จัดการ error:", error.message);
} finally {
    console.log("บล็อก finally จะรันเสมอ");
}

// 5. การ throw error เอง
console.log("\n=== การ Throw Error เอง ===");

function divide(a, b) {
    if (b === 0) {
        throw new Error("ไม่สามารถหารด้วยศูนย์ได้");
    }
    return a / b;
}

try {
    let result1 = divide(10, 2);
    console.log("10 ÷ 2 =", result1);
    
    let result2 = divide(10, 0); // จะเกิด error
    console.log("10 ÷ 0 =", result2);
} catch (error) {
    console.log("Error ในการหาร:", error.message);
}

// 6. การจัดการ JSON parsing error
console.log("\n=== JSON Parsing Error ===");

function parseJSON(jsonString) {
    try {
        let data = JSON.parse(jsonString);
        console.log("Parse สำเร็จ:", data);
        return data;
    } catch (error) {
        console.log("JSON ไม่ถูกต้อง:", error.message);
        return null;
    }
}

parseJSON('{"name": "John", "age": 25}'); // JSON ถูกต้อง
parseJSON('{"name": "John", "age":}'); // JSON ผิด

// 7. การจัดการ error แบบ nested
console.log("\n=== Nested Error Handling ===");

function processUserData(userData) {
    try {
        // ตรวจสอบข้อมูลพื้นฐาน
        if (!userData) {
            throw new Error("ไม่มีข้อมูลผู้ใช้");
        }
        
        try {
            // ตรวจสอบ email
            if (!userData.email || !userData.email.includes('@')) {
                throw new Error("Email ไม่ถูกต้อง");
            }
            
            console.log("ข้อมูลผู้ใช้ถูกต้อง:", userData.email);
            
        } catch (emailError) {
            console.log("Error ในการตรวจสอบ email:", emailError.message);
            throw emailError; // ส่ง error ต่อไป
        }
        
    } catch (error) {
        console.log("Error ในการประมวลผลข้อมูล:", error.message);
    }
}

processUserData({ email: "user@example.com" }); // ถูกต้อง
processUserData({ email: "invalid-email" }); // email ผิด
processUserData(null); // ไม่มีข้อมูล