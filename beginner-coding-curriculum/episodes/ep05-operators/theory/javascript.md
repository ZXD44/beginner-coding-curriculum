# JavaScript: Operators and Expressions

## บทนำ (Introduction)

Operators ใน JavaScript เป็นสัญลักษณ์พิเศษที่ใช้ในการดำเนินการกับข้อมูล เช่น การคำนวณ การเปรียบเทียบ หรือการดำเนินการทางตรรกะ การเข้าใจ operators เป็นพื้นฐานสำคัญในการเขียนโปรแกรม

## 1. Arithmetic Operators (ตัวดำเนินการทางคณิตศาสตร์)

### การบวก (+)
```javascript
let a = 5;
let b = 3;
let sum = a + b;  // ผลลัพธ์: 8
console.log("5 + 3 =", sum);

// การบวกกับ string (String Concatenation)
let firstName = "สมชาย";
let lastName = "ใจดี";
let fullName = firstName + " " + lastName;  // ผลลัพธ์: "สมชาย ใจดี"
console.log("ชื่อเต็ม:", fullName);
```
### การลบ (-)
```javascript
let x = 10;
let y = 4;
let difference = x - y;  // ผลลัพธ์: 6
console.log("10 - 4 =", difference);

// การลบกับตัวแปร
let score = 100;
score = score - 15;  // หรือเขียนแบบสั้นได้เป็น score -= 15;
console.log("คะแนนหลังหัก:", score);  // ผลลัพธ์: 85
```
### การคูณ (*)
```javascript
let length = 5;
let width = 3;
let area = length * width;  // ผลลัพธ์: 15
console.log("พื้นที่สี่เหลี่ยม:", area, "ตารางหน่วย");

// การคูณกับทศนิยม
let price = 25.50;
let quantity = 3;
let total = price * quantity;  // ผลลัพธ์: 76.5
console.log("ราคารวม:", total, "บาท");
```
### การหาร (/)
```javascript
let dividend = 20;
let divisor = 4;
let quotient = dividend / divisor;  // ผลลัพธ์: 5
console.log("20 ÷ 4 =", quotient);

// การหารที่ได้ทศนิยม
let a = 10;
let b = 3;
let result = a / b;  // ผลลัพธ์: 3.3333333333333335
console.log("10 ÷ 3 =", result);
console.log("ปัดเศษ 2 ตำแหน่ง:", result.toFixed(2));  // ผลลัพธ์: "3.33"
```
### การหารเอาเศษ (%)
```javascript
let number = 17;
let remainder = number % 5;  // ผลลัพธ์: 2 (เพราะ 17 ÷ 5 = 3 เศษ 2)
console.log("17 mod 5 =", remainder);

// ตรวจสอบเลขคู่หรือเลขคี่
let num = 8;
if (num % 2 === 0) {
    console.log(num, "เป็นเลขคู่");
} else {
    console.log(num, "เป็นเลขคี่");
}
```
### การยกกำลัง (**)
```javascript
let base = 2;
let exponent = 3;
let power = base ** exponent;  // ผลลัพธ์: 8 (2³)
console.log("2³ =", power);

// ตัวอย่างการใช้งานจริง
let radius = 5;
let area = Math.PI * (radius ** 2);  // พื้นที่วงกลม
console.log("พื้นที่วงกลม รัศมี", radius, "=", area.toFixed(2));
```
### การเพิ่มค่า (++) และการลดค่า (--)
```javascript
let counter = 5;

// Pre-increment (เพิ่มค่าก่อน แล้วใช้งาน)
console.log("ค่าเดิม:", counter);  // 5
console.log("++counter:", ++counter);  // 6
console.log("ค่าหลัง pre-increment:", counter);  // 6

// Post-increment (ใช้งานก่อน แล้วเพิ่มค่า)
let score = 10;
console.log("score++:", score++);  // 10 (แสดงค่าเดิมก่อน)
console.log("ค่าหลัง post-increment:", score);  // 11

// Pre-decrement และ Post-decrement
let lives = 3;
console.log("--lives:", --lives);  // 2
console.log("lives--:", lives--);  // 2
console.log("ค่าสุดท้าย:", lives);  // 1
```
## 2. Comparison Operators (ตัวดำเนินการเปรียบเทียบ)

