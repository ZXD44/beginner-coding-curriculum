// Exercise Validation Template
// เทมเพลตสำหรับตรวจสอบคำตอบโจทย์ฝึกหัด

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class ExerciseValidator {
    constructor(exerciseId, language) {
        this.exerciseId = exerciseId;
        this.language = language;
        this.exerciseData = this.loadExerciseData();
    }

    // โหลดข้อมูลโจทย์จากไฟล์ JSON
    loadExerciseData() {
        try {
            const dataPath = path.join(__dirname, this.language, `${this.exerciseId}.json`);
            const data = fs.readFileSync(dataPath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            console.error(`Error loading exercise data: ${error.message}`);
            return null;
        }
    }

    // ตรวจสอบว่าไฟล์คำตอบมีอยู่หรือไม่
    checkAnswerFileExists(answerFilePath) {
        return fs.existsSync(answerFilePath);
    }

    // รันโค้ดและตรวจสอบผลลัพธ์
    async validateAnswer(answerFilePath) {
        if (!this.checkAnswerFileExists(answerFilePath)) {
            return {
                success: false,
                message: 'ไม่พบไฟล์คำตอบ',
                score: 0
            };
        }

        try {
            const result = await this.runCode(answerFilePath);
            return this.checkOutput(result);
        } catch (error) {
            return {
                success: false,
                message: `Error running code: ${error.message}`,
                score: 0,
                hints: this.getHints(1)
            };
        }
    }

    // รันโค้ดตามภาษา
    async runCode(filePath) {
        let command;
        
        switch (this.language) {
            case 'javascript':
                command = `node "${filePath}"`;
                break;
            case 'python':
                command = `python "${filePath}"`;
                break;
            case 'golang':
                command = `go run "${filePath}"`;
                break;
            default:
                throw new Error(`Unsupported language: ${this.language}`);
        }

        try {
            const output = execSync(command, { 
                encoding: 'utf8',
                timeout: 5000 // 5 seconds timeout
            });
            return output.trim();
        } catch (error) {
            throw new Error(`Execution failed: ${error.message}`);
        }
    }

    // ตรวจสอบผลลัพธ์กับ test cases
    checkOutput(actualOutput) {
        if (!this.exerciseData || !this.exerciseData.validation) {
            return {
                success: false,
                message: 'ไม่พบข้อมูลการตรวจสอบ',
                score: 0
            };
        }

        const testCases = this.exerciseData.validation.testCases;
        let passedTests = 0;
        let totalTests = testCases.length;
        let failedTests = [];

        for (let i = 0; i < testCases.length; i++) {
            const testCase = testCases[i];
            const expected = testCase.expectedOutput.trim();
            
            if (this.compareOutput(actualOutput, expected)) {
                passedTests++;
            } else {
                failedTests.push({
                    test: i + 1,
                    expected: expected,
                    actual: actualOutput,
                    description: testCase.description
                });
            }
        }

        const score = Math.round((passedTests / totalTests) * 100);
        
        return {
            success: passedTests === totalTests,
            message: this.generateResultMessage(passedTests, totalTests),
            score: score,
            passedTests: passedTests,
            totalTests: totalTests,
            failedTests: failedTests,
            hints: score < 100 ? this.getHints(this.getHintLevel(score)) : []
        };
    }

    // เปรียบเทียบผลลัพธ์
    compareOutput(actual, expected) {
        // ลบ whitespace ที่ไม่จำเป็น
        const cleanActual = actual.replace(/\s+/g, ' ').trim();
        const cleanExpected = expected.replace(/\s+/g, ' ').trim();
        
        return cleanActual === cleanExpected;
    }

    // สร้างข้อความผลลัพธ์
    generateResultMessage(passed, total) {
        if (passed === total) {
            return `🎉 ยินดีด้วย! ผ่านการทดสอบทั้งหมด (${passed}/${total})`;
        } else {
            return `📝 ผ่านการทดสอบ ${passed}/${total} ข้อ ลองดูคำใบ้และปรับปรุงโค้ดของคุณ`;
        }
    }

    // กำหนดระดับคำใบ้ตามคะแนน
    getHintLevel(score) {
        if (score >= 80) return 1;
        if (score >= 60) return 2;
        return 3;
    }

    // ดึงคำใบ้ตามระดับ
    getHints(level) {
        if (!this.exerciseData || !this.exerciseData.content.hints) {
            return [];
        }

        return this.exerciseData.content.hints
            .filter(hint => hint.level <= level)
            .map(hint => hint.text);
    }

    // ตรวจสอบข้อผิดพลาดที่พบบ่อย
    checkCommonMistakes(code) {
        if (!this.exerciseData || !this.exerciseData.validation.commonMistakes) {
            return [];
        }

        const mistakes = [];
        const commonMistakes = this.exerciseData.validation.commonMistakes;

        for (const mistake of commonMistakes) {
            if (code.includes(mistake.pattern)) {
                mistakes.push({
                    mistake: mistake.mistake,
                    hint: mistake.hint
                });
            }
        }

        return mistakes;
    }

    // สร้างรายงานผลการตรวจสอบ
    generateReport(result, answerFilePath) {
        const report = {
            exerciseId: this.exerciseId,
            language: this.language,
            timestamp: new Date().toISOString(),
            answerFile: answerFilePath,
            result: result
        };

        // อ่านโค้ดคำตอบ
        try {
            const code = fs.readFileSync(answerFilePath, 'utf8');
            report.code = code;
            report.commonMistakes = this.checkCommonMistakes(code);
        } catch (error) {
            report.codeReadError = error.message;
        }

        return report;
    }
}

// ตัวอย่างการใช้งาน
async function validateExercise(exerciseId, language, answerFilePath) {
    const validator = new ExerciseValidator(exerciseId, language);
    const result = await validator.validateAnswer(answerFilePath);
    const report = validator.generateReport(result, answerFilePath);
    
    console.log('='.repeat(50));
    console.log(`📚 Exercise: ${exerciseId} (${language})`);
    console.log('='.repeat(50));
    console.log(result.message);
    console.log(`📊 Score: ${result.score}/100`);
    
    if (result.failedTests && result.failedTests.length > 0) {
        console.log('\n❌ Failed Tests:');
        result.failedTests.forEach(test => {
            console.log(`  Test ${test.test}: ${test.description}`);
            console.log(`    Expected: ${test.expected}`);
            console.log(`    Got: ${test.actual}`);
        });
    }
    
    if (result.hints && result.hints.length > 0) {
        console.log('\n💡 Hints:');
        result.hints.forEach((hint, index) => {
            console.log(`  ${index + 1}. ${hint}`);
        });
    }
    
    if (report.commonMistakes && report.commonMistakes.length > 0) {
        console.log('\n⚠️  Common Mistakes Found:');
        report.commonMistakes.forEach(mistake => {
            console.log(`  • ${mistake.mistake}`);
            console.log(`    💡 ${mistake.hint}`);
        });
    }
    
    console.log('='.repeat(50));
    
    return report;
}

// Export สำหรับใช้งานในไฟล์อื่น
module.exports = {
    ExerciseValidator,
    validateExercise
};

// ตัวอย่างการรันจาก command line
if (require.main === module) {
    const args = process.argv.slice(2);
    if (args.length !== 3) {
        console.log('Usage: node validation-template.js <exerciseId> <language> <answerFilePath>');
        console.log('Example: node validation-template.js ep01-ex01 javascript ep01-ex01-answer.js');
        process.exit(1);
    }
    
    const [exerciseId, language, answerFilePath] = args;
    validateExercise(exerciseId, language, answerFilePath)
        .then(report => {
            // บันทึกรายงานลงไฟล์ (ถ้าต้องการ)
            // fs.writeFileSync(`${exerciseId}-${language}-report.json`, JSON.stringify(report, null, 2));
        })
        .catch(error => {
            console.error('Validation failed:', error.message);
            process.exit(1);
        });
}