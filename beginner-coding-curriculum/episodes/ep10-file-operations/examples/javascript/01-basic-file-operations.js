// Episode 10: File Operations - JavaScript Examples
// ตัวอย่างที่ 1: การทำงานกับไฟล์พื้นฐาน

import { promises as fs } from 'fs';
import path from 'path';

// ฟังก์ชันสำหรับการอ่านไฟล์
async function readFileExample() {
    console.log('=== การอ่านไฟล์ ===');
    
    try {
        // อ่านไฟล์ทั้งหมด
        const content = await fs.readFile('sample.txt', 'utf8');
        console.log('เนื้อหาไฟล์:');
        console.log(content);
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log('ไฟล์ไม่พบ - สร้างไฟล์ตัวอย่าง');
            await createSampleFile();
        } else {
            console.error('เกิดข้อผิดพลาด:', error.message);
        }
    }
}

// ฟังก์ชันสำหรับการเขียนไฟล์
async function writeFileExample() {
    console.log('\n=== การเขียนไฟล์ ===');
    
    try {
        const content = `สวัสดีครับ! นี่คือไฟล์ที่สร้างด้วย JavaScript
วันที่: ${new Date().toLocaleDateString('th-TH')}
เวลา: ${new Date().toLocaleTimeString('th-TH')}

ข้อมูลตัวอย่าง:
- บรรทัดที่ 1
- บรรทัดที่ 2
- บรรทัดที่ 3`;

        await fs.writeFile('output.txt', content, 'utf8');
        console.log('เขียนไฟล์ output.txt สำเร็จ!');
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

// ฟังก์ชันสำหรับการเพิ่มข้อมูลในไฟล์
async function appendFileExample() {
    console.log('\n=== การเพิ่มข้อมูลในไฟล์ ===');
    
    try {
        const additionalContent = `\n\n--- เพิ่มข้อมูลใหม่ ---
เพิ่มเมื่อ: ${new Date().toLocaleString('th-TH')}
ข้อมูลเพิ่มเติม: นี่คือข้อมูลที่เพิ่มเข้าไป`;

        await fs.appendFile('output.txt', additionalContent, 'utf8');
        console.log('เพิ่มข้อมูลในไฟล์ output.txt สำเร็จ!');
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

// ฟังก์ชันสำหรับสร้างไฟล์ตัวอย่าง
async function createSampleFile() {
    const sampleContent = `นี่คือไฟล์ตัวอย่าง
สร้างขึ้นเพื่อการทดสอบ

เนื้อหาตัวอย่าง:
1. JavaScript File Operations
2. การอ่านและเขียนไฟล์
3. การจัดการข้อผิดพลาด

สร้างเมื่อ: ${new Date().toLocaleString('th-TH')}`;

    try {
        await fs.writeFile('sample.txt', sampleContent, 'utf8');
        console.log('สร้างไฟล์ sample.txt สำเร็จ!');
    } catch (error) {
        console.error('ไม่สามารถสร้างไฟล์ตัวอย่างได้:', error.message);
    }
}

// ฟังก์ชันสำหรับตรวจสอบข้อมูลไฟล์
async function getFileInfo(filename) {
    console.log(`\n=== ข้อมูลไฟล์ ${filename} ===`);
    
    try {
        const stats = await fs.stat(filename);
        
        console.log(`ขนาดไฟล์: ${stats.size} bytes`);
        console.log(`สร้างเมื่อ: ${stats.birthtime.toLocaleString('th-TH')}`);
        console.log(`แก้ไขล่าสุด: ${stats.mtime.toLocaleString('th-TH')}`);
        console.log(`เป็นไฟล์: ${stats.isFile()}`);
        console.log(`เป็นโฟลเดอร์: ${stats.isDirectory()}`);
    } catch (error) {
        console.error(`ไม่สามารถดูข้อมูลไฟล์ ${filename} ได้:`, error.message);
    }
}

// ฟังก์ชันหลักสำหรับรันตัวอย่าง
async function main() {
    console.log('🚀 JavaScript File Operations Examples');
    console.log('=====================================');
    
    // ทดสอบการอ่านไฟล์
    await readFileExample();
    
    // ทดสอบการเขียนไฟล์
    await writeFileExample();
    
    // ทดสอบการเพิ่มข้อมูล
    await appendFileExample();
    
    // ดูข้อมูลไฟล์
    await getFileInfo('output.txt');
    
    console.log('\n✅ เสร็จสิ้นการทดสอบ!');
}

// รันโปรแกรม
main().catch(console.error);