/**
 * Fix Code Blocks - แก้ไข code blocks ที่ไม่ระบุภาษา
 * สคริปต์นี้จะหา code blocks ที่ไม่ระบุภาษาและเพิ่มภาษาให้
 */

const fs = require('fs');
const path = require('path');

class CodeBlockFixer {
    constructor() {
        this.basePath = path.join(__dirname, '..');
        this.fixedCount = 0;
        this.errors = [];
    }

    /**
     * แก้ไข code blocks ทั้งหมด
     */
    async fixAll() {
        console.log('🔧 เริ่มแก้ไข code blocks...\n');
        
        try {
            await this.fixEpisodeFiles();
            await this.fixResourceFiles();
            
            this.generateReport();
        } catch (error) {
            console.error('❌ เกิดข้อผิดพลาด:', error.message);
            this.errors.push(error.message);
        }
    }

    /**
     * แก้ไขไฟล์ใน episodes
     */
    async fixEpisodeFiles() {
        console.log('📚 แก้ไข Episodes...');
        const episodesPath = path.join(this.basePath, 'episodes');
        
        if (!fs.existsSync(episodesPath)) return;

        const episodes = fs.readdirSync(episodesPath)
            .filter(item => fs.statSync(path.join(episodesPath, item)).isDirectory())
            .sort();

        for (const episode of episodes) {
            await this.fixEpisodeFolder(episode);
        }
    }

    /**
     * แก้ไขโฟลเดอร์ episode เดียว
     */
    async fixEpisodeFolder(episodeName) {
        const episodePath = path.join(this.basePath, 'episodes', episodeName);
        
        // แก้ไข README.md
        const readmePath = path.join(episodePath, 'README.md');
        if (fs.existsSync(readmePath)) {
            await this.fixMarkdownFile(readmePath);
        }

        // แก้ไขไฟล์ใน theory
        const theoryPath = path.join(episodePath, 'theory');
        if (fs.existsSync(theoryPath)) {
            const theoryFiles = fs.readdirSync(theoryPath)
                .filter(file => file.endsWith('.md'));
            
            for (const file of theoryFiles) {
                await this.fixMarkdownFile(path.join(theoryPath, file));
            }
        }
    }

    /**
     * แก้ไขไฟล์ resources
     */
    async fixResourceFiles() {
        console.log('📖 แก้ไข Resources...');
        const resourcesPath = path.join(this.basePath, 'resources');
        
        if (!fs.existsSync(resourcesPath)) return;

        // แก้ไขไฟล์ markdown ใน resources
        const markdownFiles = this.getAllMarkdownFiles(resourcesPath);
        
        for (const file of markdownFiles) {
            await this.fixMarkdownFile(file);
        }
    }

