# Exercise 1: Basic File Operations (JavaScript)

## 📝 คำอธิบายแบบฝึกหัด

ในแบบฝึกหัดนี้ คุณจะได้ฝึกการทำงานกับไฟล์พื้นฐานใน JavaScript โดยใช้ Node.js File System API

## 🎯 วัตถุประสงค์

- เรียนรู้การอ่านและเขียนไฟล์
- ฝึกการจัดการข้อผิดพลาด
- เข้าใจการใช้ async/await กับ file operations
- ฝึกการตรวจสอบและจัดการไฟล์

## 📋 โจทย์

### โจทย์ที่ 1: File Reader
สร้างฟังก์ชัน `readFileContent(filename)` ที่:
- อ่านเนื้อหาจากไฟล์ที่ระบุ
- แสดงจำนวนบรรทัด คำ และตัวอักษร
- จัดการข้อผิดพลาดเมื่อไฟล์ไม่พบ

```javascript
// ตัวอย่างการใช้งาน
await readFileContent('sample.txt');
// Output:
// เนื้อหาไฟล์: [เนื้อหา]
// สถิติ: 10 บรรทัด, 50 คำ, 300 ตัวอักษร
```

### โจทย์ที่ 2: File Writer
สร้างฟังก์ชัน `createDailyLog(message)` ที่:
- สร้างไฟล์ log ประจำวันในรูปแบบ `log_YYYY-MM-DD.txt`
- เพิ่มข้อความพร้อมเวลาปัจจุบัน
- ถ้าไฟล์มีอยู่แล้วให้เพิ่มข้อความต่อท้าย

```javascript
// ตัวอย่างการใช้งาน
await createDailyLog('Application started');
await createDailyLog('User logged in');
// สร้างไฟล์ log_2024-01-21.txt
```

### โจทย์ที่ 3: File Backup
สร้างฟังก์ชัน `backupFile(filename)` ที่:
- สร้างสำเนาไฟล์พร้อม timestamp
- ตรวจสอบว่าไฟล์ต้นฉบับมีอยู่หรือไม่
- คืนค่าชื่อไฟล์สำรองที่สร้างขึ้น

```javascript
// ตัวอย่างการใช้งาน
const backupName = await backupFile('important.txt');
console.log(`สำรองเป็น: ${backupName}`);
// Output: สำรองเป็น: important.txt.backup.20240121_143022
```

### โจทย์ที่ 4: Directory Scanner
สร้างฟังก์ชัน `scanDirectory(path)` ที่:
- แสดงรายการไฟล์และโฟลเดอร์
- แยกแสดงไฟล์และโฟลเดอร์
- แสดงขนาดไฟล์และวันที่แก้ไข
- นับจำนวนไฟล์และโฟลเดอร์

```javascript
// ตัวอย่างการใช้งาน
await scanDirectory('./documents');
// Output:
// 📁 โฟลเดอร์:
//   📁 images/
//   📁 videos/
// 📄 ไฟล์:
//   📄 document.pdf (1.2 MB, 21/01/2024)
//   📄 readme.txt (2.5 KB, 20/01/2024)
// รวม: 2 โฟลเดอร์, 2 ไฟล์
```

### โจทย์ที่ 5: File Organizer
สร้างฟังก์ชัน `organizeFilesByExtension(sourceDir, targetDir)` ที่:
- สแกนไฟล์ในโฟลเดอร์ต้นทาง
- จัดกลุ่มไฟล์ตามนามสกุล
- สร้างโฟลเดอร์ย่อยสำหรับแต่ละประเภท
- คัดลอกไฟล์ไปยังโฟลเดอร์ที่เหมาะสม

```javascript
// ตัวอย่างการใช้งาน
await organizeFilesByExtension('./downloads', './organized');
// สร้างโครงสร้าง:
// organized/
//   ├── images/ (jpg, png, gif)
//   ├── documents/ (pdf, doc, txt)
//   ├── videos/ (mp4, avi)
//   └── others/ (ไฟล์อื่นๆ)
```

## 🔧 เริ่มต้นทำแบบฝึกหัด

### 1. สร้างไฟล์โครงการ

