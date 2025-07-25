# 🐍 Python Cheat Sheet

> สรุปคำสั่งและ syntax ที่ใช้บ่อยใน Python สำหรับมือใหม่

---

## 📦 ตัวแปร (Variables)

### การประกาศตัวแปร
```python
# Python ไม่ต้องระบุชนิดข้อมูล
name = "สมชาย"
age = 25
height = 175.5
is_student = True

# การตั้งชื่อตัวแปรแบบ Python (snake_case)
first_name = "จอห์น"
last_name = "สมิธ"
full_name = f"{first_name} {last_name}"
```

### ชนิดข้อมูล (Data Types)
```python
# String (ข้อความ)
text = "สวัสดีโลก"
multiline = """ข้อความ
หลายบรรทัด"""

# Number
integer = 42
float_num = 3.14
complex_num = 3 + 4j

# Boolean
is_true = True
is_false = False

# List (รายการ)
fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "text", True, 3.14]

# Dictionary (พจนานุกรม)
person = {
    "name": "สมชาย",
    "age": 25,
    "city": "กรุงเทพ"
}

# Tuple (ทูเปิล - ไม่สามารถแก้ไขได้)
coordinates = (10, 20)
colors = ("แดง", "เขียว", "น้ำเงิน")

# Set (เซต - ไม่มีข้อมูลซ้ำ)
unique_numbers = {1, 2, 3, 4, 5}
```

---

## 🖨️ การแสดงผล (Output)

### Print Function
```python
# แสดงข้อความ
print("สวัสดีโลก!")
print("อายุ:", age)

# แสดงหลายค่า
print("ชื่อ:", name, "อายุ:", age)

# f-string (แนะนำ)
print(f"ชื่อ: {name}, อายุ: {age} ปี")

# format method
print("ชื่อ: {}, อายุ: {} ปี".format(name, age))

# การจัดรูปแบบ
print(f"ราคา: {1234.56:.2f} บาท")  # 1234.56 บาท
print(f"เปอร์เซ็นต์: {0.85:.1%}")   # 85.0%
```

---

## ⚡ ตัวดำเนินการ (Operators)

### ตัวดำเนินการทางคณิตศาสตร์
```python
a = 10
b = 3

print(a + b)   # 13 (บวก)
print(a - b)   # 7  (ลบ)
print(a * b)   # 30 (คูณ)
print(a / b)   # 3.333... (หาร)
print(a // b)  # 3  (หารปัดเศษ)
print(a % b)   # 1  (หารเอาเศษ)
print(a ** b)  # 1000 (ยกกำลัง)
```

### ตัวดำเนินการเปรียบเทียบ
```python
x = 5
y = 3

print(x == y)   # False (เท่ากัน)
print(x != y)   # True  (ไม่เท่ากัน)
print(x > y)    # True  (มากกว่า)
print(x < y)    # False (น้อยกว่า)
print(x >= y)   # True  (มากกว่าหรือเท่ากับ)
print(x <= y)   # False (น้อยกว่าหรือเท่ากับ)
```

### ตัวดำเนินการทางตรรกะ
```python
is_adult = True
has_license = False

print(is_adult and has_license)  # False (และ)
print(is_adult or has_license)   # True  (หรือ)
print(not is_adult)              # False (ไม่)
```

---

## 🔀 เงื่อนไข (Conditionals)

### if/elif/else Statement
```python
score = 85

if score >= 80:
    print("เกรด A")
elif score >= 70:
    print("เกรด B")
elif score >= 60:
    print("เกรด C")
else:
    print("ไม่ผ่าน")

# แบบสั้น (Ternary)
result = "ผ่าน" if score >= 60 else "ไม่ผ่าน"
print(result)
```

---

## 🔄 การวนซ้ำ (Loops)

### for Loop
```python
# วนซ้ำด้วยตัวเลข
for i in range(5):
    print(f"รอบที่ {i + 1}")

# วนซ้ำใน List
fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"]
for fruit in fruits:
    print(f"ผลไม้: {fruit}")

# วนซ้ำพร้อม index
for i, fruit in enumerate(fruits):
    print(f"{i + 1}. {fruit}")

# วนซ้ำใน Dictionary
person = {"name": "สมชาย", "age": 25, "city": "กรุงเทพ"}
for key, value in person.items():
    print(f"{key}: {value}")
```

### while Loop
```python
count = 0
while count < 3:
    print(f"นับ: {count}")
    count += 1

# Loop control
for i in range(10):
    if i == 3:
        continue  # ข้ามรอบนี้
    if i == 7:
        break     # หยุด loop
    print(i)
```

---

## ⚡ ฟังก์ชัน (Functions)

