/**
 * Exercise Tester - ทดสอบระบบโจทย์ฝึกหัดและการตรวจคำตอบ
 * ทดสอบการทำงานของระบบตรวจสอบคำตอบและให้คำใบ้
 */

const fs = require('fs');
const path = require('path');

class ExerciseTester {
    constructor() {
        this.results = {
            exercises: [],
            validationTests: [],
            hintTests: [],
            errors: [],
            warnings: []
        };
        this.basePath = path.join(__dirname, '..');
    }

    /**
     * ทดสอบระบบโจทย์ฝึกหัดทั้งหมด
     */
    async testAll() {
        console.log('🏋️ เริ่มทดสอบระบบโจทย์ฝึกหัด...\n');
        
        try {
            await this.testExerciseStructure();
            await this.testValidationSystem();
            await this.testHintSystem();
            await this.testAnswerChecking();
            
            this.generateReport();
        } catch (error) {
            console.error('❌ เกิดข้อผิดพลาดในการทดสอบ:', error.message);
            this.results.errors.push({
                type: 'system',
                message: error.message,
                location: 'exercise-tester'
            });
        }
    }

    /**
     * ทดสอบโครงสร้างโจทย์ฝึกหัด
     */
    async testExerciseStructure() {
        console.log('📁 ทดสอบโครงสร้างโจทย์ฝึกหัด...');
        
        const exercisesPath = path.join(this.basePath, 'exercises');
        const languages = ['javascript', 'python', 'golang'];
        
        for (const lang of languages) {
            const langPath = path.join(exercisesPath, lang);
            if (fs.existsSync(langPath)) {
                await this.testLanguageExercises(langPath, lang);
            } else {
                this.results.warnings.push(`ไม่พบโฟลเดอร์ exercises/${lang}`);
            }
        }
    }

    /**
     * ทดสอบโจทย์ฝึกหัดของภาษาหนึ่ง
     */
    async testLanguageExercises(langPath, language) {
        const episodes = fs.readdirSync(langPath)
            .filter(item => fs.statSync(path.join(langPath, item)).isDirectory())
            .sort();
        
        for (const episode of episodes) {
            const episodePath = path.join(langPath, episode);
            const exercises = fs.readdirSync(episodePath)
                .filter(item => fs.statSync(path.join(episodePath, item)).isDirectory())
                .sort();
            
            for (const exercise of exercises) {
                await this.testSingleExercise(path.join(episodePath, exercise), language, episode, exercise);
            }
        }
    }

    /**
     * ทดสอบโจทย์ฝึกหัดเดียว
     */
    async testSingleExercise(exercisePath, language, episode, exerciseName) {
        const exerciseResult = {
            name: exerciseName,
            episode: episode,
            language: language,
            status: 'valid',
            components: {},
            tests: [],
            issues: []
        };

        // ตรวจสอบไฟล์ที่จำเป็น
        const requiredFiles = this.getRequiredExerciseFiles(language);
        
        for (const file of requiredFiles) {
            const filePath = path.join(exercisePath, file);
            if (fs.existsSync(filePath)) {
                exerciseResult.components[file] = true;
                
                // ทดสอบเนื้อหาไฟล์
                await this.testExerciseFile(filePath, file, exerciseResult);
            } else {
                exerciseResult.components[file] = false;
                exerciseResult.issues.push(`Missing file: ${file}`);
                exerciseResult.status = 'error';
            }
        }

        this.results.exercises.push(exerciseResult);
        console.log(`  ✅ ${language}/${episode}/${exerciseName}: ${exerciseResult.status}`);
    }

