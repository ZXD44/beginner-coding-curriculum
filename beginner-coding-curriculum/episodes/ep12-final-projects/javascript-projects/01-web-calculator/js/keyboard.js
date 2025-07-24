// ===== Keyboard Support Functions =====

/**
 * จัดการ keyboard events
 */
document.addEventListener('keydown', function(event) {
    // ป้องกันการทำงานของ default behavior สำหรับบางปุ่ม
    const preventDefaultKeys = [
        'Enter', 'Escape', 'Backspace', 'Delete',
        '/', '*', '+', '-', '=', '%'
    ];
    
    if (preventDefaultKeys.includes(event.key)) {
        event.preventDefault();
    }
    
    handleKeyboardInput(event.key, event);
});

/**
 * จัดการ input จากคีย์บอร์ด
 * @param {string} key - ปุ่มที่กด
 * @param {KeyboardEvent} event - keyboard event
 */
function handleKeyboardInput(key, event) {
    // ตรวจสอบว่า modal เปิดอยู่หรือไม่
    const modal = document.getElementById('errorModal');
    if (modal && modal.style.display === 'block') {
        if (key === 'Escape' || key === 'Enter') {
            closeModal();
        }
        return;
    }
    
    // จัดการปุ่มตัวเลข (0-9)
    if (/^[0-9]$/.test(key)) {
        inputNumber(key);
        highlightButton(`btn-${key}`);
        return;
    }
    
    // จัดการปุ่ม operators และฟังก์ชันพิเศษ
    switch (key) {
        case '+':
            inputOperator('+');
            highlightButton('btn-add');
            break;
            
        case '-':
            inputOperator('-');
            highlightButton('btn-subtract');
            break;
            
        case '*':
            inputOperator('*');
            highlightButton('btn-multiply');
            break;
            
        case '/':
            inputOperator('/');
            highlightButton('btn-divide');
            break;
            
        case '=':
        case 'Enter':
            calculate();
            highlightButton('btn-equals');
            break;
            
        case '.':
        case ',': // รองรับคีย์บอร์ดไทย
            inputDecimal();
            highlightButton('btn-decimal');
            break;
            
        case '%':
            percentage();
            highlightButton('btn-percentage');
            break;
            
        case 'Backspace':
            deleteLast();
            highlightButton('btn-backspace');
            break;
            
        case 'Delete':
            clearEntry();
            highlightButton('btn-clear-entry');
            break;
            
        case 'Escape':
            clearAll();
            highlightButton('btn-clear-all');
            break;
            
        case 'F9': // ปุ่ม +/-
            event.preventDefault();
            toggleSign();
            highlightButton('btn-toggle-sign');
            break;
            
        case '@': // Shift + 2 สำหรับ square root
            squareRoot();
            highlightButton('btn-square-root');
            break;
            
        case 'r':
        case 'R':
            if (event.ctrlKey) {
                event.preventDefault();
                squareRoot();
                highlightButton('btn-square-root');
            }
            break;
            
        case 's':
        case 'S':
            if (event.ctrlKey) {
                event.preventDefault();
                square();
                highlightButton('btn-square');
            }
            break;
            
        case 'i':
        case 'I':
            if (event.ctrlKey) {
                event.preventDefault();
                reciprocal();
                highlightButton('btn-reciprocal');
            }
            break;
            
        case 'h':
        case 'H':
            if (event.ctrlKey) {
                event.preventDefault();
                toggleHistoryPanel();
            }
            break;
            
        case 'c':
        case 'C':
            if (event.ctrlKey && event.shiftKey) {
                event.preventDefault();
                clearHistory();
            }
            break;
            
        default:
            // ไม่ทำอะไรสำหรับปุ่มอื่นๆ
            break;
    }
}

/**
 * เพิ่มเอฟเฟกต์ highlight ให้กับปุ่มเมื่อกดคีย์บอร์ด
 * @param {string} buttonId - ID ของปุ่ม (ไม่จำเป็นต้องมี)
 */
function highlightButton(buttonId) {
    // หาปุ่มที่ตรงกับการกดคีย์บอร์ด
    const button = findButtonByAction(buttonId);
    
    if (button) {
        // เพิ่มคลาส highlight
        button.classList.add('keyboard-pressed');
        
        // ลบคลาสหลังจาก 150ms
        setTimeout(() => {
            button.classList.remove('keyboard-pressed');
        }, 150);
        
        // เพิ่มเอฟเฟกต์ ripple
        addRippleEffect(button);
    }
}

/**
 * หาปุ่มตาม action หรือเนื้อหา
 * @param {string} identifier - ตัวระบุปุ่ม
 * @returns {HTMLElement|null} - element ของปุ่ม
 */
function findButtonByAction(identifier) {
    const buttons = document.querySelectorAll('.btn');
    
    // หาตาม onclick attribute หรือเนื้อหา
    for (const button of buttons) {
        const onclick = button.getAttribute('onclick');
        const text = button.textContent.trim();
        
        // ตรวจสอบตาม identifier
        switch (identifier) {
            case 'btn-0': case 'btn-1': case 'btn-2': case 'btn-3': case 'btn-4':
            case 'btn-5': case 'btn-6': case 'btn-7': case 'btn-8': case 'btn-9':
                const digit = identifier.split('-')[1];
                if (text === digit) return button;
                break;
                
            case 'btn-add':
                if (text === '+') return button;
                break;
                
            case 'btn-subtract':
                if (text === '-') return button;
                break;
                
            case 'btn-multiply':
                if (text === '×') return button;
                break;
                
            case 'btn-divide':
                if (text === '÷') return button;
                break;
                
            case 'btn-equals':
                if (text === '=') return button;
                break;
                
            case 'btn-decimal':
                if (text === '.') return button;
                break;
                
            case 'btn-percentage':
                if (text === '%') return button;
                break;
                
            case 'btn-backspace':
                if (text === '⌫') return button;
                break;
                
            case 'btn-clear-entry':
                if (onclick && onclick.includes('clearEntry')) return button;
                break;
                
            case 'btn-clear-all':
                if (onclick && onclick.includes('clearAll')) return button;
                break;
                
            case 'btn-toggle-sign':
                if (text === '±') return button;
                break;
                
            case 'btn-square-root':
                if (text === '√') return button;
                break;
                
            case 'btn-square':
                if (text === 'x²') return button;
                break;
                
            case 'btn-reciprocal':
                if (text === '1/x') return button;
                break;
        }
    }
    
    return null;
}

