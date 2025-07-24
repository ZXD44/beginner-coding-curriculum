/**
 * ตัวอย่างการใช้ AI ช่วยแก้ไขข้อผิดพลาดใน JavaScript
 * 
 * ไฟล์นี้แสดงตัวอย่างการใช้ AI ในการ:
 * 1. หาและแก้ไข bugs ทั่วไป
 * 2. แก้ไข runtime errors
 * 3. ปรับปรุงโค้ดที่ทำงานไม่ถูกต้อง
 */

// ===== ตัวอย่างที่ 1: Syntax Errors =====

/**
 * ปัญหา: โค้ดมี syntax error
 * 
 * Prompt สำหรับ AI:
 * "โค้ดนี้มี syntax error ช่วยหาและแก้ไข:
 * 
 * function calculateArea(radius {
 *     return Math.PI * radius * radius
 * }
 * 
 * const result = calculateArea(5;
 * console.log(result);
 * "
 */

// โค้ดที่มีปัญหา (จะไม่รันได้)
/*
function calculateArea(radius {  // ❌ ขาด )
    return Math.PI * radius * radius  // ❌ ขาด ;
}

const result = calculateArea(5;  // ❌ ขาด )
console.log(result);
*/

// โค้ดหลังแก้ไข (ตาม AI suggestion)
function calculateArea(radius) {  // ✅ เพิ่ม )
    return Math.PI * radius * radius;  // ✅ เพิ่ม ;
}

const result = calculateArea(5);  // ✅ เพิ่ม )
console.log('พื้นที่วงกลม:', result);

// ===== ตัวอย่างที่ 2: Logic Errors =====

/**
 * ปัญหา: ฟังก์ชันคำนวณผิด
 * 
 * Prompt สำหรับ AI:
 * "ฟังก์ชันนี้ควรคำนวณดอกเบี้ยทบต้น แต่ผลลัพธ์ไม่ถูกต้อง:
 * 
 * function calculateCompoundInterest(principal, rate, time) {
 *     return principal * (1 + rate) ^ time;
 * }
 * 
 * console.log(calculateCompoundInterest(1000, 0.05, 2)); // ได้ 1 แต่ควรได้ 1102.5
 * "
 */

// โค้ดที่มีปัญหา
function calculateCompoundInterestBuggy(principal, rate, time) {
    return principal * (1 + rate) ^ time;  // ❌ ใช้ ^ แทน **
}

/**
 * AI ชี้ให้เห็นปัญหา:
 * 1. ใน JavaScript ^ เป็น XOR operator ไม่ใช่ exponentiation
 * 2. ต้องใช้ ** หรือ Math.pow() สำหรับยกกำลัง
 * 3. ควรเพิ่ม input validation
 */

// โค้ดหลังแก้ไข
/**
 * คำนวณดอกเบี้ยทบต้น
 * @param {number} principal - เงินต้น
 * @param {number} rate - อัตราดอกเบี้ย (เป็นทศนิยม เช่น 0.05 = 5%)
 * @param {number} time - ระยะเวลา (ปี)
 * @returns {number} จำนวนเงินรวมดอกเบี้ย
 */
function calculateCompoundInterest(principal, rate, time) {
    // Input validation
    if (typeof principal !== 'number' || principal <= 0) {
        throw new Error('เงินต้นต้องเป็นตัวเลขที่มากกว่า 0');
    }
    if (typeof rate !== 'number' || rate < 0) {
        throw new Error('อัตราดอกเบี้ยต้องเป็นตัวเลขที่มากกว่าหรือเท่ากับ 0');
    }
    if (typeof time !== 'number' || time <= 0) {
        throw new Error('ระยะเวลาต้องเป็นตัวเลขที่มากกว่า 0');
    }
    
    // ใช้ Math.pow() แทน ^
    const amount = principal * Math.pow(1 + rate, time);
    return Math.round(amount * 100) / 100; // ปัดเศษ 2 ตำแหน่ง
}

// ===== ตัวอย่างที่ 3: Runtime Errors =====

/**
 * ปัญหา: TypeError เมื่อเรียกใช้ฟังก์ชัน
 * 
 * Prompt สำหรับ AI:
 * "โค้ดนี้เกิด error: 'Cannot read property 'length' of undefined'
 * 
 * function processArray(arr) {
 *     const result = [];
 *     for (let i = 0; i < arr.length; i++) {
 *         result.push(arr[i] * 2);
 *     }
 *     return result;
 * }
 * 
 * const data = null;
 * console.log(processArray(data));
 * "
 */

