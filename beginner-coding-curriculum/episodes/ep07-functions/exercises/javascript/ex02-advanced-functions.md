# แบบฝึกหัดที่ 2: ฟังก์ชันขั้นสูง

## โจทย์ที่ 1: ฟังก์ชันที่ส่งกลับหลายค่า

สร้างฟังก์ชันชื่อ `getCircleInfo` ที่รับรัศมีของวงกลม และส่งกลับ Object ที่มีข้อมูลเส้นรอบวงและพื้นที่

**สูตร:**
- เส้นรอบวง = 2 × π × รัศมี
- พื้นที่ = π × รัศมี²

**ตัวอย่างการใช้งาน:**
```javascript
const circle = getCircleInfo(5);
console.log(circle);
// { radius: 5, circumference: 31.42, area: 78.54 }
```

**คำใบ้:**
- ใช้ `Math.PI` สำหรับค่า π
- ใช้ `Math.round()` หรือ `toFixed()` สำหรับปัดเศษ

<details>
<summary>เฉลย</summary>

```javascript
function getCircleInfo(radius) {
    const circumference = 2 * Math.PI * radius;
    const area = Math.PI * radius * radius;
    
    return {
        radius: radius,
        circumference: Math.round(circumference * 100) / 100,
        area: Math.round(area * 100) / 100
    };
}
```
</details>

---

## โจทย์ที่ 2: Higher-Order Function

สร้างฟังก์ชันชื่อ `processArray` ที่รับ array และฟังก์ชัน แล้วใช้ฟังก์ชันนั้นกับทุกตัวใน array

**ตัวอย่างการใช้งาน:**
```javascript
const numbers = [1, 2, 3, 4, 5];
const doubled = processArray(numbers, x => x * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

const squared = processArray(numbers, x => x * x);
console.log(squared); // [1, 4, 9, 16, 25]
```

**คำใบ้:**
- ใช้ loop เพื่อประมวลผลทุกตัวใน array
- เรียกใช้ฟังก์ชันที่ส่งมาเป็น parameter

<details>
<summary>เฉลย</summary>

```javascript
function processArray(arr, fn) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(fn(arr[i]));
    }
    return result;
}

// หรือใช้ map
function processArray(arr, fn) {
    return arr.map(fn);
}
```
</details>

---

## โจทย์ที่ 3: Closure

สร้างฟังก์ชันชื่อ `createCounter` ที่ส่งกลับฟังก์ชันที่สามารถนับเลขได้ โดยเริ่มจากค่าที่กำหนด

**ตัวอย่างการใช้งาน:**
```javascript
const counter1 = createCounter(0);
const counter2 = createCounter(10);

console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter2()); // 11
console.log(counter1()); // 3
```

**คำใบ้:**
- ใช้ closure เพื่อเก็บค่า count
- ส่งกลับฟังก์ชันที่เพิ่มค่าและส่งกลับ

<details>
<summary>เฉลย</summary>

```javascript
function createCounter(start = 0) {
    let count = start;
    
    return function() {
        count++;
        return count;
    };
}
```
</details>

---

## โจทย์ที่ 4: ฟังก์ชันตรวจสอบรหัสผ่าน

สร้างฟังก์ชันชื่อ `validatePassword` ที่ตรวจสอบรหัสผ่านตามเงื่อนไข:
- ยาวอย่างน้อย 8 ตัวอักษร
- มีตัวอักษรใหญ่อย่างน้อย 1 ตัว
- มีตัวเลขอย่างน้อย 1 ตัว

**ตัวอย่างการใช้งาน:**
```javascript
console.log(validatePassword("password")); 
// { valid: false, errors: ["ต้องมีตัวอักษรใหญ่", "ต้องมีตัวเลข"] }

console.log(validatePassword("Password123")); 
// { valid: true, errors: [] }
```

**คำใบ้:**
- ใช้ regular expressions หรือ loop
- ส่งกลับ object ที่มี valid และ errors