```bash
mkdir file-operations-exercise
cd file-operations-exercise
npm init -y
```

### 2. สร้างไฟล์ตัวอย่าง

สร้างไฟล์ `sample.txt`:
```
นี่คือไฟล์ตัวอย่าง
สำหรับการทดสอบ File Operations
ในภาษา JavaScript

บรรทัดที่ 5
บรรทัดสุดท้าย
```

### 3. สร้างไฟล์ `exercise.js`

```javascript
import { promises as fs } from 'fs';
import path from 'path';

// โจทย์ที่ 1: File Reader
async function readFileContent(filename) {
    // เขียนโค้ดที่นี่
}

// โจทย์ที่ 2: File Writer  
async function createDailyLog(message) {
    // เขียนโค้ดที่นี่
}

// โจทย์ที่ 3: File Backup
async function backupFile(filename) {
    // เขียนโค้ดที่นี่
}

// โจทย์ที่ 4: Directory Scanner
async function scanDirectory(path) {
    // เขียนโค้ดที่นี่
}

// โจทย์ที่ 5: File Organizer
async function organizeFilesByExtension(sourceDir, targetDir) {
    // เขียนโค้ดที่นี่
}

// ฟังก์ชันช่วย
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ทดสอบการทำงาน
async function runTests() {
    console.log('🧪 ทดสอบแบบฝึกหัด File Operations');
    console.log('=====================================');
    
    try {
        // ทดสอบโจทย์ที่ 1
        console.log('\n📖 ทดสอบ readFileContent:');
        await readFileContent('sample.txt');
        
        // ทดสอบโจทย์ที่ 2
        console.log('\n📝 ทดสอบ createDailyLog:');
        await createDailyLog('Application started');
        await createDailyLog('User logged in');
        
        // ทดสอบโจทย์ที่ 3
        console.log('\n💾 ทดสอบ backupFile:');
        const backupName = await backupFile('sample.txt');
        console.log(`สำรองเป็น: ${backupName}`);
        
        // ทดสอบโจทย์ที่ 4
        console.log('\n📁 ทดสอบ scanDirectory:');
        await scanDirectory('.');
        
        // ทดสอบโจทย์ที่ 5
        console.log('\n🗂️  ทดสอบ organizeFilesByExtension:');
        await organizeFilesByExtension('.', './organized');
        
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

// รันการทดสอบ
runTests();
```

## ✅ เฉลย

<details>
<summary>คลิกเพื่อดูเฉลย</summary>

