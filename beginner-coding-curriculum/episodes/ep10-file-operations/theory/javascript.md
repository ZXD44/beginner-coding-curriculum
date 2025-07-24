# JavaScript File Operations and I/O

## บทนำ (Introduction)

ใน JavaScript เราสามารถทำงานกับไฟล์ได้หลายวิธี ขึ้นอยู่กับสภาพแวดล้อมที่เราใช้งาน:
- **Browser Environment**: ใช้ File API สำหรับจัดการไฟล์ที่ผู้ใช้เลือก
- **Node.js Environment**: ใช้ fs module สำหรับจัดการไฟล์ในระบบ

## Node.js File System (fs) Module

### การ Import fs Module

```javascript
// ES6 Import (แนะนำ)
import fs from 'fs';
import { promises as fsPromises } from 'fs';

// CommonJS Require
const fs = require('fs');
```
## การอ่านไฟล์ (Reading Files)

### 1. การอ่านไฟล์แบบ Synchronous

```javascript
import fs from 'fs';

try {
    // อ่านไฟล์ทั้งหมดในครั้งเดียว
    const data = fs.readFileSync('example.txt', 'utf8');
    console.log('ข้อมูลในไฟล์:', data);
} catch (error) {
    console.error('เกิดข้อผิดพลาด:', error.message);
}
```
### 2. การอ่านไฟล์แบบ Asynchronous (Callback)

```javascript
import fs from 'fs';

fs.readFile('example.txt', 'utf8', (error, data) => {
    if (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
        return;
    }
    console.log('ข้อมูลในไฟล์:', data);
});
```
### 3. การอ่านไฟล์แบบ Promise

```javascript
import { promises as fs } from 'fs';

async function readFileExample() {
    try {
        const data = await fs.readFile('example.txt', 'utf8');
        console.log('ข้อมูลในไฟล์:', data);
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

readFileExample();
```
### 4. การอ่านไฟล์ทีละบรรทัด

```javascript
import fs from 'fs';
import readline from 'readline';

async function readFileLineByLine(filename) {
    const fileStream = fs.createReadStream(filename);
    const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity // รองรับ Windows line endings
    });

    let lineNumber = 1;
    for await (const line of rl) {
        console.log(`บรรทัดที่ ${lineNumber}: ${line}`);
        lineNumber++;
    }
}

readFileLineByLine('example.txt');
```
## การเขียนไฟล์ (Writing Files)

### 1. การเขียนไฟล์แบบ Synchronous

```javascript
import fs from 'fs';

try {
    const content = 'สวัสดีครับ! นี่คือข้อมูลใหม่';
    fs.writeFileSync('output.txt', content, 'utf8');
    console.log('เขียนไฟล์สำเร็จ!');
} catch (error) {
    console.error('เกิดข้อผิดพลาด:', error.message);
}
```
### 2. การเขียนไฟล์แบบ Asynchronous

```javascript
import { promises as fs } from 'fs';

async function writeFileExample() {
    try {
        const content = 'สวัสดีครับ! นี่คือข้อมูลใหม่';
        await fs.writeFile('output.txt', content, 'utf8');
        console.log('เขียนไฟล์สำเร็จ!');
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

writeFileExample();
```
### 3. การเพิ่มข้อมูลในไฟล์เดิม (Append)

```javascript
import { promises as fs } from 'fs';

async function appendToFile() {
    try {
        const newContent = '\nบรรทัดใหม่ที่เพิ่มเข้าไป';
        await fs.appendFile('output.txt', newContent, 'utf8');
        console.log('เพิ่มข้อมูลสำเร็จ!');
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

appendToFile();
```
## การทำงานกับ JSON Files

### การอ่าน JSON File

```javascript
import { promises as fs } from 'fs';

async function readJSONFile(filename) {
    try {
        const data = await fs.readFile(filename, 'utf8');
        const jsonData = JSON.parse(data);
        return jsonData;
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log('ไฟล์ไม่พบ, สร้างไฟล์ใหม่');
            return {};
        }
        throw error;
    }
}

// ตัวอย่างการใช้งาน
async function example() {
    const userData = await readJSONFile('user-data.json');
    console.log('ข้อมูลผู้ใช้:', userData);
}
```
### การเขียน JSON File

