// Episode 10: File Operations - JavaScript Examples
// ตัวอย่างที่ 2: การทำงานกับไฟล์ JSON

import { promises as fs } from 'fs';

// ข้อมูลตัวอย่างสำหรับทดสอบ
const sampleUserData = {
    name: 'สมชาย ใจดี',
    age: 25,
    email: 'somchai@example.com',
    hobbies: ['อ่านหนังสือ', 'เขียนโค้ด', 'ฟังเพลง', 'ดูหนัง'],
    address: {
        street: '123 ถนนสุขุมวิท',
        city: 'กรุงเทพฯ',
        country: 'ไทย',
        zipCode: '10110'
    },
    preferences: {
        theme: 'dark',
        language: 'th',
        notifications: true
    },
    createdAt: new Date().toISOString()
};

// ฟังก์ชันสำหรับการอ่านไฟล์ JSON
async function readJSONFile(filename) {
    console.log(`=== การอ่านไฟล์ JSON: ${filename} ===`);
    
    try {
        const data = await fs.readFile(filename, 'utf8');
        const jsonData = JSON.parse(data);
        
        console.log('ข้อมูลที่อ่านได้:');
        console.log(JSON.stringify(jsonData, null, 2));
        
        return jsonData;
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log(`ไฟล์ ${filename} ไม่พบ`);
            return null;
        } else if (error instanceof SyntaxError) {
            console.error('ไฟล์ JSON ผิดรูปแบบ:', error.message);
            return null;
        } else {
            console.error('เกิดข้อผิดพลาด:', error.message);
            return null;
        }
    }
}

// ฟังก์ชันสำหรับการเขียนไฟล์ JSON
async function writeJSONFile(filename, data) {
    console.log(`\n=== การเขียนไฟล์ JSON: ${filename} ===`);
    
    try {
        const jsonString = JSON.stringify(data, null, 2);
        await fs.writeFile(filename, jsonString, 'utf8');
        
        console.log(`เขียนไฟล์ ${filename} สำเร็จ!`);
        console.log(`ขนาดข้อมูล: ${jsonString.length} ตัวอักษร`);
        
        return true;
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
        return false;
    }
}

// ฟังก์ชันสำหรับการอัพเดทข้อมูลใน JSON
async function updateJSONFile(filename, updates) {
    console.log(`\n=== การอัพเดทไฟล์ JSON: ${filename} ===`);
    
    try {
        // อ่านข้อมูลเดิม
        let existingData = await readJSONFile(filename);
        
        if (!existingData) {
            console.log('ไม่พบข้อมูลเดิม สร้างข้อมูลใหม่');
            existingData = {};
        }
        
        // รวมข้อมูลใหม่เข้ากับข้อมูลเดิม
        const updatedData = { ...existingData, ...updates };
        updatedData.updatedAt = new Date().toISOString();
        
        // เขียนข้อมูลที่อัพเดทแล้ว
        const success = await writeJSONFile(filename, updatedData);
        
        if (success) {
            console.log('อัพเดทข้อมูลสำเร็จ!');
            console.log('ข้อมูลที่เปลี่ยนแปลง:', JSON.stringify(updates, null, 2));
        }
        
        return success;
    } catch (error) {
        console.error('เกิดข้อผิดพลาดในการอัพเดท:', error.message);
        return false;
    }
}

// ฟังก์ชันสำหรับการจัดการ Array ใน JSON
async function manageJSONArray(filename, action, item) {
    console.log(`\n=== การจัดการ Array ใน JSON: ${action} ===`);
    
    try {
        let data = await readJSONFile(filename);
        
        if (!data) {
            data = { items: [] };
        }
        
        if (!Array.isArray(data.items)) {
            data.items = [];
        }
        
        switch (action) {
            case 'add':
                data.items.push({
                    id: Date.now(),
                    ...item,
                    createdAt: new Date().toISOString()
                });
                console.log('เพิ่มรายการใหม่:', item);
                break;
                
            case 'remove':
                const initialLength = data.items.length;
                data.items = data.items.filter(existingItem => 
                    existingItem.id !== item.id
                );
                
                if (data.items.length < initialLength) {
                    console.log('ลบรายการสำเร็จ:', item);
                } else {
                    console.log('ไม่พบรายการที่ต้องการลบ');
                }
                break;
                
            case 'update':
                const index = data.items.findIndex(existingItem => 
                    existingItem.id === item.id
                );
                
                if (index !== -1) {
                    data.items[index] = { ...data.items[index], ...item };
                    console.log('อัพเดทรายการสำเร็จ:', item);
                } else {
                    console.log('ไม่พบรายการที่ต้องการอัพเดท');
                }
                break;
                
            default:
                console.log('การดำเนินการไม่ถูกต้อง');
                return false;
        }
        
        data.lastModified = new Date().toISOString();
        
        const success = await writeJSONFile(filename, data);
        
        if (success) {
            console.log(`จำนวนรายการทั้งหมด: ${data.items.length}`);
        }
        
        return success;
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
        return false;
    }
}

// ฟังก์ชันสำหรับการสำรองข้อมูล JSON
async function backupJSONFile(filename) {
    console.log(`\n=== การสำรองไฟล์ JSON: ${filename} ===`);
    
    try {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupFilename = `${filename}.backup.${timestamp}`;
        
        const data = await fs.readFile(filename, 'utf8');
        await fs.writeFile(backupFilename, data, 'utf8');
        
        console.log(`สำรองไฟล์เป็น: ${backupFilename}`);
        return backupFilename;
    } catch (error) {
        console.error('เกิดข้อผิดพลาดในการสำรอง:', error.message);
        return null;
    }
}

// ฟังก์ชันหลักสำหรับทดสอบ
async function main() {
    console.log('🚀 JavaScript JSON Operations Examples');
    console.log('======================================');
    
    const userFile = 'user-data.json';
    const todoFile = 'todo-list.json';
    
    // ทดสอบการเขียนไฟล์ JSON
    await writeJSONFile(userFile, sampleUserData);
    
    // ทดสอบการอ่านไฟล์ JSON
    const userData = await readJSONFile(userFile);
    
    // ทดสอบการอัพเดทข้อมูล
    if (userData) {
        await updateJSONFile(userFile, {
            age: 26,
            lastLogin: new Date().toISOString(),
            'preferences.theme': 'light'
        });
    }
    
    // ทดสอบการจัดการ Array
    await manageJSONArray(todoFile, 'add', {
        title: 'เรียน JavaScript',
        completed: false,
        priority: 'high'
    });
    
    await manageJSONArray(todoFile, 'add', {
        title: 'ทำแบบฝึกหัด',
        completed: false,
        priority: 'medium'
    });
    
    await manageJSONArray(todoFile, 'add', {
        title: 'สร้างโปรเจกต์',
        completed: true,
        priority: 'high'
    });
    
    // อ่านและแสดงข้อมูล Todo List
    const todoData = await readJSONFile(todoFile);
    if (todoData && todoData.items) {
        console.log('\n=== รายการ Todo ===');
        todoData.items.forEach((item, index) => {
            const status = item.completed ? '✅' : '❌';
            console.log(`${index + 1}. ${status} ${item.title} (${item.priority})`);
        });
    }
    
    // สำรองข้อมูล
    await backupJSONFile(userFile);
    
    console.log('\n✅ เสร็จสิ้นการทดสอบ JSON Operations!');
}

// รันโปรแกรม
main().catch(console.error);