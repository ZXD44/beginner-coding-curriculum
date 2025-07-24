// ===== Calculator State Management =====
let currentNumber = '0';
let previousNumber = '';
let operator = '';
let waitingForOperand = false;
let shouldResetDisplay = false;

// ===== Calculator Functions =====

/**
 * รับ input ตัวเลขจากปุ่มหรือคีย์บอร์ด
 * @param {string} num - ตัวเลขที่ต้องการ input
 */
function inputNumber(num) {
    // เพิ่ม visual feedback
    addButtonPressEffect();
    
    if (waitingForOperand) {
        currentNumber = num;
        waitingForOperand = false;
    } else {
        if (shouldResetDisplay) {
            currentNumber = num;
            shouldResetDisplay = false;
        } else {
            currentNumber = currentNumber === '0' ? num : currentNumber + num;
        }
    }
    
    updateMainDisplay(currentNumber);
}

/**
 * รับ input operator จากปุ่มหรือคีย์บอร์ด
 * @param {string} nextOperator - operator ที่ต้องการใช้
 */
function inputOperator(nextOperator) {
    addButtonPressEffect();
    
    const inputValue = parseFloat(currentNumber);
    
    if (previousNumber === '') {
        previousNumber = inputValue;
    } else if (operator) {
        const currentValue = previousNumber || 0;
        const newValue = performCalculation(currentValue, inputValue, operator);
        
        if (newValue === null) return; // Error occurred
        
        currentNumber = String(newValue);
        previousNumber = newValue;
        updateMainDisplay(currentNumber);
    }
    
    waitingForOperand = true;
    operator = nextOperator;
    
    // อัพเดท history display
    updateHistoryDisplay(`${previousNumber} ${getOperatorSymbol(operator)}`);
}

/**
 * ทำการคำนวณผลลัพธ์
 */
function calculate() {
    addButtonPressEffect();
    
    const inputValue = parseFloat(currentNumber);
    
    if (previousNumber !== '' && operator && !waitingForOperand) {
        const currentValue = previousNumber || 0;
        const newValue = performCalculation(currentValue, inputValue, operator);
        
        if (newValue === null) return; // Error occurred
        
        // เพิ่มลงประวัติ
        const expression = `${currentValue} ${getOperatorSymbol(operator)} ${inputValue}`;
        addToHistory(expression, newValue);
        
        currentNumber = String(newValue);
        previousNumber = '';
        operator = '';
        waitingForOperand = true;
        shouldResetDisplay = true;
        
        updateMainDisplay(currentNumber);
        updateHistoryDisplay('');
    }
}

/**
 * ทำการคำนวณตามประเภท operator
 * @param {number} firstValue - ค่าแรก
 * @param {number} secondValue - ค่าที่สอง
 * @param {string} operator - operator
 * @returns {number|null} - ผลลัพธ์หรือ null ถ้าเกิดข้อผิดพลาด
 */
function performCalculation(firstValue, secondValue, operator) {
    let result;
    
    try {
        switch (operator) {
            case '+':
                result = firstValue + secondValue;
                break;
            case '-':
                result = firstValue - secondValue;
                break;
            case '*':
                result = firstValue * secondValue;
                break;
            case '/':
                if (secondValue === 0) {
                    showError('ไม่สามารถหารด้วย 0 ได้');
                    return null;
                }
                result = firstValue / secondValue;
                break;
            default:
                return null;
        }
        
        // ตรวจสอบผลลัพธ์
        if (!isFinite(result)) {
            showError('ผลลัพธ์ไม่ถูกต้อง');
            return null;
        }
        
        // จำกัดทศนิยม
        return Math.round(result * 1000000000000) / 1000000000000;
        
    } catch (error) {
        showError('เกิดข้อผิดพลาดในการคำนวณ');
        return null;
    }
}

/**
 * เพิ่มจุดทศนิยม
 */
function inputDecimal() {
    addButtonPressEffect();
    
    if (waitingForOperand) {
        currentNumber = '0.';
        waitingForOperand = false;
    } else if (shouldResetDisplay) {
        currentNumber = '0.';
        shouldResetDisplay = false;
    } else if (currentNumber.indexOf('.') === -1) {
        currentNumber += '.';
    }
    
    updateMainDisplay(currentNumber);
}

/**
 * ล้างข้อมูลทั้งหมด (Clear All)
 */
function clearAll() {
    addButtonPressEffect();
    
    currentNumber = '0';
    previousNumber = '';
    operator = '';
    waitingForOperand = false;
    shouldResetDisplay = false;
    
    updateMainDisplay(currentNumber);
    updateHistoryDisplay('');
}

/**
 * ล้างข้อมูลปัจจุบัน (Clear Entry)
 */
