// ===== History Management Functions =====

// เก็บประวัติการคำนวณ
let calculationHistory = [];
const MAX_HISTORY_ITEMS = 50;

/**
 * เพิ่มการคำนวณลงในประวัติ
 * @param {string} expression - นิพจน์การคำนวณ
 * @param {number} result - ผลลัพธ์
 */
function addToHistory(expression, result) {
    const historyItem = {
        id: Date.now(),
        expression: expression,
        result: result,
        timestamp: new Date()
    };
    
    // เพิ่มรายการใหม่ที่ด้านบน
    calculationHistory.unshift(historyItem);
    
    // จำกัดจำนวนรายการ
    if (calculationHistory.length > MAX_HISTORY_ITEMS) {
        calculationHistory = calculationHistory.slice(0, MAX_HISTORY_ITEMS);
    }
    
    // อัพเดทการแสดงผล
    updateHistoryDisplay();
    
    // บันทึกลง localStorage
    saveHistoryToStorage();
    
    console.log('Added to history:', historyItem);
}

/**
 * อัพเดทการแสดงผลประวัติ
 */
function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    
    if (!historyList) {
        console.error('History list element not found');
        return;
    }
    
    // ล้างรายการเก่า
    historyList.innerHTML = '';
    
    if (calculationHistory.length === 0) {
        // แสดงข้อความเมื่อไม่มีประวัติ
        const noHistoryMessage = document.createElement('p');
        noHistoryMessage.className = 'no-history';
        noHistoryMessage.textContent = 'ยังไม่มีประวัติการคำนวณ';
        historyList.appendChild(noHistoryMessage);
        return;
    }
    
    // สร้างรายการประวัติ
    calculationHistory.forEach((item, index) => {
        const historyItem = createHistoryItemElement(item, index);
        historyList.appendChild(historyItem);
    });
}

/**
 * สร้าง element สำหรับรายการประวัติ
 * @param {Object} item - รายการประวัติ
 * @param {number} index - ลำดับของรายการ
 * @returns {HTMLElement} - element ของรายการประวัติ
 */
function createHistoryItemElement(item, index) {
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.setAttribute('data-id', item.id);
    
    // สร้างส่วนแสดงนิพจน์
    const expressionDiv = document.createElement('div');
    expressionDiv.className = 'history-expression';
    expressionDiv.textContent = item.expression;
    
    // สร้างส่วนแสดงผลลัพธ์
    const resultDiv = document.createElement('div');
    resultDiv.className = 'history-result';
    resultDiv.textContent = `= ${formatHistoryNumber(item.result)}`;
    
    // สร้างส่วนแสดงเวลา
    const timeDiv = document.createElement('div');
    timeDiv.className = 'history-time';
    timeDiv.textContent = formatHistoryTime(item.timestamp);
    
    // รวม elements
    historyItem.appendChild(expressionDiv);
    historyItem.appendChild(resultDiv);
    historyItem.appendChild(timeDiv);
    
    // เพิ่ม event listeners
    addHistoryItemEventListeners(historyItem, item);
    
    // เพิ่มเอฟเฟกต์ fade in
    setTimeout(() => {
        historyItem.classList.add('fade-in');
    }, index * 50);
    
    return historyItem;
}

/**
 * เพิ่ม event listeners สำหรับรายการประวัติ
 * @param {HTMLElement} element - element ของรายการประวัติ
 * @param {Object} item - ข้อมูลรายการประวัติ
 */
function addHistoryItemEventListeners(element, item) {
    // คลิกเพื่อใช้ผลลัพธ์
    element.addEventListener('click', function() {
        useHistoryResult(item.result);
        
        // เพิ่มเอฟเฟกต์การเลือก
        element.classList.add('selected');
        setTimeout(() => {
            element.classList.remove('selected');
        }, 300);
    });
    
    // Double click เพื่อใช้นิพจน์ทั้งหมด
    element.addEventListener('dblclick', function() {
        useHistoryExpression(item.expression, item.result);
    });
    
    // Context menu สำหรับลบรายการ
    element.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        showHistoryContextMenu(e, item.id);
    });
    
    // Hover effects
    element.addEventListener('mouseenter', function() {
        element.style.transform = 'translateX(4px)';
    });
    
    element.addEventListener('mouseleave', function() {
        element.style.transform = 'translateX(0)';
    });
}