### การประกาศฟังก์ชัน
```python
# ฟังก์ชันพื้นฐาน
def greet(name):
    return f"สวัสดี {name}"

# ฟังก์ชันหลายพารามิเตอร์
def add(a, b):
    return a + b

# Default parameters
def introduce(name="ไม่ระบุชื่อ", age=0):
    return f"ชื่อ: {name}, อายุ: {age} ปี"

# Variable arguments
def sum_all(*numbers):
    return sum(numbers)

# Keyword arguments
def create_profile(**kwargs):
    return kwargs

# เรียกใช้ฟังก์ชัน
print(greet("สมชาย"))                    # "สวัสดี สมชาย"
print(add(5, 3))                         # 8
print(introduce())                       # "ชื่อ: ไม่ระบุชื่อ, อายุ: 0 ปี"
print(introduce("สมชาย", 25))            # "ชื่อ: สมชาย, อายุ: 25 ปี"
print(sum_all(1, 2, 3, 4, 5))           # 15
print(create_profile(name="จอห์น", age=30))  # {'name': 'จอห์น', 'age': 30}
```

---

## 📋 List Methods

### เมธอดพื้นฐาน
```python
fruits = ["แอปเปิ้ล", "กล้วย"]

# เพิ่มข้อมูล
fruits.append("ส้ม")           # เพิ่มท้าย
fruits.insert(0, "มะม่วง")     # เพิ่มตำแหน่งที่ 0
print(fruits)                  # ['มะม่วง', 'แอปเปิ้ล', 'กล้วย', 'ส้ม']

# ลบข้อมูล
fruits.remove("กล้วย")         # ลบตามค่า
last_fruit = fruits.pop()      # ลบและคืนค่าตัวสุดท้าย
print(fruits)                  # ['มะม่วง', 'แอปเปิ้ล']
print(last_fruit)              # 'ส้ม'

# หาข้อมูล
print(fruits.index("แอปเปิ้ล"))  # 1
print("มะม่วง" in fruits)       # True
print(len(fruits))             # 2
```

---

*อัปเดตล่าสุด: มกราคม 2025*  
*เวอร์ชัน: Python 3.12*

> 💡 **เคล็ดลับ**: Python เน้นความเรียบง่ายและอ่านง่าย ฝึกเขียนโค้ดให้สะอาดและมีความหมาย!
### เม
ธอดขั้นสูง
```python
numbers = [1, 2, 3, 4, 5]

# List Comprehension
doubled = [x * 2 for x in numbers]
print(doubled)                    # [2, 4, 6, 8, 10]

even_numbers = [x for x in numbers if x % 2 == 0]
print(even_numbers)               # [2, 4]

# การเรียงลำดับ
fruits = ["กล้วย", "แอปเปิ้ล", "ส้ม"]
fruits.sort()                     # เรียงตามตัวอักษร
print(fruits)                     # ['กล้วย', 'แอปเปิ้ล', 'ส้ม']

numbers.reverse()                 # กลับลำดับ
print(numbers)                    # [5, 4, 3, 2, 1]

# การรวม List
list1 = [1, 2, 3]
list2 = [4, 5, 6]
combined = list1 + list2          # [1, 2, 3, 4, 5, 6]
list1.extend(list2)               # เพิ่ม list2 เข้าไปใน list1
```

---

## 🏷️ Dictionary Methods

### การทำงานกับ Dictionary
```python
student = {
    "name": "สมชาย",
    "age": 20,
    "grades": [85, 90, 78]
}

# เข้าถึงข้อมูล
print(student["name"])              # "สมชาย"
print(student.get("age"))           # 20
print(student.get("phone", "ไม่มี")) # "ไม่มี" (default value)

# เพิ่ม/แก้ไขข้อมูล
student["school"] = "มหาวิทยาลัยX"
student["age"] = 21

# ลบข้อมูล
del student["grades"]
removed_age = student.pop("age", None)

# Dictionary Methods
print(student.keys())               # dict_keys(['name', 'school'])
print(student.values())             # dict_values(['สมชาย', 'มหาวิทยาลัยX'])
print(student.items())              # dict_items([('name', 'สมชาย'), ('school', 'มหาวิทยาลัยX')])

# Dictionary Comprehension
squares = {x: x**2 for x in range(1, 6)}
print(squares)                      # {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}
```

---

## 📝 String Methods

