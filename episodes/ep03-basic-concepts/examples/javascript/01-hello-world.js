// ตัวอย่างที่ 1: Hello World - โปรแกรมแรกของทุกคน
// Example 1: Hello World - Everyone's first program

console.log("🎉 ยินดีต้อนรับสู่ JavaScript!");
console.log("🎉 Welcome to JavaScript!");

// การแสดงข้อความหลายบรรทัด
console.log("=" .repeat(40));
console.log("นี่คือโปรแกรม JavaScript แรกของคุณ!");
console.log("This is your first JavaScript program!");
console.log("=" .repeat(40));

// การใช้ตัวแปรเก็บข้อความ
let greeting = "สวัสดีโลก!";
let englishGreeting = "Hello World!";

console.log(greeting);
console.log(englishGreeting);

// การรวมข้อความ (String Concatenation)
let name = "นักเรียนใหม่";
let message = "สวัสดี " + name + "!";
console.log(message);

// การใช้ Template Literals (แนะนำ)
let modernMessage = `สวัสดี ${name}! ยินดีต้อนรับสู่การเขียนโปรแกรม`;
console.log(modernMessage);

// การแสดงข้อมูลประเภทต่างๆ
console.log("ข้อความ:", "Hello");
console.log("ตัวเลข:", 42);
console.log("ทศนิยม:", 3.14);
console.log("ค่าความจริง:", true);

// การแสดงวันที่และเวลาปัจจุบัน
let currentDate = new Date();
console.log("วันที่และเวลาปัจจุบัน:", currentDate.toLocaleString('th-TH'));

// การแสดงข้อมูลในรูปแบบตาราง
console.table({
    "ชื่อ": "JavaScript",
    "ปีที่สร้าง": 1995,
    "ผู้สร้าง": "Brendan Eich",
    "ใช้สำหรับ": "Web Development"
});

console.log("\n🎯 คุณได้รันโปรแกรม JavaScript แรกสำเร็จแล้ว!");
console.log("🎯 You've successfully run your first JavaScript program!");