// ตัวอย่างการใช้งาน Logical Operators

console.log("=== Logical Operators ===");

// AND (&&)
console.log("=== AND (&&) ===");
console.log("true && true:", true && true);    // true
console.log("true && false:", true && false);  // false
console.log("false && true:", false && true);  // false
console.log("false && false:", false && false); // false

// OR (||)
console.log("\n=== OR (||) ===");
console.log("true || true:", true || true);    // true
console.log("true || false:", true || false);  // true
console.log("false || true:", false || true);  // true
console.log("false || false:", false || false); // false

// NOT (!)
console.log("\n=== NOT (!) ===");
console.log("!true:", !true);    // false
console.log("!false:", !false);  // true

console.log("\n=== Practical Examples ===");

// ตัวอย่างการตรวจสอบสิทธิ์ขับรถ
let hasLicense = true;
let hasInsurance = true;
let age = 25;

if (hasLicense && hasInsurance && age >= 18) {
    console.log("✅ สามารถขับรถได้");
} else {
    console.log("❌ ไม่สามารถขับรถได้");
}

// ตัวอย่างการตรวจสอบวันหยุด
let isWeekend = false;
let isHoliday = true;

if (isWeekend || isHoliday) {
    console.log("🎉 วันนี้เป็นวันหยุด");
} else {
    console.log("💼 วันนี้เป็นวันทำงาน");
}

// ตัวอย่างการตรวจสอบสิทธิ์เข้าถึง
let isAdmin = false;
let isModerator = true;
let isOwner = false;

if (isAdmin || isModerator || isOwner) {
    console.log("🔑 มีสิทธิ์จัดการระบบ");
} else {
    console.log("🚫 ไม่มีสิทธิ์จัดการระบบ");
}

// ตัวอย่างการใช้ NOT
let isLoggedIn = false;

if (!isLoggedIn) {
    console.log("กรุณาเข้าสู่ระบบ");
} else {
    console.log("ยินดีต้อนรับ");
}

console.log("\n=== Short-circuit Evaluation ===");

// การใช้ && สำหรับการตรวจสอบแบบปลอดภัย
let user = { name: "สมชาย", age: 30 };
user && user.name && console.log("ชื่อผู้ใช้:", user.name);

// การใช้ || สำหรับค่าเริ่มต้น
let userName = "";
let displayName = userName || "ผู้ใช้ไม่ระบุชื่อ";
console.log("ชื่อที่แสดง:", displayName);

// ตัวอย่างการรวมเงื่อนไขซับซ้อน
let temperature = 28;
let humidity = 70;
let isRaining = false;

if ((temperature > 25 && humidity > 60) || isRaining) {
    console.log("🌧️ อากาศชื้นหรือฝนตก - ควรเตรียมร่ม");
} else {
    console.log("☀️ อากาศดี");
}

// ตัวอย่างการตรวจสอบข้อมูลที่ซับซ้อน
let email = "user@example.com";
let password = "123456";
let agreeTerms = true;

if (email && password && password.length >= 6 && agreeTerms) {
    console.log("✅ ข้อมูลการสมัครสมาชิกถูกต้อง");
} else {
    console.log("❌ ข้อมูลการสมัครสมาชิกไม่ครบถ้วน");
    
    if (!email) console.log("- กรุณากรอกอีเมล");
    if (!password) console.log("- กรุณากรอกรหัสผ่าน");
    if (password && password.length < 6) console.log("- รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
    if (!agreeTerms) console.log("- กรุณายอมรับเงื่อนไขการใช้งาน");
}