### การจัดการ String
```python
text = "  สวัสดีโลก Python  "

# การตัดแต่งข้อความ
print(text.strip())                 # "สวัสดีโลก Python" (ตัดช่องว่าง)
print(text.upper())                 # "  สวัสดีโลก PYTHON  "
print(text.lower())                 # "  สวัสดีโลก python  "
print(text.title())                 # "  สวัสดีโลก Python  "

# การค้นหาและแทนที่
print(text.find("Python"))          # 14 (ตำแหน่งที่พบ)
print(text.replace("Python", "Java")) # แทนที่ Python ด้วย Java
print("Python" in text)             # True

# การแบ่งและรวม
words = "แอปเปิ้ล,กล้วย,ส้ม".split(",")
print(words)                        # ['แอปเปิ้ล', 'กล้วย', 'ส้ม']
joined = " - ".join(words)
print(joined)                       # "แอปเปิ้ล - กล้วย - ส้ม"

# การตรวจสอบ
print("123".isdigit())              # True
print("abc".isalpha())              # True
print("abc123".isalnum())           # True
```

---

## 📁 File Operations

### การอ่านและเขียนไฟล์
```python
# เขียนไฟล์
with open("example.txt", "w", encoding="utf-8") as file:
    file.write("สวัสดีโลก\n")
    file.write("Python เป็นภาษาที่ดี")

# อ่านไฟล์
with open("example.txt", "r", encoding="utf-8") as file:
    content = file.read()
    print(content)

# อ่านทีละบรรทัด
with open("example.txt", "r", encoding="utf-8") as file:
    for line in file:
        print(line.strip())

# เพิ่มข้อมูลในไฟล์
with open("example.txt", "a", encoding="utf-8") as file:
    file.write("\nบรรทัดใหม่")
```

---

## 🔧 Error Handling

### try/except
```python
try:
    number = int(input("ใส่ตัวเลข: "))
    result = 10 / number
    print(f"ผลลัพธ์: {result}")
except ValueError:
    print("กรุณาใส่ตัวเลขที่ถูกต้อง")
except ZeroDivisionError:
    print("ไม่สามารถหารด้วย 0 ได้")
except Exception as e:
    print(f"เกิดข้อผิดพลาด: {e}")
else:
    print("ทำงานสำเร็จ")
finally:
    print("ทำความสะอาด")

# การโยน Exception
def divide(a, b):
    if b == 0:
        raise ValueError("ไม่สามารถหารด้วย 0 ได้")
    return a / b
```

---

## 📦 Modules และ Packages

### การ import
```python
# import ทั้งโมดูล
import math
print(math.pi)                      # 3.141592653589793
print(math.sqrt(16))                # 4.0

# import เฉพาะฟังก์ชัน
from math import pi, sqrt
print(pi)                           # 3.141592653589793
print(sqrt(25))                     # 5.0

# import พร้อมตั้งชื่อใหม่
import datetime as dt
now = dt.datetime.now()
print(now)

# โมดูลที่ใช้บ่อย
import random
print(random.randint(1, 10))        # เลขสุ่ม 1-10
print(random.choice(["แดง", "เขียว", "น้ำเงิน"]))

import os
print(os.getcwd())                  # โฟลเดอร์ปัจจุบัน
```

---

## 🏗️ Classes และ Objects

### การสร้าง Class
```python
class Student:
    # Class variable
    school = "มหาวิทยาลัยX"
    
    def __init__(self, name, age):
        # Instance variables
        self.name = name
        self.age = age
        self.grades = []
    
    def add_grade(self, grade):
        self.grades.append(grade)
    
    def get_average(self):
        if not self.grades:
            return 0
        return sum(self.grades) / len(self.grades)
    
    def __str__(self):
        return f"นักเรียน: {self.name}, อายุ: {self.age}"

# การใช้งาน Class
student1 = Student("สมชาย", 20)
student1.add_grade(85)
student1.add_grade(90)
student1.add_grade(78)

print(student1)                     # นักเรียน: สมชาย, อายุ: 20
print(f"เกรดเฉลี่ย: {student1.get_average():.2f}")  # เกรดเฉลี่ย: 84.33
print(f"โรงเรียน: {Student.school}")  # โรงเรียน: มหาวิทยาลัยX
```

---

## 💡 เคล็ดลับและแนวปฏิบัติที่ดี

### 1. การตั้งชื่อตัวแปร (PEP 8)
```python
# ดี - ใช้ snake_case
user_name = "สมชาย"
total_price = 1500
is_logged_in = True

# ไม่ดี - ไม่ตาม convention
userName = "สมชาย"
TotalPrice = 1500
IsLoggedIn = True
```

### 2. การใช้ List Comprehension
```python
# แทนที่ loop ธรรมดา
numbers = [1, 2, 3, 4, 5]

# แบบเก่า
squares = []
for x in numbers:
    squares.append(x ** 2)

# แบบใหม่ (แนะนำ)
squares = [x ** 2 for x in numbers]
```

