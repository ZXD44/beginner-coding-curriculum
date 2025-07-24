// ===== Display Management Functions =====

/**
 * อัพเดทหน้าจอแสดงผลหลัก
 * @param {string} value - ค่าที่ต้องการแสดง
 */
function updateMainDisplay(value) {
    const display = document.getElementById('mainDisplay');
    
    if (!display) {
        console.error('Main display element not found');
        return;
    }
    
    // จัดรูปแบบตัวเลข
    const formattedValue = formatDisplayNumber(value);
    
    // อัพเดทการแสดงผล
    display.textContent = formattedValue;
    
    // เพิ่มเอฟเฟกต์การอัพเดท
    display.classList.add('display-updated');
    setTimeout(() => {
        display.classList.remove('display-updated');
    }, 200);
    
    // ปรับขนาดฟอนต์ถ้าตัวเลขยาวเกินไป
    adjustDisplayFontSize(display, formattedValue);
}

/**
 * อัพเดทหน้าจอแสดงประวัติ
 * @param {string} expression - นิพจน์ที่ต้องการแสดง
 */
function updateHistoryDisplay(expression) {
    const historyDisplay = document.getElementById('historyDisplay');
    
    if (!historyDisplay) {
        console.error('History display element not found');
        return;
    }
    
    historyDisplay.textContent = expression;
    
    // เพิ่มเอฟเฟกต์ fade in
    if (expression) {
        historyDisplay.classList.add('fade-in');
        setTimeout(() => {
            historyDisplay.classList.remove('fade-in');
        }, 300);
    }
}

/**
 * จัดรูปแบบตัวเลขสำหรับการแสดงผล
 * @param {string} value - ค่าที่ต้องการจัดรูปแบบ
 * @returns {string} - ค่าที่จัดรูปแบบแล้ว
 */
function formatDisplayNumber(value) {
    // ตรวจสอบว่าเป็นตัวเลขหรือไม่
    if (isNaN(value) || value === '') {
        return '0';
    }
    
    const number = parseFloat(value);
    
    // ตรวจสอบค่าพิเศษ
    if (!isFinite(number)) {
        return 'Error';
    }
    
    // จัดการตัวเลขที่มีขนาดใหญ่มาก
    if (Math.abs(number) >= 1e15) {
        return number.toExponential(6);
    }
    
    // จัดการตัวเลขที่มีขนาดเล็กมาก
    if (Math.abs(number) < 1e-10 && number !== 0) {
        return number.toExponential(6);
    }
    
    // จัดการทศนิยม
    const stringValue = String(value);
    
    // ถ้าเป็นจำนวนเต็ม
    if (Number.isInteger(number) && !stringValue.includes('.')) {
        return addThousandsSeparator(number.toString());
    }
    
    // ถ้ามีจุดทศนิยม
    if (stringValue.includes('.')) {
        const parts = stringValue.split('.');
        const integerPart = addThousandsSeparator(parts[0]);
        const decimalPart = parts[1] || '';
        
        // จำกัดทศนิยมไม่เกิน 10 หลัก
        const limitedDecimal = decimalPart.substring(0, 10);
        
        return `${integerPart}.${limitedDecimal}`;
    }
    
    // กรณีอื่นๆ
    return addThousandsSeparator(number.toString());
}

/**
 * เพิ่มเครื่องหมายคั่นหลักพัน
 * @param {string} numberString - ตัวเลขในรูปแบบ string
 * @returns {string} - ตัวเลขที่มีเครื่องหมายคั่น
 */
function addThousandsSeparator(numberString) {
    // แยกส่วนจำนวนเต็มและทศนิยม
    const parts = numberString.split('.');
    const integerPart = parts[0];
    const decimalPart = parts[1];
    
    // เพิ่มเครื่องหมายคั่นในส่วนจำนวนเต็ม
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    
    // รวมส่วนจำนวนเต็มและทศนิยม
    return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
}

/**
 * ปรับขนาดฟอนต์ของหน้าจอแสดงผลตามความยาวของตัวเลข
 * @param {HTMLElement} displayElement - element ของหน้าจอแสดงผล
 * @param {string} value - ค่าที่แสดง
 */
