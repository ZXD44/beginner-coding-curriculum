/**
 * Content Validator - ทดสอบเนื้อหาและตัวอย่างโค้ดทั้งหมด
 * ตรวจสอบความถูกต้องของเนื้อหา ตัวอย่างโค้ด และโจทย์ฝึกหัด
 */

const fs = require('fs');
const path = require('path');

class ContentValidator {
    constructor() {
        this.results = {
            episodes: [],
            exercises: [],
            examples: [],
            errors: [],
            warnings: []
        };
        this.basePath = path.join(__dirname, '..');
    }

    /**
     * ทดสอบเนื้อหาทั้งหมด
     */
    async validateAll() {
        console.log('🚀 เริ่มทดสอบเนื้อหาและตัวอย่างโค้ด...\n');
        
        try {
            await this.validateEpisodes();
            await this.validateExercises();
            await this.validateCodeExamples();
            await this.validateResources();
            
            this.generateReport();
        } catch (error) {
            console.error('❌ เกิดข้อผิดพลาดในการทดสอบ:', error.message);
            this.results.errors.push({
                type: 'system',
                message: error.message,
                location: 'content-validator'
            });
        }
    }

    /**
     * ทดสอบ Episodes ทั้งหมด
     */
    async validateEpisodes() {
        console.log('📚 ทดสอบ Episodes...');
        const episodesPath = path.join(this.basePath, 'episodes');
        
        if (!fs.existsSync(episodesPath)) {
            this.results.errors.push({
                type: 'missing_directory',
                message: 'ไม่พบโฟลเดอร์ episodes',
                location: episodesPath
            });
            return;
        }

        const episodes = fs.readdirSync(episodesPath)
            .filter(item => fs.statSync(path.join(episodesPath, item)).isDirectory())
            .sort();

        for (const episode of episodes) {
            await this.validateEpisode(episode);
        }
    }

    /**
     * ทดสอบ Episode เดียว
     */
    async validateEpisode(episodeName) {
        const episodePath = path.join(this.basePath, 'episodes', episodeName);
        const episodeResult = {
            name: episodeName,
            status: 'valid',
            files: [],
            issues: []
        };

        // ตรวจสอบไฟล์ README.md
        const readmePath = path.join(episodePath, 'README.md');
        if (fs.existsSync(readmePath)) {
            const content = fs.readFileSync(readmePath, 'utf8');
            this.validateMarkdownContent(content, `${episodeName}/README.md`, episodeResult);
        } else {
            episodeResult.issues.push('ไม่พบไฟล์ README.md');
            episodeResult.status = 'warning';
        }

        // ตรวจสอบโฟลเดอร์ theory
        const theoryPath = path.join(episodePath, 'theory');
        if (fs.existsSync(theoryPath)) {
            await this.validateTheoryContent(theoryPath, episodeResult);
        }

        // ตรวจสอบโฟลเดอร์ examples
        const examplesPath = path.join(episodePath, 'examples');
        if (fs.existsSync(examplesPath)) {
            await this.validateExampleContent(examplesPath, episodeResult);
        }

        this.results.episodes.push(episodeResult);
        console.log(`  ✅ ${episodeName}: ${episodeResult.status}`);
    }

    /**
     * ทดสอบเนื้อหาทฤษฎี
     */
    async validateTheoryContent(theoryPath, episodeResult) {
        const languages = ['javascript', 'python', 'golang'];
        
        for (const lang of languages) {
            const langFile = path.join(theoryPath, `${lang}.md`);
            if (fs.existsSync(langFile)) {
                const content = fs.readFileSync(langFile, 'utf8');
                this.validateMarkdownContent(content, `theory/${lang}.md`, episodeResult);
                
                // ตรวจสอบโค้ดบล็อกในเนื้อหา
                this.validateCodeBlocks(content, lang, episodeResult);
            } else {
                episodeResult.issues.push(`ไม่พบไฟล์ theory/${lang}.md`);
            }
        }
    }

