# Prompt Engineering พื้นฐาน

## Prompt Engineering คืออะไร?

Prompt Engineering คือศิลปะและวิทยาศาสตร์ของการเขียนคำสั่งหรือคำถามให้กับ AI เพื่อให้ได้ผลลัพธ์ที่ต้องการ การเขียน prompt ที่ดีจะช่วยให้ AI เข้าใจความต้องการของคุณและสร้างโค้ดที่มีคุณภาพ

## หลักการพื้นฐาน

### 1. ความชัดเจน (Clarity)

**❌ Prompt ที่ไม่ดี:**
```text
สร้างฟังก์ชัน
```
**✅ Prompt ที่ดี:**
```text
สร้างฟังก์ชัน JavaScript ที่รับพารามิเตอร์เป็นอาร์เรย์ของตัวเลข และคืนค่าเป็นค่าเฉลี่ย
```
### 2. ความเฉพาะเจาะจง (Specificity)

**❌ Prompt ที่ไม่ดี:**
```text
เขียนโค้ด Python
```
**✅ Prompt ที่ดี:**
```text
เขียนฟังก์ชัน Python ที่:
- รับไฟล์ CSV เป็น input
- อ่านข้อมูลและแสดงสถิติพื้นฐาน (mean, median, mode)
- จัดการกับข้อมูลที่หายไป (missing data)
- คืนค่าเป็น dictionary
```
### 3. บริบท (Context)

**❌ Prompt ที่ไม่ดี:**
```text
แก้ไข bug นี้
```
**✅ Prompt ที่ดี:**
```text
ฉันมีฟังก์ชัน JavaScript ที่คำนวณดอกเบี้ยทบต้น แต่ผลลัพธ์ไม่ถูกต้อง:

function calculateCompoundInterest(principal, rate, time) {
    return principal * (1 + rate) ^ time;
}

ช่วยหาและแก้ไข bug พร้อมอธิบายปัญหา
```
## โครงสร้าง Prompt ที่มีประสิทธิภาพ

### Template พื้นฐาน

```text
[บทบาท] + [งาน] + [ข้อกำหนด] + [ตัวอย่าง] + [รูปแบบผลลัพธ์]
```
### ตัวอย่างการใช้ Template

```text
คุณเป็นนักพัฒนา Python ที่มีประสบการณ์ (บทบาท)

สร้างฟังก์ชันที่ดาวน์โหลดไฟล์จาก URL (งาน)

ข้อกำหนด:
- ใช้ requests library
- มี error handling
- แสดง progress bar
- รองรับไฟล์ขนาดใหญ่ (ข้อกำหนด)

ตัวอย่างการใช้งาน:
download_file("https://example.com/file.zip", "local_file.zip") (ตัวอย่าง)

กรุณาคืนค่าเป็นโค้ด Python พร้อมคอมเมนต์อธิบาย (รูปแบบผลลัพธ์)
```
## เทคนิค Prompt Engineering

### 1. Chain of Thought (CoT)

ให้ AI คิดทีละขั้นตอน

```text
เขียนฟังก์ชัน JavaScript ที่ตรวจสอบว่าสตริงเป็น palindrome หรือไม่

กรุณาคิดทีละขั้นตอน:
1. วิเคราะห์ปัญหา
2. วางแผนการแก้ไข
3. เขียนโค้ด
4. ทดสอบด้วยตัวอย่าง
```
### 2. Few-Shot Learning

ให้ตัวอย่างเพื่อให้ AI เข้าใจรูปแบบ

```text
เขียนฟังก์ชันตามรูปแบบนี้:

ตัวอย่างที่ 1:
Input: [1, 2, 3, 4, 5]
Function: หาค่าสูงสุด
Output: function findMax(arr) { return Math.max(...arr); }

ตัวอย่างที่ 2:
Input: [1, 2, 3, 4, 5]
Function: หาค่าต่ำสุด
Output: function findMin(arr) { return Math.min(...arr); }

ตอนนี้เขียนฟังก์ชัน:
Input: [1, 2, 3, 4, 5]
Function: หาผลรวม
```
### 3. Role Playing

กำหนดบทบาทให้ AI

```text
คุณเป็น Senior Software Engineer ที่มีประสบการณ์ 10 ปี

ช่วยรีวิวโค้ด Python นี้และให้คำแนะนำการปรับปรุง:

def process_data(data):
    result = []
    for i in range(len(data)):
        if data[i] > 0:
            result.append(data[i] * 2)
    return result

กรุณาให้คำแนะนำในด้าน:
- Performance
- Readability
- Best practices
```
## Prompts สำหรับงานเขียนโค้ดทั่วไป

### 1. สร้างฟังก์ชันใหม่

```text
สร้างฟังก์ชัน [ภาษา] ที่:
- ชื่อฟังก์ชัน: [ชื่อ]
- รับพารามิเตอร์: [รายละเอียดพารามิเตอร์]
- ทำงาน: [รายละเอียดการทำงาน]
- คืนค่า: [รายละเอียดค่าที่คืน]
- มี error handling
- มีคอมเมนต์อธิบาย
```
### 2. แก้ไข Bug