/**
 * ใช้ผลลัพธ์จากประวัติ
 * @param {number} result - ผลลัพธ์ที่ต้องการใช้
 */
function useHistoryResult(result) {
    currentNumber = String(result);
    shouldResetDisplay = true;
    waitingForOperand = false;
    
    updateMainDisplay(currentNumber);
    showDisplayMessage('ใช้ผลลัพธ์จากประวัติ', 1000);
}

/**
 * ใช้นิพจน์จากประวัติ
 * @param {string} expression - นิพจน์ที่ต้องการใช้
 * @param {number} result - ผลลัพธ์
 */
function useHistoryExpression(expression, result) {
    // แยกนิพจน์เพื่อหาค่าต่างๆ
    const parts = expression.split(' ');
    
    if (parts.length >= 3) {
        previousNumber = parseFloat(parts[0]);
        operator = convertSymbolToOperator(parts[1]);
        currentNumber = String(result);
        
        updateMainDisplay(currentNumber);
        updateHistoryDisplay(expression);
        
        showDisplayMessage('ใช้นิพจน์จากประวัติ', 1000);
    }
}

/**
 * แปลงสัญลักษณ์เป็น operator
 * @param {string} symbol - สัญลักษณ์
 * @returns {string} - operator
 */
function convertSymbolToOperator(symbol) {
    const symbolMap = {
        '+': '+',
        '-': '-',
        '×': '*',
        '÷': '/'
    };
    return symbolMap[symbol] || symbol;
}

/**
 * ล้างประวัติทั้งหมด
 */
function clearHistory() {
    if (calculationHistory.length === 0) {
        showDisplayMessage('ไม่มีประวัติให้ล้าง', 1000);
        return;
    }
    
    // แสดงการยืนยัน
    if (confirm('คุณต้องการล้างประวัติการคำนวณทั้งหมดหรือไม่?')) {
        calculationHistory = [];
        updateHistoryDisplay();
        clearHistoryFromStorage();
        showDisplayMessage('ล้างประวัติแล้ว', 1000);
        
        console.log('History cleared');
    }
}

/**
 * ลบรายการประวัติเฉพาะรายการ
 * @param {number} itemId - ID ของรายการที่ต้องการลบ
 */
function deleteHistoryItem(itemId) {
    const index = calculationHistory.findIndex(item => item.id === itemId);
    
    if (index !== -1) {
        calculationHistory.splice(index, 1);
        updateHistoryDisplay();
        saveHistoryToStorage();
        
        console.log('History item deleted:', itemId);
    }
}

/**
 * แสดง context menu สำหรับรายการประวัติ
 * @param {Event} event - mouse event
 * @param {number} itemId - ID ของรายการ
 */
function showHistoryContextMenu(event, itemId) {
    // สร้าง context menu แบบง่าย
    const contextMenu = document.createElement('div');
    contextMenu.className = 'context-menu';
    contextMenu.innerHTML = `
        <div class="context-menu-item" onclick="deleteHistoryItem(${itemId})">
            <i class="fas fa-trash"></i> ลบรายการนี้
        </div>
    `;
    
    // กำหนดตำแหน่ง
    contextMenu.style.position = 'fixed';
    contextMenu.style.left = event.clientX + 'px';
    contextMenu.style.top = event.clientY + 'px';
    contextMenu.style.zIndex = '1000';
    
    document.body.appendChild(contextMenu);
    
    // ลบ context menu เมื่อคลิกที่อื่น
    setTimeout(() => {
        document.addEventListener('click', function removeContextMenu() {
            if (contextMenu.parentNode) {
                contextMenu.parentNode.removeChild(contextMenu);
            }
            document.removeEventListener('click', removeContextMenu);
        });
    }, 100);
}

