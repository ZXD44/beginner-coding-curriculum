# Python Answer Format - รูปแบบคำตอบ Python

## รูปแบบการส่งคำตอบ

### 1. ไฟล์คำตอบ
- **ชื่อไฟล์**: `ep[episode]_ex[number]_answer.py`
- **ตัวอย่าง**: `ep01_ex01_answer.py`

### 2. โครงสร้างไฟล์คำตอบ
```python
# ============================================
# Exercise: [ชื่อโจทย์]
# Episode: [หมายเลข Episode]
# Student: [ชื่อผู้เรียน] (ถ้าต้องการ)
# Date: [วันที่ทำ]
# ============================================

# คำตอบของคุณ - Your Answer
[โค้ดคำตอบที่นี่]

# ทดสอบการทำงาน - Test your code
if __name__ == "__main__":
    print("Testing...")
    [โค้ดทดสอบ]
```

### 3. ตัวอย่างไฟล์คำตอบ
```python
# ============================================
# Exercise: Hello World
# Episode: 1
# Student: นักเรียน A
# Date: 2025-01-21
# ============================================

# คำตอบของคุณ - Your Answer
print("Hello, World!")
print("สวัสดีชาวโลก!")

# ทดสอบการทำงาน - Test your code
if __name__ == "__main__":
    print("Testing...")
    # โค้ดจะแสดงข้อความทักทายออกมา
```

## การตรวจสอบคำตอบ

### 1. การรันโค้ด
```bash
# รันไฟล์ Python
python ep01_ex01_answer.py
```

### 2. การตรวจสอบผลลัพธ์
- ตรวจสอบว่าผลลัพธ์ตรงกับที่โจทย์กำหนด
- ตรวจสอบว่าไม่มี error
- ตรวจสอบรูปแบบการเขียนโค้ด (PEP 8)

### 3. เกณฑ์การให้คะแนน
- **ถูกต้อง 100%**: โค้ดทำงานได้ ผลลัพธ์ถูกต้อง
- **ถูกต้อง 80%**: โค้ดทำงานได้ แต่ผลลัพธ์ไม่สมบูรณ์
- **ถูกต้อง 60%**: โค้ดมีข้อผิดพลาดเล็กน้อย
- **ถูกต้อง 40%**: โค้ดมีแนวคิดถูก แต่ไม่ทำงาน
- **ถูกต้อง 0%**: โค้ดผิดหรือไม่ส่ง

## ข้อผิดพลาดที่พบบ่อย

### 1. Indentation Errors
```python
# ผิด - Wrong indentation
if True:
print("Hello")

# ถูก - Correct indentation
if True:
    print("Hello")
```

### 2. Variable Errors
```python
# ผิด - Using undefined variable
print(name)

# ถูก - Define variable first
name = "John"
print(name)
```

### 3. String Errors
```python
# ผิด - Mixed quotes
print('Hello World")

# ถูก - Consistent quotes
print("Hello World")
```

## คำแนะนำการเขียนโค้ด

### 1. Code Style (PEP 8)
- ใช้ 4 spaces สำหรับ indentation
- ใช้ snake_case สำหรับชื่อตัวแปร
- เว้นวรรครอบ operators
- ไม่เกิน 79 ตัวอักษรต่อบรรทัด

### 2. Best Practices
- ตั้งชื่อตัวแปรให้มีความหมาย
- เขียน docstring สำหรับฟังก์ชัน
- ใช้ type hints เมื่อเหมาะสม
- ทดสอบโค้ดก่อนส่ง

### 3. Common Functions
```python
# แสดงผลลัพธ์
print("message")

# รับ input
user_input = input("Enter something: ")

# ตัวแปรพื้นฐาน
number = 42
text = "Hello"
is_true = True

# การแปลงชนิดข้อมูล
age = int(input("Enter age: "))
```

## การใช้งาน Virtual Environment

### 1. สร้าง Virtual Environment
```bash
# สร้าง venv
python -m venv exercise_env

# เปิดใช้งาน (Windows)
exercise_env\Scripts\activate

# เปิดใช้งาน (Mac/Linux)
source exercise_env/bin/activate
```

### 2. การติดตั้ง Package
```bash
# ติดตั้ง package ที่จำเป็น
pip install [package-name]

# บันทึกรายการ package
pip freeze > requirements.txt
```