// โค้ดที่มีปัญหา
function processArrayBuggy(arr) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {  // ❌ Error ถ้า arr เป็น null/undefined
        result.push(arr[i] * 2);
    }
    return result;
}

/**
 * AI แนะนำการแก้ไข:
 * 1. ตรวจสอบ null/undefined ก่อนใช้งาน
 * 2. ใช้ optional chaining (?.)
 * 3. ให้ default value
 * 4. เพิ่ม type checking
 */

// โค้ดหลังแก้ไข
function processArray(arr) {
    // Method 1: Traditional null check
    if (!arr || !Array.isArray(arr)) {
        console.warn('Input is not a valid array, returning empty array');
        return [];
    }
    
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        // ตรวจสอบว่าเป็นตัวเลขหรือไม่
        const value = parseFloat(arr[i]);
        if (!isNaN(value)) {
            result.push(value * 2);
        } else {
            console.warn(`Invalid number at index ${i}:`, arr[i]);
        }
    }
    return result;
}

// Alternative approach ที่ AI แนะนำ (Modern JavaScript)
function processArrayModern(arr = []) {
    return Array.isArray(arr) 
        ? arr
            .filter(item => typeof item === 'number' && !isNaN(item))
            .map(item => item * 2)
        : [];
}

// ===== ตัวอย่างที่ 4: Async/Await Errors =====

/**
 * ปัญหา: Promise rejection ไม่ถูก handle
 * 
 * Prompt สำหรับ AI:
 * "โค้ดนี้เกิด UnhandledPromiseRejectionWarning:
 * 
 * async function fetchData() {
 *     const response = await fetch('https://api.example.com/data');
 *     const data = await response.json();
 *     return data;
 * }
 * 
 * fetchData().then(data => console.log(data));
 * "
 */

// โค้ดที่มีปัญหา
async function fetchDataBuggy() {
    const response = await fetch('https://api.example.com/data');  // ❌ ไม่มี error handling
    const data = await response.json();  // ❌ ไม่ตรวจสอบ response status
    return data;
}

/**
 * AI ชี้ปัญหา:
 * 1. ไม่มี try-catch สำหรับ async operations
 * 2. ไม่ตรวจสอบ HTTP status codes
 * 3. ไม่จัดการกับ network errors
 * 4. ไม่มี timeout handling
 */

// โค้ดหลังแก้ไข
async function fetchData(url, options = {}) {
    const { timeout = 5000, retries = 3 } = options;
    
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            // สร้าง AbortController สำหรับ timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), timeout);
            
            const response = await fetch(url, {
                ...options,
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            // ตรวจสอบ HTTP status
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            // ตรวจสอบ Content-Type
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                throw new Error('Response is not JSON');
            }
            
            const data = await response.json();
            return { success: true, data };
            
        } catch (error) {
            console.error(`Attempt ${attempt} failed:`, error.message);
            
            // ถ้าเป็นครั้งสุดท้าย หรือเป็น error ที่ไม่ควร retry
            if (attempt === retries || error.name === 'AbortError') {
                return { 
                    success: false, 
                    error: error.message,
                    attempts: attempt
                };
            }
            
            // รอก่อน retry
            await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        }
    }
}

// ===== ตัวอย่างที่ 5: Memory Leaks =====

/**
 * ปัญหา: Event listeners ไม่ถูกลบ
 * 
 * Prompt สำหรับ AI:
 * "โค้ดนี้ทำให้เกิด memory leak:
 * 
 * function setupButton() {
 *     const button = document.createElement('button');
 *     button.addEventListener('click', handleClick);
 *     document.body.appendChild(button);
 * }
 * 
 * function handleClick() {
 *     console.log('Button clicked');
 * }
 * "
 */

// โค้ดที่มีปัญหา
function setupButtonBuggy() {
    const button = document.createElement('button');
    button.textContent = 'Click me';
    
    // ❌ Event listener ไม่ถูกลบเมื่อ element ถูกลบ
    button.addEventListener('click', function() {
        console.log('Button clicked');
        // ❌ ไม่มีวิธีลบ listener นี้
    });
    
    document.body.appendChild(button);
    return button;
}

/**
 * AI แนะนำการแก้ไข:
 * 1. เก็บ reference ของ event listener
 * 2. สร้างฟังก์ชัน cleanup
 * 3. ใช้ AbortController สำหรับ modern browsers
 * 4. ใช้ WeakMap สำหรับเก็บ references
 */