```javascript
import { promises as fs } from 'fs';

async function writeJSONFile(filename, data) {
    try {
        const jsonString = JSON.stringify(data, null, 2); // indent 2 spaces
        await fs.writeFile(filename, jsonString, 'utf8');
        console.log('บันทึก JSON สำเร็จ!');
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

// ตัวอย่างการใช้งาน
const userData = {
    name: 'สมชาย',
    age: 25,
    hobbies: ['อ่านหนังสือ', 'เขียนโค้ด', 'ฟังเพลง']
};

writeJSONFile('user-data.json', userData);
```
## การรับ Input จากผู้ใช้

### 1. ใช้ readline Module

```javascript
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askQuestion(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

async function getUserInput() {
    try {
        const name = await askQuestion('ชื่อของคุณคือ? ');
        const age = await askQuestion('อายุของคุณคือ? ');
        
        console.log(`สวัสดี ${name}! คุณอายุ ${age} ปี`);
        
        rl.close();
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

getUserInput();
```
### 2. สร้าง Interactive Menu

```javascript
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu() {
    console.log('\n=== เมนูหลัก ===');
    console.log('1. อ่านไฟล์');
    console.log('2. เขียนไฟล์');
    console.log('3. ลบไฟล์');
    console.log('4. ออกจากโปรแกรม');
    console.log('================');
}

function askChoice() {
    return new Promise((resolve) => {
        rl.question('เลือกตัวเลือก (1-4): ', (answer) => {
            resolve(parseInt(answer));
        });
    });
}

async function runMenu() {
    let running = true;
    
    while (running) {
        showMenu();
        const choice = await askChoice();
        
        switch (choice) {
            case 1:
                console.log('คุณเลือกอ่านไฟล์');
                // เรียกฟังก์ชันอ่านไฟล์
                break;
            case 2:
                console.log('คุณเลือกเขียนไฟล์');
                // เรียกฟังก์ชันเขียนไฟล์
                break;
            case 3:
                console.log('คุณเลือกลบไฟล์');
                // เรียกฟังก์ชันลบไฟล์
                break;
            case 4:
                console.log('ขอบคุณที่ใช้งาน!');
                running = false;
                break;
            default:
                console.log('ตัวเลือกไม่ถูกต้อง กรุณาลองใหม่');
        }
    }
    
    rl.close();
}

runMenu();
```
## การจัดการไฟล์และโฟลเดอร์

### ตรวจสอบว่าไฟล์มีอยู่หรือไม่

```javascript
import { promises as fs } from 'fs';

async function fileExists(filename) {
    try {
        await fs.access(filename);
        return true;
    } catch {
        return false;
    }
}

// ตัวอย่างการใช้งาน
const exists = await fileExists('example.txt');
console.log('ไฟล์มีอยู่:', exists);
```
### ดูข้อมูลไฟล์

```javascript
import { promises as fs } from 'fs';

async function getFileInfo(filename) {
    try {
        const stats = await fs.stat(filename);
        
        console.log('ข้อมูลไฟล์:');
        console.log('- ขนาด:', stats.size, 'bytes');
        console.log('- สร้างเมื่อ:', stats.birthtime);
        console.log('- แก้ไขล่าสุด:', stats.mtime);
        console.log('- เป็นไฟล์:', stats.isFile());
        console.log('- เป็นโฟลเดอร์:', stats.isDirectory());
        
        return stats;
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

getFileInfo('example.txt');
```
### สร้างและลบโฟลเดอร์

```javascript
import { promises as fs } from 'fs';

async function createDirectory(dirName) {
    try {
        await fs.mkdir(dirName, { recursive: true });
        console.log(`สร้างโฟลเดอร์ ${dirName} สำเร็จ`);
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

async function removeDirectory(dirName) {
    try {
        await fs.rmdir(dirName, { recursive: true });
        console.log(`ลบโฟลเดอร์ ${dirName} สำเร็จ`);
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}
```
## การจัดการข้อผิดพลาด (Error Handling)

### ข้อผิดพลาดที่พบบ่อย