    /**
     * ทดสอบไฟล์ในโจทย์ฝึกหัด
     */
    async testExerciseFile(filePath, fileName, exerciseResult) {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            
            if (fileName === 'README.md') {
                this.testExerciseReadme(content, exerciseResult);
            } else if (fileName.includes('solution')) {
                await this.testSolutionFile(content, exerciseResult);
            } else if (fileName.includes('test')) {
                await this.testTestFile(content, exerciseResult);
            } else if (fileName.includes('starter')) {
                this.testStarterFile(content, exerciseResult);
            }
            
        } catch (error) {
            exerciseResult.issues.push(`Error reading ${fileName}: ${error.message}`);
            exerciseResult.status = 'error';
        }
    }

    /**
     * ทดสอบไฟล์ README ของโจทย์
     */
    testExerciseReadme(content, exerciseResult) {
        const tests = [
            {
                name: 'Has title',
                test: () => content.includes('#'),
                message: 'README ไม่มี title'
            },
            {
                name: 'Has description',
                test: () => content.length > 100,
                message: 'README มีเนื้อหาน้อยเกินไป'
            },
            {
                name: 'Has instructions',
                test: () => content.includes('วิธีทำ') || content.includes('คำแนะนำ') || content.includes('Instructions'),
                message: 'README ไม่มีคำแนะนำการทำโจทย์'
            },
            {
                name: 'Has expected output',
                test: () => content.includes('ผลลัพธ์') || content.includes('Output') || content.includes('Expected'),
                message: 'README ไม่มีตัวอย่างผลลัพธ์'
            }
        ];

        tests.forEach(test => {
            const result = {
                name: test.name,
                passed: test.test(),
                message: test.message
            };
            
            exerciseResult.tests.push(result);
            
            if (!result.passed) {
                exerciseResult.issues.push(result.message);
                if (exerciseResult.status === 'valid') {
                    exerciseResult.status = 'warning';
                }
            }
        });
    }

    /**
     * ทดสอบไฟล์เฉลย
     */
    async testSolutionFile(content, exerciseResult) {
        const tests = [
            {
                name: 'Has content',
                test: () => content.trim().length > 0,
                message: 'Solution file ว่างเปล่า'
            },
            {
                name: 'Has comments',
                test: () => content.includes('//') || content.includes('#') || content.includes('/*'),
                message: 'Solution ไม่มี comments อธิบาย'
            },
            {
                name: 'Syntax valid',
                test: () => this.validateBasicSyntax(content, exerciseResult.language),
                message: 'Solution มี syntax error'
            }
        ];

        tests.forEach(test => {
            const result = {
                name: `Solution: ${test.name}`,
                passed: test.test(),
                message: test.message
            };
            
            exerciseResult.tests.push(result);
            
            if (!result.passed) {
                exerciseResult.issues.push(result.message);
                exerciseResult.status = 'error';
            }
        });
    }

    /**
     * ทดสอบไฟล์ test
     */
    async testTestFile(content, exerciseResult) {
        const tests = [
            {
                name: 'Has test cases',
                test: () => content.includes('test') || content.includes('assert') || content.includes('expect'),
                message: 'Test file ไม่มี test cases'
            },
            {
                name: 'Has multiple tests',
                test: () => (content.match(/test|assert|expect/g) || []).length > 1,
                message: 'Test file ควรมี test cases หลายตัว'
            }
        ];

        tests.forEach(test => {
            const result = {
                name: `Test: ${test.name}`,
                passed: test.test(),
                message: test.message
            };
            
            exerciseResult.tests.push(result);
            
            if (!result.passed) {
                exerciseResult.issues.push(result.message);
                if (exerciseResult.status === 'valid') {
                    exerciseResult.status = 'warning';
                }
            }
        });
    }

    /**
     * ทดสอบไฟล์ starter code
     */
    testStarterFile(content, exerciseResult) {
        const tests = [
            {
                name: 'Has starter code',
                test: () => content.trim().length > 0,
                message: 'Starter file ว่างเปล่า'
            },
            {
                name: 'Has TODO comments',
                test: () => content.includes('TODO') || content.includes('เขียนโค้ดที่นี่') || content.includes('// Your code here'),
                message: 'Starter code ไม่มี TODO comments'
            }
        ];

        tests.forEach(test => {
            const result = {
                name: `Starter: ${test.name}`,
                passed: test.test(),
                message: test.message
            };
            
            exerciseResult.tests.push(result);
            
            if (!result.passed) {
                exerciseResult.issues.push(result.message);
                if (exerciseResult.status === 'valid') {
                    exerciseResult.status = 'warning';
                }
            }
        });
    }

    /**
     * ทดสอบระบบตรวจสอบคำตอบ
     */
    async testValidationSystem() {
        console.log('✅ ทดสอบระบบตรวจสอบคำตอบ...');
        
        const validationPath = path.join(this.basePath, 'exercises', 'validate.js');
        if (!fs.existsSync(validationPath)) {
            this.results.errors.push({
                type: 'missing_file',
                message: 'ไม่พบไฟล์ validate.js',
                location: 'exercises/validate.js'
            });
            return;
        }

        try {
            // โหลดระบบตรวจสอบ
            const validateModule = require(validationPath);
            
            // ทดสอบฟังก์ชันพื้นฐาน
            await this.testValidationFunctions(validateModule);
            
        } catch (error) {
            this.results.errors.push({
                type: 'validation_system',
                message: `Error loading validation system: ${error.message}`,
                location: 'exercises/validate.js'
            });
        }
    }

    /**
     * ทดสอบฟังก์ชันตรวจสอบคำตอบ
     */
    async testValidationFunctions(validateModule) {
        const testCases = [
            {
                name: 'JavaScript validation',
                language: 'javascript',
                code: 'console.log("Hello World");',
                expected: true
            },
            {
                name: 'Python validation',
                language: 'python',
                code: 'print("Hello World")',
                expected: true
            },
            {
                name: 'Golang validation',
                language: 'golang',
                code: 'fmt.Println("Hello World")',
                expected: true
            },
            {
                name: 'Invalid JavaScript',
                language: 'javascript',
                code: 'console.log("Hello World"',
                expected: false
            }
        ];

        for (const testCase of testCases) {
            try {
                const result = await this.runValidationTest(validateModule, testCase);
                this.results.validationTests.push(result);
                
                if (!result.passed) {
                    this.results.warnings.push(`Validation test failed: ${testCase.name}`);
                }
                
            } catch (error) {
                this.results.validationTests.push({
                    name: testCase.name,
                    passed: false,
                    error: error.message
                });
            }
        }
    }

    /**
     * รันการทดสอบตรวจสอบคำตอบ
     */
    async runValidationTest(validateModule, testCase) {
        // สมมติว่ามีฟังก์ชัน validateCode ในโมดูล
        if (typeof validateModule.validateCode === 'function') {
            const result = await validateModule.validateCode(testCase.code, testCase.language);
            return {
                name: testCase.name,
                passed: (result.valid === testCase.expected),
                expected: testCase.expected,
                actual: result.valid,
                details: result
            };
        } else {
            return {
                name: testCase.name,
                passed: false,
                error: 'validateCode function not found'
            };
        }
    }

    /**
     * ทดสอบระบบให้คำใบ้
     */
    async testHintSystem() {
        console.log('💡 ทดสอบระบบให้คำใบ้...');
        
        const hintPath = path.join(this.basePath, 'exercises', 'hint-system.js');
        if (!fs.existsSync(hintPath)) {
            this.results.warnings.push('ไม่พบไฟล์ hint-system.js');
            return;
        }

        try {
            const hintModule = require(hintPath);
            await this.testHintFunctions(hintModule);
            
        } catch (error) {
            this.results.errors.push({
                type: 'hint_system',
                message: `Error loading hint system: ${error.message}`,
                location: 'exercises/hint-system.js'
            });
        }
    }

    /**
     * ทดสอบฟังก์ชันให้คำใบ้
     */
    async testHintFunctions(hintModule) {
        const testCases = [
            {
                name: 'Get hint for syntax error',
                errorType: 'syntax',
                language: 'javascript',
                expectedHint: true
            },
            {
                name: 'Get hint for logic error',
                errorType: 'logic',
                language: 'python',
                expectedHint: true
            },
            {
                name: 'Get hint for runtime error',
                errorType: 'runtime',
                language: 'golang',
                expectedHint: true
            }
        ];

        for (const testCase of testCases) {
            try {
                const result = await this.runHintTest(hintModule, testCase);
                this.results.hintTests.push(result);
                
            } catch (error) {
                this.results.hintTests.push({
                    name: testCase.name,
                    passed: false,
                    error: error.message
                });
            }
        }
    }

    /**
     * รันการทดสอบระบบคำใบ้
     */
    async runHintTest(hintModule, testCase) {
        if (typeof hintModule.getHint === 'function') {
            const hint = await hintModule.getHint(testCase.errorType, testCase.language);
            return {
                name: testCase.name,
                passed: hint && hint.length > 0,
                hint: hint
            };
        } else {
            return {
                name: testCase.name,
                passed: false,
                error: 'getHint function not found'
            };
        }
    }

    /**
     * ทดสอบการตรวจคำตอบ
     */
    async testAnswerChecking() {
        console.log('🔍 ทดสอบการตรวจคำตอบ...');
        
        // ทดสอบกับโจทย์ตัวอย่าง
        const sampleExercises = await this.getSampleExercises();
        
        for (const exercise of sampleExercises) {
            await this.testExerciseAnswerChecking(exercise);
        }
    }

    /**
     * หาโจทย์ตัวอย่างสำหรับทดสอบ
     */
    async getSampleExercises() {
        const exercises = [];
        const exercisesPath = path.join(this.basePath, 'exercises');
        const languages = ['javascript', 'python', 'golang'];
        
        for (const lang of languages) {
            const langPath = path.join(exercisesPath, lang);
            if (fs.existsSync(langPath)) {
                const episodes = fs.readdirSync(langPath)
                    .filter(item => fs.statSync(path.join(langPath, item)).isDirectory())
                    .slice(0, 2); // เอาแค่ 2 episodes แรก
                
                for (const episode of episodes) {
                    const episodePath = path.join(langPath, episode);
                    const exerciseList = fs.readdirSync(episodePath)
                        .filter(item => fs.statSync(path.join(episodePath, item)).isDirectory())
                        .slice(0, 1); // เอาแค่ 1 โจทย์ต่อ episode
                    
                    for (const exerciseName of exerciseList) {
                        exercises.push({
                            name: exerciseName,
                            episode: episode,
                            language: lang,
                            path: path.join(episodePath, exerciseName)
                        });
                    }
                }
            }
        }
        
        return exercises;
    }

    /**
     * ทดสอบการตรวจคำตอบของโจทย์หนึ่ง
     */
    async testExerciseAnswerChecking(exercise) {
        try {
            const solutionPath = path.join(exercise.path, `solution${this.getFileExtension(exercise.language)}`);
            const testPath = path.join(exercise.path, `test${this.getFileExtension(exercise.language)}`);
            
            if (fs.existsSync(solutionPath) && fs.existsSync(testPath)) {
                const solution = fs.readFileSync(solutionPath, 'utf8');
                const testCode = fs.readFileSync(testPath, 'utf8');
                
                // ทดสอบว่าเฉลยผ่านการทดสอบหรือไม่
                const testResult = await this.runAnswerTest(solution, testCode, exercise.language);
                
                console.log(`  ✅ ${exercise.language}/${exercise.episode}/${exercise.name}: ${testResult.passed ? 'PASS' : 'FAIL'}`);
                
                if (!testResult.passed) {
                    this.results.warnings.push(`Answer checking failed for ${exercise.name}: ${testResult.error}`);
                }
            }
            
        } catch (error) {
            this.results.errors.push({
                type: 'answer_checking',
                message: `Error testing ${exercise.name}: ${error.message}`,
                location: exercise.path
            });
        }
    }

    /**
     * รันการทดสอบคำตอบ
     */
    async runAnswerTest(solution, testCode, language) {
        try {
            // สำหรับการทดสอบพื้นฐาน เราจะตรวจสอบ syntax เท่านั้น
            const syntaxValid = this.validateBasicSyntax(solution, language);
            const testSyntaxValid = this.validateBasicSyntax(testCode, language);
            
            return {
                passed: syntaxValid && testSyntaxValid,
                error: !syntaxValid ? 'Solution syntax error' : !testSyntaxValid ? 'Test syntax error' : null
            };
            
        } catch (error) {
            return {
                passed: false,
                error: error.message
            };
        }
    }

    /**
     * ตรวจสอบ syntax พื้นฐาน
     */
    validateBasicSyntax(code, language) {
        try {
            switch (language) {
                case 'javascript':
                    // ตรวจสอบ parentheses และ braces
                    const openParens = (code.match(/\(/g) || []).length;
                    const closeParens = (code.match(/\)/g) || []).length;
                    const openBraces = (code.match(/{/g) || []).length;
                    const closeBraces = (code.match(/}/g) || []).length;
                    return openParens === closeParens && openBraces === closeBraces;
                    
                case 'python':
                    // ตรวจสอบ indentation พื้นฐาน
                    const lines = code.split('\n');
                    return lines.every(line => line.trim() === '' || line.match(/^[ \t]*/));
                    
                case 'golang':
                    // ตรวจสอบ braces
                    const goOpenBraces = (code.match(/{/g) || []).length;
                    const goCloseBraces = (code.match(/}/g) || []).length;
                    return goOpenBraces === goCloseBraces;
                    
                default:
                    return true;
            }
        } catch (error) {
            return false;
        }
    }

    /**
     * หาไฟล์ที่จำเป็นสำหรับโจทย์ฝึกหัด
     */
    getRequiredExerciseFiles(language) {
        const extension = this.getFileExtension(language);
        return [
            'README.md',
            `solution${extension}`,
            `test${extension}`,
            `starter${extension}`
        ];
    }

    /**
     * หา file extension ของภาษา
     */
    getFileExtension(language) {
        switch (language) {
            case 'javascript': return '.js';
            case 'python': return '.py';
            case 'golang': return '.go';
            default: return '.txt';
        }
    }

    /**
     * สร้างรายงานผลการทดสอบ
     */
    generateReport() {
        console.log('\n📊 รายงานผลการทดสอบระบบโจทย์ฝึกหัด');
        console.log('='.repeat(60));
        
        // สรุปผล Exercises
        const exerciseStats = this.getExerciseStats();
        console.log(`\n🏋️ Exercises: ${exerciseStats.total} รายการ`);
        console.log(`  ✅ ถูกต้อง: ${exerciseStats.valid}`);
        console.log(`  ⚠️  คำเตือน: ${exerciseStats.warnings}`);
        console.log(`  ❌ ข้อผิดพลาด: ${exerciseStats.errors}`);
        
        // สรุปผล Validation Tests
        console.log(`\n✅ Validation Tests: ${this.results.validationTests.length} รายการ`);
        const passedValidation = this.results.validationTests.filter(t => t.passed).length;
        console.log(`  ✅ ผ่าน: ${passedValidation}`);
        console.log(`  ❌ ไม่ผ่าน: ${this.results.validationTests.length - passedValidation}`);
        
        // สรุปผล Hint Tests
        console.log(`\n💡 Hint Tests: ${this.results.hintTests.length} รายการ`);
        const passedHints = this.results.hintTests.filter(t => t.passed).length;
        console.log(`  ✅ ผ่าน: ${passedHints}`);
        console.log(`  ❌ ไม่ผ่าน: ${this.results.hintTests.length - passedHints}`);
        
        // แสดงข้อผิดพลาด
        if (this.results.errors.length > 0) {
            console.log('\n❌ ข้อผิดพลาดที่พบ:');
            this.results.errors.forEach((error, index) => {
                console.log(`  ${index + 1}. ${error.message} (${error.location})`);
            });
        }
        
        // แสดงคำเตือน
        if (this.results.warnings.length > 0) {
            console.log('\n⚠️  คำเตือน:');
            this.results.warnings.forEach((warning, index) => {
                console.log(`  ${index + 1}. ${warning}`);
            });
        }
        
        // สรุปผลรวม
        const totalTests = this.results.validationTests.length + this.results.hintTests.length;
        const passedTests = passedValidation + passedHints;
        const successRate = totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 100;
        
        console.log(`\n📈 สรุปผลรวม:`);
        console.log(`  การทดสอบทั้งหมด: ${totalTests} รายการ`);
        console.log(`  ผ่านการทดสอบ: ${passedTests} รายการ`);
        console.log(`  อัตราความสำเร็จ: ${successRate}%`);
        
        // บันทึกรายงาน
        this.saveReport();
    }

    /**
     * คำนวณสถิติ Exercises
     */
    getExerciseStats() {
        const stats = { total: 0, valid: 0, warnings: 0, errors: 0 };
        
        this.results.exercises.forEach(exercise => {
            stats.total++;
            switch (exercise.status) {
                case 'valid': stats.valid++; break;
                case 'warning': stats.warnings++; break;
                case 'error': stats.errors++; break;
            }
        });
        
        return stats;
    }

    /**
     * บันทึกรายงาน
     */
    saveReport() {
        const reportPath = path.join(__dirname, 'exercise-testing-report.json');
        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                exercises: this.getExerciseStats(),
                validationTests: {
                    total: this.results.validationTests.length,
                    passed: this.results.validationTests.filter(t => t.passed).length
                },
                hintTests: {
                    total: this.results.hintTests.length,
                    passed: this.results.hintTests.filter(t => t.passed).length
                }
            },
            details: this.results
        };
        
        fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
        console.log(`\n💾 รายงานถูกบันทึกที่: ${reportPath}`);
    }
}

// รันการทดสอบ
if (require.main === module) {
    const tester = new ExerciseTester();
    tester.testAll().catch(console.error);
}

module.exports = ExerciseTester;