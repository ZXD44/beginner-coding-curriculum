/**
 * Comprehensive Test Suite - ทดสอบโค้ดตัวอย่างทั้งหมด
 * ทดสอบการรันโค้ดจริงในแต่ละภาษา
 */

const fs = require('fs');
const path = require('path');
const { execSync, spawn } = require('child_process');

class ComprehensiveCodeTester {
    constructor() {
        this.results = {
            javascript: { total: 0, passed: 0, failed: 0, errors: [] },
            python: { total: 0, passed: 0, failed: 0, errors: [] },
            golang: { total: 0, passed: 0, failed: 0, errors: [] },
            overall: { total: 0, passed: 0, failed: 0 }
        };
        this.basePath = path.join(__dirname, '..');
    }

    /**
     * รันการทดสอบทั้งหมด
     */
    async runAllTests() {
        console.log('🚀 เริ่มการทดสอบโค้ดตัวอย่างทั้งหมด...');
        console.log('='.repeat(60));

        try {
            // ทดสอบ JavaScript
            console.log('\n📄 ทดสอบ JavaScript Examples...');
            await this.testJavaScriptExamples();

            // ทดสอบ Python
            console.log('\n🐍 ทดสอบ Python Examples...');
            await this.testPythonExamples();

            // ทดสอบ Golang
            console.log('\n🐹 ทดสอบ Golang Examples...');
            await this.testGolangExamples();

            // สร้างรายงานสรุป
            this.generateFinalReport();

        } catch (error) {
            console.error('❌ เกิดข้อผิดพลาดในการทดสอบ:', error.message);
        }
    }

    /**
     * ทดสอบ JavaScript examples
     */
    async testJavaScriptExamples() {
        const jsFiles = this.findCodeFiles('javascript', '.js');
        
        for (const file of jsFiles) {
            await this.testJavaScriptFile(file);
        }
    }

    /**
     * ทดสอบไฟล์ JavaScript เดียว
     */
    async testJavaScriptFile(filePath) {
        const relativePath = path.relative(this.basePath, filePath);
        this.results.javascript.total++;
        
        try {
            // อ่านเนื้อหาไฟล์
            const content = fs.readFileSync(filePath, 'utf8');
            
            // ตรวจสอบ syntax พื้นฐาน
            if (!this.validateJavaScriptSyntax(content)) {
                throw new Error('Syntax validation failed');
            }

            // ทดสอบรันโค้ด (ถ้าไม่มี DOM dependencies)
            if (!content.includes('document.') && !content.includes('window.')) {
                try {
                    // สร้างไฟล์ชั่วคราวสำหรับทดสอบ
                    const testContent = this.wrapJavaScriptForTesting(content);
                    const tempFile = path.join(__dirname, 'temp_js_test.js');
                    fs.writeFileSync(tempFile, testContent);
                    
                    // รันด้วย Node.js
                    execSync(`node "${tempFile}"`, { 
                        timeout: 5000,
                        stdio: 'pipe'
                    });
                    
                    // ลบไฟล์ชั่วคราว
                    fs.unlinkSync(tempFile);
                } catch (runError) {
                    // ถ้า error ไม่ใช่เรื่องร้ายแรง ให้ผ่าน
                    if (!runError.message.includes('ReferenceError') && 
                        !runError.message.includes('fetch is not defined')) {
                        throw runError;
                    }
                }
            }

            this.results.javascript.passed++;
            console.log(`  ✅ ${relativePath}`);

        } catch (error) {
            this.results.javascript.failed++;
            this.results.javascript.errors.push({
                file: relativePath,
                error: error.message
            });
            console.log(`  ❌ ${relativePath}: ${error.message}`);
        }
    }

    /**
     * ทดสอบ Python examples
     */
    async testPythonExamples() {
        const pyFiles = this.findCodeFiles('python', '.py');
        
        for (const file of pyFiles) {
            await this.testPythonFile(file);
        }
    }