/**
 * เพิ่มเอฟเฟกต์ ripple เมื่อกดปุ่ม
 * @param {HTMLElement} button - ปุ่มที่ต้องการเพิ่มเอฟเฟกต์
 */
function addRippleEffect(button) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (rect.width / 2 - size / 2) + 'px';
    ripple.style.top = (rect.height / 2 - size / 2) + 'px';
    
    button.appendChild(ripple);
    
    // ลบ ripple หลังจากเอฟเฟกต์เสร็จ
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

/**
 * สลับการแสดง/ซ่อน history panel
 */
function toggleHistoryPanel() {
    const historyPanel = document.getElementById('historyPanel');
    
    if (historyPanel) {
        const isVisible = historyPanel.style.display !== 'none';
        historyPanel.style.display = isVisible ? 'none' : 'block';
        
        // แสดงข้อความแจ้งเตือน
        const message = isVisible ? 'ซ่อนประวัติ' : 'แสดงประวัติ';
        showDisplayMessage(message, 1000);
    }
}

/**
 * แสดงคำแนะนำการใช้คีย์บอร์ด
 */
function showKeyboardHelp() {
    const helpText = `
คำแนะนำการใช้คีย์บอร์ด:

ตัวเลข: 0-9
การคำนวณ: +, -, *, /
เท่ากับ: Enter หรือ =
จุดทศนิยม: . หรือ ,
เปอร์เซ็นต์: %
ลบตัวเลข: Backspace
ล้างรายการ: Delete
ล้างทั้งหมด: Escape
เปลี่ยนเครื่องหมาย: F9

ฟังก์ชันขั้นสูง:
Ctrl+R: รากที่สอง
Ctrl+S: ยกกำลังสอง
Ctrl+I: ส่วนกลับ (1/x)
Ctrl+H: แสดง/ซ่อนประวัติ
Ctrl+Shift+C: ล้างประวัติ
    `;
    
    alert(helpText);
}

/**
 * ตรวจสอบว่าเป็นปุ่มที่รองรับหรือไม่
 * @param {string} key - ปุ่มที่กด
 * @returns {boolean} - true ถ้ารองรับ
 */
function isSupportedKey(key) {
    const supportedKeys = [
        '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
        '+', '-', '*', '/', '=', '.', ',', '%',
        'Enter', 'Escape', 'Backspace', 'Delete', 'F9',
        '@', 'r', 'R', 's', 'S', 'i', 'I', 'h', 'H', 'c', 'C'
    ];
    
    return supportedKeys.includes(key);
}

/**
 * จัดการ key combinations (Ctrl, Shift, Alt)
 * @param {KeyboardEvent} event - keyboard event
 */
function handleKeyCombinations(event) {
    const { key, ctrlKey, shiftKey, altKey } = event;
    
    // Ctrl combinations
    if (ctrlKey) {
        switch (key.toLowerCase()) {
            case 'r':
                event.preventDefault();
                squareRoot();
                break;
                
            case 's':
                event.preventDefault();
                square();
                break;
                
            case 'i':
                event.preventDefault();
                reciprocal();
                break;
                
            case 'h':
                event.preventDefault();
                toggleHistoryPanel();
                break;
                
            case 'c':
                if (shiftKey) {
                    event.preventDefault();
                    clearHistory();
                }
                break;
                
            case '?':
                event.preventDefault();
                showKeyboardHelp();
                break;
        }
    }
    
    // Alt combinations
    if (altKey) {
        switch (key) {
            case '=':
                event.preventDefault();
                calculate();
                break;
        }
    }
}

// เพิ่ม CSS สำหรับ keyboard effects
function addKeyboardStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .keyboard-pressed {
            transform: scale(0.95) !important;
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.2) !important;
            background-color: var(--primary-hover) !important;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .keyboard-hint {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 10px 15px;
            border-radius: 8px;
            font-size: 12px;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .keyboard-hint.show {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
}

/**
 * แสดง keyboard hint
 * @param {string} message - ข้อความที่ต้องการแสดง
 */
function showKeyboardHint(message) {
    let hint = document.querySelector('.keyboard-hint');
    
    if (!hint) {
        hint = document.createElement('div');
        hint.className = 'keyboard-hint';
        document.body.appendChild(hint);
    }
    
    hint.textContent = message;
    hint.classList.add('show');
    
    setTimeout(() => {
        hint.classList.remove('show');
    }, 2000);
}

// เริ่มต้นระบบ keyboard support
document.addEventListener('DOMContentLoaded', function() {
    addKeyboardStyles();
    
    // แสดง hint เมื่อโหลดหน้าเว็บ
    setTimeout(() => {
        showKeyboardHint('กด Ctrl+? เพื่อดูคำแนะนำการใช้คีย์บอร์ด');
    }, 3000);
    
    console.log('Keyboard support initialized successfully!');
    
    // เพิ่ม event listener สำหรับ key combinations
    document.addEventListener('keydown', handleKeyCombinations);
});