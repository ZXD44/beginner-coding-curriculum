// Episode 10: File Operations - JavaScript Examples
// ตัวอย่างที่ 3: Interactive File Manager

import { promises as fs } from 'fs';
import readline from 'readline';
import path from 'path';

// สร้าง readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ฟังก์ชันสำหรับถามคำถาม
function askQuestion(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer.trim());
        });
    });
}

// ฟังก์ชันแสดงเมนูหลัก
function showMainMenu() {
    console.log('\n' + '='.repeat(40));
    console.log('📁 Interactive File Manager');
    console.log('='.repeat(40));
    console.log('1. 📄 แสดงรายการไฟล์');
    console.log('2. 📖 อ่านไฟล์');
    console.log('3. ✏️  เขียนไฟล์ใหม่');
    console.log('4. ➕ เพิ่มข้อมูลในไฟล์');
    console.log('5. 📊 ดูข้อมูลไฟล์');
    console.log('6. 🗑️  ลบไฟล์');
    console.log('7. 📁 สร้างโฟลเดอร์');
    console.log('8. 🔍 ค้นหาไฟล์');
    console.log('9. 💾 สำรองไฟล์');
    console.log('0. 🚪 ออกจากโปรแกรม');
    console.log('='.repeat(40));
}

// ฟังก์ชันแสดงรายการไฟล์
async function listFiles() {
    console.log('\n📁 รายการไฟล์และโฟลเดอร์:');
    console.log('-'.repeat(30));
    
    try {
        const items = await fs.readdir('.', { withFileTypes: true });
        
        if (items.length === 0) {
            console.log('ไม่มีไฟล์ในโฟลเดอร์นี้');
            return;
        }
        
        // แยกโฟลเดอร์และไฟล์
        const folders = items.filter(item => item.isDirectory());
        const files = items.filter(item => item.isFile());
        
        // แสดงโฟลเดอร์ก่อน
        if (folders.length > 0) {
            console.log('📁 โฟลเดอร์:');
            folders.forEach(folder => {
                console.log(`   📁 ${folder.name}/`);
            });
        }
        
        // แสดงไฟล์
        if (files.length > 0) {
            console.log('📄 ไฟล์:');
            for (const file of files) {
                try {
                    const stats = await fs.stat(file.name);
                    const size = formatFileSize(stats.size);
                    const modified = stats.mtime.toLocaleDateString('th-TH');
                    console.log(`   📄 ${file.name} (${size}, แก้ไข: ${modified})`);
                } catch (error) {
                    console.log(`   📄 ${file.name} (ไม่สามารถดูข้อมูลได้)`);
                }
            }
        }
        
        console.log(`\nรวม: ${folders.length} โฟลเดอร์, ${files.length} ไฟล์`);
        
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

// ฟังก์ชันอ่านไฟล์
async function readFile() {
    const filename = await askQuestion('ชื่อไฟล์ที่ต้องการอ่าน: ');
    
    if (!filename) {
        console.log('กรุณาระบุชื่อไฟล์');
        return;
    }
    
    try {
        const content = await fs.readFile(filename, 'utf8');
        
        console.log(`\n📖 เนื้อหาไฟล์ "${filename}":`);
        console.log('-'.repeat(40));
        console.log(content);
        console.log('-'.repeat(40));
        
        // แสดงสถิติ
        const lines = content.split('\n').length;
        const words = content.split(/\s+/).filter(word => word.length > 0).length;
        const chars = content.length;
        
        console.log(`📊 สถิติ: ${lines} บรรทัด, ${words} คำ, ${chars} ตัวอักษร`);
        
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log(`❌ ไฟล์ "${filename}" ไม่พบ`);
        } else if (error.code === 'EISDIR') {
            console.log(`❌ "${filename}" เป็นโฟลเดอร์ ไม่ใช่ไฟล์`);
        } else {
            console.error('เกิดข้อผิดพลาด:', error.message);
        }
    }
}

// ฟังก์ชันเขียนไฟล์ใหม่
async function writeNewFile() {
    const filename = await askQuestion('ชื่อไฟล์ใหม่: ');
    
    if (!filename) {
        console.log('กรุณาระบุชื่อไฟล์');
        return;
    }
    
    console.log('พิมพ์เนื้อหา (พิมพ์ "END" ในบรรทัดใหม่เพื่อจบ):');
    
    let content = '';
    let line;
    
    while (true) {
        line = await askQuestion('> ');
        if (line === 'END') {
            break;
        }
        content += line + '\n';
    }
    
    try {
        await fs.writeFile(filename, content, 'utf8');
        console.log(`✅ เขียนไฟล์ "${filename}" สำเร็จ!`);
        console.log(`📊 ขนาด: ${content.length} ตัวอักษร`);
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

// ฟังก์ชันเพิ่มข้อมูลในไฟล์
async function appendToFile() {
    const filename = await askQuestion('ชื่อไฟล์ที่ต้องการเพิ่มข้อมูล: ');
    
    if (!filename) {
        console.log('กรุณาระบุชื่อไฟล์');
        return;
    }
    
    // ตรวจสอบว่าไฟล์มีอยู่หรือไม่
    try {
        await fs.access(filename);
    } catch (error) {
        console.log(`⚠️  ไฟล์ "${filename}" ไม่พบ จะสร้างไฟล์ใหม่`);
    }
    
    console.log('พิมพ์ข้อมูลที่ต้องการเพิ่ม (พิมพ์ "END" ในบรรทัดใหม่เพื่อจบ):');
    
    let content = '';
    let line;
    
    while (true) {
        line = await askQuestion('> ');
        if (line === 'END') {
            break;
        }
        content += line + '\n';
    }
    
    try {
        await fs.appendFile(filename, content, 'utf8');
        console.log(`✅ เพิ่มข้อมูลในไฟล์ "${filename}" สำเร็จ!`);
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

// ฟังก์ชันดูข้อมูลไฟล์
async function showFileInfo() {
    const filename = await askQuestion('ชื่อไฟล์ที่ต้องการดูข้อมูล: ');
    
    if (!filename) {
        console.log('กรุณาระบุชื่อไฟล์');
        return;
    }
    
    try {
        const stats = await fs.stat(filename);
        
        console.log(`\n📊 ข้อมูลไฟล์ "${filename}":`);
        console.log('-'.repeat(30));
        console.log(`ประเภท: ${stats.isFile() ? '📄 ไฟล์' : '📁 โฟลเดอร์'}`);
        console.log(`ขนาด: ${formatFileSize(stats.size)}`);
        console.log(`สร้างเมื่อ: ${stats.birthtime.toLocaleString('th-TH')}`);
        console.log(`แก้ไขล่าสุด: ${stats.mtime.toLocaleString('th-TH')}`);
        console.log(`เข้าถึงล่าสุด: ${stats.atime.toLocaleString('th-TH')}`);
        
        if (stats.isFile()) {
            // ดูข้อมูลเพิ่มเติมสำหรับไฟล์
            const ext = path.extname(filename).toLowerCase();
            console.log(`นามสกุล: ${ext || 'ไม่มี'}`);
            
            // ถ้าเป็นไฟล์ text ให้นับบรรทัด
            if (['.txt', '.md', '.js', '.json', '.html', '.css'].includes(ext)) {
                try {
                    const content = await fs.readFile(filename, 'utf8');
                    const lines = content.split('\n').length;
                    const words = content.split(/\s+/).filter(word => word.length > 0).length;
                    console.log(`จำนวนบรรทัด: ${lines}`);
                    console.log(`จำนวนคำ: ${words}`);
                } catch (error) {
                    console.log('ไม่สามารถอ่านเนื้อหาได้');
                }
            }
        }
        
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log(`❌ ไฟล์ "${filename}" ไม่พบ`);
        } else {
            console.error('เกิดข้อผิดพลาด:', error.message);
        }
    }
}

// ฟังก์ชันลบไฟล์
async function deleteFile() {
    const filename = await askQuestion('ชื่อไฟล์ที่ต้องการลบ: ');
    
    if (!filename) {
        console.log('กรุณาระบุชื่อไฟล์');
        return;
    }
    
    try {
        // ตรวจสอบว่าไฟล์มีอยู่หรือไม่
        const stats = await fs.stat(filename);
        
        const confirm = await askQuestion(`⚠️  คุณแน่ใจหรือไม่ที่จะลบ "${filename}"? (y/N): `);
        
        if (confirm.toLowerCase() === 'y' || confirm.toLowerCase() === 'yes') {
            if (stats.isDirectory()) {
                await fs.rmdir(filename, { recursive: true });
                console.log(`✅ ลบโฟลเดอร์ "${filename}" สำเร็จ!`);
            } else {
                await fs.unlink(filename);
                console.log(`✅ ลบไฟล์ "${filename}" สำเร็จ!`);
            }
        } else {
            console.log('ยกเลิกการลบ');
        }
        
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log(`❌ ไฟล์ "${filename}" ไม่พบ`);
        } else {
            console.error('เกิดข้อผิดพลาด:', error.message);
        }
    }
}

// ฟังก์ชันสร้างโฟลเดอร์
async function createFolder() {
    const foldername = await askQuestion('ชื่อโฟลเดอร์ใหม่: ');
    
    if (!foldername) {
        console.log('กรุณาระบุชื่อโฟลเดอร์');
        return;
    }
    
    try {
        await fs.mkdir(foldername, { recursive: true });
        console.log(`✅ สร้างโฟลเดอร์ "${foldername}" สำเร็จ!`);
    } catch (error) {
        if (error.code === 'EEXIST') {
            console.log(`⚠️  โฟลเดอร์ "${foldername}" มีอยู่แล้ว`);
        } else {
            console.error('เกิดข้อผิดพลาด:', error.message);
        }
    }
}

// ฟังก์ชันค้นหาไฟล์
async function searchFiles() {
    const pattern = await askQuestion('รูปแบบการค้นหา (เช่น *.txt, test*, *data*): ');
    
    if (!pattern) {
        console.log('กรุณาระบุรูปแบบการค้นหา');
        return;
    }
    
    try {
        const items = await fs.readdir('.', { withFileTypes: true });
        const regex = new RegExp(pattern.replace(/\*/g, '.*'), 'i');
        
        const matches = items.filter(item => regex.test(item.name));
        
        if (matches.length === 0) {
            console.log(`❌ ไม่พบไฟล์ที่ตรงกับ "${pattern}"`);
            return;
        }
        
        console.log(`\n🔍 พบ ${matches.length} รายการที่ตรงกับ "${pattern}":`);
        console.log('-'.repeat(40));
        
        for (const item of matches) {
            const icon = item.isDirectory() ? '📁' : '📄';
            console.log(`${icon} ${item.name}`);
        }
        
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

// ฟังก์ชันสำรองไฟล์
async function backupFile() {
    const filename = await askQuestion('ชื่อไฟล์ที่ต้องการสำรอง: ');
    
    if (!filename) {
        console.log('กรุณาระบุชื่อไฟล์');
        return;
    }
    
    try {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupName = `${filename}.backup.${timestamp}`;
        
        const content = await fs.readFile(filename);
        await fs.writeFile(backupName, content);
        
        console.log(`✅ สำรองไฟล์เป็น "${backupName}" สำเร็จ!`);
        
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log(`❌ ไฟล์ "${filename}" ไม่พบ`);
        } else {
            console.error('เกิดข้อผิดพลาด:', error.message);
        }
    }
}

// ฟังก์ชันช่วยในการแปลงขนาดไฟล์
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ฟังก์ชันหลัก
async function main() {
    console.log('🚀 ยินดีต้อนรับสู่ Interactive File Manager!');
    
    while (true) {
        showMainMenu();
        
        const choice = await askQuestion('เลือกตัวเลือก (0-9): ');
        
        switch (choice) {
            case '1':
                await listFiles();
                break;
            case '2':
                await readFile();
                break;
            case '3':
                await writeNewFile();
                break;
            case '4':
                await appendToFile();
                break;
            case '5':
                await showFileInfo();
                break;
            case '6':
                await deleteFile();
                break;
            case '7':
                await createFolder();
                break;
            case '8':
                await searchFiles();
                break;
            case '9':
                await backupFile();
                break;
            case '0':
                console.log('👋 ขอบคุณที่ใช้งาน File Manager!');
                rl.close();
                return;
            default:
                console.log('❌ ตัวเลือกไม่ถูกต้อง กรุณาเลือกใหม่');
        }
        
        // รอให้ผู้ใช้กด Enter ก่อนแสดงเมนูใหม่
        await askQuestion('\nกด Enter เพื่อดำเนินการต่อ...');
    }
}

// รันโปรแกรม
main().catch(console.error);