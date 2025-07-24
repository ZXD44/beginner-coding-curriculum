/**
 * Hint System - ระบบให้คำใบ้สำหรับโจทย์ฝึกหัด
 * ระบบนี้ให้คำใบ้เมื่อผู้เรียนทำโจทย์ผิดหรือติดขัด
 */

class HintSystem {
    constructor() {
        this.hints = {
            javascript: {
                syntax: [
                    'ตรวจสอบว่าใส่ semicolon (;) ครบหรือไม่',
                    'ตรวจสอบ parentheses () และ braces {} ว่าเปิดปิดครบหรือไม่',
                    'ตรวจสอบการเขียน string ว่าใส่ quotes ครบหรือไม่',
                    'ตรวจสอบการประกาศตัวแปรว่าใช้ let, const หรือ var',
                    'ตรวจสอบการเรียกใช้ฟังก์ชันว่าใส่ () หรือไม่'
                ],
                logic: [
                    'ลองใช้ console.log() เพื่อดูค่าของตัวแปร',
                    'ตรวจสอบเงื่อนไขใน if statement ว่าถูกต้องหรือไม่',
                    'ตรวจสอบ loop ว่ามีการเพิ่มค่า counter หรือไม่',
                    'ตรวจสอบการ return ค่าจากฟังก์ชัน',
                    'ลองแบ่งปัญหาเป็นขั้นตอนเล็กๆ'
                ],
                runtime: [
                    'ตรวจสอบว่าตัวแปรถูกประกาศก่อนใช้งานหรือไม่',
                    'ตรวจสอบว่า array หรือ object มีค่าหรือไม่ก่อนเข้าถึง',
                    'ใช้ try-catch เพื่อจัดการ error',
                    'ตรวจสอบ type ของข้อมูลก่อนใช้งาน',
                    'ตรวจสอบว่าฟังก์ชันถูกเรียกใช้ถูกต้องหรือไม่'
                ],
                performance: [
                    'หลีกเลี่ยงการใช้ loop ซ้อนกันมากเกินไป',
                    'ใช้ built-in methods เช่น map, filter, reduce',
                    'หลีกเลี่ยงการสร้าง object ใหม่ใน loop',
                    'ใช้ const สำหรับค่าที่ไม่เปลี่ยน',
                    'ลบ event listeners ที่ไม่ใช้แล้ว'
                ]
            },
            python: {
                syntax: [
                    'ตรวจสอบ indentation ว่าถูกต้องหรือไม่',
                    'ตรวจสอบ colon (:) หลัง if, for, while, def',
                    'ตรวจสอบการใส่ quotes สำหรับ string',
                    'ตรวจสอบการใช้ parentheses ในฟังก์ชัน',
                    'ตรวจสอบการ import modules'
                ],
                logic: [
                    'ใช้ print() เพื่อดูค่าของตัวแปร',
                    'ตรวจสอบเงื่อนไขใน if statement',
                    'ตรวจสอบ range ใน for loop',
                    'ตรวจสอบการ return ค่าจากฟังก์ชัน',
                    'ใช้ debugger หรือ breakpoint'
                ],
                runtime: [
                    'ตรวจสอบว่าตัวแปรมีค่าหรือไม่ก่อนใช้',
                    'ใช้ try-except เพื่อจัดการ error',
                    'ตรวจสอบ index ของ list ว่าอยู่ในช่วงหรือไม่',
                    'ตรวจสอบ key ของ dictionary ว่ามีอยู่หรือไม่',
                    'ตรวจสอบ type ของข้อมูล'
                ],
                performance: [
                    'ใช้ list comprehension แทน loop',
                    'ใช้ built-in functions เช่น map, filter',
                    'หลีกเลี่ยงการใช้ global variables',
                    'ใช้ generator สำหรับข้อมูลขนาดใหญ่',
                    'ปิดไฟล์หลังจากใช้งานเสร็จ'
                ]
            },
            golang: {
                syntax: [
                    'ตรวจสอบ braces {} ว่าเปิดปิดครบหรือไม่',
                    'ตรวจสอบการประกาศตัวแปรด้วย var หรือ :=',
                    'ตรวจสอบการ import packages',
                    'ตรวจสอบ semicolon (ไม่จำเป็นใน Go)',
                    'ตรวจสอบการประกาศฟังก์ชันด้วย func'
                ],
                logic: [
                    'ใช้ fmt.Println() เพื่อดูค่าของตัวแปร',
                    'ตรวจสอบเงื่อนไขใน if statement',
                    'ตรวจสอบ loop condition',
                    'ตรวจสอบการ return ค่าจากฟังก์ชัน',
                    'ใช้ debugger หรือ log statements'
                ],
                runtime: [
                    'ตรวจสอบ nil pointer',
                    'จัดการ error ด้วย if err != nil',
                    'ตรวจสอบ slice bounds',
                    'ตรวจสอบ map keys ก่อนเข้าถึง',
                    'ใช้ defer สำหรับ cleanup'
                ],
                performance: [
                    'ใช้ goroutines สำหรับ concurrency',
                    'ใช้ channels สำหรับการสื่อสาร',
                    'หลีกเลี่ยงการสร้าง slice ใหม่บ่อยๆ',
                    'ใช้ sync.Pool สำหรับ object reuse',
                    'ปิด channels เมื่อไม่ใช้แล้ว'
                ]
            }
        };

        this.commonErrors = {
            javascript: {
                'ReferenceError': 'ตัวแปรไม่ได้ถูกประกาศ - ตรวจสอบการประกาศตัวแปรด้วย let, const หรือ var',
                'TypeError': 'ใช้ข้อมูลผิดประเภท - ตรวจสอบ type ของข้อมูลก่อนใช้งาน',
                'SyntaxError': 'Syntax ผิด - ตรวจสอบ parentheses, braces, semicolons',
                'RangeError': 'ค่าอยู่นอกช่วง - ตรวจสอบ array index หรือ function parameters',
                'URIError': 'URI ไม่ถูกต้อง - ตรวจสอบ URL encoding/decoding'
            },
            python: {
                'NameError': 'ตัวแปรไม่ได้ถูกประกาศ - ตรวจสอบการประกาศตัวแปร',
                'TypeError': 'ใช้ข้อมูลผิดประเภท - ตรวจสอบ type ของข้อมูล',
                'SyntaxError': 'Syntax ผิด - ตรวจสอบ indentation, colons, parentheses',
                'IndexError': 'Index อยู่นอกช่วง - ตรวจสอบขนาดของ list',
                'KeyError': 'Key ไม่มีใน dictionary - ตรวจสอบ key ก่อนเข้าถึง',
                'IndentationError': 'Indentation ผิด - ใช้ spaces หรือ tabs อย่างสม่ำเสมอ'
            },
            golang: {
                'undefined': 'ตัวแปรหรือฟังก์ชันไม่ได้ถูกประกาศ - ตรวจสอบการประกาศ',
                'cannot use': 'ใช้ข้อมูลผิดประเภท - ตรวจสอบ type ของข้อมูล',
                'syntax error': 'Syntax ผิด - ตรวจสอบ braces, parentheses',
                'index out of range': 'Index อยู่นอกช่วง - ตรวจสอบขนาดของ slice/array',
                'nil pointer dereference': 'เข้าถึง nil pointer - ตรวจสอบ nil ก่อนใช้งาน'
            }
        };

        this.exerciseSpecificHints = {
            'variables': {
                javascript: [
                    'ใช้ let สำหรับตัวแปรที่เปลี่ยนค่าได้',
                    'ใช้ const สำหรับค่าคงที่',
                    'หลีกเลี่ยงการใช้ var',
                    'ตั้งชื่อตัวแปรให้สื่อความหมาย'
                ],
                python: [
                    'ใช้ snake_case สำหรับชื่อตัวแปร',
                    'หลีกเลี่ยงการใช้ keywords เป็นชื่อตัวแปร',
                    'ตั้งชื่อตัวแปรให้สื่อความหมาย',
                    'ใช้ type hints ถ้าเป็นไปได้'
                ],
                golang: [
                    'ใช้ camelCase สำหรับชื่อตัวแปร',
                    'ใช้ := สำหรับ short variable declaration',
                    'ประกาศตัวแปรใกล้กับที่ใช้งาน',
                    'ใช้ zero values เมื่อเป็นไปได้'
                ]
            },
            'functions': {
                javascript: [
                    'ใช้ function declaration หรือ arrow function',
                    'ตั้งชื่อฟังก์ชันให้สื่อความหมาย',
                    'ใช้ parameters และ return values อย่างเหมาะสม',
                    'หลีกเลี่ยงฟังก์ชันที่ยาวเกินไป'
                ],
                python: [
                    'ใช้ def เพื่อประกาศฟังก์ชัน',
                    'เพิ่ม docstring สำหรับฟังก์ชัน',
                    'ใช้ type hints สำหรับ parameters และ return',
                    'ใช้ default parameters เมื่อเหมาะสม'
                ],
                golang: [
                    'ใช้ func เพื่อประกาศฟังก์ชัน',
                    'ระบุ type ของ parameters และ return values',
                    'จัดการ error อย่างเหมาะสม',
                    'เพิ่ม comment สำหรับ public functions'
                ]
            },
            'loops': {
                javascript: [
                    'ใช้ for loop สำหรับการวนซ้ำที่รู้จำนวน',
                    'ใช้ while loop สำหรับเงื่อนไข',
                    'ใช้ for...of สำหรับ arrays',
                    'ใช้ for...in สำหรับ objects'
                ],
                python: [
                    'ใช้ for loop กับ range()',
                    'ใช้ for loop กับ lists โดยตรง',
                    'ใช้ while loop สำหรับเงื่อนไข',
                    'ใช้ enumerate() เมื่อต้องการ index'
                ],
                golang: [
                    'ใช้ for loop (รูปแบบเดียวใน Go)',
                    'ใช้ range สำหรับ slices และ maps',
                    'ระวัง infinite loops',
                    'ใช้ break และ continue อย่างเหมาะสม'
                ]
            }
        };
    }