<details>
<summary>เฉลย</summary>

```javascript
function validatePassword(password) {
    const errors = [];
    
    if (password.length < 8) {
        errors.push("ต้องมีอย่างน้อย 8 ตัวอักษร");
    }
    
    if (!/[A-Z]/.test(password)) {
        errors.push("ต้องมีตัวอักษรใหญ่");
    }
    
    if (!/[0-9]/.test(password)) {
        errors.push("ต้องมีตัวเลข");
    }
    
    return {
        valid: errors.length === 0,
        errors: errors
    };
}
```
</details>

---

## โจทย์ที่ 5: ฟังก์ชันคำนวณสถิติ

สร้างฟังก์ชันชื่อ `calculateStats` ที่รับ array ของตัวเลข และส่งกลับสถิติต่างๆ

**ตัวอย่างการใช้งาน:**
```javascript
const numbers = [10, 20, 30, 40, 50];
const stats = calculateStats(numbers);
console.log(stats);
// { 
//   count: 5, 
//   sum: 150, 
//   average: 30, 
//   min: 10, 
//   max: 50 
// }
```

**คำใบ้:**
- ใช้ built-in functions เช่น `Math.min()`, `Math.max()`
- คำนวณค่าเฉลี่ย = ผลรวม ÷ จำนวน

<details>
<summary>เฉลย</summary>

```javascript
function calculateStats(numbers) {
    if (numbers.length === 0) {
        return { error: "Array ว่าง" };
    }
    
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const average = sum / numbers.length;
    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    
    return {
        count: numbers.length,
        sum: sum,
        average: Math.round(average * 100) / 100,
        min: min,
        max: max
    };
}
```
</details>

---

## โจทย์ที่ 6: ฟังก์ชันจัดการ Array

สร้างฟังก์ชันชื่อ `arrayUtils` ที่ส่งกลับ object ที่มีฟังก์ชันต่างๆ สำหรับจัดการ array

**ตัวอย่างการใช้งาน:**
```javascript
const utils = arrayUtils();
const numbers = [1, 2, 3, 4, 5];

console.log(utils.double(numbers)); // [2, 4, 6, 8, 10]
console.log(utils.filter(numbers, x => x > 3)); // [4, 5]
console.log(utils.sum(numbers)); // 15
```

**คำใบ้:**
- ส่งกลับ object ที่มี methods ต่างๆ
- ใช้ arrow functions สำหรับ methods

<details>
<summary>เฉลย</summary>

```javascript
function arrayUtils() {
    return {
        double: (arr) => arr.map(x => x * 2),
        filter: (arr, condition) => arr.filter(condition),
        sum: (arr) => arr.reduce((acc, num) => acc + num, 0),
        average: (arr) => arr.reduce((acc, num) => acc + num, 0) / arr.length,
        max: (arr) => Math.max(...arr),
        min: (arr) => Math.min(...arr)
    };
}
```
</details>

---

## โจทย์ที่ 7: Callback Function

สร้างฟังก์ชันชื่อ `fetchData` ที่จำลองการดึงข้อมูลแบบ asynchronous โดยใช้ `setTimeout` และ callback

**ตัวอย่างการใช้งาน:**
```javascript
fetchData("user123", function(error, data) {
    if (error) {
        console.log("Error:", error);
    } else {
        console.log("Data:", data);
    }
});
```

**คำใบ้:**
- ใช้ `setTimeout` เพื่อจำลองความล่าช้า
- เรียก callback พร้อมกับ error หรือ data

<details>
<summary>เฉลย</summary>

```javascript
function fetchData(userId, callback) {
    console.log(`กำลังดึงข้อมูลของ ${userId}...`);
    
    setTimeout(() => {
        // จำลองการสุ่มว่าจะสำเร็จหรือไม่
        const success = Math.random() > 0.3;
        
        if (success) {
            const data = {
                id: userId,
                name: "สมชาย ใจดี",
                email: "somchai@example.com"
            };
            callback(null, data);
        } else {
            callback("ไม่สามารถดึงข้อมูลได้", null);
        }
    }, 2000);
}
```
</details>