function adjustDisplayFontSize(displayElement, value) {
    const baseSize = 2.25; // rem
    const length = value.length;
    
    let fontSize = baseSize;
    
    // ปรับขนาดตามความยาว
    if (length > 15) {
        fontSize = 1.25;
    } else if (length > 12) {
        fontSize = 1.5;
    } else if (length > 10) {
        fontSize = 1.75;
    } else if (length > 8) {
        fontSize = 2;
    }
    
    displayElement.style.fontSize = `${fontSize}rem`;
    
    // เพิ่มคลาสสำหรับ responsive
    displayElement.classList.toggle('long-number', length > 10);
}

/**
 * แสดงข้อความแจ้งเตือนบนหน้าจอ
 * @param {string} message - ข้อความที่ต้องการแสดง
 * @param {number} duration - ระยะเวลาแสดง (มิลลิวินาที)
 */
function showDisplayMessage(message, duration = 2000) {
    const display = document.getElementById('mainDisplay');
    const originalValue = display.textContent;
    
    display.textContent = message;
    display.classList.add('message-display');
    
    setTimeout(() => {
        display.textContent = originalValue;
        display.classList.remove('message-display');
    }, duration);
}

/**
 * เพิ่มเอฟเฟกต์การกระพริบ
 * @param {HTMLElement} element - element ที่ต้องการให้กระพริบ
 */
function blinkElement(element) {
    element.classList.add('blink');
    setTimeout(() => {
        element.classList.remove('blink');
    }, 500);
}

/**
 * ตรวจสอบว่าหน้าจอแสดงผลล้นหรือไม่
 * @param {HTMLElement} displayElement - element ของหน้าจอแสดงผล
 * @returns {boolean} - true ถ้าล้น
 */
function isDisplayOverflow(displayElement) {
    return displayElement.scrollWidth > displayElement.clientWidth;
}

/**
 * จัดการการแสดงผลเมื่อหน้าจอล้น
 * @param {HTMLElement} displayElement - element ของหน้าจอแสดงผล
 * @param {string} value - ค่าที่ต้องการแสดง
 */
function handleDisplayOverflow(displayElement, value) {
    if (isDisplayOverflow(displayElement)) {
        // ลดขนาดฟอนต์
        const currentSize = parseFloat(getComputedStyle(displayElement).fontSize);
        const newSize = Math.max(currentSize * 0.8, 12); // ไม่ให้เล็กกว่า 12px
        displayElement.style.fontSize = `${newSize}px`;
        
        // ถ้ายังล้นอยู่ ให้แสดงในรูปแบบ scientific notation
        if (isDisplayOverflow(displayElement)) {
            const number = parseFloat(value);
            if (!isNaN(number) && isFinite(number)) {
                displayElement.textContent = number.toExponential(6);
            }
        }
    }
}

/**
 * รีเซ็ตการแสดงผลเป็นค่าเริ่มต้น
 */
function resetDisplayFormatting() {
    const display = document.getElementById('mainDisplay');
    if (display) {
        display.style.fontSize = '';
        display.classList.remove('long-number', 'message-display', 'blink');
    }
}

/**
 * เพิ่ม CSS classes สำหรับเอฟเฟกต์พิเศษ
 */
function addDisplayEffects() {
    const style = document.createElement('style');
    style.textContent = `
        .message-display {
            color: var(--accent-color) !important;
            font-weight: 600;
        }
        
        .blink {
            animation: blink 0.5s ease-in-out;
        }
        
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
        }
        
        .long-number {
            letter-spacing: -0.05em;
        }
        
        .display-updated {
            animation: displayUpdate 0.2s ease-in-out;
        }
        
        @keyframes displayUpdate {
            0% { 
                opacity: 0.7;
                transform: scale(0.98);
            }
            100% { 
                opacity: 1;
                transform: scale(1);
            }
        }
    `;
    document.head.appendChild(style);
}

// เรียกใช้เมื่อโหลดหน้าเว็บ
document.addEventListener('DOMContentLoaded', function() {
    addDisplayEffects();
    console.log('Display management initialized successfully!');
});