    /**
     * ให้คำใบ้ตามประเภทของข้อผิดพลาด
     * @param {string} errorType - ประเภทของข้อผิดพลาด
     * @param {string} language - ภาษาโปรแกรมมิ่ง
     * @param {Object} context - ข้อมูลเพิ่มเติม
     * @returns {string} คำใบ้
     */
    async getHint(errorType, language, context = {}) {
        try {
            if (!this.hints[language]) {
                return 'ไม่รองรับภาษานี้';
            }

            const languageHints = this.hints[language];
            
            if (languageHints[errorType]) {
                const hints = languageHints[errorType];
                const randomHint = hints[Math.floor(Math.random() * hints.length)];
                return randomHint;
            }

            // ถ้าไม่พบประเภท error ให้คำใบ้ทั่วไป
            return this.getGeneralHint(language);

        } catch (error) {
            return 'ไม่สามารถให้คำใบ้ได้ในขณะนี้';
        }
    }

    /**
     * ให้คำใบ้ตาม error message
     * @param {string} errorMessage - ข้อความ error
     * @param {string} language - ภาษาโปรแกรมมิ่ง
     * @returns {string} คำใบ้
     */
    getHintFromError(errorMessage, language) {
        if (!this.commonErrors[language]) {
            return this.getGeneralHint(language);
        }

        const errors = this.commonErrors[language];
        
        // หา error type ที่ตรงกับ message
        for (const [errorType, hint] of Object.entries(errors)) {
            if (errorMessage.toLowerCase().includes(errorType.toLowerCase())) {
                return hint;
            }
        }

        return this.getGeneralHint(language);
    }

