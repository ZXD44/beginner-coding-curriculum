/**
 * ตัวอย่างการใช้ AI สร้างโค้ด JavaScript
 * 
 * ในไฟล์นี้จะแสดงตัวอย่างการใช้ AI tools ต่างๆ 
 * ในการสร้างโค้ด JavaScript ที่ใช้งานได้จริง
 */

// ===== ตัวอย่างที่ 1: การใช้ AI สร้างฟังก์ชันพื้นฐาน =====

/**
 * Prompt ที่ใช้กับ AI:
 * "สร้างฟังก์ชัน JavaScript ที่รับอาร์เรย์ของตัวเลข 
 * และคืนค่าเป็นอ็อบเจกต์ที่มีค่าสูงสุด ต่ำสุด และค่าเฉลี่ย"
 */

// โค้ดที่ AI สร้าง (ก่อนปรับปรุง)
function analyzeNumbers(numbers) {
    const max = Math.max(...numbers);
    const min = Math.min(...numbers);
    const avg = numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
    
    return { max, min, avg };
}

// โค้ดหลังปรับปรุง (เพิ่ม error handling และ validation)
function analyzeNumbersImproved(numbers) {
    // ตรวจสอบ input
    if (!Array.isArray(numbers)) {
        throw new Error('Input must be an array');
    }
    
    if (numbers.length === 0) {
        throw new Error('Array cannot be empty');
    }
    
    // ตรวจสอบว่าทุกตัวเป็นตัวเลข
    const validNumbers = numbers.filter(num => typeof num === 'number' && !isNaN(num));
    
    if (validNumbers.length === 0) {
        throw new Error('Array must contain at least one valid number');
    }
    
    const max = Math.max(...validNumbers);
    const min = Math.min(...validNumbers);
    const sum = validNumbers.reduce((total, num) => total + num, 0);
    const avg = sum / validNumbers.length;
    
    return {
        max: max,
        min: min,
        average: parseFloat(avg.toFixed(2)), // ปัดเศษ 2 ตำแหน่ง
        count: validNumbers.length,
        invalidCount: numbers.length - validNumbers.length
    };
}

// ===== ตัวอย่างที่ 2: การใช้ AI สร้าง Utility Functions =====

/**
 * Prompt ที่ใช้กับ AI:
 * "สร้างฟังก์ชัน JavaScript สำหรับ validate email address 
 * และ format phone number ในรูปแบบไทย"
 */

// Email Validator (จาก AI + ปรับปรุง)
function validateEmail(email) {
    if (typeof email !== 'string') {
        return { valid: false, error: 'Email must be a string' };
    }
    
    // Regular expression สำหรับ email (จาก AI)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
        return { valid: false, error: 'Invalid email format' };
    }
    
    // ตรวจสอบความยาว
    if (email.length > 254) {
        return { valid: false, error: 'Email too long' };
    }
    
    return { valid: true, email: email.toLowerCase() };
}

// Phone Number Formatter (จาก AI + ปรับปรุง)
function formatThaiPhoneNumber(phone) {
    if (typeof phone !== 'string') {
        return { formatted: null, error: 'Phone must be a string' };
    }
    
    // ลบตัวอักษรที่ไม่ใช่ตัวเลข
    const cleanPhone = phone.replace(/\D/g, '');
    
    // ตรวจสอบรูปแบบเบอร์โทรไทย
    let formattedPhone;
    
    if (cleanPhone.length === 10 && cleanPhone.startsWith('0')) {
        // เบอร์มือถือ: 0XX-XXX-XXXX
        formattedPhone = cleanPhone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    } else if (cleanPhone.length === 9 && cleanPhone.startsWith('2')) {
        // เบอร์บ้านกรุงเทพ: 2-XXX-XXXX
        formattedPhone = cleanPhone.replace(/(\d{1})(\d{3})(\d{4})/, '$1-$2-$3');
    } else {
        return { formatted: null, error: 'Invalid Thai phone number format' };
    }
    
    return { formatted: formattedPhone, original: phone };
}

// ===== ตัวอย่างที่ 3: การใช้ AI สร้าง DOM Manipulation =====

/**
 * Prompt ที่ใช้กับ AI:
 * "สร้างฟังก์ชัน JavaScript ที่สร้าง dynamic table 
 * จากข้อมูล array of objects พร้อม sorting และ filtering"
 */

class DynamicTable {
    constructor(containerId, data) {
        this.container = document.getElementById(containerId);
        this.originalData = [...data];
        this.currentData = [...data];
        this.sortColumn = null;
        this.sortDirection = 'asc';
        
        this.render();
    }
    
    // สร้างตาราง (โค้ดจาก AI + ปรับปรุง)
    render() {
        if (!this.container) {
            console.error('Container not found');
            return;
        }
        
        // สร้าง HTML structure
        this.container.innerHTML = `
            <div class="table-controls">
                <input type="text" id="search-input" placeholder="ค้นหา..." />
                <button id="reset-btn">รีเซ็ต</button>
            </div>
            <table class="dynamic-table">
                <thead id="table-head"></thead>
                <tbody id="table-body"></tbody>
            </table>
        `;
        
        this.renderTable();
        this.attachEventListeners();
    }
    
