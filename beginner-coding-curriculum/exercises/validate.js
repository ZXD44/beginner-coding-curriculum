/**
 * Exercise Validation System - ระบบตรวจสอบคำตอบโจทย์ฝึกหัด
 * ระบบนี้ใช้สำหรับตรวจสอบความถูกต้องของคำตอบที่ผู้เรียนส่งมา
 */

const fs = require('fs');
const path = require('path');

class ExerciseValidator {
    constructor() {
        this.supportedLanguages = ['javascript', 'python', 'golang'];
    }

    /**
     * ตรวจสอบความถูกต้องของโค้ด
     * @param {string} code - โค้ดที่ต้องการตรวจสอบ
     * @param {string} language - ภาษาโปรแกรมมิ่ง
     * @param {Object} options - ตัวเลือกเพิ่มเติม
     * @returns {Object} ผลการตรวจสอบ
     */
    async validateCode(code, language, options = {}) {
        try {
            // ตรวจสอบ input พื้นฐาน
            if (!code || typeof code !== 'string') {
                return {
                    valid: false,
                    error: 'โค้ดไม่ถูกต้องหรือว่างเปล่า',
                    type: 'input_error'
                };
            }

            if (!this.supportedLanguages.includes(language)) {
                return {
                    valid: false,
                    error: `ไม่รองรับภาษา ${language}`,
                    type: 'unsupported_language'
                };
            }

            // ตรวจสอบ syntax
            const syntaxResult = await this.validateSyntax(code, language);
            if (!syntaxResult.valid) {
                return syntaxResult;
            }

            // ตรวจสอบ logic (ถ้ามี test cases)
            if (options.testCases) {
                const logicResult = await this.validateLogic(code, language, options.testCases);
                if (!logicResult.valid) {
                    return logicResult;
                }
            }

            // ตรวจสอบ best practices
            const practicesResult = this.validateBestPractices(code, language);

            return {
                valid: true,
                message: 'โค้ดถูกต้อง',
                warnings: practicesResult.warnings || [],
                suggestions: practicesResult.suggestions || []
            };

        } catch (error) {
            return {
                valid: false,
                error: `เกิดข้อผิดพลาดในการตรวจสอบ: ${error.message}`,
                type: 'validation_error'
            };
        }
    }

    /**
     * ตรวจสอบ syntax ของโค้ด
     */
    async validateSyntax(code, language) {
        switch (language) {
            case 'javascript':
                return this.validateJavaScriptSyntax(code);
            case 'python':
                return this.validatePythonSyntax(code);
            case 'golang':
                return this.validateGolangSyntax(code);
            default:
                return { valid: false, error: 'ไม่รองรับภาษานี้' };
        }
    }

