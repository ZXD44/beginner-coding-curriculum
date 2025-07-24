# Python Cheat Sheet

## ตัวแปรและชนิดข้อมูล

### การประกาศตัวแปร
```python
# ตัวแปรพื้นฐาน
name = "สมชาย"
age = 25
height = 175.5
is_student = True

# ตัวแปรหลายตัวพร้อมกัน
x, y, z = 1, 2, 3
a = b = c = 0
```
### ชนิดข้อมูลพื้นฐาน
```python
# String (ข้อความ)
first_name = "สมชาย"
last_name = 'ใจดี'
full_name = f"{first_name} {last_name}"  # f-string
message = """ข้อความ
หลายบรรทัด"""

# Numbers (ตัวเลข)
integer = 42
float_num = 3.14
complex_num = 3 + 4j

# Boolean (จริง/เท็จ)
is_active = True
is_complete = False

# List (รายการ)
fruits = ["apple", "banana", "orange"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", True, 3.14]

# Tuple (ทูเปิล - ไม่เปลี่ยนแปลงได้)
coordinates = (10, 20)
colors = ("red", "green", "blue")

# Dictionary (พจนานุกรม)
person = {
    "name": "สมชาย",
    "age": 30,
    "city": "กรุงเทพ"
}

# Set (เซต - ไม่ซ้ำ)
unique_numbers = {1, 2, 3, 4, 5}
```
## ตัวดำเนินการ (Operators)

### ตัวดำเนินการทางคณิตศาสตร์
```python
a, b = 10, 3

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
x, y = 5, 3

print(x == y)  # False (เท่ากับ)
print(x != y)  # True (ไม่เท่ากับ)
print(x > y)   # True (มากกว่า)
print(x < y)   # False (น้อยกว่า)
print(x >= y)  # True (มากกว่าหรือเท่ากับ)
print(x <= y)  # False (น้อยกว่าหรือเท่ากับ)
```
### ตัวดำเนินการทางตรรกะ
```python
is_adult = True
has_license = False

print(is_adult and has_license)  # False (AND)
print(is_adult or has_license)   # True (OR)
print(not is_adult)              # False (NOT)
```
### ตัวดำเนินการสมาชิก
```python
fruits = ["apple", "banana", "orange"]

print("apple" in fruits)      # True
print("grape" not in fruits)  # True
```
## โครงสร้างควบคุม

### เงื่อนไข (if/elif/else)
```python
score = 85

if score >= 90:
    print("เกรด A")
elif score >= 80:
    print("เกรด B")
elif score >= 70:
    print("เกรด C")
else:
    print("ต้องปรับปรุง")

# Ternary operator
result = "ผ่าน" if score >= 60 else "ไม่ผ่าน"
```
### ลูป (Loops)
```python
# For loop
for i in range(5):
    print(f"รอบที่ {i + 1}")

# For loop with list
fruits = ["apple", "banana", "orange"]
for fruit in fruits:
    print(fruit)

# For loop with enumerate
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")

# While loop
count = 0
while count < 3:
    print(f"Count: {count}")
    count += 1

# Loop control
for i in range(10):
    if i == 3:
        continue  # ข้าม
    if i == 7:
        break     # หยุด
    print(i)
```
## ฟังก์ชัน (Functions)

### การประกาศฟังก์ชัน
```python
# ฟังก์ชันพื้นฐาน
def greet(name):
    return f"สวัสดี {name}"

# ฟังก์ชันที่มีค่าเริ่มต้น
def introduce(name, age=25):
    return f"ชื่อ {name} อายุ {age} ปี"

# ฟังก์ชันที่รับ arguments หลายตัว
def add_all(*numbers):
    return sum(numbers)

# ฟังก์ชันที่รับ keyword arguments
def create_profile(**kwargs):
    return kwargs

# Lambda function
square = lambda x: x ** 2
add = lambda x, y: x + y
```
### การเรียกใช้ฟังก์ชัน
```python
print(greet("สมชาย"))              # สวัสดี สมชาย
print(introduce("สมหญิง"))          # ชื่อ สมหญิง อายุ 25 ปี
print(introduce("สมศักดิ์", 30))    # ชื่อ สมศักดิ์ อายุ 30 ปี
print(add_all(1, 2, 3, 4, 5))      # 15
print(square(5))                   # 25
```
## การจัดการ List