    /**
     * ให้คำใบ้เฉพาะสำหรับโจทย์
     * @param {string} exerciseType - ประเภทของโจทย์
     * @param {string} language - ภาษาโปรแกรมมิ่ง
     * @returns {string} คำใบ้
     */
    getExerciseHint(exerciseType, language) {
        if (this.exerciseSpecificHints[exerciseType] && 
            this.exerciseSpecificHints[exerciseType][language]) {
            
            const hints = this.exerciseSpecificHints[exerciseType][language];
            return hints[Math.floor(Math.random() * hints.length)];
        }

        return this.getGeneralHint(language);
    }

    /**
     * ให้คำใบ้ทั่วไป
     * @param {string} language - ภาษาโปรแกรมมิ่ง
     * @returns {string} คำใบ้ทั่วไป
     */
    getGeneralHint(language) {
        const generalHints = {
            javascript: [
                'ลองใช้ console.log() เพื่อดูค่าของตัวแปร',
                'ตรวจสอบ syntax ในบรรทัดที่เกิด error',
                'อ่าน error message อย่างละเอียด',
                'ลองแบ่งปัญหาเป็นขั้นตอนเล็กๆ',
                'ใช้ browser developer tools เพื่อ debug'
            ],
            python: [
                'ลองใช้ print() เพื่อดูค่าของตัวแปร',
                'ตรวจสอบ indentation ให้ถูกต้อง',
                'อ่าน error message และ traceback',
                'ลองรันโค้ดทีละบรรทัด',
                'ใช้ Python debugger (pdb) ถ้าจำเป็น'
            ],
            golang: [
                'ลองใช้ fmt.Println() เพื่อดูค่าของตัวแปร',
                'ตรวจสอบ compilation errors',
                'อ่าน error message อย่างละเอียด',
                'ใช้ go fmt เพื่อจัดรูปแบบโค้ด',
                'ใช้ go vet เพื่อตรวจสอบปัญหา'
            ]
        };

        const hints = generalHints[language] || ['ลองอ่าน documentation ของภาษานั้นๆ'];
        return hints[Math.floor(Math.random() * hints.length)];
    }

