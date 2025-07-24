// ตัวอย่างที่ 2: การรับ Input ง่ายๆ
// Example 2: Simple Input

// สำหรับ Node.js - ใช้ readline
const readline = require('readline');

// สร้าง interface สำหรับรับ input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("🎯 โปรแกรมรับข้อมูลจากผู้ใช้");
console.log("🎯 User Input Program");
console.log("=" .repeat(40));

// ฟังก์ชันสำหรับรับชื่อ
function getName() {
    return new Promise((resolve) => {
        rl.question('👤 ใส่ชื่อของคุณ: ', (name) => {
            resolve(name);
        });
    });
}

// ฟังก์ชันสำหรับรับอายุ
function getAge() {
    return new Promise((resolve) => {
        rl.question('🎂 ใส่อายุของคุณ: ', (age) => {
            resolve(parseInt(age));
        });
    });
}

// ฟังก์ชันสำหรับรับงานอดิเรก
function getHobby() {
    return new Promise((resolve) => {
        rl.question('🎨 ใส่งานอดิเรกของคุณ: ', (hobby) => {
            resolve(hobby);
        });
    });
}

// ฟังก์ชันหลักที่ใช้ async/await
async function main() {
    try {
        // รับข้อมูลจากผู้ใช้
        const name = await getName();
        const age = await getAge();
        const hobby = await getHobby();
        
        // ตรวจสอบข้อมูล
        if (!name || name.trim() === '') {
            console.log("❌ กรุณาใส่ชื่อ!");
            rl.close();
            return;
        }
        
        if (isNaN(age) || age < 0 || age > 150) {
            console.log("❌ กรุณาใส่อายุที่ถูกต้อง (0-150)!");
            rl.close();
            return;
        }
        
        // แสดงผลข้อมูลที่รับมา
        console.log("\n" + "=" .repeat(40));
        console.log("📋 ข้อมูลของคุณ:");
        console.log("=" .repeat(40));
        console.log(`👤 ชื่อ: ${name}`);
        console.log(`🎂 อายุ: ${age} ปี`);
        console.log(`🎨 งานอดิเรก: ${hobby}`);
        
        // การประมวลผลข้อมูล
        let ageGroup;
        if (age < 13) {
            ageGroup = "เด็ก";
        } else if (age < 20) {
            ageGroup = "วัยรุ่น";
        } else if (age < 60) {
            ageGroup = "ผู้ใหญ่";
        } else {
            ageGroup = "ผู้สูงอายุ";
        }
        
        console.log(`👥 กลุมอายุ: ${ageGroup}`);
        
        // สร้างข้อความทักทาย
        const greeting = `สวัสดี ${name}! คุณอายุ ${age} ปี เป็น${ageGroup} ที่ชอบ${hobby}`;
        console.log(`💬 ข้อความทักทาย: ${greeting}`);
        
        // คำนวณปีเกิด (โดยประมาณ)
        const currentYear = new Date().getFullYear();
        const birthYear = currentYear - age;
        console.log(`📅 ปีเกิด (โดยประมาณ): ${birthYear}`);
        
        console.log("\n🎉 ขอบคุณที่ใช้โปรแกรม!");
        
    } catch (error) {
        console.log("❌ เกิดข้อผิดพลาด:", error.message);
    } finally {
        rl.close();
    }
}

// เรียกใช้ฟังก์ชันหลัก
main();

// หมายเหตุ: สำหรับการใช้งานในเบราว์เซอร์
// คุณสามารถใช้ prompt() แทน readline ได้
/*
// ตัวอย่างสำหรับเบราว์เซอร์:
function browserVersion() {
    const name = prompt("ใส่ชื่อของคุณ:");
    const age = parseInt(prompt("ใส่อายุของคุณ:"));
    const hobby = prompt("ใส่งานอดิเรกของคุณ:");
    
    if (name && !isNaN(age)) {
        alert(`สวัสดี ${name}! คุณอายุ ${age} ปี ชอบ${hobby}`);
    } else {
        alert("กรุณาใส่ข้อมูลให้ถูกต้อง!");
    }
}
*/