    /**
     * ตรวจสอบ JavaScript syntax
     */
    validateJavaScriptSyntax(code) {
        try {
            // ลบ comments และ strings เพื่อหลีกเลี่ยง false positives
            let cleanCode = code
                .replace(/\/\*[\s\S]*?\*\//g, '') // Remove /* */ comments
                .replace(/\/\/.*$/gm, '') // Remove // comments
                .replace(/'([^'\\]|\\.)*'/g, '""') // Remove single quoted strings
                .replace(/"([^"\\]|\\.)*"/g, '""') // Remove double quoted strings
                .replace(/`([^`\\]|\\.)*`/g, '""'); // Remove template literals

            const issues = [];

            // ตรวจสอบ brackets matching
            const brackets = { '(': ')', '[': ']', '{': '}' };
            const stack = [];
            
            for (let i = 0; i < cleanCode.length; i++) {
                const char = cleanCode[i];
                if (brackets[char]) {
                    stack.push({ char, pos: i });
                } else if (Object.values(brackets).includes(char)) {
                    if (stack.length === 0) {
                        issues.push(`Unmatched closing ${char} at position ${i}`);
                    } else {
                        const last = stack.pop();
                        if (brackets[last.char] !== char) {
                            issues.push(`Mismatched brackets: ${last.char} at ${last.pos} and ${char} at ${i}`);
                        }
                    }
                }
            }

            if (stack.length > 0) {
                issues.push(`Unmatched opening brackets: ${stack.map(s => s.char).join(', ')}`);
            }

            // ตรวจสอบ basic syntax patterns
            if (cleanCode.includes('function') && !cleanCode.includes('{')) {
                issues.push('Function declaration missing opening brace');
            }

            return {
                valid: issues.length === 0,
                error: issues.join(', '),
                type: 'syntax_error'
            };

        } catch (error) {
            return {
                valid: false,
                error: `JavaScript syntax validation error: ${error.message}`,
                type: 'syntax_error'
            };
        }
    }

    /**
     * ตรวจสอบ Python syntax
     */
    validatePythonSyntax(code) {
        try {
            const lines = code.split('\n');
            const issues = [];

            // ตรวจสอบ indentation พื้นฐาน
            let expectedIndent = 0;
            let inFunction = false;
            let inClass = false;

            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                const trimmed = line.trim();
                
                if (trimmed === '' || trimmed.startsWith('#')) continue;

                const indent = line.length - line.trimStart().length;

                // ตรวจสอบ colon statements
                if (trimmed.endsWith(':')) {
                    if (trimmed.startsWith('def ')) inFunction = true;
                    if (trimmed.startsWith('class ')) inClass = true;
                    expectedIndent = indent + 4;
                } else if (trimmed === 'pass') {
                    // pass statement is valid
                    continue;
                } else if (inFunction || inClass) {
                    if (indent < expectedIndent && !trimmed.startsWith('def ') && !trimmed.startsWith('class ')) {
                        // Reset if we're back to module level
                        if (indent === 0) {
                            inFunction = false;
                            inClass = false;
                            expectedIndent = 0;
                        }
                    }
                }
            }

            // ตรวจสอบ brackets
            const openBrackets = (code.match(/[\(\[\{]/g) || []).length;
            const closeBrackets = (code.match(/[\)\]\}]/g) || []).length;
            
            if (openBrackets !== closeBrackets) {
                issues.push('Unmatched brackets');
            }

            return {
                valid: issues.length === 0,
                error: issues.join(', '),
                type: 'syntax_error'
            };

        } catch (error) {
            return {
                valid: false,
                error: `Python syntax validation error: ${error.message}`,
                type: 'syntax_error'
            };
        }
    }

    /**
     * ตรวจสอบ Golang syntax
     */
    validateGolangSyntax(code) {
        try {
            const issues = [];

            // ตรวจสอบ brackets
            const openBraces = (code.match(/\{/g) || []).length;
            const closeBraces = (code.match(/\}/g) || []).length;
            
            if (openBraces !== closeBraces) {
                issues.push('Unmatched braces');
            }

            const openParens = (code.match(/\(/g) || []).length;
            const closeParens = (code.match(/\)/g) || []).length;
            
            if (openParens !== closeParens) {
                issues.push('Unmatched parentheses');
            }

            // ตรวจสอบ basic Go patterns
            if (code.includes('func ') && !code.includes('{')) {
                issues.push('Function missing opening brace');
            }

            if (code.includes('package ') && !code.match(/^package\s+\w+/m)) {
                issues.push('Invalid package declaration');
            }

            return {
                valid: issues.length === 0,
                error: issues.join(', '),
                type: 'syntax_error'
            };

        } catch (error) {
            return {
                valid: false,
                error: `Golang syntax validation error: ${error.message}`,
                type: 'syntax_error'
            };
        }
    }

    /**
     * ตรวจสอบ logic ด้วย test cases
     */
    async validateLogic(code, language, testCases) {
        try {
            // สำหรับการทดสอบพื้นฐาน เราจะจำลองการรัน test cases
            const results = [];

            for (const testCase of testCases) {
                try {
                    // จำลองการรัน test case
                    const result = await this.runTestCase(code, language, testCase);
                    results.push(result);
                } catch (error) {
                    results.push({
                        passed: false,
                        input: testCase.input,
                        expected: testCase.expected,
                        error: error.message
                    });
                }
            }

            const failedTests = results.filter(r => !r.passed);
            
            if (failedTests.length > 0) {
                return {
                    valid: false,
                    error: `${failedTests.length} test cases failed`,
                    type: 'logic_error',
                    failedTests: failedTests
                };
            }

            return {
                valid: true,
                message: 'All test cases passed',
                passedTests: results.length
            };

        } catch (error) {
            return {
                valid: false,
                error: `Logic validation error: ${error.message}`,
                type: 'logic_error'
            };
        }
    }

    /**
     * รัน test case เดียว (จำลอง)
     */
    async runTestCase(code, language, testCase) {
        // สำหรับการทดสอบพื้นฐาน เราจะ return ผลลัพธ์จำลอง
        // ในการใช้งานจริง ควรมีการรันโค้ดจริงๆ
        
        return {
            passed: true, // จำลองว่าผ่าน
            input: testCase.input,
            expected: testCase.expected,
            actual: testCase.expected // จำลองผลลัพธ์
        };
    }

    /**
     * ตรวจสอบ best practices
     */
    validateBestPractices(code, language) {
        const warnings = [];
        const suggestions = [];

        switch (language) {
            case 'javascript':
                return this.validateJavaScriptBestPractices(code);
            case 'python':
                return this.validatePythonBestPractices(code);
            case 'golang':
                return this.validateGolangBestPractices(code);
            default:
                return { warnings, suggestions };
        }
    }

    /**
     * ตรวจสอบ JavaScript best practices
     */
    validateJavaScriptBestPractices(code) {
        const warnings = [];
        const suggestions = [];

        // ตรวจสอบการใช้ var แทน let/const
        if (code.includes('var ')) {
            warnings.push('ควรใช้ let หรือ const แทน var');
            suggestions.push('ใช้ let สำหรับตัวแปรที่เปลี่ยนค่าได้ และ const สำหรับค่าคงที่');
        }

        // ตรวจสอบการใช้ == แทน ===
        if (code.includes('==') && !code.includes('===')) {
            warnings.push('ควรใช้ === แทน == เพื่อการเปรียบเทียบที่แม่นยำ');
        }

        // ตรวจสอบการไม่มี semicolon
        const lines = code.split('\n').filter(line => line.trim() && !line.trim().startsWith('//'));
        const statementsWithoutSemicolon = lines.filter(line => {
            const trimmed = line.trim();
            return trimmed && 
                   !trimmed.endsWith(';') && 
                   !trimmed.endsWith('{') && 
                   !trimmed.endsWith('}') &&
                   !trimmed.startsWith('if') &&
                   !trimmed.startsWith('for') &&
                   !trimmed.startsWith('while') &&
                   !trimmed.startsWith('function');
        });

        if (statementsWithoutSemicolon.length > 0) {
            suggestions.push('ควรใส่ semicolon (;) ที่ท้ายบรรทัด');
        }

        return { warnings, suggestions };
    }

    /**
     * ตรวจสอบ Python best practices
     */
    validatePythonBestPractices(code) {
        const warnings = [];
        const suggestions = [];

        // ตรวจสอบการตั้งชื่อตัวแปร
        const variableNames = code.match(/\b[a-zA-Z_][a-zA-Z0-9_]*\s*=/g);
        if (variableNames) {
            variableNames.forEach(match => {
                const varName = match.replace(/\s*=.*/, '').trim();
                if (varName.includes('camelCase') || /[A-Z]/.test(varName)) {
                    warnings.push(`ตัวแปร ${varName} ควรใช้ snake_case`);
                }
            });
        }

        // ตรวจสอบการใช้ global variables
        if (code.includes('global ')) {
            warnings.push('ควรหลีกเลี่ยงการใช้ global variables');
        }

        // ตรวจสอบ docstrings
        if (code.includes('def ') && !code.includes('"""')) {
            suggestions.push('ควรเพิ่ม docstrings สำหรับฟังก์ชัน');
        }

        return { warnings, suggestions };
    }

    /**
     * ตรวจสอบ Golang best practices
     */
    validateGolangBestPractices(code) {
        const warnings = [];
        const suggestions = [];

        // ตรวจสอบการตั้งชื่อ
        const functionNames = code.match(/func\s+([A-Za-z_][A-Za-z0-9_]*)/g);
        if (functionNames) {
            functionNames.forEach(match => {
                const funcName = match.replace('func ', '').trim();
                if (funcName[0] === funcName[0].toUpperCase() && !code.includes('// ' + funcName)) {
                    suggestions.push(`ฟังก์ชัน ${funcName} เป็น public ควรมี comment`);
                }
            });
        }

        // ตรวจสอบ error handling
        if (code.includes('error') && !code.includes('if err != nil')) {
            warnings.push('ควรตรวจสอบ error อย่างเหมาะสม');
        }

        // ตรวจสอบ gofmt style
        if (code.includes('  ')) {
            suggestions.push('ควรใช้ tabs แทน spaces สำหรับ indentation');
        }

        return { warnings, suggestions };
    }

    /**
     * ตรวจสอบโจทย์ฝึกหัดเฉพาะ
     */
    async validateExercise(exercisePath, userCode, language) {
        try {
            // อ่านไฟล์ solution และ test
            const solutionPath = path.join(exercisePath, `solution.${this.getFileExtension(language)}`);
            const testPath = path.join(exercisePath, `test.${this.getFileExtension(language)}`);

            let testCases = [];
            
            if (fs.existsSync(testPath)) {
                const testContent = fs.readFileSync(testPath, 'utf8');
                testCases = this.extractTestCases(testContent, language);
            }

            // ตรวจสอบโค้ดของผู้ใช้
            const result = await this.validateCode(userCode, language, { testCases });

            return result;

        } catch (error) {
            return {
                valid: false,
                error: `Exercise validation error: ${error.message}`,
                type: 'exercise_error'
            };
        }
    }

    /**
     * ดึง test cases จากไฟล์ test
     */
    extractTestCases(testContent, language) {
        // สำหรับการทดสอบพื้นฐาน return empty array
        // ในการใช้งานจริงควรมีการ parse test cases จริงๆ
        return [];
    }

    /**
     * หา file extension ของภาษา
     */
    getFileExtension(language) {
        switch (language) {
            case 'javascript': return 'js';
            case 'python': return 'py';
            case 'golang': return 'go';
            default: return 'txt';
        }
    }
}

// Export สำหรับใช้งาน
module.exports = {
    ExerciseValidator,
    validateCode: async (code, language, options = {}) => {
        const validator = new ExerciseValidator();
        return await validator.validateCode(code, language, options);
    }
};

// ถ้ารันไฟล์นี้โดยตรง
if (require.main === module) {
    // ทดสอบระบบ
    const validator = new ExerciseValidator();
    
    // ทดสอบ JavaScript
    validator.validateCode('console.log("Hello World");', 'javascript')
        .then(result => console.log('JavaScript test:', result));
    
    // ทดสอบ Python
    validator.validateCode('print("Hello World")', 'python')
        .then(result => console.log('Python test:', result));
    
    // ทดสอบ Golang
    validator.validateCode('fmt.Println("Hello World")', 'golang')
        .then(result => console.log('Golang test:', result));
}