    /**
     * ให้คำใบ้แบบขั้นตอน
     * @param {string} exerciseType - ประเภทของโจทย์
     * @param {string} language - ภาษาโปรแกรมมิ่ง
     * @param {number} step - ขั้นตอนปัจจุบัน
     * @returns {string} คำใบ้สำหรับขั้นตอนนั้น
     */
    getProgressiveHint(exerciseType, language, step = 1) {
        const progressiveHints = {
            'hello-world': {
                1: 'เริ่มต้นด้วยการสร้างไฟล์ใหม่',
                2: 'เขียนคำสั่งแสดงผล "Hello World"',
                3: 'รันโปรแกรมและดูผลลัพธ์'
            },
            'variables': {
                1: 'ประกาศตัวแปรด้วยชื่อที่เหมาะสม',
                2: 'กำหนดค่าให้กับตัวแปร',
                3: 'แสดงผลค่าของตัวแปร'
            },
            'functions': {
                1: 'ประกาศฟังก์ชันด้วยชื่อที่สื่อความหมาย',
                2: 'เพิ่ม parameters ที่จำเป็น',
                3: 'เขียนโค้ดภายในฟังก์ชัน',
                4: 'return ค่าที่เหมาะสม',
                5: 'เรียกใช้ฟังก์ชันและทดสอบ'
            }
        };

        if (progressiveHints[exerciseType] && progressiveHints[exerciseType][step]) {
            return progressiveHints[exerciseType][step];
        }

        return this.getExerciseHint(exerciseType, language);
    }

