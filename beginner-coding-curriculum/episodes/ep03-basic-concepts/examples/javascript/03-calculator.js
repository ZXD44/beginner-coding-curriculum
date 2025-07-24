// ตัวอย่างที่ 3: เครื่องคิดเลขง่ายๆ
// Example 3: Simple Calculator

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("🧮 เครื่องคิดเลขง่ายๆ");
console.log("🧮 Simple Calculator");
console.log("=" .repeat(40));

// ฟังก์ชันสำหรับรับตัวเลข
function getNumber(prompt) {
    return new Promise((resolve) => {
        rl.question(prompt, (input) => {
            const number = parseFloat(input);
            resolve(number);
        });
    });
}

// ฟังก์ชันสำหรับรับเครื่องหมาย
function getOperator() {
    return new Promise((resolve) => {
        rl.question('🔢 เลือกการดำเนินการ (+, -, *, /): ', (operator) => {
            resolve(operator.trim());
        });
    });
}

// ฟังก์ชันคำนวณ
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
                throw new Error("ไม่สามารถหารด้วยศูนย์ได้!");
            }
            return num1 / num2;
        default:
            throw new Error("เครื่องหมายไม่ถูกต้อง!");
    }
}

// ฟังก์ชันแสดงขั้นตอนการคำนวณ
function showCalculationSteps(num1, operator, num2, result) {
    console.log("\n" + "=" .repeat(40));
    console.log("📊 ขั้นตอนการคำนวณ:");
    console.log("=" .repeat(40));
    console.log(`📥 ตัวเลขแรก: ${num1}`);
    console.log(`🔢 การดำเนินการ: ${operator}`);
    console.log(`📥 ตัวเลขที่สอง: ${num2}`);
    console.log(`📤 ผลลัพธ์: ${num1} ${operator} ${num2} = ${result}`);
    
    // แสดงข้อมูลเพิ่มเติม
    if (operator === '/') {
        console.log(`💡 ผลลัพธ์ทศนิยม: ${result.toFixed(4)}`);
    }
    
    if (operator === '*') {
        console.log(`💡 ${num1} คูณด้วย ${num2} เท่ากับ ${result}`);
    }
    
    if (operator === '+') {
        console.log(`💡 ผลรวมของ ${num1} และ ${num2} คือ ${result}`);
    }
    
    if (operator === '-') {
        console.log(`💡 ผลต่างของ ${num1} และ ${num2} คือ ${result}`);
    }
}

// ฟังก์ชันตรวจสอบความถูกต้องของตัวเลข
function validateNumber(number, name) {
    if (isNaN(number)) {
        throw new Error(`${name} ไม่ใช่ตัวเลข!`);
    }
    if (!isFinite(number)) {
        throw new Error(`${name} ไม่ใช่ตัวเลขที่ถูกต้อง!`);
    }
}

// ฟังก์ชันตรวจสอบเครื่องหมาย
function validateOperator(operator) {
    const validOperators = ['+', '-', '*', '/'];
    if (!validOperators.includes(operator)) {
        throw new Error("เครื่องหมายต้องเป็น +, -, *, / เท่านั้น!");
    }
}

// ฟังก์ชันถามว่าต้องการคำนวณต่อหรือไม่
function askContinue() {
    return new Promise((resolve) => {
        rl.question('\n❓ ต้องการคำนวณต่อหรือไม่? (y/n): ', (answer) => {
            resolve(answer.toLowerCase().trim() === 'y');
        });
    });
}

// ฟังก์ชันหลัก
async function calculator() {
    let continueCalculating = true;
    let calculationCount = 0;
    
    while (continueCalculating) {
        try {
            calculationCount++;
            console.log(`\n🔄 การคำนวณครั้งที่ ${calculationCount}`);
            console.log("-" .repeat(30));
            
            // รับข้อมูลจากผู้ใช้
            const num1 = await getNumber('📥 ใส่ตัวเลขแรก: ');
            validateNumber(num1, "ตัวเลขแรก");
            
            const operator = await getOperator();
            validateOperator(operator);
            
            const num2 = await getNumber('📥 ใส่ตัวเลขที่สอง: ');
            validateNumber(num2, "ตัวเลขที่สอง");
            
            // คำนวณผลลัพธ์
            const result = calculate(num1, operator, num2);
            
            // แสดงผลลัพธ์
            showCalculationSteps(num1, operator, num2, result);
            
            // เพิ่มข้อมูลสถิติ
            console.log(`\n📈 สถิติ: คุณได้คำนวณไปแล้ว ${calculationCount} ครั้ง`);
            
            // ถามว่าต้องการคำนวณต่อหรือไม่
            continueCalculating = await askContinue();
            
        } catch (error) {
            console.log(`❌ ข้อผิดพลาด: ${error.message}`);
            console.log("💡 กรุณาลองใหม่อีกครั้ง");
            
            // ถามว่าต้องการลองใหม่หรือไม่
            continueCalculating = await askContinue();
        }
    }
    
    // แสดงข้อความสรุป
    console.log("\n" + "=" .repeat(40));
    console.log("📊 สรุปการใช้งาน:");
    console.log("=" .repeat(40));
    console.log(`🔢 จำนวนการคำนวณทั้งหมด: ${calculationCount} ครั้ง`);
    console.log("🎉 ขอบคุณที่ใช้เครื่องคิดเลข!");
    console.log("👋 แล้วพบกันใหม่!");
    
    rl.close();
}

// เริ่มต้นโปรแกรม
calculator().catch((error) => {
    console.log("❌ เกิดข้อผิดพลาดที่ไม่คาดคิด:", error.message);
    rl.close();
});

// ตัวอย่างการใช้งานแบบ function แยก (สำหรับเรียนรู้)
function simpleCalculatorExample() {
    // ตัวอย่างการใช้งานแบบง่าย
    const a = 10;
    const b = 5;
    
    console.log("\n📚 ตัวอย่างการคำนวณ:");
    console.log(`${a} + ${b} = ${a + b}`);
    console.log(`${a} - ${b} = ${a - b}`);
    console.log(`${a} * ${b} = ${a * b}`);
    console.log(`${a} / ${b} = ${a / b}`);
}

// เรียกใช้ตัวอย่าง
// simpleCalculatorExample();