### เท่ากับ (== และ ===)
```javascript
// == (เปรียบเทียบค่า โดยแปลงชนิดข้อมูลอัตโนมัติ)
console.log(5 == "5");    // true (แปลง "5" เป็น 5)
console.log(true == 1);   // true (แปลง true เป็น 1)
console.log(false == 0);  // true (แปลง false เป็น 0)

// === (เปรียบเทียบค่าและชนิดข้อมูล - แนะนำให้ใช้)
console.log(5 === "5");    // false (ชนิดข้อมูลต่างกัน)
console.log(5 === 5);      // true
console.log(true === 1);   // false (ชนิดข้อมูลต่างกัน)

// ตัวอย่างการใช้งานจริง
let userInput = "18";
let minimumAge = 18;

if (userInput == minimumAge) {
    console.log("อายุพอ (ใช้ ==)");  // จะทำงาน
}

if (userInput === minimumAge) {
    console.log("อายุพอ (ใช้ ===)");  // จะไม่ทำงาน
}
```
### ไม่เท่ากับ (!= และ !==)
```javascript
// != (เปรียบเทียบค่า โดยแปลงชนิดข้อมูลอัตโนมัติ)
console.log(5 != "3");    // true
console.log(5 != "5");    // false (แปลง "5" เป็น 5)

// !== (เปรียบเทียบค่าและชนิดข้อมูล - แนะนำให้ใช้)
console.log(5 !== "5");   // true (ชนิดข้อมูลต่างกัน)
console.log(5 !== 5);     // false

// ตัวอย่างการใช้งาน
let password = "123456";
let confirmPassword = "123456";

if (password !== confirmPassword) {
    console.log("รหัสผ่านไม่ตรงกัน");
} else {
    console.log("รหัสผ่านตรงกัน");
}
```
### มากกว่า (>) และน้อยกว่า (<)
```javascript
let score1 = 85;
let score2 = 92;

console.log(score2 > score1);   // true (92 > 85)
console.log(score1 < score2);   // true (85 < 92)

// ตัวอย่างการใช้งานจริง
let temperature = 35;

if (temperature > 30) {
    console.log("อากาศร้อน");
} else if (temperature < 20) {
    console.log("อากาศเย็น");
} else {
    console.log("อากาศปกติ");
}

// การเปรียบเทียบ string
let name1 = "Alice";
let name2 = "Bob";
console.log(name1 < name2);  // true (เรียงตามตัวอักษร A มาก่อน B)
```
### มากกว่าหรือเท่ากับ (>=) และน้อยกว่าหรือเท่ากับ (<=)
```javascript
let minScore = 60;
let studentScore = 75;

if (studentScore >= minScore) {
    console.log("ผ่านเกณฑ์");  // จะทำงาน
} else {
    console.log("ไม่ผ่านเกณฑ์");
}

// ตัวอย่างการตรวจสอบช่วงอายุ
let age = 18;

if (age >= 18 && age <= 65) {
    console.log("อายุในช่วงทำงาน");
} else {
    console.log("อายุไม่ในช่วงทำงาน");
}
```
## 3. Logical Operators (ตัวดำเนินการทางตรรกะ)