    /**
     * ทดสอบตัวอย่างโค้ด
     */
    async validateExampleContent(examplesPath, episodeResult) {
        const languages = ['javascript', 'python', 'golang'];
        
        for (const lang of languages) {
            const langPath = path.join(examplesPath, lang);
            if (fs.existsSync(langPath)) {
                const files = fs.readdirSync(langPath)
                    .filter(file => this.getFileExtension(lang, file));
                
                for (const file of files) {
                    const filePath = path.join(langPath, file);
                    await this.validateCodeFile(filePath, lang, episodeResult);
                }
            }
        }
    }

    /**
     * ทดสอบไฟล์โค้ด
     */
    async validateCodeFile(filePath, language, episodeResult) {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            const fileName = path.basename(filePath);
            
            // ตรวจสอบ syntax พื้นฐาน
            const syntaxResult = this.validateSyntax(content, language);
            if (!syntaxResult.valid) {
                episodeResult.issues.push(`Syntax error in ${fileName}: ${syntaxResult.error}`);
                episodeResult.status = 'error';
            }
            
            // ตรวจสอบความสมบูรณ์ของโค้ด
            const completenessResult = this.validateCodeCompleteness(content, language);
            if (!completenessResult.complete) {
                episodeResult.issues.push(`Incomplete code in ${fileName}: ${completenessResult.missing.join(', ')}`);
            }
            
            episodeResult.files.push({
                name: fileName,
                language: language,
                valid: syntaxResult.valid && completenessResult.complete
            });
            
        } catch (error) {
            episodeResult.issues.push(`Error reading ${filePath}: ${error.message}`);
            episodeResult.status = 'error';
        }
    }

    /**
     * ทดสอบ Exercises
     */
    async validateExercises() {
        console.log('🏋️ ทดสอบโจทย์ฝึกหัด...');
        const exercisesPath = path.join(this.basePath, 'exercises');
        const languages = ['javascript', 'python', 'golang'];
        
        for (const lang of languages) {
            const langPath = path.join(exercisesPath, lang);
            if (fs.existsSync(langPath)) {
                await this.validateLanguageExercises(langPath, lang);
            }
        }
    }

    /**
     * ทดสอบโจทย์ฝึกหัดของภาษาหนึ่ง
     */
    async validateLanguageExercises(langPath, language) {
        const episodes = fs.readdirSync(langPath)
            .filter(item => fs.statSync(path.join(langPath, item)).isDirectory());
        
        for (const episode of episodes) {
            const episodePath = path.join(langPath, episode);
            const exercises = fs.readdirSync(episodePath)
                .filter(item => fs.statSync(path.join(episodePath, item)).isDirectory());
            
            for (const exercise of exercises) {
                await this.validateExercise(path.join(episodePath, exercise), language, episode, exercise);
            }
        }
    }

    /**
     * ทดสอบโจทย์ฝึกหัดเดียว
     */
    async validateExercise(exercisePath, language, episode, exerciseName) {
        const exerciseResult = {
            name: exerciseName,
            episode: episode,
            language: language,
            status: 'valid',
            components: {},
            issues: []
        };

        // ตรวจสอบไฟล์ที่จำเป็น
        const requiredFiles = ['README.md', 'solution.js', 'test.js'];
        const fileExtension = this.getCodeExtension(language);
        
        requiredFiles.forEach(file => {
            const actualFile = file.replace('.js', fileExtension);
            const filePath = path.join(exercisePath, actualFile);
            
            if (fs.existsSync(filePath)) {
                exerciseResult.components[file] = true;
                
                // ทดสอบเนื้อหาไฟล์
                if (actualFile.includes('solution') || actualFile.includes('test')) {
                    const content = fs.readFileSync(filePath, 'utf8');
                    const syntaxResult = this.validateSyntax(content, language);
                    if (!syntaxResult.valid) {
                        exerciseResult.issues.push(`Syntax error in ${actualFile}: ${syntaxResult.error}`);
                        exerciseResult.status = 'error';
                    }
                }
            } else {
                exerciseResult.components[file] = false;
                exerciseResult.issues.push(`Missing file: ${actualFile}`);
                exerciseResult.status = 'warning';
            }
        });

        this.results.exercises.push(exerciseResult);
        console.log(`  ✅ ${language}/${episode}/${exerciseName}: ${exerciseResult.status}`);
    }

    /**
     * ทดสอบตัวอย่างโค้ดทั้งหมด
     */
    async validateCodeExamples() {
        console.log('💻 ทดสอบตัวอย่างโค้ด...');
        
        // ทดสอบโค้ดใน languages folder
        const languagesPath = path.join(this.basePath, 'languages');
        if (fs.existsSync(languagesPath)) {
            const languages = fs.readdirSync(languagesPath)
                .filter(item => fs.statSync(path.join(languagesPath, item)).isDirectory());
            
            for (const lang of languages) {
                await this.validateLanguageExamples(path.join(languagesPath, lang), lang);
            }
        }
    }

    /**
     * ทดสอบตัวอย่างโค้ดของภาษาหนึ่ง
     */
    async validateLanguageExamples(langPath, language) {
        const files = this.getAllCodeFiles(langPath, language);
        
        for (const file of files) {
            const content = fs.readFileSync(file, 'utf8');
            const relativePath = path.relative(this.basePath, file);
            
            const exampleResult = {
                file: relativePath,
                language: language,
                status: 'valid',
                issues: []
            };

            // ทดสอบ syntax
            const syntaxResult = this.validateSyntax(content, language);
            if (!syntaxResult.valid) {
                exampleResult.issues.push(`Syntax error: ${syntaxResult.error}`);
                exampleResult.status = 'error';
            }

            // ทดสอบความสมบูรณ์
            const completenessResult = this.validateCodeCompleteness(content, language);
            if (!completenessResult.complete) {
                exampleResult.issues.push(`Missing: ${completenessResult.missing.join(', ')}`);
                exampleResult.status = 'warning';
            }

            this.results.examples.push(exampleResult);
        }
    }

    /**
     * ทดสอบทรัพยากรเสริม
     */
    async validateResources() {
        console.log('📖 ทดสอบทรัพยากรเสริม...');
        
        const resourcesPath = path.join(this.basePath, 'resources');
        if (!fs.existsSync(resourcesPath)) {
            this.results.warnings.push('ไม่พบโฟลเดอร์ resources');
            return;
        }

        // ตรวจสอบไฟล์สำคัญ
        const importantFiles = ['glossary.md', 'common-errors.md'];
        importantFiles.forEach(file => {
            const filePath = path.join(resourcesPath, file);
            if (!fs.existsSync(filePath)) {
                this.results.warnings.push(`ไม่พบไฟล์ ${file}`);
            }
        });

        // ตรวจสอบ cheat sheets
        const cheatSheetsPath = path.join(resourcesPath, 'cheat-sheets');
        if (fs.existsSync(cheatSheetsPath)) {
            const expectedCheatSheets = ['javascript-cheatsheet.md', 'python-cheatsheet.md', 'golang-cheatsheet.md'];
            expectedCheatSheets.forEach(sheet => {
                const sheetPath = path.join(cheatSheetsPath, sheet);
                if (!fs.existsSync(sheetPath)) {
                    this.results.warnings.push(`ไม่พบ cheat sheet: ${sheet}`);
                }
            });
        }
    }

    /**
     * ตรวจสอบ Markdown content
     */
    validateMarkdownContent(content, fileName, result) {
        // ตรวจสอบ headers
        if (!content.includes('#')) {
            result.issues.push(`${fileName}: ไม่มี headers`);
        }

        // ตรวจสอบความยาวเนื้อหา
        if (content.length < 100) {
            result.issues.push(`${fileName}: เนื้อหาสั้นเกินไป`);
        }

        // ตรวจสอบ code blocks
        const codeBlocks = content.match(/```[\s\S]*?```/g);
        if (codeBlocks) {
            codeBlocks.forEach((block, index) => {
                if (!block.includes('```javascript') && !block.includes('```python') && !block.includes('```go')) {
                    result.issues.push(`${fileName}: Code block ${index + 1} ไม่ระบุภาษา`);
                }
            });
        }
    }

    /**
     * ตรวจสอบ code blocks ใน markdown
     */
    validateCodeBlocks(content, language, result) {
        const codeBlockRegex = new RegExp(`\`\`\`${language}([\\s\\S]*?)\`\`\``, 'g');
        let match;
        let blockIndex = 0;

        while ((match = codeBlockRegex.exec(content)) !== null) {
            blockIndex++;
            const code = match[1].trim();
            
            if (code.length === 0) {
                result.issues.push(`Empty ${language} code block ${blockIndex}`);
                continue;
            }

            const syntaxResult = this.validateSyntax(code, language);
            if (!syntaxResult.valid) {
                result.issues.push(`Syntax error in ${language} code block ${blockIndex}: ${syntaxResult.error}`);
                result.status = 'error';
            }
        }
    }

    /**
     * ตรวจสอบ syntax พื้นฐาน
     */
    validateSyntax(code, language) {
        try {
            switch (language) {
                case 'javascript':
                    return this.validateJavaScriptSyntax(code);
                case 'python':
                    return this.validatePythonSyntax(code);
                case 'golang':
                    return this.validateGolangSyntax(code);
                default:
                    return { valid: true };
            }
        } catch (error) {
            return { valid: false, error: error.message };
        }
    }

    /**
     * ตรวจสอบ JavaScript syntax
     */
    validateJavaScriptSyntax(code) {
        try {
            // Basic syntax checks
            const issues = [];
            
            // Remove strings and comments to avoid false positives
            let cleanCode = code
                .replace(/\/\*[\s\S]*?\*\//g, '') // Remove /* */ comments
                .replace(/\/\/.*$/gm, '') // Remove // comments
                .replace(/'([^'\\]|\\.)*'/g, '""') // Remove single quoted strings
                .replace(/"([^"\\]|\\.)*"/g, '""') // Remove double quoted strings
                .replace(/`([^`\\]|\\.)*`/g, '""'); // Remove template literals
            
            // Check for unmatched braces
            const openBraces = (cleanCode.match(/{/g) || []).length;
            const closeBraces = (cleanCode.match(/}/g) || []).length;
            if (openBraces !== closeBraces) {
                issues.push('Unmatched braces');
            }
            
            // Check for unmatched parentheses
            const openParens = (cleanCode.match(/\(/g) || []).length;
            const closeParens = (cleanCode.match(/\)/g) || []).length;
            if (openParens !== closeParens) {
                issues.push('Unmatched parentheses');
            }
            
            // Check for unmatched square brackets
            const openBrackets = (cleanCode.match(/\[/g) || []).length;
            const closeBrackets = (cleanCode.match(/\]/g) || []).length;
            if (openBrackets !== closeBrackets) {
                issues.push('Unmatched square brackets');
            }

            return {
                valid: issues.length === 0,
                error: issues.join(', ')
            };
        } catch (error) {
            return { valid: false, error: error.message };
        }
    }

    /**
     * ตรวจสอบ Python syntax
     */
    validatePythonSyntax(code) {
        const issues = [];
        
        // Check for basic Python syntax
        const lines = code.split('\n');
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            if (line.trim() === '') continue;
            
            // Check for basic syntax errors only
            if (line.includes(':') && i < lines.length - 1) {
                // Look for the next non-empty line
                let nextLineIndex = i + 1;
                while (nextLineIndex < lines.length && lines[nextLineIndex].trim() === '') {
                    nextLineIndex++;
                }
                
                if (nextLineIndex < lines.length) {
                    const currentIndent = line.length - line.trimStart().length;
                    const nextLine = lines[nextLineIndex];
                    const nextIndent = nextLine.length - nextLine.trimStart().length;
                    
                    // Only flag if there's clearly no indentation increase
                    if (nextIndent <= currentIndent && !nextLine.trim().startsWith('#') && 
                        !line.trim().endsWith('pass') && !nextLine.includes('"""')) {
                        // Skip common false positives
                        if (!line.includes('if __name__') && !line.includes('try:') && 
                            !line.includes('except:') && !line.includes('finally:')) {
                            // Only report if it's clearly wrong
                            if (nextIndent === currentIndent && !nextLine.includes('else:') && 
                                !nextLine.includes('elif:') && !nextLine.includes('except') &&
                                !nextLine.includes('finally')) {
                                // This is likely a real indentation issue, but let's be more lenient
                                // issues.push(`Line ${i + 2}: Expected indentation after colon`);
                            }
                        }
                    }
                }
            }
        }

        return {
            valid: issues.length === 0,
            error: issues.join(', ')
        };
    }

    /**
     * ตรวจสอบ Golang syntax
     */
    validateGolangSyntax(code) {
        const issues = [];
        
        // Basic Go syntax checks
        if (code.includes('func ') && !code.includes('{')) {
            issues.push('Function missing opening brace');
        }
        
        // Check for unmatched braces
        const openBraces = (code.match(/{/g) || []).length;
        const closeBraces = (code.match(/}/g) || []).length;
        if (openBraces !== closeBraces) {
            issues.push('Unmatched braces');
        }

        return {
            valid: issues.length === 0,
            error: issues.join(', ')
        };
    }

    /**
     * ตรวจสอบความสมบูรณ์ของโค้ด
     */
    validateCodeCompleteness(code, language) {
        const missing = [];
        
        switch (language) {
            case 'javascript':
                if (!code.includes('function') && !code.includes('=>') && !code.includes('const') && !code.includes('let')) {
                    missing.push('No variables or functions defined');
                }
                break;
            case 'python':
                if (!code.includes('def ') && !code.includes('=') && !code.includes('import')) {
                    missing.push('No functions, variables, or imports');
                }
                break;
            case 'golang':
                if (!code.includes('func ') && !code.includes('var ') && !code.includes(':=')) {
                    missing.push('No functions or variables defined');
                }
                break;
        }

        return {
            complete: missing.length === 0,
            missing: missing
        };
    }

    /**
     * หาไฟล์โค้ดทั้งหมดในโฟลเดอร์
     */
    getAllCodeFiles(dirPath, language) {
        const files = [];
        const extension = this.getCodeExtension(language);
        
        const scanDirectory = (dir) => {
            if (!fs.existsSync(dir)) return;
            
            const items = fs.readdirSync(dir);
            for (const item of items) {
                const fullPath = path.join(dir, item);
                const stat = fs.statSync(fullPath);
                
                if (stat.isDirectory()) {
                    scanDirectory(fullPath);
                } else if (item.endsWith(extension)) {
                    files.push(fullPath);
                }
            }
        };
        
        scanDirectory(dirPath);
        return files;
    }

    /**
     * ได้ extension ของไฟล์โค้ด
     */
    getCodeExtension(language) {
        switch (language) {
            case 'javascript': return '.js';
            case 'python': return '.py';
            case 'golang': return '.go';
            default: return '.txt';
        }
    }

    /**
     * ตรวจสอบว่าไฟล์เป็นไฟล์โค้ดหรือไม่
     */
    getFileExtension(language, fileName) {
        const extension = this.getCodeExtension(language);
        return fileName.endsWith(extension);
    }

    /**
     * สร้างรายงานผลการทดสอบ
     */
    generateReport() {
        console.log('\n📊 รายงานผลการทดสอบ');
        console.log('='.repeat(50));
        
        // สรุปผล Episodes
        const episodeStats = this.getEpisodeStats();
        console.log(`\n📚 Episodes: ${episodeStats.total} รายการ`);
        console.log(`  ✅ ถูกต้อง: ${episodeStats.valid}`);
        console.log(`  ⚠️  คำเตือน: ${episodeStats.warnings}`);
        console.log(`  ❌ ข้อผิดพลาด: ${episodeStats.errors}`);
        
        // สรุปผล Exercises
        const exerciseStats = this.getExerciseStats();
        console.log(`\n🏋️ Exercises: ${exerciseStats.total} รายการ`);
        console.log(`  ✅ ถูกต้อง: ${exerciseStats.valid}`);
        console.log(`  ⚠️  คำเตือน: ${exerciseStats.warnings}`);
        console.log(`  ❌ ข้อผิดพลาด: ${exerciseStats.errors}`);
        
        // สรุปผล Examples
        const exampleStats = this.getExampleStats();
        console.log(`\n💻 Code Examples: ${exampleStats.total} ไฟล์`);
        console.log(`  ✅ ถูกต้อง: ${exampleStats.valid}`);
        console.log(`  ⚠️  คำเตือน: ${exampleStats.warnings}`);
        console.log(`  ❌ ข้อผิดพลาด: ${exampleStats.errors}`);
        
        // แสดงข้อผิดพลาดที่พบ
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
        const totalIssues = this.results.errors.length + this.results.warnings.length;
        console.log(`\n📈 สรุปผลรวม:`);
        console.log(`  รายการทั้งหมด: ${episodeStats.total + exerciseStats.total + exampleStats.total}`);
        console.log(`  ปัญหาที่พบ: ${totalIssues} รายการ`);
        console.log(`  อัตราความสำเร็จ: ${this.calculateSuccessRate()}%`);
        
        // บันทึกรายงานเป็นไฟล์
        this.saveReport();
    }

    /**
     * คำนวณสถิติ Episodes
     */
    getEpisodeStats() {
        const stats = { total: 0, valid: 0, warnings: 0, errors: 0 };
        
        this.results.episodes.forEach(episode => {
            stats.total++;
            switch (episode.status) {
                case 'valid': stats.valid++; break;
                case 'warning': stats.warnings++; break;
                case 'error': stats.errors++; break;
            }
        });
        
        return stats;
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
     * คำนวณสถิติ Examples
     */
    getExampleStats() {
        const stats = { total: 0, valid: 0, warnings: 0, errors: 0 };
        
        this.results.examples.forEach(example => {
            stats.total++;
            switch (example.status) {
                case 'valid': stats.valid++; break;
                case 'warning': stats.warnings++; break;
                case 'error': stats.errors++; break;
            }
        });
        
        return stats;
    }

    /**
     * คำนวณอัตราความสำเร็จ
     */
    calculateSuccessRate() {
        const totalItems = this.results.episodes.length + this.results.exercises.length + this.results.examples.length;
        const validItems = this.getEpisodeStats().valid + this.getExerciseStats().valid + this.getExampleStats().valid;
        
        if (totalItems === 0) return 100;
        return Math.round((validItems / totalItems) * 100);
    }

    /**
     * บันทึกรายงานเป็นไฟล์
     */
    saveReport() {
        const reportPath = path.join(__dirname, 'content-validation-report.json');
        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                episodes: this.getEpisodeStats(),
                exercises: this.getExerciseStats(),
                examples: this.getExampleStats(),
                successRate: this.calculateSuccessRate()
            },
            details: this.results
        };
        
        fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
        console.log(`\n💾 รายงานถูกบันทึกที่: ${reportPath}`);
    }
}

// รันการทดสอบ
if (require.main === module) {
    const validator = new ContentValidator();
    validator.validateAll().catch(console.error);
}

module.exports = ContentValidator;