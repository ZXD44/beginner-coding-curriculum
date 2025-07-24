# แบบฝึกหัดที่ 1: ฟังก์ชันพื้นฐาน

## โจทย์ที่ 1: สร้างฟังก์ชันทักทาย

สร้างฟังก์ชันชื่อ `greetUser` ที่รับชื่อผู้ใช้เป็น parameter และแสดงข้อความทักทาย

**ตัวอย่างการใช้งาน:**
```javascript
greetUser("สมชาย");
// แสดงผล: สวัสดี สมชาย! ยินดีต้อนรับ
```

**คำใบ้:**
- ใช้ `function` keyword หรือ arrow function
- ใช้ `console.log()` ในการแสดงผล
- ใช้ template literals (`${}`) สำหรับแทรกตัวแปร

<details>
<summary>เฉลย</summary>

```javascript
function greetUser(name) {
    console.log(`สวัสดี ${name}! ยินดีต้อนรับ`);
}

// หรือใช้ arrow function
const greetUser = (name) => {
    console.log(`สวัสดี ${name}! ยินดีต้อนรับ`);
};
```
</details>

---

## โจทย์ที่ 2: ฟังก์ชันคำนวณ

สร้างฟังก์ชันชื่อ `calculateSum` ที่รับตัวเลข 2 ตัว และส่งกลับผลรวม

**ตัวอย่างการใช้งาน:**
```javascript
const result = calculateSum(5, 3);
console.log(result); // 8
```

**คำใบ้:**
- ใช้ `return` เพื่อส่งค่ากลับ
- รับ parameters 2 ตัว

<details>
<summary>เฉลย</summary>

```javascript
function calculateSum(a, b) {
    return a + b;
}

// หรือใช้ arrow function
const calculateSum = (a, b) => a + b;
```
</details>

---

## โจทย์ที่ 3: ฟังก์ชันตรวจสอบ

สร้างฟังก์ชันชื่อ `isAdult` ที่รับอายุเป็น parameter และส่งกลับ `true` ถ้าอายุ >= 18 และ `false` ถ้าไม่ใช่

**ตัวอย่างการใช้งาน:**
```javascript
console.log(isAdult(20)); // true
console.log(isAdult(15)); // false
```

**คำใบ้:**
- ใช้ comparison operator
- ส่งกลับค่า boolean

<details>
<summary>เฉลย</summary>

```javascript
function isAdult(age) {
    return age >= 18;
}

// หรือแบบละเอียด
function isAdult(age) {
    if (age >= 18) {
        return true;
    } else {
        return false;
    }
}
```
</details>

---

## โจทย์ที่ 4: ฟังก์ชันที่มี Default Parameter

สร้างฟังก์ชันชื่อ `introduce` ที่รับชื่อและอายุ โดยถ้าไม่ระบุอายุให้ใช้ค่า default เป็น 25

**ตัวอย่างการใช้งาน:**
```javascript
introduce("สมชาย", 30);
// แสดงผล: ฉันชื่อ สมชาย อายุ 30 ปี

introduce("สมหญิง");
// แสดงผล: ฉันชื่อ สมหญิง อายุ 25 ปี
```

**คำใบ้:**
- ใช้ default parameter syntax
- ใช้ template literals

<details>
<summary>เฉลย</summary>

```javascript
function introduce(name, age = 25) {
    console.log(`ฉันชื่อ ${name} อายุ ${age} ปี`);
}
```
</details>

---

## โจทย์ที่ 5: ฟังก์ชันคำนวณพื้นที่

สร้างฟังก์ชันชื่อ `calculateRectangleArea` ที่รับความกว้างและความสูง แล้วส่งกลับพื้นที่

**ตัวอย่างการใช้งาน:**
```javascript
const area = calculateRectangleArea(5, 3);
console.log(`พื้นที่ = ${area} ตารางหน่วย`); // พื้นที่ = 15 ตารางหน่วย
```

**คำใบ้:**
- พื้นที่สี่เหลี่ยม = กว้าง × สูง

<details>
<summary>เฉลย</summary>

```javascript
function calculateRectangleArea(width, height) {
    return width * height;
}
```
</details>

---