---

## โจทย์ที่ 8: Function Composition

สร้างฟังก์ชันชื่อ `compose` ที่รับฟังก์ชันหลายตัว และส่งกลับฟังก์ชันที่รวมการทำงานของฟังก์ชันเหล่านั้น

**ตัวอย่างการใช้งาน:**
```javascript
const add5 = x => x + 5;
const multiply2 = x => x * 2;
const subtract3 = x => x - 3;

const combined = compose(subtract3, multiply2, add5);
console.log(combined(10)); // ((10 + 5) * 2) - 3 = 27
```

**คำใบ้:**
- ฟังก์ชันจะทำงานจากขวาไปซ้าย
- ใช้ `reduce` หรือ loop

<details>
<summary>เฉลย</summary>

```javascript
function compose(...functions) {
    return function(value) {
        return functions.reduceRight((acc, fn) => fn(acc), value);
    };
}

// หรือใช้ arrow function
const compose = (...functions) => (value) => 
    functions.reduceRight((acc, fn) => fn(acc), value);
```
</details>

---

## โจทย์ที่ 9: Memoization

สร้างฟังก์ชันชื่อ `memoize` ที่ทำให้ฟังก์ชันจำผลลัพธ์ที่เคยคำนวณแล้ว

**ตัวอย่างการใช้งาน:**
```javascript
const slowFunction = (n) => {
    console.log(`คำนวณ ${n}...`);
    // จำลองการคำนวณที่ช้า
    let result = 0;
    for (let i = 0; i < n * 1000000; i++) {
        result += i;
    }
    return result;
};

const fastFunction = memoize(slowFunction);
console.log(fastFunction(5)); // คำนวณครั้งแรก (ช้า)
console.log(fastFunction(5)); // ใช้ค่าที่จำไว้ (เร็ว)
```

**คำใบ้:**
- ใช้ object หรือ Map เพื่อเก็บผลลัพธ์
- ตรวจสอบว่าเคยคำนวณแล้วหรือไม่

<details>
<summary>เฉลย</summary>

```javascript
function memoize(fn) {
    const cache = {};
    
    return function(...args) {
        const key = JSON.stringify(args);
        
        if (key in cache) {
            console.log("ใช้ค่าที่จำไว้");
            return cache[key];
        }
        
        const result = fn.apply(this, args);
        cache[key] = result;
        return result;
    };
}
```
</details>

---

## โจทย์ที่ 10: Event Emitter (ง่าย)

สร้างฟังก์ชันชื่อ `createEventEmitter` ที่ส่งกลับ object ที่สามารถ subscribe และ emit events ได้

**ตัวอย่างการใช้งาน:**
```javascript
const emitter = createEventEmitter();

emitter.on('message', (data) => {
    console.log('ได้รับข้อความ:', data);
});

emitter.emit('message', 'สวัสดี!'); // ได้รับข้อความ: สวัสดี!
```

**คำใบ้:**
- ใช้ object เพื่อเก็บ event listeners
- `on` สำหรับ subscribe, `emit` สำหรับ trigger

<details>
<summary>เฉลย</summary>

```javascript
function createEventEmitter() {
    const events = {};
    
    return {
        on(eventName, callback) {
            if (!events[eventName]) {
                events[eventName] = [];
            }
            events[eventName].push(callback);
        },
        
        emit(eventName, data) {
            if (events[eventName]) {
                events[eventName].forEach(callback => {
                    callback(data);
                });
            }
        },
        
        off(eventName, callback) {
            if (events[eventName]) {
                events[eventName] = events[eventName].filter(cb => cb !== callback);
            }
        }
    };
}
```
</details>