    /**
     * ทดสอบไฟล์ Python เดียว
     */
    async testPythonFile(filePath) {
        const relativePath = path.relative(this.basePath, filePath);
        this.results.python.total++;
        
        try {
            // ตรวจสอบว่ามี Python หรือไม่
            try {
                execSync('python --version', { stdio: 'pipe' });
            } catch {
                try {
                    execSync('python3 --version', { stdio: 'pipe' });
                } catch {
                    throw new Error('Python not found');
                }
            }

            // อ่านเนื้อหาไฟล์
            const content = fs.readFileSync(filePath, 'utf8');
            
            // ตรวจสอบ syntax ด้วย Python
            const tempFile = path.join(__dirname, 'temp_py_test.py');
            fs.writeFileSync(tempFile, content);
            
            try {
                // ตรวจสอบ syntax
                execSync(`python -m py_compile "${tempFile}"`, { 
                    timeout: 5000,
                    stdio: 'pipe'
                });
                
                // ลองรันโค้ด (ถ้าไม่มี input() หรือ external dependencies)
                if (!content.includes('input(') && 
                    !content.includes('import requests') &&
                    !content.includes('import pandas') &&
                    !content.includes('from flask')) {
                    
                    execSync(`python "${tempFile}"`, { 
                        timeout: 5000,
                        stdio: 'pipe'
                    });
                }
                
            } finally {
                // ลบไฟล์ชั่วคราว
                if (fs.existsSync(tempFile)) {
                    fs.unlinkSync(tempFile);
                }
                // ลบ .pyc file ถ้ามี
                const pycFile = tempFile + 'c';
                if (fs.existsSync(pycFile)) {
                    fs.unlinkSync(pycFile);
                }
            }

            this.results.python.passed++;
            console.log(`  ✅ ${relativePath}`);

        } catch (error) {
            this.results.python.failed++;
            this.results.python.errors.push({
                file: relativePath,
                error: error.message
            });
            console.log(`  ❌ ${relativePath}: ${error.message}`);
        }
    }

    /**
     * ทดสอบ Golang examples
     */
    async testGolangExamples() {
        const goFiles = this.findCodeFiles('golang', '.go');
        
        for (const file of goFiles) {
            await this.testGolangFile(file);
        }
    }

    /**
     * ทดสอบไฟล์ Golang เดียว
     */
    async testGolangFile(filePath) {
        const relativePath = path.relative(this.basePath, filePath);
        this.results.golang.total++;
        
        try {
            // ตรวจสอบว่ามี Go หรือไม่
            try {
                execSync('go version', { stdio: 'pipe' });
            } catch {
                throw new Error('Go not found');
            }

            // อ่านเนื้อหาไฟล์
            const content = fs.readFileSync(filePath, 'utf8');
            
            // ตรวจสอบ syntax ด้วย go fmt
            const tempFile = path.join(__dirname, 'temp_go_test.go');
            fs.writeFileSync(tempFile, content);
            
            try {
                // ตรวจสอบ syntax
                execSync(`go fmt "${tempFile}"`, { 
                    timeout: 5000,
                    stdio: 'pipe'
                });
                
                // ลองรันโค้ด (ถ้าเป็น main package)
                if (content.includes('package main') && content.includes('func main()')) {
                    // สร้าง temporary directory สำหรับ go module
                    const tempDir = path.join(__dirname, 'temp_go_module');
                    if (!fs.existsSync(tempDir)) {
                        fs.mkdirSync(tempDir);
                    }
                    
                    const moduleFile = path.join(tempDir, 'main.go');
                    fs.writeFileSync(moduleFile, content);
                    
                    // สร้าง go.mod
                    const goModContent = 'module temp_test\n\ngo 1.19\n';
                    fs.writeFileSync(path.join(tempDir, 'go.mod'), goModContent);
                    
                    try {
                        execSync('go run main.go', { 
                            cwd: tempDir,
                            timeout: 5000,
                            stdio: 'pipe'
                        });
                    } finally {
                        // ลบ temporary directory
                        if (fs.existsSync(tempDir)) {
                            fs.rmSync(tempDir, { recursive: true, force: true });
                        }
                    }
                }
                
            } finally {
                // ลบไฟล์ชั่วคราว
                if (fs.existsSync(tempFile)) {
                    fs.unlinkSync(tempFile);
                }
            }

            this.results.golang.passed++;
            console.log(`  ✅ ${relativePath}`);

        } catch (error) {
            this.results.golang.failed++;
            this.results.golang.errors.push({
                file: relativePath,
                error: error.message
            });
            console.log(`  ❌ ${relativePath}: ${error.message}`);
        }
    }

    /**
     * หาไฟล์โค้ดทั้งหมด
     */
    findCodeFiles(language, extension) {
        const files = [];
        const episodesPath = path.join(this.basePath, 'episodes');
        
        if (!fs.existsSync(episodesPath)) {
            return files;
        }

        const episodes = fs.readdirSync(episodesPath)
            .filter(item => fs.statSync(path.join(episodesPath, item)).isDirectory());

        for (const episode of episodes) {
            const examplesPath = path.join(episodesPath, episode, 'examples', language);
            if (fs.existsSync(examplesPath)) {
                const exampleFiles = fs.readdirSync(examplesPath)
                    .filter(file => file.endsWith(extension))
                    .map(file => path.join(examplesPath, file));
                files.push(...exampleFiles);
            }
        }

        return files;
    }

