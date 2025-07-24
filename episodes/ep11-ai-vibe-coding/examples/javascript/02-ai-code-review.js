/**
 * ตัวอย่างการใช้ AI ตรวจสอบและปรับปรุงโค้ด JavaScript
 * 
 * ไฟล์นี้แสดงตัวอย่างการใช้ AI ในการ:
 * 1. ตรวจสอบโค้ดที่มีปัญหา
 * 2. แนะนำการปรับปรุง
 * 3. รีแฟคเตอร์โค้ด
 */

// ===== ตัวอย่างที่ 1: โค้ดที่มีปัญหา =====

/**
 * โค้ดต้นฉบับ (มีปัญหาหลายอย่าง)
 * 
 * Prompt สำหรับ AI:
 * "ช่วยตรวจสอบโค้ด JavaScript นี้และแนะนำการปรับปรุง:
 * 
 * function calculateTotal(items) {
 *     var total = 0;
 *     for (var i = 0; i < items.length; i++) {
 *         if (items[i].price) {
 *             total = total + items[i].price * items[i].quantity;
 *         }
 *     }
 *     return total;
 * }
 * "
 */

// โค้ดต้นฉบับ (มีปัญหา)
function calculateTotalOld(items) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i].price) {
            total = total + items[i].price * items[i].quantity;
        }
    }
    return total;
}

/**
 * ปัญหาที่ AI ชี้ให้เห็น:
 * 1. ใช้ var แทน const/let
 * 2. ไม่มี input validation
 * 3. ไม่จัดการกับ undefined/null values
 * 4. ไม่มี error handling
 * 5. ไม่มี JSDoc comments
 * 6. ใช้ for loop แบบเก่า
 */

// โค้ดหลังปรับปรุงตาม AI suggestions
/**
 * คำนวณราคารวมของสินค้าในตะกร้า
 * @param {Array} items - อาร์เรย์ของสินค้า
 * @param {number} items[].price - ราคาต่อหน่วย
 * @param {number} items[].quantity - จำนวน
 * @returns {number} ราคารวม
 * @throws {Error} เมื่อ input ไม่ถูกต้อง
 */
function calculateTotal(items) {
    // Input validation
    if (!Array.isArray(items)) {
        throw new Error('Items must be an array');
    }
    
    if (items.length === 0) {
        return 0;
    }
    
    let total = 0;
    
    for (const item of items) {
        // ตรวจสอบโครงสร้างของ item
        if (!item || typeof item !== 'object') {
            console.warn('Invalid item found, skipping:', item);
            continue;
        }
        
        const price = parseFloat(item.price) || 0;
        const quantity = parseInt(item.quantity) || 0;
        
        // ตรวจสอบค่าที่ถูกต้อง
        if (price < 0 || quantity < 0) {
            console.warn('Invalid price or quantity:', { price, quantity });
            continue;
        }
        
        total += price * quantity;
    }
    
    // ปัดเศษเป็น 2 ตำแหน่ง
    return Math.round(total * 100) / 100;
}

// ===== ตัวอย่างที่ 2: การรีแฟคเตอร์โค้ดซับซ้อน =====

/**
 * โค้ดต้นฉบับ (ซับซ้อนและอ่านยาก)
 * 
 * Prompt สำหรับ AI:
 * "ช่วยรีแฟคเตอร์โค้ดนี้ให้อ่านง่ายและมีประสิทธิภาพมากขึ้น"
 */

// โค้ดต้นฉบับ (ซับซ้อน)
function processUserDataOld(users) {
    var result = [];
    for (var i = 0; i < users.length; i++) {
        if (users[i].age >= 18 && users[i].status === 'active') {
            var user = {
                id: users[i].id,
                name: users[i].firstName + ' ' + users[i].lastName,
                email: users[i].email.toLowerCase(),
                age: users[i].age,
                isAdult: users[i].age >= 18,
                accountType: users[i].isPremium ? 'premium' : 'basic'
            };
            result.push(user);
        }
    }
    return result.sort(function(a, b) {
        return a.name.localeCompare(b.name);
    });
}