```text
ฉันมีโค้ด [ภาษา] ที่มีปัญหา:

[โค้ดที่มีปัญหา]

ปัญหาที่เกิดขึ้น: [อธิบายปัญหา]
ผลลัพธ์ที่ได้: [ผลลัพธ์ปัจจุบัน]
ผลลัพธ์ที่ต้องการ: [ผลลัพธ์ที่ต้องการ]

ช่วยหาและแก้ไข bug พร้อมอธิบายสาเหตุ
```
### 3. ปรับปรุงโค้ด

```text
ช่วยปรับปรุงโค้ด [ภาษา] นี้ให้ดีขึ้นในด้าน:
- Performance
- Readability
- Maintainability
- Best practices

[โค้ดที่ต้องการปรับปรุง]

กรุณาอธิบายการเปลี่ยนแปลงที่ทำ
```
### 4. สร้าง Unit Tests

```text
สร้าง unit tests สำหรับฟังก์ชัน [ภาษา] นี้:

[โค้ดฟังก์ชัน]

ครอบคลุม test cases:
- Normal cases
- Edge cases
- Error cases
- Boundary conditions

ใช้ framework: [ชื่อ testing framework]
```
## เทคนิคขั้นสูง

### 1. Iterative Refinement

```text
ขั้นตอนที่ 1: สร้างโค้ดพื้นฐาน
ขั้นตอนที่ 2: ปรับปรุงประสิทธิภาพ
ขั้นตอนที่ 3: เพิ่ม error handling
ขั้นตอนที่ 4: เพิ่มเอกสาร
ขั้นตอนที่ 5: สร้าง tests
```
### 2. Constraint-Based Prompting

```text
เขียนฟังก์ชัน Python ภายใต้ข้อจำกัด:
- ใช้เฉพาะ built-in functions
- ไม่ใช้ loops (ใช้ recursion หรือ list comprehension)
- Memory usage < 1MB
- Time complexity O(n log n)
```
### 3. Multi-Step Problem Solving

```text
แก้ปัญหานี้ทีละขั้นตอน:

ปัญหา: สร้างระบบจัดการ inventory

ขั้นตอนที่ 1: ออกแบบ data structure
ขั้นตอนที่ 2: สร้าง CRUD operations
ขั้นตอนที่ 3: เพิ่ม validation
ขั้นตอนที่ 4: สร้าง API endpoints
ขั้นตอนที่ 5: เขียน tests

เริ่มจากขั้นตอนที่ 1
```
## ข้อผิดพลาดที่พบบ่อย

### 1. Prompt ที่คลุมเครือ

**❌ ผิด:**
```text
ทำให้โค้ดนี้ดีขึ้น
```
**✅ ถูก:**
```text
ปรับปรุงโค้ดนี้ให้มีประสิทธิภาพดีขึ้นโดย:
- ลด time complexity
- ปรับปรุง memory usage
- เพิ่ม error handling
```
### 2. ขาดบริบท

**❌ ผิด:**
```text
แก้ไข error นี้
```
**✅ ถูก:**
```text
ฉันได้ error message นี้เมื่อรันโค้ด Python:
"TypeError: unsupported operand type(s) for +: 'int' and 'str'"

โค้ดที่เกิดปัญหา:
[โค้ด]

ช่วยแก้ไขและอธิบายสาเหตุ
```
### 3. คาดหวังมากเกินไป

**❌ ผิด:**
```text
สร้างแอป e-commerce ที่สมบูรณ์
```
**✅ ถูก:**
```text
สร้างฟังก์ชัน JavaScript สำหรับ shopping cart ที่:
- เพิ่ม/ลบสินค้า
- คำนวณราคารวม
- จัดการ discount
```
## การทดสอบ Prompt

### 1. A/B Testing

ทดสอบ prompt หลายแบบและเปรียบเทียบผลลัพธ์

### 2. Iterative Improvement

ปรับปรุง prompt ตามผลลัพธ์ที่ได้

### 3. Feedback Loop

ใช้ผลลัพธ์จาก AI เพื่อปรับปรุง prompt ครั้งถัดไป

## เครื่องมือช่วยเขียน Prompt

### 1. Prompt Templates
- เก็บ template ที่ใช้บ่อย
- สร้าง library ของ prompts ที่ดี

### 2. Prompt Generators
- เครื่องมือสร้าง prompt อัตโนมัติ
- ช่วยให้ได้ไอเดีย prompt ใหม่ๆ

### 3. Community Resources
- GitHub repositories ของ prompts
- Discord/Slack communities
- Blog posts และ tutorials

## สรุป

Prompt Engineering เป็นทักษะสำคัญในยุค AI ที่จะช่วยให้คุณใช้ AI tools ได้อย่างมีประสิทธิภาพ จำไว้ว่า:

1. **ความชัดเจนคือกุญแจสำคัญ**
2. **ให้บริบทที่เพียงพอ**
3. **ทดลองและปรับปรุงอย่างต่อเนื่อง**
4. **เรียนรู้จากตัวอย่างที่ดี**

ในหัวข้อถัดไป เราจะเรียนรู้ Best Practices สำหรับการใช้ AI-Vibe Coding ในงานจริง

---

**ขั้นตอนถัดไป:** [Best Practices สำหรับ AI-Vibe Coding](best-practices.md)