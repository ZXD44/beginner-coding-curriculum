// JavaScript Exercise Validator
// ระบบตรวจสอบคำตอบสำหรับโจทย์ JavaScript

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class JavaScriptValidator {
    constructor() {
        this.language = 'javascript';
    }

    // ตรวจสอบคำตอบโจทย์ JavaScript
    async validateAnswer(exerciseId, answerFilePath) {
        try {
            // ตรวจสอบไฟล์คำตอบ
            if (!fs.existsSync(answerFilePath)) {
                return this.createResult(false, 'ไม่พบไฟล์คำตอบ', 0, ['ตรวจสอบว่าไฟล์อยู่ในตำแหน่งที่ถูกต้อง']);
            }

            // อ่านโค้ดคำตอบ
            const code = fs.readFileSync(answerFilePath, 'utf8');
            
            // รันโค้ดและจับผลลัพธ์
            const output = await this.runJavaScriptCode(answerFilePath);
            
            // ตรวจสอบตามโจทย์
            const result = this.checkExerciseSpecific(exerciseId, code, output);
            
            return result;
            
        } catch (error) {
            return this.createResult(false, `เกิดข้อผิดพลาด: ${error.message}`, 0, [
                'ตรวจสอบ syntax ของโค้ด',
                'ตรวจสอบว่าใช้คำสั่งที่ถูกต้อง'
            ]);
        }
    }

    // รันโค้ด JavaScript
    async runJavaScriptCode(filePath) {
        try {
            const output = execSync(`node "${filePath}"`, { 
                encoding: 'utf8',
                timeout: 5000 
            });
            return output.trim();
        } catch (error) {
            throw new Error(`ไม่สามารถรันโค้ดได้: ${error.message}`);
        }
    }

    // ตรวจสอบตามโจทย์เฉพาะ
    checkExerciseSpecific(exerciseId, code, output) {
        switch (exerciseId) {
            case 'ep01-ex01':
                return this.checkHelloWorld(code, output);
            case 'ep01-ex02':
                return this.checkDisplayName(code, output);
            case 'ep01-ex03':
                return this.checkMultipleLines(code, output);
            case 'ep01-ex04':
                return this.checkComments(code, output);
            case 'ep01-ex05':
                return this.checkFirstProgram(code, output);
            case 'ep02-ex01':
                return this.checkEnvironment(code, output);
            case 'ep02-ex02':
                return this.checkMath(code, output);
            case 'ep02-ex03':
                return this.checkStrings(code, output);
            case 'ep03-ex01':
                return this.checkCalculation(code, output);
            case 'ep03-ex02':
                return this.checkTemperature(code, output);
            case 'ep04-ex01':
                return this.checkVariables(code, output);
            case 'ep04-ex02':
                return this.checkVariableOperations(code, output);
            default:
                return this.createResult(false, 'ไม่พบโจทย์นี้ในระบบ', 0, ['ตรวจสอบ ID ของโจทย์']);
        }
    }

    // ตรวจสอบโจทย์ Hello World
    checkHelloWorld(code, output) {
        const expectedOutput = 'Hello, World!';
        const hasConsoleLog = code.includes('console.log');
        const hasCorrectOutput = output.includes(expectedOutput);

        let score = 0;
        let hints = [];

        if (hasConsoleLog) score += 50;
        else hints.push('ใช้ console.log() เพื่อแสดงข้อความ');

        if (hasCorrectOutput) score += 50;
        else hints.push('ข้อความต้องเป็น "Hello, World!" ตรงตัว');

        const success = score === 100;
        const message = success ? 
            '🎉 ยินดีด้วย! คุณเขียนโปรแกรม Hello World สำเร็จแล้ว!' :
            '📝 ใกล้ถูกแล้ว ลองดูคำใบ้และปรับปรุงโค้ด';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์แสดงชื่อ
    checkDisplayName(code, output) {
        const hasConsoleLog = code.includes('console.log');
        const hasNamePattern = output.includes('My name is:') || output.includes('ชื่อของฉันคือ');

        let score = 0;
        let hints = [];

        if (hasConsoleLog) score += 50;
        else hints.push('ใช้ console.log() เพื่อแสดงข้อความ');

        if (hasNamePattern) score += 50;
        else hints.push('ข้อความต้องมี "My name is:" หรือ "ชื่อของฉันคือ"');

        const success = score === 100;
        const message = success ? 
            '🎉 เยี่ยม! คุณแสดงชื่อได้ถูกต้อง!' :
            '📝 ลองตรวจสอบรูปแบบข้อความอีกครั้ง';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์หลายบรรทัด
    checkMultipleLines(code, output) {
        const lines = output.split('\n');
        const hasWelcome = output.includes('Welcome to Programming!');
        const hasFirstProgram = output.includes('This is my first program');
        const hasLearning = output.includes("I'm learning JavaScript");

        let score = 0;
        let hints = [];

        if (hasWelcome) score += 33;
        else hints.push('ต้องมีข้อความ "Welcome to Programming!"');

        if (hasFirstProgram) score += 33;
        else hints.push('ต้องมีข้อความ "This is my first program"');

        if (hasLearning) score += 34;
        else hints.push('ต้องมีข้อความ "I\'m learning JavaScript"');

        const success = score >= 90;
        const message = success ? 
            '🎉 ดีมาก! คุณแสดงข้อความหลายบรรทัดได้ถูกต้อง!' :
            '📝 ตรวจสอบข้อความทั้ง 3 บรรทัดให้ครบถ้วน';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์คอมเมนต์
    checkComments(code, output) {
        const hasSingleComment = code.includes('//');
        const hasMultiComment = code.includes('/*') && code.includes('*/');
        const hasHelloOutput = output.includes('Hello, Programming World!');
        const hasCommentsOutput = output.includes('Comments help explain code');

        let score = 0;
        let hints = [];

        if (hasSingleComment) score += 25;
        else hints.push('ใช้ // สำหรับคอมเมนต์บรรทัดเดียว');

        if (hasMultiComment) score += 25;
        else hints.push('ใช้ /* */ สำหรับคอมเมนต์หลายบรรทัด');

        if (hasHelloOutput) score += 25;
        else hints.push('ต้องแสดงข้อความ "Hello, Programming World!"');

        if (hasCommentsOutput) score += 25;
        else hints.push('ต้องแสดงข้อความ "Comments help explain code"');

        const success = score >= 90;
        const message = success ? 
            '🎉 ยอดเยี่ยม! คุณใช้คอมเมนต์ได้ถูกต้อง!' :
            '📝 ตรวจสอบการใช้คอมเมนต์และข้อความที่แสดง';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์โปรแกรมแรก
    checkFirstProgram(code, output) {
        const hasMultiComment = code.includes('/*') && code.includes('*/');
        const hasSingleComment = code.includes('//');
        const hasTitle = output.includes('=== My First Program ===');
        const hasName = output.includes('My name is:') || output.includes('ชื่อของฉันคือ');
        const hasDate = output.includes('Date:') || output.includes('วันที่');
        const hasLearning = output.includes("I'm learning JavaScript");
        const hasJourney = output.includes('beginning of my coding journey');

        let score = 0;
        let hints = [];

        if (hasMultiComment || hasSingleComment) score += 15;
        else hints.push('เพิ่มคอมเมนต์อธิบายโปรแกรม');

        if (hasTitle) score += 15;
        else hints.push('ต้องมีหัวข้อ "=== My First Program ==="');

        if (hasName) score += 20;
        else hints.push('ต้องแสดงชื่อของคุณ');

        if (hasDate) score += 15;
        else hints.push('ต้องแสดงวันที่');

        if (hasLearning) score += 15;
        else hints.push('ต้องมีข้อความเกี่ยวกับการเรียน JavaScript');

        if (hasJourney) score += 20;
        else hints.push('ต้องมีข้อความเกี่ยวกับการเริ่มต้นเขียนโปรแกรม');

        const success = score >= 90;
        const message = success ? 
            '🎉 ยินดีด้วย! โปรแกรมแรกของคุณสมบูรณ์แล้ว!' :
            '📝 เกือบสมบูรณ์แล้ว ตรวจสอบรายละเอียดตามคำใบ้';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์ทดสอบสภาพแวดล้อม
    checkEnvironment(code, output) {
        const hasWorking = output.includes('JavaScript is working!');
        const hasVersion = output.includes('Node.js version:') || output.includes('version');

        let score = 0;
        let hints = [];

        if (hasWorking) score += 50;
        else hints.push('ต้องแสดงข้อความ "JavaScript is working!"');

        if (hasVersion) score += 50;
        else hints.push('ต้องแสดงเวอร์ชันของ Node.js');

        const success = score === 100;
        const message = success ? 
            '🎉 ยอดเยี่ยม! สภาพแวดล้อมทำงานได้ถูกต้อง!' :
            '📝 ตรวจสอบการแสดงข้อความและเวอร์ชัน';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์คณิตศาสตร์
    checkMath(code, output) {
        const hasAddition = output.includes('5 + 3 = 8') || output.includes('Addition');
        const hasSubtraction = output.includes('10 - 4 = 6') || output.includes('Subtraction');
        const hasMultiplication = output.includes('6 * 7 = 42') || output.includes('Multiplication');
        const hasDivision = output.includes('15 / 3 = 5') || output.includes('Division');

        let score = 0;
        let hints = [];

        if (hasAddition) score += 25;
        else hints.push('ต้องมีการบวก 5 + 3');

        if (hasSubtraction) score += 25;
        else hints.push('ต้องมีการลบ 10 - 4');

        if (hasMultiplication) score += 25;
        else hints.push('ต้องมีการคูณ 6 * 7');

        if (hasDivision) score += 25;
        else hints.push('ต้องมีการหาร 15 / 3');

        const success = score >= 90;
        const message = success ? 
            '🎉 เยี่ยม! การคำนวณทั้งหมดถูกต้อง!' :
            '📝 ตรวจสอบการคำนวณให้ครบทั้ง 4 แบบ';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์ string
    checkStrings(code, output) {
        const hasLanguage = output.includes('Language:') && output.includes('JavaScript');
        const hasSubject = output.includes('Subject:') && output.includes('Programming');
        const hasCombined = output.includes('Combined:') && output.includes('JavaScript Programming');
        const hasLength = output.includes('Length:') && output.includes('21');
        const hasUppercase = output.includes('JAVASCRIPT PROGRAMMING');
        const hasLowercase = output.includes('javascript programming');

        let score = 0;
        let hints = [];

        if (hasLanguage) score += 15;
        else hints.push('ต้องแสดง Language: JavaScript');

        if (hasSubject) score += 15;
        else hints.push('ต้องแสดง Subject: Programming');

        if (hasCombined) score += 20;
        else hints.push('ต้องรวมข้อความเป็น "JavaScript Programming"');

        if (hasLength) score += 15;
        else hints.push('ต้องแสดงความยาวของข้อความ');

        if (hasUppercase) score += 15;
        else hints.push('ต้องแปลงเป็นตัวพิมพ์ใหญ่');

        if (hasLowercase) score += 20;
        else hints.push('ต้องแปลงเป็นตัวพิมพ์เล็ก');

        const success = score >= 90;
        const message = success ? 
            '🎉 ยอดเยี่ยม! การจัดการ string ถูกต้องทั้งหมด!' :
            '📝 ตรวจสอบการจัดการ string ให้ครบถ้วน';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์การคำนวณ
    checkCalculation(code, output) {
        const hasWidth = output.includes('Width: 5');
        const hasLength = output.includes('Length: 8');
        const hasArea = output.includes('Area: 40');
        const hasVariables = code.includes('let') || code.includes('var') || code.includes('const');

        let score = 0;
        let hints = [];

        if (hasVariables) score += 25;
        else hints.push('ใช้ตัวแปรเก็บค่าความกว้างและความยาว');

        if (hasWidth) score += 25;
        else hints.push('ต้องแสดง Width: 5');

        if (hasLength) score += 25;
        else hints.push('ต้องแสดง Length: 8');

        if (hasArea) score += 25;
        else hints.push('ต้องคำนวณและแสดง Area: 40');

        const success = score >= 90;
        const message = success ? 
            '🎉 เยี่ยม! การคำนวณพื้นที่ถูกต้อง!' :
            '📝 ตรวจสอบการใช้ตัวแปรและการคำนวณ';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์แปลงอุณหภูมิ
    checkTemperature(code, output) {
        const hasCelsius = output.includes('Celsius: 25') || output.includes('25°C');
        const hasFahrenheit = output.includes('Fahrenheit: 77') || output.includes('77°F');
        const hasFormula = code.includes('9/5') || code.includes('1.8');

        let score = 0;
        let hints = [];

        if (hasFormula) score += 40;
        else hints.push('ใช้สูตร F = (C × 9/5) + 32');

        if (hasCelsius) score += 30;
        else hints.push('ต้องแสดงอุณหภูมิเซลเซียส 25°C');

        if (hasFahrenheit) score += 30;
        else hints.push('ต้องแสดงอุณหภูมิฟาเรนไฮต์ 77°F');

        const success = score >= 90;
        const message = success ? 
            '🎉 ยอดเยี่ยม! การแปลงอุณหภูมิถูกต้อง!' :
            '📝 ตรวจสอบสูตรและการแสดงผล';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์ตัวแปร
    checkVariables(code, output) {
        const hasName = output.includes('Name:') && output.includes('string');
        const hasAge = output.includes('Age:') && output.includes('number');
        const hasStudent = output.includes('Student:') && output.includes('boolean');
        const hasTypeof = code.includes('typeof');

        let score = 0;
        let hints = [];

        if (hasName) score += 25;
        else hints.push('สร้างตัวแปร name และแสดงชนิดข้อมูล string');

        if (hasAge) score += 25;
        else hints.push('สร้างตัวแปร age และแสดงชนิดข้อมูล number');

        if (hasStudent) score += 25;
        else hints.push('สร้างตัวแปร isStudent และแสดงชนิดข้อมูล boolean');

        if (hasTypeof) score += 25;
        else hints.push('ใช้ typeof เพื่อตรวจสอบชนิดข้อมูล');

        const success = score >= 90;
        const message = success ? 
            '🎉 ยอดเยี่ยม! การสร้างตัวแปรถูกต้องทั้งหมด!' :
            '📝 ตรวจสอบการสร้างตัวแปรและการแสดงชนิดข้อมูล';

        return this.createResult(success, message, score, hints);
    }

    // ตรวจสอบโจทย์การดำเนินการกับตัวแปร
    checkVariableOperations(code, output) {
        const hasInitial = output.includes('Initial score: 85');
        const hasBonus = output.includes('After bonus: 95');
        const hasMessage = output.includes('Your score is: 95');
        const hasOperation = code.includes('+') || code.includes('+=');

        let score = 0;
        let hints = [];

        if (hasInitial) score += 25;
        else hints.push('ต้องแสดงคะแนนเริ่มต้น 85');

        if (hasOperation) score += 25;
        else hints.push('ใช้การบวกเพื่อเพิ่มคะแนน');

        if (hasBonus) score += 25;
        else hints.push('ต้องแสดงคะแนนหลังเพิ่ม 95');

        if (hasMessage) score += 25;
        else hints.push('ต้องรวมข้อความกับคะแนน');

        const success = score >= 90;
        const message = success ? 
            '🎉 เยี่ยม! การดำเนินการกับตัวแปรถูกต้อง!' :
            '📝 ตรวจสอบการเปลี่ยนแปลงค่าตัวแปรและการแสดงผล';

        return this.createResult(success, message, score, hints);
    }

    // สร้างผลลัพธ์
    createResult(success, message, score, hints = []) {
        return {
            success,
            message,
            score,
            hints,
            language: this.language
        };
    }
}

// Export สำหรับใช้งาน
module.exports = JavaScriptValidator;

// ตัวอย่างการใช้งาน
if (require.main === module) {
    const validator = new JavaScriptValidator();
    
    // ตัวอย่างการตรวจสอบ
    const args = process.argv.slice(2);
    if (args.length !== 2) {
        console.log('Usage: node validator.js <exerciseId> <answerFilePath>');
        console.log('Example: node validator.js ep01-ex01 ep01-ex01-answer.js');
        process.exit(1);
    }
    
    const [exerciseId, answerFilePath] = args;
    
    validator.validateAnswer(exerciseId, answerFilePath)
        .then(result => {
            console.log('='.repeat(50));
            console.log(`📚 Exercise: ${exerciseId} (JavaScript)`);
            console.log('='.repeat(50));
            console.log(result.message);
            console.log(`📊 Score: ${result.score}/100`);
            
            if (result.hints.length > 0) {
                console.log('\n💡 Hints:');
                result.hints.forEach((hint, index) => {
                    console.log(`  ${index + 1}. ${hint}`);
                });
            }
            
            console.log('='.repeat(50));
        })
        .catch(error => {
            console.error('Validation failed:', error.message);
        });
}