/**
 * จัดรูปแบบตัวเลขสำหรับประวัติ
 * @param {number} number - ตัวเลขที่ต้องการจัดรูปแบบ
 * @returns {string} - ตัวเลขที่จัดรูปแบบแล้ว
 */
function formatHistoryNumber(number) {
    if (!isFinite(number)) {
        return 'Error';
    }
    
    // จำกัดทศนิยมไม่เกิน 8 หลัก
    if (number % 1 !== 0) {
        return parseFloat(number.toFixed(8)).toString();
    }
    
    return number.toString();
}

/**
 * จัดรูปแบบเวลาสำหรับประวัติ
 * @param {Date} timestamp - เวลา
 * @returns {string} - เวลาที่จัดรูปแบบแล้ว
 */
function formatHistoryTime(timestamp) {
    const now = new Date();
    const diff = now - timestamp;
    
    // ถ้าเป็นวันเดียวกัน
    if (diff < 24 * 60 * 60 * 1000) {
        return timestamp.toLocaleTimeString('th-TH', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    
    // ถ้าเป็นคนละวัน
    return timestamp.toLocaleDateString('th-TH', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// ===== Local Storage Functions =====

/**
 * บันทึกประวัติลง localStorage
 */
function saveHistoryToStorage() {
    try {
        localStorage.setItem('calculatorHistory', JSON.stringify(calculationHistory));
    } catch (error) {
        console.warn('Could not save history to localStorage:', error);
    }
}

/**
 * โหลดประวัติจาก localStorage
 */
function loadHistoryFromStorage() {
    try {
        const savedHistory = localStorage.getItem('calculatorHistory');
        if (savedHistory) {
            calculationHistory = JSON.parse(savedHistory);
            
            // แปลง timestamp strings กลับเป็น Date objects
            calculationHistory.forEach(item => {
                item.timestamp = new Date(item.timestamp);
            });
            
            updateHistoryDisplay();
            console.log('History loaded from localStorage');
        }
    } catch (error) {
        console.warn('Could not load history from localStorage:', error);
        calculationHistory = [];
    }
}

/**
 * ล้างประวัติจาก localStorage
 */
function clearHistoryFromStorage() {
    try {
        localStorage.removeItem('calculatorHistory');
    } catch (error) {
        console.warn('Could not clear history from localStorage:', error);
    }
}

// ===== Export/Import Functions =====

/**
 * ส่งออกประวัติเป็นไฟล์ JSON
 */
function exportHistory() {
    if (calculationHistory.length === 0) {
        showDisplayMessage('ไม่มีประวัติให้ส่งออก', 1000);
        return;
    }
    
    const dataStr = JSON.stringify(calculationHistory, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `calculator-history-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showDisplayMessage('ส่งออกประวัติแล้ว', 1000);
}

// เพิ่ม CSS สำหรับ context menu และเอฟเฟกต์
function addHistoryStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .context-menu {
            background: white;
            border: 1px solid #ccc;
            border-radius: 4px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            padding: 4px 0;
            min-width: 120px;
        }
        
        .context-menu-item {
            padding: 8px 12px;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .context-menu-item:hover {
            background: #f0f0f0;
        }
        
        .history-item.selected {
            background: var(--primary-color) !important;
            color: white;
        }
        
        .history-time {
            font-size: 0.7rem;
            color: var(--text-light);
            margin-top: 2px;
        }
    `;
    document.head.appendChild(style);
}

// เริ่มต้นระบบประวัติ
document.addEventListener('DOMContentLoaded', function() {
    loadHistoryFromStorage();
    addHistoryStyles();
    console.log('History management initialized successfully!');
});