/**
 * AI แนะนำการปรับปรุง:
 * 1. ใช้ modern JavaScript features (arrow functions, destructuring)
 * 2. แยกฟังก์ชันย่อยออกมา
 * 3. ใช้ functional programming approach
 * 4. เพิ่ม type checking และ validation
 */

// Helper functions (แยกออกมาตาม AI suggestion)
const createFullName = (firstName, lastName) => {
    if (!firstName || !lastName) {
        return firstName || lastName || 'Unknown';
    }
    return `${firstName.trim()} ${lastName.trim()}`;
};

const normalizeEmail = (email) => {
    if (typeof email !== 'string') return '';
    return email.toLowerCase().trim();
};

const determineAccountType = (isPremium) => {
    return isPremium ? 'premium' : 'basic';
};

const isEligibleUser = (user) => {
    return user && 
           typeof user.age === 'number' && 
           user.age >= 18 && 
           user.status === 'active';
};

// โค้ดหลังรีแฟคเตอร์
/**
 * ประมวลผลข้อมูลผู้ใช้ที่มีสิทธิ์ (อายุ >= 18 และสถานะ active)
 * @param {Array} users - อาร์เรย์ของข้อมูลผู้ใช้
 * @returns {Array} อาร์เรย์ของผู้ใช้ที่ประมวลผลแล้ว เรียงตามชื่อ
 */
function processUserData(users) {
    if (!Array.isArray(users)) {
        throw new Error('Users must be an array');
    }
    
    return users
        .filter(isEligibleUser)
        .map(user => ({
            id: user.id,
            name: createFullName(user.firstName, user.lastName),
            email: normalizeEmail(user.email),
            age: user.age,
            isAdult: user.age >= 18,
            accountType: determineAccountType(user.isPremium)
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
}

// ===== ตัวอย่างที่ 3: การปรับปรุง Performance =====

/**
 * โค้ดที่มีปัญหา Performance
 * 
 * Prompt สำหรับ AI:
 * "โค้ดนี้ทำงานช้า ช่วยปรับปรุงประสิทธิภาพ:
 * 
 * function findDuplicates(arr) {
 *     const duplicates = [];
 *     for (let i = 0; i < arr.length; i++) {
 *         for (let j = i + 1; j < arr.length; j++) {
 *             if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
 *                 duplicates.push(arr[i]);
 *             }
 *         }
 *     }
 *     return duplicates;
 * }
 * "
 */

// โค้ดต้นฉบับ (O(n³) - ช้า)
function findDuplicatesOld(arr) {
    const duplicates = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
                duplicates.push(arr[i]);
            }
        }
    }
    return duplicates;
}

/**
 * AI แนะนำการปรับปรุง:
 * 1. ใช้ Set แทน Array สำหรับการค้นหา
 * 2. ลด time complexity จาก O(n³) เป็น O(n)
 * 3. ใช้ Map เพื่อนับจำนวน
 */

// โค้ดหลังปรับปรุง (O(n) - เร็ว)
/**
 * หาค่าที่ซ้ำกันในอาร์เรย์
 * @param {Array} arr - อาร์เรย์ที่ต้องการตรวจสอบ
 * @returns {Array} อาร์เรย์ของค่าที่ซ้ำกัน
 */
function findDuplicates(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('Input must be an array');
    }
    
    const seen = new Set();
    const duplicates = new Set();
    
    for (const item of arr) {
        if (seen.has(item)) {
            duplicates.add(item);
        } else {
            seen.add(item);
        }
    }
    
    return Array.from(duplicates);
}

// Alternative approach ที่ AI แนะนำ (ถ้าต้องการนับจำนวน)
function findDuplicatesWithCount(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('Input must be an array');
    }
    
    const countMap = new Map();
    
    // นับจำนวนแต่ละค่า
    for (const item of arr) {
        countMap.set(item, (countMap.get(item) || 0) + 1);
    }
    
    // กรองเฉพาะค่าที่ซ้ำ
    const duplicates = [];
    for (const [value, count] of countMap) {
        if (count > 1) {
            duplicates.push({ value, count });
        }
    }
    
    return duplicates;
}

// ===== ตัวอย่างที่ 4: การปรับปรุง Error Handling =====

/**
 * โค้ดที่ไม่มี Error Handling
 * 
 * Prompt สำหรับ AI:
 * "เพิ่ม error handling ที่เหมาะสมให้กับโค้ดนี้"
 */