## โจทย์ที่ 6: ฟังก์ชันหาค่าสูงสุด

สร้างฟังก์ชันชื่อ `findMax` ที่รับตัวเลข 3 ตัว และส่งกลับตัวเลขที่มีค่าสูงสุด

**ตัวอย่างการใช้งาน:**
```javascript
console.log(findMax(10, 5, 8)); // 10
console.log(findMax(3, 15, 7)); // 15
```

**คำใบ้:**
- ใช้ `Math.max()` หรือ if-else
- เปรียบเทียบค่าทั้ง 3 ตัว

<details>
<summary>เฉลย</summary>

```javascript
// วิธีที่ 1: ใช้ Math.max()
function findMax(a, b, c) {
    return Math.max(a, b, c);
}

// วิธีที่ 2: ใช้ if-else
function findMax(a, b, c) {
    let max = a;
    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }
    return max;
}
```
</details>

---

## โจทย์ที่ 7: ฟังก์ชันแปลงอุณหภูมิ

สร้างฟังก์ชันชื่อ `celsiusToFahrenheit` ที่รับอุณหภูมิในหน่วยเซลเซียส และส่งกลับอุณหภูมิในหน่วยฟาเรนไฮต์

**สูตร:** F = (C × 9/5) + 32

**ตัวอย่างการใช้งาน:**
```javascript
console.log(celsiusToFahrenheit(0)); // 32
console.log(celsiusToFahrenheit(100)); // 212
```

<details>
<summary>เฉลย</summary>

```javascript
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}
```
</details>

---

## โจทย์ที่ 8: ฟังก์ชันตรวจสอบเลขคู่คี่

สร้างฟังก์ชันชื่อ `getNumberType` ที่รับตัวเลข และส่งกลับข้อความว่า "เลขคู่" หรือ "เลขคี่"

**ตัวอย่างการใช้งาน:**
```javascript
console.log(getNumberType(4)); // "เลขคู่"
console.log(getNumberType(7)); // "เลขคี่"
```

**คำใบ้:**
- ใช้ modulo operator (%)
- เลขคู่คือเลขที่หารด้วย 2 ลงตัว

<details>
<summary>เฉลย</summary>

```javascript
function getNumberType(number) {
    if (number % 2 === 0) {
        return "เลขคู่";
    } else {
        return "เลขคี่";
    }
}

// หรือแบบสั้น
function getNumberType(number) {
    return number % 2 === 0 ? "เลขคู่" : "เลขคี่";
}
```
</details>

---

## โจทย์ที่ 9: ฟังก์ชันคำนวณดอกเบี้ย

สร้างฟังก์ชันชื่อ `calculateSimpleInterest` ที่รับเงินต้น อัตราดอกเบี้ย และเวลา แล้วส่งกลับดอกเบี้ยที่ได้

**สูตร:** ดอกเบี้ย = (เงินต้น × อัตรา × เวลา) / 100

**ตัวอย่างการใช้งาน:**
```javascript
const interest = calculateSimpleInterest(10000, 5, 2);
console.log(`ดอกเบี้ย = ${interest} บาท`); // ดอกเบี้ย = 1000 บาท
```

<details>
<summary>เฉลย</summary>

```javascript
function calculateSimpleInterest(principal, rate, time) {
    return (principal * rate * time) / 100;
}
```
</details>

---

## โจทย์ที่ 10: ฟังก์ชันสร้างข้อความ

สร้างฟังก์ชันชื่อ `createMessage` ที่รับชื่อ อายุ และเมือง แล้วส่งกลับข้อความแนะนำตัวแบบสมบูรณ์

**ตัวอย่างการใช้งาน:**
```javascript
const message = createMessage("สมชาย", 25, "กรุงเทพ");
console.log(message);
// "สวัสดี ฉันชื่อ สมชาย อายุ 25 ปี อาศัยอยู่ที่ กรุงเทพ"
```

**คำใบ้:**
- ใช้ template literals
- ส่งกลับ string

<details>
<summary>เฉลย</summary>

```javascript
function createMessage(name, age, city) {
    return `สวัสดี ฉันชื่อ ${name} อายุ ${age} ปี อาศัยอยู่ที่ ${city}`;
}
```
</details>