```javascript
import { promises as fs } from 'fs';
import path from 'path';

// โจทย์ที่ 1: File Reader
async function readFileContent(filename) {
    try {
        const content = await fs.readFile(filename, 'utf8');
        
        console.log('เนื้อหาไฟล์:');
        console.log(content);
        
        // คำนวณสถิติ
        const lines = content.split('\n').length;
        const words = content.split(/\s+/).filter(word => word.length > 0).length;
        const chars = content.length;
        
        console.log(`สถิติ: ${lines} บรรทัด, ${words} คำ, ${chars} ตัวอักษร`);
        
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log(`ไฟล์ ${filename} ไม่พบ`);
        } else {
            console.error('เกิดข้อผิดพลาด:', error.message);
        }
    }
}

// โจทย์ที่ 2: File Writer
async function createDailyLog(message) {
    try {
        const today = new Date().toISOString().split('T')[0];
        const filename = `log_${today}.txt`;
        const timestamp = new Date().toLocaleString('th-TH');
        const logEntry = `[${timestamp}] ${message}\n`;
        
        await fs.appendFile(filename, logEntry, 'utf8');
        console.log(`เพิ่ม log ใน ${filename}: ${message}`);
        
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

// โจทย์ที่ 3: File Backup
async function backupFile(filename) {
    try {
        // ตรวจสอบว่าไฟล์มีอยู่หรือไม่
        await fs.access(filename);
        
        const timestamp = new Date().toISOString()
            .replace(/[:.]/g, '-')
            .replace('T', '_')
            .split('.')[0];
        const backupName = `${filename}.backup.${timestamp}`;
        
        const content = await fs.readFile(filename);
        await fs.writeFile(backupName, content);
        
        console.log(`สำรองไฟล์สำเร็จ: ${backupName}`);
        return backupName;
        
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log(`ไฟล์ ${filename} ไม่พบ`);
        } else {
            console.error('เกิดข้อผิดพลาด:', error.message);
        }
        return null;
    }
}

// โจทย์ที่ 4: Directory Scanner
async function scanDirectory(dirPath) {
    try {
        const items = await fs.readdir(dirPath, { withFileTypes: true });
        
        const folders = items.filter(item => item.isDirectory());
        const files = items.filter(item => item.isFile());
        
        console.log('📁 โฟลเดอร์:');
        folders.forEach(folder => {
            console.log(`   📁 ${folder.name}/`);
        });
        
        console.log('📄 ไฟล์:');
        for (const file of files) {
            try {
                const filePath = path.join(dirPath, file.name);
                const stats = await fs.stat(filePath);
                const size = formatFileSize(stats.size);
                const modified = stats.mtime.toLocaleDateString('th-TH');
                console.log(`   📄 ${file.name} (${size}, ${modified})`);
            } catch (error) {
                console.log(`   📄 ${file.name} (ไม่สามารถดูข้อมูลได้)`);
            }
        }
        
        console.log(`รวม: ${folders.length} โฟลเดอร์, ${files.length} ไฟล์`);
        
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

// โจทย์ที่ 5: File Organizer
async function organizeFilesByExtension(sourceDir, targetDir) {
    try {
        // สร้างโฟลเดอร์ปลายทาง
        await fs.mkdir(targetDir, { recursive: true });
        
        const items = await fs.readdir(sourceDir, { withFileTypes: true });
        const files = items.filter(item => item.isFile());
        
        const categories = {
            'images': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.svg'],
            'documents': ['.pdf', '.doc', '.docx', '.txt', '.rtf'],
            'videos': ['.mp4', '.avi', '.mkv', '.mov', '.wmv'],
            'audio': ['.mp3', '.wav', '.flac', '.aac'],
            'others': []
        };
        
        // สร้างโฟลเดอร์ย่อย
        for (const category of Object.keys(categories)) {
            const categoryPath = path.join(targetDir, category);
            await fs.mkdir(categoryPath, { recursive: true });
        }
        
        // จัดกลุ่มไฟล์
        for (const file of files) {
            const ext = path.extname(file.name).toLowerCase();
            let category = 'others';
            
            for (const [cat, extensions] of Object.entries(categories)) {
                if (extensions.includes(ext)) {
                    category = cat;
                    break;
                }
            }
            
            const sourcePath = path.join(sourceDir, file.name);
            const targetPath = path.join(targetDir, category, file.name);
            
            try {
                await fs.copyFile(sourcePath, targetPath);
                console.log(`คัดลอก ${file.name} -> ${category}/`);
            } catch (error) {
                console.error(`ไม่สามารถคัดลอก ${file.name}:`, error.message);
            }
        }
        
        console.log(`จัดระเบียบไฟล์เสร็จสิ้น: ${files.length} ไฟล์`);
        
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}
```

</details>

## 🎯 เป้าหมายการเรียนรู้

หลังจากทำแบบฝึกหัดนี้เสร็จ คุณควรจะ:

- ✅ เข้าใจการใช้ fs module ใน Node.js
- ✅ สามารถอ่านและเขียนไฟล์ได้
- ✅ จัดการข้อผิดพลาดได้อย่างเหมาะสม
- ✅ ใช้ async/await กับ file operations ได้
- ✅ สามารถสร้างแอปพลิเคชันจัดการไฟล์พื้นฐานได้

## 🚀 ความท้าทายเพิ่มเติม

1. **File Watcher**: สร้างระบบติดตามการเปลี่ยนแปลงไฟล์
2. **Duplicate Finder**: หาไฟล์ที่ซ้ำกันในโฟลเดอร์
3. **File Compression**: บีบอัดและคลายไฟล์
4. **Batch Rename**: เปลี่ยนชื่อไฟล์หลายไฟล์พร้อมกัน
5. **File Sync**: ซิงค์ไฟล์ระหว่างโฟลเดอร์