// โค้ดหลังแก้ไข (Method 1: Traditional approach)
function setupButton() {
    const button = document.createElement('button');
    button.textContent = 'Click me';
    
    // เก็บ reference ของ handler
    const handleClick = function(event) {
        console.log('Button clicked:', event.target);
    };
    
    button.addEventListener('click', handleClick);
    document.body.appendChild(button);
    
    // คืน object ที่มีฟังก์ชัน cleanup
    return {
        element: button,
        cleanup: function() {
            button.removeEventListener('click', handleClick);
            if (button.parentNode) {
                button.parentNode.removeChild(button);
            }
        }
    };
}

// Method 2: Modern approach ด้วย AbortController
function setupButtonModern() {
    const button = document.createElement('button');
    button.textContent = 'Click me (Modern)';
    
    // สร้าง AbortController
    const controller = new AbortController();
    
    button.addEventListener('click', function(event) {
        console.log('Modern button clicked:', event.target);
    }, { signal: controller.signal });
    
    document.body.appendChild(button);
    
    return {
        element: button,
        cleanup: function() {
            controller.abort(); // ลบ event listeners ทั้งหมด
            if (button.parentNode) {
                button.parentNode.removeChild(button);
            }
        }
    };
}

// ===== การทดสอบและ Debugging =====

console.log('=== ทดสอบการแก้ไข Bugs ===');

// ทดสอบ calculateCompoundInterest
try {
    console.log('ดอกเบี้ยทบต้น:', calculateCompoundInterest(1000, 0.05, 2)); // 1102.5
} catch (error) {
    console.error('Error:', error.message);
}

// ทดสอบ processArray
console.log('ประมวลผล array:', processArray([1, 2, '3', 4, 'invalid', 5])); // [2, 4, 6, 8, 10]
console.log('ประมวลผล null:', processArray(null)); // []

// ทดสอบ fetchData (จำลอง)
async function testFetchData() {
    try {
        // ทดสอบกับ URL ที่ไม่มีจริง
        const result = await fetchData('https://jsonplaceholder.typicode.com/posts/1');
        console.log('Fetch result:', result);
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

// เรียกใช้ test (ถ้าอยู่ในสภาพแวดล้อมที่มี fetch)
if (typeof fetch !== 'undefined') {
    testFetchData();
}

// ทดสอบ button setup (ถ้าอยู่ในเบราว์เซอร์)
if (typeof document !== 'undefined') {
    const button1 = setupButton();
    const button2 = setupButtonModern();
    
    // ทำความสะอาดหลังจาก 5 วินาที
    setTimeout(() => {
        console.log('Cleaning up buttons...');
        button1.cleanup();
        button2.cleanup();
    }, 5000);
}

/**
 * เทคนิคการ Debug ที่ AI แนะนำ:
 * 
 * 1. **Console Methods**
 *    - console.log() สำหรับ basic debugging
 *    - console.error() สำหรับ errors
 *    - console.warn() สำหรับ warnings
 *    - console.table() สำหรับ arrays/objects
 *    - console.trace() สำหรับ call stack
 * 
 * 2. **Error Handling Patterns**
 *    - Try-catch blocks
 *    - Promise.catch()
 *    - Error boundaries (React)
 *    - Global error handlers
 * 
 * 3. **Debugging Tools**
 *    - Browser DevTools
 *    - Node.js debugger
 *    - VS Code debugger
 *    - Chrome DevTools
 * 
 * 4. **Testing Strategies**
 *    - Unit tests
 *    - Integration tests
 *    - Error case testing
 *    - Edge case testing
 */

// Helper function สำหรับ debugging ที่ AI แนะนำ
function debugLog(message, data = null, level = 'log') {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}`;
    
    switch (level) {
        case 'error':
            console.error(logMessage, data);
            break;
        case 'warn':
            console.warn(logMessage, data);
            break;
        case 'info':
            console.info(logMessage, data);
            break;
        default:
            console.log(logMessage, data);
    }
}

/**
 * สรุปบทเรียนจากการใช้ AI แก้ไข Bugs:
 * 
 * 1. AI ช่วยระบุปัญหาได้อย่างรวดเร็ว
 * 2. แนะนำวิธีแก้ไขที่หลากหลาย
 * 3. ให้คำอธิบายสาเหตุของปัญหา
 * 4. แนะนำ best practices ในการป้องกัน
 * 5. ช่วยปรับปรุงโค้ดให้แข็งแกร่งขึ้น
 * 
 * ข้อควรระวัง:
 * - ต้องเข้าใจสาเหตุของปัญหาก่อนแก้ไข
 * - ทดสอบโค้ดหลังแก้ไขเสมอ
 * - AI อาจแนะนำวิธีที่ซับซ้อนเกินไป
 * - บางครั้งต้องใช้ความรู้เฉพาะด้านเพิ่มเติม
 */