# แบบฝึกหัดที่ 8: เครื่องคิดเลขง่าย (Simple Calculator)

## โจทย์
สร้างเครื่องคิดเลขที่ใช้ operators ทุกประเภทและมีการจัดการข้อผิดพลาด

## ความต้องการ
1. สร้างฟังก์ชัน `calculate(num1, operator, num2)` ที่รองรับ:
   - การบวก (+)
   - การลบ (-)
   - การคูณ (*)
   - การหาร (/)
   - การหารเอาเศษ (%)
   - การยกกำลัง (**)
2. ตรวจสอบข้อผิดพลาด (เช่น หารด้วย 0)
3. ทดสอบกับตัวอย่างการคำนวณต่างๆ
4. แสดงผลในรูปแบบที่อ่านง่าย

## ตัวอย่างผลลัพธ์
```
=== เครื่องคิดเลขง่าย ===

10 + 5 = 15
10 - 5 = 5
10 * 5 = 50
10 / 5 = 2
10 % 3 = 1
2 ** 8 = 256

=== การจัดการข้อผิดพลาด ===
10 / 0 = Error: ไม่สามารถหารด้วย 0 ได้
10 # 5 = Error: ตัวดำเนินการไม่ถูกต้อง

=== การคำนวณซับซ้อน ===
(15 + 25) * 2 / 4 = 20
```

## เฉลย
```javascript
// แบบฝึกหัดที่ 8: เครื่องคิดเลขง่าย
function calculate(num1, operator, num2) {
    switch (operator) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            if (num2 === 0) {
                return "Error: ไม่สามารถหารด้วย 0 ได้";
            }
            return num1 / num2;
        case '%':
            if (num2 === 0) {
                return "Error: ไม่สามารถหารด้วย 0 ได้";
            }
            return num1 % num2;
        case '**':
            return num1 ** num2;
        default:
            return "Error: ตัวดำเนินการไม่ถูกต้อง";
    }
}

function displayCalculation(num1, operator, num2) {
    let result = calculate(num1, operator, num2);
    console.log(`${num1} ${operator} ${num2} = ${result}`);
}

console.log("=== เครื่องคิดเลขง่าย ===\n");

// ทดสอบการคำนวณพื้นฐาน
displayCalculation(10, '+', 5);
displayCalculation(10, '-', 5);
displayCalculation(10, '*', 5);
displayCalculation(10, '/', 5);
displayCalculation(10, '%', 3);
displayCalculation(2, '**', 8);

console.log("\n=== การจัดการข้อผิดพลาด ===");

// ทดสอบข้อผิดพลาด
displayCalculation(10, '/', 0);
displayCalculation(10, '#', 5);

console.log("\n=== การคำนวณซับซ้อน ===");

// การคำนวณที่ซับซ้อน
let step1 = calculate(15, '+', 25);  // 40
let step2 = calculate(step1, '*', 2); // 80
let step3 = calculate(step2, '/', 4); // 20
console.log(`(15 + 25) * 2 / 4 = ${step3}`);

// ตัวอย่างการใช้งานจริง
console.log("\n=== ตัวอย่างการใช้งานจริง ===");

// คำนวณพื้นที่สี่เหลี่ยม
let length = 8;
let width = 6;
let area = calculate(length, '*', width);
console.log(`พื้นที่สี่เหลี่ยม ${length} x ${width} = ${area} ตารางหน่วย`);

// คำนวณดอกเบี้ยง่าย
let principal = 10000;
let rate = 0.05;
let time = 2;
let interest = calculate(calculate(principal, '*', rate), '*', time);
console.log(`ดอกเบี้ยง่าย เงินต้น ${principal} อัตรา ${rate*100}% เวลา ${time} ปี = ${interest} บาท`);

// คำนวณค่าเฉลี่ย
let scores = [85, 92, 78, 96, 88];
let total = 0;
for (let score of scores) {
    total = calculate(total, '+', score);
}
let average = calculate(total, '/', scores.length);
console.log(`คะแนนเฉลี่ย: ${average.toFixed(2)}`);
```

## คำใบ้
- ใช้ `switch` statement เพื่อจัดการ operators หลายตัว
- ตรวจสอบการหารด้วย 0 ก่อนคำนวณ
- ใช้ฟังก์ชันเพื่อให้โค้ดเป็นระเบียบและใช้ซ้ำได้
- ลองเพิ่ม operators อื่นๆ เช่น square root