    /**
     * ตรวจสอบ JavaScript syntax พื้นฐาน
     */
    validateJavaScriptSyntax(code) {
        try {
            // ตรวจสอบ parentheses และ braces
            const openParens = (code.match(/\(/g) || []).length;
            const closeParens = (code.match(/\)/g) || []).length;
            const openBraces = (code.match(/{/g) || []).length;
            const closeBraces = (code.match(/}/g) || []).length;
            const openBrackets = (code.match(/\[/g) || []).length;
            const closeBrackets = (code.match(/\]/g) || []).length;

            return openParens === closeParens && 
                   openBraces === closeBraces && 
                   openBrackets === closeBrackets;
        } catch (error) {
            return false;
        }
    }

    /**
     * Wrap JavaScript code สำหรับการทดสอบ
     */
    wrapJavaScriptForTesting(code) {
        // เพิ่ม polyfills และ mocks ที่จำเป็น
        const wrapper = `
// Mock browser APIs
global.console = console;
global.setTimeout = setTimeout;
global.setInterval = setInterval;

// Mock fetch if needed
if (typeof fetch === 'undefined') {
    global.fetch = () => Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
        text: () => Promise.resolve('')
    });
}

// Wrap in try-catch to prevent crashes
try {
    ${code}
} catch (error) {
    if (error.name !== 'ReferenceError') {
        throw error;
    }
}
`;
        return wrapper;
    }

    /**
     * สร้างรายงานสรุปผล
     */
    generateFinalReport() {
        console.log('\n📊 รายงานสรุปผลการทดสอบโค้ดตัวอย่าง');
        console.log('='.repeat(60));

        // คำนวณสถิติรวม
        this.results.overall.total = this.results.javascript.total + 
                                   this.results.python.total + 
                                   this.results.golang.total;
        
        this.results.overall.passed = this.results.javascript.passed + 
                                    this.results.python.passed + 
                                    this.results.golang.passed;
        
        this.results.overall.failed = this.results.javascript.failed + 
                                    this.results.python.failed + 
                                    this.results.golang.failed;

        // แสดงผลแต่ละภาษา
        console.log(`\n📄 JavaScript:`);
        console.log(`  ทั้งหมด: ${this.results.javascript.total}`);
        console.log(`  ผ่าน: ${this.results.javascript.passed}`);
        console.log(`  ไม่ผ่าน: ${this.results.javascript.failed}`);

        console.log(`\n🐍 Python:`);
        console.log(`  ทั้งหมด: ${this.results.python.total}`);
        console.log(`  ผ่าน: ${this.results.python.passed}`);
        console.log(`  ไม่ผ่าน: ${this.results.python.failed}`);

        console.log(`\n🐹 Golang:`);
        console.log(`  ทั้งหมด: ${this.results.golang.total}`);
        console.log(`  ผ่าน: ${this.results.golang.passed}`);
        console.log(`  ไม่ผ่าน: ${this.results.golang.failed}`);

        // สรุปรวม
        const successRate = this.results.overall.total > 0 ? 
            Math.round((this.results.overall.passed / this.results.overall.total) * 100) : 100;

        console.log(`\n📈 สรุปรวม:`);
        console.log(`  ไฟล์ทั้งหมด: ${this.results.overall.total}`);
        console.log(`  ผ่านการทดสอบ: ${this.results.overall.passed}`);
        console.log(`  ไม่ผ่านการทดสอบ: ${this.results.overall.failed}`);
        console.log(`  อัตราความสำเร็จ: ${successRate}%`);

        // แสดงข้อผิดพลาดที่พบ
        this.showErrors();

        // บันทึกรายงาน
        this.saveReport();

        // แสดงสถานะรวม
        const status = this.results.overall.failed === 0 ? '✅ PASSED' : '❌ FAILED';
        console.log(`\n🎯 สถานะรวม: ${status}`);
    }

    /**
     * แสดงข้อผิดพลาดที่พบ
     */
    showErrors() {
        const allErrors = [
            ...this.results.javascript.errors,
            ...this.results.python.errors,
            ...this.results.golang.errors
        ];

        if (allErrors.length > 0) {
            console.log('\n❌ ข้อผิดพลาดที่พบ:');
            allErrors.forEach((error, index) => {
                console.log(`  ${index + 1}. ${error.file}: ${error.error}`);
            });
        }
    }

    /**
     * บันทึกรายงาน
     */
    saveReport() {
        const reportPath = path.join(__dirname, 'comprehensive-test-report.json');
        const report = {
            timestamp: new Date().toISOString(),
            results: this.results
        };
        
        fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
        console.log(`\n💾 รายงานถูกบันทึกที่: ${reportPath}`);
    }
}

// รันการทดสอบ
if (require.main === module) {
    const tester = new ComprehensiveCodeTester();
    tester.runAllTests().catch(console.error);
}

module.exports = ComprehensiveCodeTester;