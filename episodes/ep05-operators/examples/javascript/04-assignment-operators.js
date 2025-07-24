// ตัวอย่างการใช้งาน Assignment Operators

console.log("=== Assignment Operators ===");

// การกำหนดค่าพื้นฐาน (=)
let score = 100;
let name = "สมชาย";
let isActive = true;

console.log(`คะแนนเริ่มต้น: ${score}`);
console.log(`ชื่อ: ${name}`);
console.log(`สถานะ: ${isActive}`);

console.log("\n=== Compound Assignment Operators ===");

// การบวกแล้วกำหนดค่า (+=)
score += 15;  // เหมือนกับ score = score + 15
console.log(`หลังเพิ่มคะแนน 15: ${score}`);  // 115

// การลบแล้วกำหนดค่า (-=)
score -= 10;  // เหมือนกับ score = score - 10
console.log(`หลังหักคะแนน 10: ${score}`);   // 105

// การคูณแล้วกำหนดค่า (*=)
score *= 2;   // เหมือนกับ score = score * 2
console.log(`หลังคูณด้วย 2: ${score}`);     // 210

// การหารแล้วกำหนดค่า (/=)
score /= 3;   // เหมือนกับ score = score / 3
console.log(`หลังหารด้วย 3: ${score}`);     // 70

// การหารเอาเศษแล้วกำหนดค่า (%=)
score %= 60;  // เหมือนกับ score = score % 60
console.log(`หลัง mod 60: ${score}`);       // 10

// การยกกำลังแล้วกำหนดค่า (**=)
let base = 2;
base **= 3;   // เหมือนกับ base = base ** 3
console.log(`2 ยกกำลัง 3: ${base}`);        // 8

console.log("\n=== String Assignment ===");

// การใช้ += กับ string
let message = "สวัสดี";
console.log(`ข้อความเริ่มต้น: "${message}"`);

message += " ครับ";
console.log(`หลังเพิ่ม " ครับ": "${message}"`);

message += " วันนี้เป็นอย่างไรบ้าง";
console.log(`ข้อความสุดท้าย: "${message}"`);

console.log("\n=== Practical Examples ===");

// ตัวอย่างการคำนวณเงินเดือน
let salary = 30000;
console.log(`เงินเดือนฐาน: ${salary} บาท`);

// เพิ่มโบนัส 10%
salary *= 1.1;
console.log(`หลังเพิ่มโบนัส 10%: ${salary.toFixed(2)} บาท`);

// หักภาษี 5%
salary *= 0.95;
console.log(`หลังหักภาษี 5%: ${salary.toFixed(2)} บาท`);

// ตัวอย่างการสะสมคะแนน
let totalPoints = 0;
console.log(`คะแนนเริ่มต้น: ${totalPoints}`);

// เล่นเกมรอบที่ 1
totalPoints += 150;
console.log(`หลังเล่นรอบที่ 1: ${totalPoints} คะแนน`);

// เล่นเกมรอบที่ 2
totalPoints += 200;
console.log(`หลังเล่นรอบที่ 2: ${totalPoints} คะแนน`);

// ใช้คะแนนแลกของรางวัล
totalPoints -= 100;
console.log(`หลังแลกของรางวัล: ${totalPoints} คะแนน`);

// ตัวอย่างการสร้างรายงาน
let report = "รายงานประจำวัน\n";
report += "================\n";
report += `วันที่: ${new Date().toLocaleDateString('th-TH')}\n`;
report += `ยอดขายวันนี้: 15,000 บาท\n`;
report += `จำนวนลูกค้า: 25 คน\n`;
report += "================";

console.log("\n" + report);

// ตัวอย่างการคำนวณดอกเบี้ยทบต้น
let principal = 10000;  // เงินต้น
let rate = 0.05;        // อัตราดอกเบี้ย 5% ต่อปี
let years = 3;          // 3 ปี

console.log(`\nการคำนวณดอกเบี้ยทบต้น:`);
console.log(`เงินต้น: ${principal} บาท`);
console.log(`อัตราดอกเบี้ย: ${rate * 100}% ต่อปี`);

for (let year = 1; year <= years; year++) {
    principal *= (1 + rate);  // เหมือนกับ principal = principal * (1 + rate)
    console.log(`ปีที่ ${year}: ${principal.toFixed(2)} บาท`);
}