### AND (&&)
```javascript
// ทั้งสองเงื่อนไขต้องเป็น true
let hasLicense = true;
let hasInsurance = true;
let age = 25;

if (hasLicense && hasInsurance && age >= 18) {
    console.log("สามารถขับรถได้");  // จะทำงาน
} else {
    console.log("ไม่สามารถขับรถได้");
}

// Short-circuit evaluation
let user = { name: "John", age: 30 };
user && user.name && console.log("ชื่อผู้ใช้:", user.name);  // จะแสดง "ชื่อผู้ใช้: John"

// ตัวอย่างการตรวจสอบหลายเงื่อนไข
let username = "admin";
let password = "12345";
let isLoggedIn = false;

if (username === "admin" && password === "12345" && !isLoggedIn) {
    isLoggedIn = true;
    console.log("เข้าสู่ระบบสำเร็จ");
}
```
### OR (||)
```javascript
// เงื่อนไขใดเงื่อนไขหนึ่งเป็น true ก็พอ
let isWeekend = true;
let isHoliday = false;

if (isWeekend || isHoliday) {
    console.log("วันหยุด");  // จะทำงาน
} else {
    console.log("วันทำงาน");
}

// การใช้ || สำหรับกำหนดค่าเริ่มต้น
let userName = "";
let displayName = userName || "ผู้ใช้ไม่ระบุชื่อ";
console.log("ชื่อที่แสดง:", displayName);  // "ผู้ใช้ไม่ระบุชื่อ"

// ตัวอย่างการตรวจสอบสิทธิ์
let isAdmin = false;
let isModerator = true;
let isOwner = false;

if (isAdmin || isModerator || isOwner) {
    console.log("มีสิทธิ์จัดการ");  // จะทำงาน
} else {
    console.log("ไม่มีสิทธิ์จัดการ");
}
```
### NOT (!)
```javascript
// กลับค่าความจริง
let isLoggedIn = false;
let isGuest = !isLoggedIn;  // true

console.log("เข้าสู่ระบบ:", isLoggedIn);  // false
console.log("เป็นแขก:", isGuest);        // true

// การใช้ ! กับเงื่อนไข
let isEmpty = "";
if (!isEmpty) {
    console.log("ข้อมูลว่าง");  // จะทำงาน
}

// Double negation (!!) - แปลงเป็น boolean
let value1 = "hello";
let value2 = "";
let value3 = 0;
let value4 = null;

console.log("!!'hello':", !!value1);  // true
console.log("!!'':", !!value2);       // false
console.log("!!0:", !!value3);        // false
console.log("!!null:", !!value4);     // false

// ตัวอย่างการใช้งานจริง
let userInput = "   ";
if (!userInput.trim()) {
    console.log("กรุณากรอกข้อมูล");
}
```
## 4. Assignment Operators (ตัวดำเนินการกำหนดค่า)

### การกำหนดค่าพื้นฐาน (=)
```javascript
let name = "สมชาย";
let age = 25;
let isStudent = true;

console.log("ชื่อ:", name);
console.log("อายุ:", age);
console.log("เป็นนักเรียน:", isStudent);
```
### การกำหนดค่าแบบรวม
```javascript
let score = 100;

// การบวกแล้วกำหนดค่า (+=)
score += 10;  // เหมือนกับ score = score + 10;
console.log("คะแนนหลังเพิ่ม:", score);  // 110

// การลบแล้วกำหนดค่า (-=)
score -= 5;   // เหมือนกับ score = score - 5;
console.log("คะแนนหลังลด:", score);     // 105

// การคูณแล้วกำหนดค่า (*=)
let multiplier = 2;
score *= multiplier;  // เหมือนกับ score = score * multiplier;
console.log("คะแนนหลังคูณ:", score);    // 210

// การหารแล้วกำหนดค่า (/=)
score /= 3;   // เหมือนกับ score = score / 3;
console.log("คะแนนหลังหาร:", score);    // 70

// การหารเอาเศษแล้วกำหนดค่า (%=)
score %= 60;  // เหมือนกับ score = score % 60;
console.log("คะแนนหลัง mod:", score);   // 10

// การยกกำลังแล้วกำหนดค่า (**=)
let base = 2;
base **= 3;   // เหมือนกับ base = base ** 3;
console.log("2 ยกกำลัง 3:", base);      // 8
```
## 5. Operator Precedence (ลำดับการดำเนินการ)