```javascript
import { promises as fs } from 'fs';

async function safeFileOperation(filename) {
    try {
        const data = await fs.readFile(filename, 'utf8');
        return data;
    } catch (error) {
        switch (error.code) {
            case 'ENOENT':
                console.error('ไฟล์ไม่พบ:', filename);
                break;
            case 'EACCES':
                console.error('ไม่มีสิทธิ์เข้าถึงไฟล์:', filename);
                break;
            case 'EISDIR':
                console.error('นี่คือโฟลเดอร์ ไม่ใช่ไฟล์:', filename);
                break;
            case 'EMFILE':
                console.error('เปิดไฟล์มากเกินไป');
                break;
            default:
                console.error('เกิดข้อผิดพลาดไม่ทราบสาเหตุ:', error.message);
        }
        return null;
    }
}
```
## Browser File API

### การอ่านไฟล์ที่ผู้ใช้เลือก

```javascript
// HTML: <input type="file" id="fileInput" />

function setupFileReader() {
    const fileInput = document.getElementById('fileInput');
    
    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        
        if (file) {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                const content = e.target.result;
                console.log('เนื้อหาไฟล์:', content);
            };
            
            reader.onerror = (e) => {
                console.error('เกิดข้อผิดพลาดในการอ่านไฟล์');
            };
            
            // อ่านไฟล์เป็น text
            reader.readAsText(file);
        }
    });
}

setupFileReader();
```
### การดาวน์โหลดไฟล์

```javascript
function downloadFile(content, filename, contentType = 'text/plain') {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
}

// ตัวอย่างการใช้งาน
const data = 'สวัสดีครับ! นี่คือข้อมูลที่จะดาวน์โหลด';
downloadFile(data, 'example.txt');
```
## Best Practices

### 1. ใช้ async/await แทน callbacks

```javascript
// ❌ ไม่แนะนำ - Callback Hell
fs.readFile('file1.txt', (err1, data1) => {
    if (err1) throw err1;
    fs.readFile('file2.txt', (err2, data2) => {
        if (err2) throw err2;
        fs.writeFile('combined.txt', data1 + data2, (err3) => {
            if (err3) throw err3;
            console.log('รวมไฟล์สำเร็จ');
        });
    });
});

// ✅ แนะนำ - async/await
async function combineFiles() {
    try {
        const data1 = await fs.readFile('file1.txt', 'utf8');
        const data2 = await fs.readFile('file2.txt', 'utf8');
        await fs.writeFile('combined.txt', data1 + data2, 'utf8');
        console.log('รวมไฟล์สำเร็จ');
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}
```
### 2. ระบุ encoding เสมอ

```javascript
// ✅ ระบุ encoding
const data = await fs.readFile('file.txt', 'utf8');

// ❌ ไม่ระบุ encoding (จะได้ Buffer)
const buffer = await fs.readFile('file.txt');
```
### 3. จัดการข้อผิดพลาดอย่างเหมาะสม

```javascript
async function robustFileOperation(filename) {
    try {
        // ตรวจสอบว่าไฟล์มีอยู่ก่อน
        await fs.access(filename);
        
        // อ่านไฟล์
        const data = await fs.readFile(filename, 'utf8');
        return data;
        
    } catch (error) {
        // จัดการข้อผิดพลาดตามประเภท
        if (error.code === 'ENOENT') {
            console.log('ไฟล์ไม่พบ, สร้างไฟล์ใหม่');
            await fs.writeFile(filename, '', 'utf8');
            return '';
        }
        
        // ข้อผิดพลาดอื่นๆ
        throw error;
    }
}
```
## สรุป (Summary)

JavaScript มีความสามารถในการทำงานกับไฟล์ที่หลากหลาย:

1. **Node.js Environment**: ใช้ fs module สำหรับการจัดการไฟล์ในระบบ
2. **Browser Environment**: ใช้ File API สำหรับไฟล์ที่ผู้ใช้เลือก
3. **Async Operations**: ใช้ async/await สำหรับการทำงานแบบ asynchronous
4. **Error Handling**: จัดการข้อผิดพลาดอย่างเหมาะสม
5. **Best Practices**: ระบุ encoding และใช้ modern syntax

การเรียนรู้ File Operations จะช่วยให้คุณสามารถสร้างแอปพลิเคชันที่ทำงานกับข้อมูลจริงได้อย่างมีประสิทธิภาพ!