function clearEntry() {
    addButtonPressEffect();
    
    currentNumber = '0';
    shouldResetDisplay = false;
    
    updateMainDisplay(currentNumber);
}

/**
 * ลบตัวเลขสุดท้าย (Backspace)
 */
function deleteLast() {
    addButtonPressEffect();
    
    if (!waitingForOperand && !shouldResetDisplay) {
        if (currentNumber.length > 1) {
            currentNumber = currentNumber.slice(0, -1);
        } else {
            currentNumber = '0';
        }
        updateMainDisplay(currentNumber);
    }
}

/**
 * เปลี่ยนเครื่องหมาย (+/-)
 */
function toggleSign() {
    addButtonPressEffect();
    
    if (currentNumber !== '0') {
        if (currentNumber.charAt(0) === '-') {
            currentNumber = currentNumber.slice(1);
        } else {
            currentNumber = '-' + currentNumber;
        }
        updateMainDisplay(currentNumber);
    }
}

/**
 * คำนวณเปอร์เซ็นต์
 */
function percentage() {
    addButtonPressEffect();
    
    const value = parseFloat(currentNumber);
    const result = value / 100;
    
    currentNumber = String(result);
    shouldResetDisplay = true;
    
    updateMainDisplay(currentNumber);
    
    // เพิ่มลงประวัติ
    addToHistory(`${value}%`, result);
}

/**
 * คำนวณกำลังสอง
 */
function square() {
    addButtonPressEffect();
    
    const value = parseFloat(currentNumber);
    const result = value * value;
    
    currentNumber = String(result);
    shouldResetDisplay = true;
    
    updateMainDisplay(currentNumber);
    
    // เพิ่มลงประวัติ
    addToHistory(`${value}²`, result);
}

/**
 * คำนวณรากที่สอง
 */
function squareRoot() {
    addButtonPressEffect();
    
    const value = parseFloat(currentNumber);
    
    if (value < 0) {
        showError('ไม่สามารถหารากที่สองของจำนวนลบได้');
        return;
    }
    
    const result = Math.sqrt(value);
    currentNumber = String(result);
    shouldResetDisplay = true;
    
    updateMainDisplay(currentNumber);
    
    // เพิ่มลงประวัติ
    addToHistory(`√${value}`, result);
}

/**
 * คำนวณส่วนกลับ (1/x)
 */
function reciprocal() {
    addButtonPressEffect();
    
    const value = parseFloat(currentNumber);
    
    if (value === 0) {
        showError('ไม่สามารถหาส่วนกลับของ 0 ได้');
        return;
    }
    
    const result = 1 / value;
    currentNumber = String(result);
    shouldResetDisplay = true;
    
    updateMainDisplay(currentNumber);
    
    // เพิ่มลงประวัติ
    addToHistory(`1/${value}`, result);
}

// ===== Utility Functions =====

/**
 * แปลง operator เป็นสัญลักษณ์ที่แสดงผล
 * @param {string} op - operator
 * @returns {string} - สัญลักษณ์
 */
function getOperatorSymbol(op) {
    const symbols = {
        '+': '+',
        '-': '-',
        '*': '×',
        '/': '÷'
    };
    return symbols[op] || op;
}

/**
 * เพิ่มเอฟเฟกต์เมื่อกดปุ่ม
 */
function addButtonPressEffect() {
    // เพิ่ม visual feedback ถ้าต้องการ
    const activeButton = document.activeElement;
    if (activeButton && activeButton.classList.contains('btn')) {
        activeButton.classList.add('btn-pressed');
        setTimeout(() => {
            activeButton.classList.remove('btn-pressed');
        }, 100);
    }
}

/**
 * แสดงข้อผิดพลาด
 * @param {string} message - ข้อความแสดงข้อผิดพลาด
 */
function showError(message) {
    const modal = document.getElementById('errorModal');
    const errorMessage = document.getElementById('errorMessage');
    
    errorMessage.textContent = message;
    modal.style.display = 'block';
    
    // รีเซ็ตเครื่องคิดเลข
    clearAll();
}

/**
 * ปิด modal ข้อผิดพลาด
 */
function closeModal() {
    const modal = document.getElementById('errorModal');
    modal.style.display = 'none';
}

// ===== Event Listeners =====

// ปิด modal เมื่อคลิกนอก modal
window.onclick = function(event) {
    const modal = document.getElementById('errorModal');
    if (event.target === modal) {
        closeModal();
    }
};

// เริ่มต้นเครื่องคิดเลข
document.addEventListener('DOMContentLoaded', function() {
    updateMainDisplay(currentNumber);
    console.log('Calculator initialized successfully!');
});