    /**
     * ให้คำใบ้พร้อมตัวอย่างโค้ด
     * @param {string} concept - แนวคิดที่ต้องการคำใบ้
     * @param {string} language - ภาษาโปรแกรมมิ่ง
     * @returns {Object} คำใบ้พร้อมตัวอย่าง
     */
    getHintWithExample(concept, language) {
        const examples = {
            javascript: {
                'variables': {
                    hint: 'ใช้ let สำหรับตัวแปรที่เปลี่ยนค่าได้ และ const สำหรับค่าคงที่',
                    example: 'let name = "John";\nconst age = 25;'
                },
                'functions': {
                    hint: 'ประกาศฟังก์ชันด้วย function keyword หรือ arrow function',
                    example: 'function greet(name) {\n  return "Hello " + name;\n}'
                },
                'loops': {
                    hint: 'ใช้ for loop สำหรับการวนซ้ำ',
                    example: 'for (let i = 0; i < 5; i++) {\n  console.log(i);\n}'
                }
            },
            python: {
                'variables': {
                    hint: 'ประกาศตัวแปรโดยกำหนดค่าโดยตรง',
                    example: 'name = "John"\nage = 25'
                },
                'functions': {
                    hint: 'ใช้ def เพื่อประกาศฟังก์ชัน',
                    example: 'def greet(name):\n    return f"Hello {name}"'
                },
                'loops': {
                    hint: 'ใช้ for loop กับ range()',
                    example: 'for i in range(5):\n    print(i)'
                }
            },
            golang: {
                'variables': {
                    hint: 'ใช้ var หรือ := สำหรับประกาศตัวแปร',
                    example: 'var name string = "John"\nage := 25'
                },
                'functions': {
                    hint: 'ใช้ func เพื่อประกาศฟังก์ชัน',
                    example: 'func greet(name string) string {\n    return "Hello " + name\n}'
                },
                'loops': {
                    hint: 'ใช้ for loop (รูปแบบเดียวใน Go)',
                    example: 'for i := 0; i < 5; i++ {\n    fmt.Println(i)\n}'
                }
            }
        };

        if (examples[language] && examples[language][concept]) {
            return examples[language][concept];
        }

        return {
            hint: this.getGeneralHint(language),
            example: '// ไม่มีตัวอย่างสำหรับแนวคิดนี้'
        };
    }

    /**
     * ให้คำใบ้ตามระดับความยาก
     * @param {string} difficulty - ระดับความยาก (easy, medium, hard)
     * @param {string} language - ภาษาโปรแกรมมิ่ง
     * @returns {string} คำใบ้ที่เหมาะสมกับระดับ
     */
    getHintByDifficulty(difficulty, language) {
        const difficultyHints = {
            easy: [
                'ลองทำทีละขั้นตอน',
                'อ่านโจทย์อย่างละเอียด',
                'ใช้คำสั่งแสดงผลเพื่อดูค่าตัวแปร'
            ],
            medium: [
                'แบ่งปัญหาเป็นส่วนเล็กๆ',
                'ลองเขียน pseudocode ก่อน',
                'ใช้ debugger เพื่อตรวจสอบโค้ด'
            ],
            hard: [
                'วิเคราะห์ algorithm ที่เหมาะสม',
                'พิจารณา time และ space complexity',
                'ลองหาแนวทางแก้ปัญหาหลายๆ วิธี'
            ]
        };

        const hints = difficultyHints[difficulty] || difficultyHints.easy;
        return hints[Math.floor(Math.random() * hints.length)];
    }
}

// Export สำหรับใช้งาน
module.exports = {
    HintSystem,
    getHint: async (errorType, language, context = {}) => {
        const hintSystem = new HintSystem();
        return await hintSystem.getHint(errorType, language, context);
    }
};

// ถ้ารันไฟล์นี้โดยตรง
if (require.main === module) {
    // ทดสอบระบบ
    const hintSystem = new HintSystem();
    
    console.log('=== ทดสอบระบบคำใบ้ ===\n');
    
    // ทดสอบคำใบ้ตามประเภท error
    console.log('JavaScript Syntax Hint:', hintSystem.getHint('syntax', 'javascript'));
    console.log('Python Logic Hint:', hintSystem.getHint('logic', 'python'));
    console.log('Golang Runtime Hint:', hintSystem.getHint('runtime', 'golang'));
    
    // ทดสอบคำใบ้จาก error message
    console.log('\nError Message Hints:');
    console.log('ReferenceError:', hintSystem.getHintFromError('ReferenceError: x is not defined', 'javascript'));
    console.log('NameError:', hintSystem.getHintFromError('NameError: name \'x\' is not defined', 'python'));
    
    // ทดสอบคำใบ้เฉพาะโจทย์
    console.log('\nExercise Hints:');
    console.log('Variables (JS):', hintSystem.getExerciseHint('variables', 'javascript'));
    console.log('Functions (Python):', hintSystem.getExerciseHint('functions', 'python'));
    
    // ทดสอบคำใบ้พร้อมตัวอย่าง
    console.log('\nHint with Example:');
    console.log(hintSystem.getHintWithExample('functions', 'golang'));
}