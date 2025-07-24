// ไฟล์ทดสอบ JavaScript Environment
// Test JavaScript Environment Setup

console.log("🎉 ยินดีต้อนรับสู่ JavaScript!");
console.log("Welcome to JavaScript!");
console.log("=" .repeat(50));

// ทดสอบ Node.js version
console.log("📦 Node.js Information:");
console.log("   Version:", process.version);
console.log("   Platform:", process.platform);
console.log("   Architecture:", process.arch);
console.log("");

// ทดสอบ JavaScript features พื้นฐาน
console.log("🔧 Testing Basic JavaScript Features:");

// 1. Variables และ Data Types
let name = "นักเรียนใหม่";
let age = 20;
let isStudent = true;
let hobbies = ["เขียนโค้ด", "อ่านหนังสือ", "เล่นเกม"];

console.log("   ✅ Variables:");
console.log("      Name:", name);
console.log("      Age:", age);
console.log("      Is Student:", isStudent);
console.log("      Hobbies:", hobbies.join(", "));

// 2. Functions
function greet(name) {
    return `สวัสดี ${name}! พร้อมเรียนรู้ JavaScript แล้วหรือยัง?`;
}

console.log("   ✅ Functions:");
console.log("     ", greet(name));

// 3. Objects
const student = {
    name: "นักเรียนใหม่",
    age: 20,
    course: "JavaScript Programming",
    introduce: function() {
        return `ฉันชื่อ ${this.name} อายุ ${this.age} ปี กำลังเรียน ${this.course}`;
    }
};

console.log("   ✅ Objects:");
console.log("     ", student.introduce());

// 4. Arrays และ Methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
const sum = numbers.reduce((acc, num) => acc + num, 0);

console.log("   ✅ Arrays:");
console.log("      Original:", numbers);
console.log("      Doubled:", doubled);
console.log("      Sum:", sum);

// 5. Promises (Async/Await)
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function testAsync() {
    console.log("   ✅ Async/Await:");
    console.log("      Starting async operation...");
    await delay(1000);
    console.log("      Async operation completed! ✨");
}

// 6. Modern JavaScript Features
const modernFeatures = () => {
    console.log("   ✅ Modern JavaScript (ES6+):");
    
    // Template literals
    const message = `การติดตั้ง JavaScript สำเร็จแล้ว! 🎊`;
    console.log("      Template Literals:", message);
    
    // Destructuring
    const { name: studentName, age: studentAge } = student;
    console.log("      Destructuring:", `${studentName}, ${studentAge} ปี`);
    
    // Spread operator
    const moreNumbers = [...numbers, 6, 7, 8];
    console.log("      Spread Operator:", moreNumbers);
    
    // Arrow functions
    const square = x => x * x;
    console.log("      Arrow Function:", `5² = ${square(5)}`);
};

// รันการทดสอบ
modernFeatures();

// ทดสอบ Async
testAsync().then(() => {
    console.log("");
    console.log("🎯 JavaScript Environment Test Results:");
    console.log("   ✅ Node.js: Working");
    console.log("   ✅ Variables: Working");
    console.log("   ✅ Functions: Working");
    console.log("   ✅ Objects: Working");
    console.log("   ✅ Arrays: Working");
    console.log("   ✅ Async/Await: Working");
    console.log("   ✅ Modern Features: Working");
    console.log("");
    console.log("🚀 คุณพร้อมเริ่มเรียน JavaScript แล้ว!");
    console.log("🚀 You're ready to start learning JavaScript!");
    console.log("=" .repeat(50));
});

// Error handling test
try {
    // ทดสอบการจัดการ error
    const testError = () => {
        throw new Error("This is a test error - ไม่ต้องกังวล!");
    };
    
    console.log("   ✅ Error Handling Test:");
    // testError(); // Uncomment เพื่อทดสอบ error handling
    console.log("      Error handling is ready to use");
} catch (error) {
    console.log("      Caught error:", error.message);
}

// ข้อมูลเพิ่มเติม
console.log("");
console.log("📚 Next Steps:");
console.log("   1. ไปที่ Episode 3: Basic Programming Concepts");
console.log("   2. เรียนรู้ Variables และ Data Types");
console.log("   3. ฝึกเขียน Functions");
console.log("   4. สร้างโปรเจกต์แรกของคุณ!");
console.log("");
console.log("💡 Tips:");
console.log("   - ใช้ console.log() เพื่อ debug โค้ด");
console.log("   - ลองเปลี่ยนค่าตัวแปรและรันใหม่");
console.log("   - อย่าลืมใช้ semicolon (;) ท้ายบรรทัด");