    renderTable() {
        const thead = this.container.querySelector('#table-head');
        const tbody = this.container.querySelector('#table-body');
        
        if (this.currentData.length === 0) {
            tbody.innerHTML = '<tr><td colspan="100%">ไม่พบข้อมูล</td></tr>';
            return;
        }
        
        // สร้าง header
        const headers = Object.keys(this.currentData[0]);
        thead.innerHTML = `
            <tr>
                ${headers.map(header => `
                    <th data-column="${header}" class="sortable">
                        ${header}
                        <span class="sort-indicator">
                            ${this.sortColumn === header ? 
                                (this.sortDirection === 'asc' ? '↑' : '↓') : '↕'}
                        </span>
                    </th>
                `).join('')}
            </tr>
        `;
        
        // สร้าง body
        tbody.innerHTML = this.currentData.map(row => `
            <tr>
                ${headers.map(header => `<td>${row[header] || ''}</td>`).join('')}
            </tr>
        `).join('');
    }
    
    // Event Listeners (จาก AI + ปรับปรุง)
    attachEventListeners() {
        // Search functionality
        const searchInput = this.container.querySelector('#search-input');
        searchInput.addEventListener('input', (e) => {
            this.filterData(e.target.value);
        });
        
        // Reset functionality
        const resetBtn = this.container.querySelector('#reset-btn');
        resetBtn.addEventListener('click', () => {
            this.resetTable();
        });
        
        // Sorting functionality
        const headers = this.container.querySelectorAll('th.sortable');
        headers.forEach(header => {
            header.addEventListener('click', () => {
                const column = header.dataset.column;
                this.sortData(column);
            });
        });
    }
    
    // Filtering (จาก AI)
    filterData(searchTerm) {
        if (!searchTerm.trim()) {
            this.currentData = [...this.originalData];
        } else {
            this.currentData = this.originalData.filter(row => {
                return Object.values(row).some(value => 
                    String(value).toLowerCase().includes(searchTerm.toLowerCase())
                );
            });
        }
        this.renderTable();
    }
    
    // Sorting (จาก AI + ปรับปรุง)
    sortData(column) {
        if (this.sortColumn === column) {
            this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
            this.sortColumn = column;
            this.sortDirection = 'asc';
        }
        
        this.currentData.sort((a, b) => {
            let aVal = a[column];
            let bVal = b[column];
            
            // Handle different data types
            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return this.sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
            }
            
            // Convert to string for comparison
            aVal = String(aVal).toLowerCase();
            bVal = String(bVal).toLowerCase();
            
            if (this.sortDirection === 'asc') {
                return aVal.localeCompare(bVal);
            } else {
                return bVal.localeCompare(aVal);
            }
        });
        
        this.renderTable();
    }
    
    resetTable() {
        this.currentData = [...this.originalData];
        this.sortColumn = null;
        this.sortDirection = 'asc';
        this.container.querySelector('#search-input').value = '';
        this.renderTable();
    }
}

// ===== ตัวอย่างการใช้งาน =====

// ทดสอบ analyzeNumbers
console.log('=== ทดสอบ analyzeNumbers ===');
try {
    const numbers = [1, 2, 3, 4, 5, 'invalid', 6, 7, 8, 9, 10];
    const result = analyzeNumbersImproved(numbers);
    console.log('ผลลัพธ์:', result);
} catch (error) {
    console.error('Error:', error.message);
}

// ทดสอบ email validation
console.log('\n=== ทดสอบ Email Validation ===');
const emails = ['test@example.com', 'invalid-email', 'user@domain.co.th'];
emails.forEach(email => {
    const result = validateEmail(email);
    console.log(`${email}: ${result.valid ? 'Valid' : result.error}`);
});

// ทดสอบ phone formatting
console.log('\n=== ทดสอบ Phone Formatting ===');
const phones = ['0812345678', '02-123-4567', '081-234-5678'];
phones.forEach(phone => {
    const result = formatThaiPhoneNumber(phone);
    console.log(`${phone}: ${result.formatted || result.error}`);
});

// ตัวอย่างข้อมูลสำหรับ Dynamic Table
const sampleData = [
    { name: 'สมชาย', age: 25, city: 'กรุงเทพ', salary: 30000 },
    { name: 'สมหญิง', age: 30, city: 'เชียงใหม่', salary: 35000 },
    { name: 'สมศักดิ์', age: 28, city: 'ภูเก็ต', salary: 32000 },
    { name: 'สมใจ', age: 35, city: 'กรุงเทพ', salary: 40000 }
];

// สร้าง Dynamic Table (ต้องมี HTML element ที่มี id="table-container")
// const table = new DynamicTable('table-container', sampleData);

/**
 * บทเรียนที่ได้จากการใช้ AI:
 * 
 * 1. AI สามารถสร้างโค้ดพื้นฐานได้เร็ว แต่ต้องปรับปรุงเพิ่มเติม
 * 2. การเพิ่ม error handling และ validation เป็นสิ่งจำเป็น
 * 3. โค้ดจาก AI อาจไม่ครอบคลุม edge cases ทั้งหมด
 * 4. การทดสอบและ debugging ยังคงต้องทำด้วยตัวเอง
 * 5. AI ช่วยให้เรียนรู้ pattern และ best practices ใหม่ๆ
 */