### Methods ที่ใช้บ่อย
```python
fruits = ["apple", "banana"]

# เพิ่มข้อมูล
fruits.append("orange")           # เพิ่มท้าย
fruits.insert(0, "grape")         # เพิ่มตำแหน่งที่ 0
fruits.extend(["mango", "kiwi"])  # เพิ่มหลายตัว

# ลบข้อมูล
fruits.remove("banana")           # ลบตามค่า
popped = fruits.pop()             # ลบท้าย
del fruits[0]                     # ลบตาม index

# ค้นหา
print(fruits.index("apple"))      # หา index
print(fruits.count("apple"))      # นับจำนวน
print("apple" in fruits)          # ตรวจสอบ

# การเรียงลำดับ
numbers = [3, 1, 4, 1, 5]
numbers.sort()                    # เรียงจากน้อยไปมาก
numbers.sort(reverse=True)        # เรียงจากมากไปน้อย
sorted_nums = sorted(numbers)     # สร้าง list ใหม่
```
### List Comprehension
```python
# สร้าง list ใหม่
squares = [x**2 for x in range(10)]
even_numbers = [x for x in range(20) if x % 2 == 0]
upper_fruits = [fruit.upper() for fruit in fruits]
```
## การจัดการ Dictionary

```python
person = {
    "name": "สมชาย",
    "age": 25,
    "city": "กรุงเทพ"
}

# เข้าถึงข้อมูล
print(person["name"])           # สมชาย
print(person.get("age"))        # 25
print(person.get("email", "ไม่มี"))  # ไม่มี (ค่าเริ่มต้น)

# เพิ่ม/แก้ไขข้อมูล
person["email"] = "somchai@email.com"
person.update({"phone": "081-234-5678"})

# ลบข้อมูล
del person["city"]
removed = person.pop("phone", None)

# การวนลูป
for key in person:
    print(f"{key}: {person[key]}")

for key, value in person.items():
    print(f"{key}: {value}")

# ดึง keys, values, items
print(person.keys())    # dict_keys(['name', 'age', 'email'])
print(person.values())  # dict_values(['สมชาย', 25, 'somchai@email.com'])
print(person.items())   # dict_items([('name', 'สมชาย'), ...])
```
## การจัดการ String

```python
text = "Hello World"

# Methods พื้นฐาน
print(text.upper())         # HELLO WORLD
print(text.lower())         # hello world
print(text.title())         # Hello World
print(text.capitalize())    # Hello world

# การค้นหา
print(text.find("World"))   # 6 (index)
print(text.count("l"))      # 3
print(text.startswith("H")) # True
print(text.endswith("d"))   # True

# การแทนที่
print(text.replace("World", "Python"))  # Hello Python

# การแยก/รวม
words = text.split(" ")     # ["Hello", "World"]
joined = "-".join(words)    # "Hello-World"

# การตัดช่องว่าง
text_with_spaces = "  hello  "
print(text_with_spaces.strip())  # "hello"

# String formatting
name = "สมชาย"
age = 25
print(f"ชื่อ {name} อายุ {age} ปี")           # f-string
print("ชื่อ {} อายุ {} ปี".format(name, age))  # format method
print("ชื่อ %s อายุ %d ปี" % (name, age))      # % formatting
```
## File Operations

### การอ่านไฟล์
```python
# อ่านทั้งไฟล์
with open("file.txt", "r", encoding="utf-8") as file:
    content = file.read()
    print(content)

# อ่านทีละบรรทัด
with open("file.txt", "r", encoding="utf-8") as file:
    for line in file:
        print(line.strip())

# อ่านเป็น list
with open("file.txt", "r", encoding="utf-8") as file:
    lines = file.readlines()
```
### การเขียนไฟล์
```python
# เขียนทับไฟล์
with open("output.txt", "w", encoding="utf-8") as file:
    file.write("Hello World\n")
    file.write("สวัสดีชาวโลก")

# เขียนต่อท้าย
with open("output.txt", "a", encoding="utf-8") as file:
    file.write("\nบรรทัดใหม่")

# เขียน list
lines = ["บรรทัดที่ 1\n", "บรรทัดที่ 2\n"]
with open("output.txt", "w", encoding="utf-8") as file:
    file.writelines(lines)
```
## Error Handling

```python
try:
    # โค้ดที่อาจเกิดข้อผิดพลาด
    number = int(input("กรุณาใส่ตัวเลข: "))
    result = 10 / number
    print(f"ผลลัพธ์: {result}")
except ValueError:
    print("กรุณาใส่ตัวเลขที่ถูกต้อง")
except ZeroDivisionError:
    print("ไม่สามารถหารด้วยศูนย์ได้")
except Exception as e:
    print(f"เกิดข้อผิดพลาด: {e}")
else:
    print("ทำงานสำเร็จ")
finally:
    print("ทำความสะอาด")
```
## Classes และ Objects