// โค้ดต้นฉบับ (ไม่มี error handling)
function fetchUserDataOld(userId) {
    const response = fetch(`/api/users/${userId}`);
    const data = response.json();
    return data.user;
}

/**
 * AI แนะนำการเพิ่ม:
 * 1. Async/await handling
 * 2. Try-catch blocks
 * 3. Response validation
 * 4. Custom error messages
 */

// โค้ดหลังปรับปรุง
/**
 * ดึงข้อมูลผู้ใช้จาก API
 * @param {string|number} userId - ID ของผู้ใช้
 * @returns {Promise<Object>} ข้อมูลผู้ใช้
 * @throws {Error} เมื่อเกิดข้อผิดพลาดในการดึงข้อมูล
 */
async function fetchUserData(userId) {
    // Input validation
    if (!userId) {
        throw new Error('User ID is required');
    }
    
    try {
        const response = await fetch(`/api/users/${userId}`);
        
        // ตรวจสอบ HTTP status
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`User with ID ${userId} not found`);
            } else if (response.status === 403) {
                throw new Error('Access denied');
            } else {
                throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
            }
        }
        
        const data = await response.json();
        
        // ตรวจสอบโครงสร้างข้อมูล
        if (!data || !data.user) {
            throw new Error('Invalid response format');
        }
        
        return data.user;
        
    } catch (error) {
        // Log error สำหรับ debugging
        console.error('Error fetching user data:', error);
        
        // Re-throw เพื่อให้ caller จัดการต่อ
        if (error instanceof TypeError) {
            throw new Error('Network error: Please check your connection');
        }
        
        throw error;
    }
}

// ===== การทดสอบและเปรียบเทียบ =====

console.log('=== ทดสอบการปรับปรุงโค้ด ===');

// ทดสอบ calculateTotal
const testItems = [
    { price: 100, quantity: 2 },
    { price: 50, quantity: 3 },
    { price: 'invalid', quantity: 1 }, // จะถูกข้าม
    { price: 200, quantity: 1 }
];

console.log('ราคารวม:', calculateTotal(testItems)); // 550

// ทดสอบ findDuplicates
const testArray = [1, 2, 3, 2, 4, 5, 3, 6, 1];
console.log('ค่าที่ซ้ำ:', findDuplicates(testArray)); // [2, 3, 1]
console.log('ค่าที่ซ้ำพร้อมจำนวน:', findDuplicatesWithCount(testArray));

// ทดสอบ processUserData
const testUsers = [
    { 
        id: 1, 
        firstName: 'สมชาย', 
        lastName: 'ใจดี', 
        email: 'SOMCHAI@EXAMPLE.COM', 
        age: 25, 
        status: 'active', 
        isPremium: true 
    },
    { 
        id: 2, 
        firstName: 'สมหญิง', 
        lastName: 'รักดี', 
        email: 'somying@example.com', 
        age: 17, 
        status: 'active', 
        isPremium: false 
    },
    { 
        id: 3, 
        firstName: 'สมศักดิ์', 
        lastName: 'มีดี', 
        email: 'somsak@example.com', 
        age: 30, 
        status: 'active', 
        isPremium: false 
    }
];

console.log('ผู้ใช้ที่ประมวลผลแล้ว:', processUserData(testUsers));

/**
 * สรุปบทเรียนจากการใช้ AI ตรวจสอบโค้ด:
 * 
 * 1. AI ช่วยชี้ปัญหาที่เราอาจมองข้าม
 * 2. แนะนำ best practices และ modern JavaScript features
 * 3. ช่วยปรับปรุงประสิทธิภาพและความปลอดภัย
 * 4. แนะนำการแยกฟังก์ชันให้เล็กลงและอ่านง่ายขึ้น
 * 5. เพิ่ม error handling และ input validation
 * 6. ปรับปรุง documentation และ comments
 * 
 * ข้อควรระวัง:
 * - ต้องเข้าใจคำแนะนำของ AI ก่อนนำไปใช้
 * - ทดสอบโค้ดหลังปรับปรุงเสมอ
 * - AI อาจแนะนำวิธีที่ซับซ้อนเกินความจำเป็น
 */