    /**
     * แก้ไขไฟล์ markdown เดียว
     */
    async fixMarkdownFile(filePath) {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            const fixedContent = this.fixCodeBlocksInContent(content, filePath);
            
            if (fixedContent !== content) {
                fs.writeFileSync(filePath, fixedContent);
                console.log(`  ✅ แก้ไข: ${path.relative(this.basePath, filePath)}`);
                this.fixedCount++;
            }
            
        } catch (error) {
            console.error(`  ❌ Error fixing ${filePath}:`, error.message);
            this.errors.push(`Error fixing ${filePath}: ${error.message}`);
        }
    }

    /**
     * แก้ไข code blocks ในเนื้อหา
     */
    fixCodeBlocksInContent(content, filePath) {
        const fileName = path.basename(filePath);
        let fixedContent = content;
        
        // หาภาษาจากชื่อไฟล์
        const defaultLanguage = this.getLanguageFromFileName(fileName);
        
        // แก้ไข code blocks ที่ไม่ระบุภาษา
        fixedContent = fixedContent.replace(/```\s*\n/g, (match) => {
            return `\`\`\`${defaultLanguage}\n`;
        });

        // แก้ไข code blocks ที่มีเฉพาะ whitespace
        fixedContent = fixedContent.replace(/```\s+([^`\n]*)\n/g, (match, lang) => {
            if (lang.trim() === '') {
                return `\`\`\`${defaultLanguage}\n`;
            }
            return match;
        });

        // แก้ไข code blocks ที่ปิดไม่ถูกต้อง
        fixedContent = this.fixMismatchedCodeBlocks(fixedContent, defaultLanguage);

        return fixedContent;
    }

    /**
     * แก้ไข code blocks ที่ไม่ match กัน
     */
    fixMismatchedCodeBlocks(content, defaultLanguage) {
        const lines = content.split('\n');
        const fixedLines = [];
        let inCodeBlock = false;
        let codeBlockLanguage = '';

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            
            if (line.startsWith('```')) {
                if (!inCodeBlock) {
                    // เริ่ม code block
                    const language = line.substring(3).trim();
                    codeBlockLanguage = language || defaultLanguage;
                    fixedLines.push(`\`\`\`${codeBlockLanguage}`);
                    inCodeBlock = true;
                } else {
                    // จบ code block
                    fixedLines.push('```');
                    inCodeBlock = false;
                    codeBlockLanguage = '';
                }
            } else {
                fixedLines.push(line);
            }
        }

        // ถ้ายังอยู่ใน code block ให้ปิดให้
        if (inCodeBlock) {
            fixedLines.push('```');
        }

        return fixedLines.join('\n');
    }

    /**
     * หาภาษาจากชื่อไฟล์
     */
    getLanguageFromFileName(fileName) {
        if (fileName.includes('javascript') || fileName.includes('js')) {
            return 'javascript';
        } else if (fileName.includes('python') || fileName.includes('py')) {
            return 'python';
        } else if (fileName.includes('golang') || fileName.includes('go')) {
            return 'go';
        } else if (fileName.includes('html')) {
            return 'html';
        } else if (fileName.includes('css')) {
            return 'css';
        } else if (fileName.includes('json')) {
            return 'json';
        } else if (fileName.includes('bash') || fileName.includes('shell')) {
            return 'bash';
        } else {
            // ถ้าไม่รู้ ให้ดูจากเนื้อหา
            return 'text';
        }
    }

    /**
     * หาไฟล์ markdown ทั้งหมด
     */
    getAllMarkdownFiles(dirPath) {
        const files = [];
        
        const scanDirectory = (dir) => {
            if (!fs.existsSync(dir)) return;
            
            const items = fs.readdirSync(dir);
            for (const item of items) {
                const fullPath = path.join(dir, item);
                const stat = fs.statSync(fullPath);
                
                if (stat.isDirectory()) {
                    scanDirectory(fullPath);
                } else if (item.endsWith('.md')) {
                    files.push(fullPath);
                }
            }
        };
        
        scanDirectory(dirPath);
        return files;
    }

    /**
     * สร้างรายงาน
     */
    generateReport() {
        console.log('\n📊 รายงานการแก้ไข Code Blocks');
        console.log('='.repeat(50));
        
        console.log(`✅ แก้ไขไฟล์ทั้งหมด: ${this.fixedCount} ไฟล์`);
        
        if (this.errors.length > 0) {
            console.log(`❌ ข้อผิดพลาด: ${this.errors.length} รายการ`);
            this.errors.forEach((error, index) => {
                console.log(`  ${index + 1}. ${error}`);
            });
        }
        
        if (this.fixedCount > 0) {
            console.log('\n🎉 แก้ไข code blocks เสร็จสิ้น!');
        } else {
            console.log('\n✨ ไม่พบ code blocks ที่ต้องแก้ไข');
        }
    }
}

// รันการแก้ไข
if (require.main === module) {
    const fixer = new CodeBlockFixer();
    fixer.fixAll().catch(console.error);
}

module.exports = CodeBlockFixer;