### 3. การใช้ f-string
```python
name = "สมชาย"
age = 25
score = 85.67

# แบบเก่า
message = "ชื่อ: " + name + ", อายุ: " + str(age) + " ปี"

# แบบใหม่ (แนะนำ)
message = f"ชื่อ: {name}, อายุ: {age} ปี, คะแนน: {score:.1f}"
```

### 4. การใช้ with statement
```python
# แบบเก่า
file = open("data.txt", "r")
content = file.read()
file.close()

# แบบใหม่ (แนะนำ)
with open("data.txt", "r") as file:
    content = file.read()
# ไฟล์จะปิดอัตโนมัติ
```

---

## 🚀 ตัวอย่างโปรเจคเล็กๆ

### เกมทายตัวเลข
```python
import random

def guessing_game():
    secret_number = random.randint(1, 100)
    attempts = 0
    max_attempts = 7
    
    print("🎯 เกมทายตัวเลข!")
    print(f"ทายตัวเลข 1-100 ภายใน {max_attempts} ครั้ง")
    
    while attempts < max_attempts:
        try:
            guess = int(input(f"ครั้งที่ {attempts + 1}: ทายตัวเลข: "))
            attempts += 1
            
            if guess == secret_number:
                print(f"🎉 ถูกต้อง! ตัวเลขคือ {secret_number}")
                print(f"คุณทายถูกใน {attempts} ครั้ง")
                break
            elif guess < secret_number:
                print("📈 ตัวเลขที่หาสูงกว่านี้")
            else:
                print("📉 ตัวเลขที่หาต่ำกว่านี้")
                
            remaining = max_attempts - attempts
            if remaining > 0:
                print(f"เหลือโอกาส {remaining} ครั้ง")
                
        except ValueError:
            print("❌ กรุณาใส่ตัวเลขเท่านั้น")
            attempts -= 1  # ไม่นับครั้งนี้
    
    else:
        print(f"😢 หมดโอกาส! ตัวเลขที่ถูกคือ {secret_number}")

# เรียกใช้เกม
guessing_game()
```

### ระบบจัดการรายชื่อนักเรียน
```python
class StudentManager:
    def __init__(self):
        self.students = []
    
    def add_student(self, name, age):
        student = {
            "id": len(self.students) + 1,
            "name": name,
            "age": age,
            "grades": []
        }
        self.students.append(student)
        print(f"✅ เพิ่มนักเรียน {name} เรียบร้อย")
    
    def add_grade(self, student_id, grade):
        for student in self.students:
            if student["id"] == student_id:
                student["grades"].append(grade)
                print(f"✅ เพิ่มคะแนน {grade} ให้ {student['name']}")
                return
        print("❌ ไม่พบนักเรียน")
    
    def show_students(self):
        if not self.students:
            print("📝 ไม่มีนักเรียนในระบบ")
            return
        
        print("\n📋 รายชื่อนักเรียน:")
        print("-" * 50)
        for student in self.students:
            avg = sum(student["grades"]) / len(student["grades"]) if student["grades"] else 0
            print(f"ID: {student['id']}, ชื่อ: {student['name']}, อายุ: {student['age']}, เฉลี่ย: {avg:.1f}")

# ใช้งาน
manager = StudentManager()
manager.add_student("สมชาย", 20)
manager.add_student("สมหญิง", 19)
manager.add_grade(1, 85)
manager.add_grade(1, 90)
manager.add_grade(2, 88)
manager.show_students()
```

---

## 📚 แหล่งเรียนรู้เพิ่มเติม

### เว็บไซต์แนะนำ
- [Python.org](https://www.python.org/) - เว็บไซต์อย่างเป็นทางการ
- [Real Python](https://realpython.com/) - บทความและบทเรียนคุณภาพสูง
- [Python Tutor](http://pythontutor.com/) - ดูการทำงานของโค้ดแบบ step-by-step

### เครื่องมือออนไลน์
- [Repl.it](https://replit.com/) - เขียน Python ออนไลน์
- [Google Colab](https://colab.research.google.com/) - สำหรับ Data Science
- [PyPI](https://pypi.org/) - ค้นหา Python packages

### หนังสือแนะนำ
- "Automate the Boring Stuff with Python" - สำหรับมือใหม่
- "Python Crash Course" - เรียนรู้อย่างรวดเร็ว
- "Effective Python" - เทคนิคขั้นสูง

---

*อัปเดตล่าสุด: มกราคม 2025*  
*เวอร์ชัน: Python 3.12*

> 🐍 **Python Zen**: "Simple is better than complex. Complex is better than complicated."