```javascript
// ลำดับการดำเนินการ (จากสูงไปต่ำ)
// 1. () - วงเล็บ
// 2. ** - ยกกำลัง
// 3. *, /, % - คูณ, หาร, หารเอาเศษ
// 4. +, - - บวก, ลบ
// 5. <, <=, >, >= - เปรียบเทียบ
// 6. ==, ===, !=, !== - เท่ากับ, ไม่เท่ากับ
// 7. && - AND
// 8. || - OR
// 9. = - กำหนดค่า

let result1 = 2 + 3 * 4;        // ผลลัพธ์: 14 (ไม่ใช่ 20)
let result2 = (2 + 3) * 4;      // ผลลัพธ์: 20
let result3 = 2 ** 3 * 4;       // ผลลัพธ์: 32 (8 * 4)
let result4 = 2 ** (3 * 4);     // ผลลัพธ์: 4096 (2^12)

console.log("2 + 3 * 4 =", result1);
console.log("(2 + 3) * 4 =", result2);
console.log("2 ** 3 * 4 =", result3);
console.log("2 ** (3 * 4) =", result4);

// ตัวอย่างที่ซับซ้อน
let a = 5;
let b = 10;
let c = 15;

let complexResult = a + b * c > 100 && a < b || c % 5 === 0;
// การดำเนินการ: 5 + (10 * 15) > 100 && 5 < 10 || 15 % 5 === 0
// = 5 + 150 > 100 && true || 0 === 0
// = 155 > 100 && true || true
// = true && true || true
// = true || true
// = true
console.log("ผลลัพธ์ซับซ้อน:", complexResult);  // true
```
## 6. ตัวอย่างการใช้งานจริง

### เครื่องคิดเลขง่าย
```javascript
function calculator(num1, operator, num2) {
    let result;
    
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 !== 0) {
                result = num1 / num2;
            } else {
                return "ไม่สามารถหารด้วย 0 ได้";
            }
            break;
        case '%':
            result = num1 % num2;
            break;
        case '**':
            result = num1 ** num2;
            break;
        default:
            return "ตัวดำเนินการไม่ถูกต้อง";
    }
    
    return `${num1} ${operator} ${num2} = ${result}`;
}

console.log(calculator(10, '+', 5));   // "10 + 5 = 15"
console.log(calculator(10, '/', 3));   // "10 / 3 = 3.3333333333333335"
console.log(calculator(2, '**', 8));   // "2 ** 8 = 256"
```
### ระบบให้คะแนน
```javascript
function gradeCalculator(score) {
    let grade;
    let status;
    
    if (score >= 80) {
        grade = 'A';
        status = 'ดีเยี่ยม';
    } else if (score >= 70) {
        grade = 'B';
        status = 'ดี';
    } else if (score >= 60) {
        grade = 'C';
        status = 'พอใช้';
    } else if (score >= 50) {
        grade = 'D';
        status = 'ต้องปรับปรุง';
    } else {
        grade = 'F';
        status = 'ไม่ผ่าน';
    }
    
    let isPassed = score >= 50;
    
    return {
        score: score,
        grade: grade,
        status: status,
        passed: isPassed
    };
}

let studentScore = 75;
let result = gradeCalculator(studentScore);
console.log(`คะแนน: ${result.score}`);
console.log(`เกรด: ${result.grade}`);
console.log(`สถานะ: ${result.status}`);
console.log(`ผ่าน: ${result.passed ? 'ใช่' : 'ไม่'}`);
```
## สรุป (Summary)

Operators ใน JavaScript มีหลายประเภท:

1. **Arithmetic Operators**: +, -, *, /, %, **, ++, --
2. **Comparison Operators**: ==, ===, !=, !==, >, <, >=, <=
3. **Logical Operators**: &&, ||, !
4. **Assignment Operators**: =, +=, -=, *=, /=, %=, **=

**ข้อควรจำ**:
- ใช้ === แทน == เพื่อความปลอดภัย
- เข้าใจ operator precedence
- ใช้วงเล็บเมื่อไม่แน่ใจลำดับการดำเนินการ
- ระวัง short-circuit evaluation ใน && และ ||

**เทคนิคที่ดี**:
- ใช้ชื่อตัวแปรที่มีความหมาย
- เขียนโค้ดให้อ่านง่าย
- ทดสอบกรณีขอบเขต (edge cases)
- ใช้ comments อธิบายโค้ดที่ซับซ้อน