```python
class Person:
    # Class variable
    species = "Homo sapiens"
    
    def __init__(self, name, age):
        # Instance variables
        self.name = name
        self.age = age
    
    def introduce(self):
        return f"สวัสดี ผมชื่อ {self.name} อายุ {self.age} ปี"
    
    def have_birthday(self):
        self.age += 1
        return f"วันเกิดแล้ว! ตอนนี้อายุ {self.age} ปี"

# การใช้งาน
person1 = Person("สมชาย", 25)
print(person1.introduce())      # สวัสดี ผมชื่อ สมชาย อายุ 25 ปี
print(person1.have_birthday())  # วันเกิดแล้ว! ตอนนี้อายุ 26 ปี
```
## Modules และ Packages

### การ import
```python
# Import ทั้ง module
import math
print(math.pi)

# Import เฉพาะฟังก์ชัน
from math import sqrt, pow
print(sqrt(16))

# Import ด้วยชื่อใหม่
import datetime as dt
now = dt.datetime.now()

# Import ทุกอย่าง (ไม่แนะนำ)
from math import *
```
### Modules ที่ใช้บ่อย
```python
# datetime
from datetime import datetime, date
now = datetime.now()
today = date.today()

# random
import random
print(random.randint(1, 10))    # สุ่มเลข 1-10
print(random.choice(["a", "b", "c"]))  # สุ่มเลือก

# os
import os
print(os.getcwd())              # โฟลเดอร์ปัจจุบัน
os.mkdir("new_folder")          # สร้างโฟลเดอร์

# json
import json
data = {"name": "สมชาย", "age": 25}
json_string = json.dumps(data, ensure_ascii=False)
parsed_data = json.loads(json_string)
```
## List/Dict/Set Comprehensions

```python
# List comprehension
squares = [x**2 for x in range(10)]
even_squares = [x**2 for x in range(10) if x % 2 == 0]

# Dictionary comprehension
square_dict = {x: x**2 for x in range(5)}
filtered_dict = {k: v for k, v in square_dict.items() if v > 5}

# Set comprehension
unique_squares = {x**2 for x in range(-5, 6)}
```
## เทคนิคที่ควรรู้

### Unpacking
```python
# List/Tuple unpacking
coordinates = (10, 20)
x, y = coordinates

numbers = [1, 2, 3, 4, 5]
first, *middle, last = numbers  # first=1, middle=[2,3,4], last=5

# Dictionary unpacking
def greet(name, age):
    return f"สวัสดี {name} อายุ {age} ปี"

person = {"name": "สมชาย", "age": 25}
print(greet(**person))
```
### Enumerate และ Zip
```python
# Enumerate
fruits = ["apple", "banana", "orange"]
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")

# Zip
names = ["สมชาย", "สมหญิง", "สมศักดิ์"]
ages = [25, 30, 35]
for name, age in zip(names, ages):
    print(f"{name}: {age} ปี")
```
### Map, Filter, Reduce
```python
from functools import reduce

numbers = [1, 2, 3, 4, 5]

# Map
squares = list(map(lambda x: x**2, numbers))

# Filter
evens = list(filter(lambda x: x % 2 == 0, numbers))

# Reduce
total = reduce(lambda x, y: x + y, numbers)
```
## คำสั่งที่ใช้บ่อย

```python
# Built-in functions
print(len("hello"))         # 5
print(type(42))             # <class 'int'>
print(str(42))              # "42"
print(int("42"))            # 42
print(float("3.14"))        # 3.14
print(bool(1))              # True

# Math functions
print(abs(-5))              # 5
print(min(1, 2, 3))         # 1
print(max(1, 2, 3))         # 3
print(sum([1, 2, 3]))       # 6
print(round(3.14159, 2))    # 3.14

# Sequence functions
print(list(range(5)))       # [0, 1, 2, 3, 4]
print(sorted([3, 1, 4]))    # [1, 3, 4]
print(reversed([1, 2, 3]))  # <list_reverseiterator object>
```
---

*หมายเหตุ: Cheat sheet นี้ครอบคลุมพื้นฐานที่จำเป็นสำหรับการเขียน Python ควรฝึกฝนและทำความเข้าใจก่อนเรียนขั้นสูงต่อไป*