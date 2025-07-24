# Data Structures ใน Python

## ภาพรวม

Python มีโครงสร้างข้อมูลที่หลากหลายและใช้งานง่าย โครงสร้างข้อมูลหลักที่สำคัญ ได้แก่ **Lists**, **Dictionaries**, **Tuples**, และ **Sets** ซึ่งแต่ละแบบมีจุดเด่นและการใช้งานที่แตกต่างกัน

## 1. Lists (ลิสต์)

### 1.1 แนวคิดพื้นฐาน

List เป็นโครงสร้างข้อมูลที่เก็บข้อมูลหลายตัวในตัวแปรเดียว โดยเรียงลำดับกันและสามารถแก้ไขได้ (mutable) เข้าถึงด้วย index (เริ่มจาก 0)

```python
# การสร้าง List
fruits = ['apple', 'banana', 'orange']
numbers = [1, 2, 3, 4, 5]
mixed = ['hello', 42, True, None]

# List ว่าง
empty_list = []
# หรือ
empty_list = list()
```
### 1.2 การเข้าถึงข้อมูล

```python
fruits = ['apple', 'banana', 'orange']

# เข้าถึงข้อมูลด้วย index
print(fruits[0])    # 'apple'
print(fruits[1])    # 'banana'
print(fruits[2])    # 'orange'

# index ติดลบ (นับจากท้าย)
print(fruits[-1])   # 'orange' (ตัวสุดท้าย)
print(fruits[-2])   # 'banana' (ตัวรองสุดท้าย)

# หาความยาวของ List
print(len(fruits))  # 3

# Slicing (การตัดส่วน)
print(fruits[0:2])  # ['apple', 'banana']
print(fruits[1:])   # ['banana', 'orange']
print(fruits[:2])   # ['apple', 'banana']
```
### 1.3 การแก้ไขข้อมูล

```python
fruits = ['apple', 'banana', 'orange']

# แก้ไขข้อมูล
fruits[1] = 'grape'
print(fruits)  # ['apple', 'grape', 'orange']

# เพิ่มข้อมูลท้าย List
fruits.append('mango')
print(fruits)  # ['apple', 'grape', 'orange', 'mango']

# เพิ่มข้อมูลตำแหน่งที่กำหนด
fruits.insert(1, 'strawberry')
print(fruits)  # ['apple', 'strawberry', 'grape', 'orange', 'mango']

# เพิ่มหลายตัวพร้อมกัน
fruits.extend(['kiwi', 'pineapple'])
print(fruits)  # ['apple', 'strawberry', 'grape', 'orange', 'mango', 'kiwi', 'pineapple']
```
### 1.4 การลบข้อมูล

```python
fruits = ['apple', 'banana', 'orange', 'mango']

# ลบข้อมูลท้าย List
last_fruit = fruits.pop()
print(last_fruit)  # 'mango'
print(fruits)      # ['apple', 'banana', 'orange']

# ลบข้อมูลตำแหน่งที่กำหนด
removed = fruits.pop(1)
print(removed)     # 'banana'
print(fruits)      # ['apple', 'orange']

# ลบข้อมูลโดยระบุค่า
fruits.remove('apple')
print(fruits)      # ['orange']

# ลบข้อมูลทั้งหมด
fruits.clear()
print(fruits)      # []

# ลบด้วย del
numbers = [1, 2, 3, 4, 5]
del numbers[2]     # ลบตำแหน่งที่ 2
print(numbers)     # [1, 2, 4, 5]
```
### 1.5 การวนลูปผ่าน List

```python
numbers = [1, 2, 3, 4, 5]

# วิธีที่ 1: for loop แบบง่าย
for number in numbers:
    print(number)

# วิธีที่ 2: for loop พร้อม index
for i in range(len(numbers)):
    print(f"Index {i}: {numbers[i]}")

# วิธีที่ 3: enumerate (แนะนำ)
for index, number in enumerate(numbers):
    print(f"Index {index}: {number}")

# วิธีที่ 4: while loop
i = 0
while i < len(numbers):
    print(numbers[i])
    i += 1
```
### 1.6 List Methods ที่สำคัญ

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]

# sort() - เรียงลำดับ (แก้ไข list เดิม)
numbers.sort()
print(numbers)  # [1, 1, 2, 3, 4, 5, 6, 9]

# sorted() - เรียงลำดับ (สร้าง list ใหม่)
original = [3, 1, 4, 1, 5]
sorted_list = sorted(original)
print(original)     # [3, 1, 4, 1, 5] (ไม่เปลี่ยน)
print(sorted_list)  # [1, 1, 3, 4, 5]

# reverse() - กลับลำดับ
fruits = ['apple', 'banana', 'orange']
fruits.reverse()
print(fruits)  # ['orange', 'banana', 'apple']

# count() - นับจำนวน
numbers = [1, 2, 3, 2, 2, 4]
print(numbers.count(2))  # 3

# index() - หาตำแหน่งแรกที่พบ
print(numbers.index(3))  # 2

# in operator - ตรวจสอบว่ามีข้อมูลหรือไม่
print(3 in numbers)      # True
print(10 in numbers)     # False
```
### 1.7 List Comprehension

```python
# สร้าง list ใหม่จาก list เดิม
numbers = [1, 2, 3, 4, 5]

# วิธีแบบเดิม
squares = []
for num in numbers:
    squares.append(num ** 2)

# วิธี List Comprehension (แนะนำ)
squares = [num ** 2 for num in numbers]
print(squares)  # [1, 4, 9, 16, 25]

# กรองข้อมูลพร้อมแปลง
even_squares = [num ** 2 for num in numbers if num % 2 == 0]
print(even_squares)  # [4, 16]

# ตัวอย่างซับซ้อนขึ้น
words = ['hello', 'world', 'python']
lengths = [len(word) for word in words]
print(lengths)  # [5, 5, 6]
```
## 2. Dictionaries (ดิกชันนารี)

### 2.1 แนวคิดพื้นฐาน

Dictionary เป็นโครงสร้างข้อมูลที่เก็บข้อมูลในรูปแบบ key-value pairs โดย key ต้องเป็นข้อมูลที่ไม่เปลี่ยนแปลง (immutable) เช่น string, number, tuple

```python
# การสร้าง Dictionary
person = {
    'name': 'John',
    'age': 25,
    'city': 'Bangkok',
    'is_student': True
}

# Dictionary ว่าง
empty_dict = {}
# หรือ
empty_dict = dict()

# สร้างจาก list ของ tuples
pairs = [('name', 'John'), ('age', 25)]
person_dict = dict(pairs)
```
### 2.2 การเข้าถึงข้อมูล

```python
person = {
    'name': 'John',
    'age': 25,
    'city': 'Bangkok'
}

# เข้าถึงข้อมูลด้วย key
print(person['name'])    # 'John'
print(person['age'])     # 25

# ใช้ get() method (ปลอดภัยกว่า)
print(person.get('name'))        # 'John'
print(person.get('country'))     # None
print(person.get('country', 'Thailand'))  # 'Thailand' (default value)

# ตรวจสอบว่า key มีอยู่หรือไม่
print('name' in person)      # True
print('country' in person)   # False
```
### 2.3 การแก้ไขและเพิ่มข้อมูล

```python
person = {
    'name': 'John',
    'age': 25
}

# แก้ไขข้อมูลที่มีอยู่
person['age'] = 26
person['name'] = 'Jane'

# เพิ่ม key-value ใหม่
person['city'] = 'Bangkok'
person['country'] = 'Thailand'

print(person)
# {'name': 'Jane', 'age': 26, 'city': 'Bangkok', 'country': 'Thailand'}

# update() method - เพิ่มหลาย key-value พร้อมกัน
additional_info = {'job': 'Developer', 'salary': 50000}
person.update(additional_info)
print(person)
```
### 2.4 การลบข้อมูล

```python
person = {
    'name': 'John',
    'age': 25,
    'city': 'Bangkok'
}

# ลบด้วย del
del person['age']
print(person)  # {'name': 'John', 'city': 'Bangkok'}

# ลบด้วย pop() - คืนค่าที่ลบ
city = person.pop('city')
print(city)    # 'Bangkok'
print(person)  # {'name': 'John'}

# ลบด้วย pop() พร้อม default value
country = person.pop('country', 'Unknown')
print(country)  # 'Unknown'

# ลบและคืน key-value pair สุดท้าย
person['age'] = 25
person['city'] = 'Bangkok'
last_item = person.popitem()
print(last_item)  # ('city', 'Bangkok')

# ลบข้อมูลทั้งหมด
person.clear()
print(person)  # {}
```
### 2.5 การวนลูปผ่าน Dictionary

```python
person = {
    'name': 'John',
    'age': 25,
    'city': 'Bangkok'
}

# วนลูปผ่าน keys
for key in person:
    print(f"{key}: {person[key]}")

# วนลูปผ่าน keys (ชัดเจนกว่า)
for key in person.keys():
    print(f"{key}: {person[key]}")

# วนลูปผ่าน values
for value in person.values():
    print(value)

# วนลูปผ่าน key-value pairs
for key, value in person.items():
    print(f"{key}: {value}")
```
### 2.6 Dictionary Methods ที่สำคัญ

```python
person = {
    'name': 'John',
    'age': 25,
    'city': 'Bangkok'
}

# keys() - ได้ dict_keys object
print(list(person.keys()))    # ['name', 'age', 'city']

# values() - ได้ dict_values object
print(list(person.values()))  # ['John', 25, 'Bangkok']

# items() - ได้ dict_items object
print(list(person.items()))   # [('name', 'John'), ('age', 25), ('city', 'Bangkok')]

# copy() - คัดลอก dictionary
person_copy = person.copy()
print(person_copy)

# fromkeys() - สร้าง dict จาก keys
keys = ['a', 'b', 'c']
new_dict = dict.fromkeys(keys, 0)
print(new_dict)  # {'a': 0, 'b': 0, 'c': 0}
```
### 2.7 Dictionary Comprehension

```python
# สร้าง dictionary ใหม่
numbers = [1, 2, 3, 4, 5]

# วิธีแบบเดิม
squares_dict = {}
for num in numbers:
    squares_dict[num] = num ** 2

# วิธี Dictionary Comprehension (แนะนำ)
squares_dict = {num: num ** 2 for num in numbers}
print(squares_dict)  # {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}

# กรองข้อมูล
even_squares = {num: num ** 2 for num in numbers if num % 2 == 0}
print(even_squares)  # {2: 4, 4: 16}

# จาก list ของ strings
words = ['hello', 'world', 'python']
word_lengths = {word: len(word) for word in words}
print(word_lengths)  # {'hello': 5, 'world': 5, 'python': 6}
```
## 3. Tuples (ทูเปิล)

### 3.1 แนวคิดพื้นฐาน

Tuple คล้าย List แต่ไม่สามารถแก้ไขได้ (immutable) เหมาะสำหรับเก็บข้อมูลที่ไม่ต้องการเปลี่ยนแปลง

```python
# การสร้าง Tuple
coordinates = (10, 20)
colors = ('red', 'green', 'blue')
mixed = ('hello', 42, True)

# Tuple ตัวเดียว (ต้องมี comma)
single = (42,)
# หรือ
single = 42,

# Tuple ว่าง
empty_tuple = ()
```
### 3.2 การใช้งาน Tuple

```python
point = (10, 20, 30)

# เข้าถึงข้อมูล
print(point[0])    # 10
print(point[-1])   # 30

# Slicing
print(point[1:])   # (20, 30)

# วนลูป
for coordinate in point:
    print(coordinate)

# Unpacking
x, y, z = point
print(f"x={x}, y={y}, z={z}")

# ใช้เป็น key ใน dictionary
locations = {
    (0, 0): 'origin',
    (1, 1): 'northeast',
    (-1, -1): 'southwest'
}
print(locations[(0, 0)])  # 'origin'
```
## 4. Sets (เซต)

### 4.1 แนวคิดพื้นฐาน

Set เป็นโครงสร้างข้อมูลที่เก็บข้อมูลที่ไม่ซ้ำกันและไม่มีลำดับ

```python
# การสร้าง Set
fruits = {'apple', 'banana', 'orange'}
numbers = {1, 2, 3, 4, 5}

# Set ว่าง (ต้องใช้ set())
empty_set = set()

# สร้างจาก list
list_numbers = [1, 2, 2, 3, 3, 4]
unique_numbers = set(list_numbers)
print(unique_numbers)  # {1, 2, 3, 4}
```
### 4.2 การใช้งาน Set

```python
fruits = {'apple', 'banana', 'orange'}

# เพิ่มข้อมูล
fruits.add('mango')
print(fruits)

# ลบข้อมูล
fruits.remove('banana')  # Error ถ้าไม่มี
fruits.discard('grape')  # ไม่ Error ถ้าไม่มี

# ตรวจสอบสมาชิก
print('apple' in fruits)  # True

# Set operations
set1 = {1, 2, 3, 4}
set2 = {3, 4, 5, 6}

print(set1.union(set2))        # {1, 2, 3, 4, 5, 6}
print(set1.intersection(set2)) # {3, 4}
print(set1.difference(set2))   # {1, 2}
```
## 5. Nested Structures (โครงสร้างซ้อนกัน)

### 5.1 List ของ Dictionaries

```python
students = [
    {'name': 'John', 'age': 20, 'grade': 'A'},
    {'name': 'Jane', 'age': 19, 'grade': 'B'},
    {'name': 'Bob', 'age': 21, 'grade': 'A'}
]

# เข้าถึงข้อมูล
print(students[0]['name'])  # 'John'
print(students[1]['grade']) # 'B'

# วนลูปผ่าน list ของ dictionaries
for student in students:
    print(f"{student['name']} is {student['age']} years old")

# กรองข้อมูล
grade_a_students = [s for s in students if s['grade'] == 'A']
print(grade_a_students)
```
### 5.2 Dictionary ที่มี Lists

```python
classroom = {
    'teacher': 'Mr. Smith',
    'subject': 'Mathematics',
    'students': ['John', 'Jane', 'Bob'],
    'grades': [85, 92, 78]
}

# เข้าถึงข้อมูล
print(classroom['teacher'])      # 'Mr. Smith'
print(classroom['students'][0])  # 'John'
print(classroom['grades'][1])    # 92

# เพิ่มนักเรียนใหม่
classroom['students'].append('Alice')
classroom['grades'].append(95)

# คำนวณเกรดเฉลี่ย
average = sum(classroom['grades']) / len(classroom['grades'])
print(f"Average grade: {average}")
```
### 5.3 Dictionary ซ้อน Dictionary

```python
company = {
    'name': 'Tech Corp',
    'address': {
        'street': '123 Main St',
        'city': 'Bangkok',
        'country': 'Thailand'
    },
    'employees': {
        'count': 100,
        'departments': ['IT', 'HR', 'Finance']
    }
}

# เข้าถึงข้อมูลซ้อน
print(company['name'])                           # 'Tech Corp'
print(company['address']['city'])                # 'Bangkok'
print(company['employees']['count'])             # 100
print(company['employees']['departments'][0])    # 'IT'

# แก้ไขข้อมูลซ้อน
company['address']['postal_code'] = '10100'
company['employees']['departments'].append('Marketing')
```
## 6. การใช้งานจริง

### 6.1 ระบบจัดการสินค้า

```python
products = [
    {
        'id': 1,
        'name': 'Laptop',
        'price': 25000,
        'category': 'Electronics',
        'in_stock': True
    },
    {
        'id': 2,
        'name': 'Book',
        'price': 300,
        'category': 'Education',
        'in_stock': False
    }
]

# ค้นหาสินค้าตาม id
def find_product_by_id(product_id):
    for product in products:
        if product['id'] == product_id:
            return product
    return None

# กรองสินค้าที่มีในสต็อก
def get_available_products():
    return [p for p in products if p['in_stock']]

# คำนวณราคารวม
def calculate_total():
    return sum(product['price'] for product in products)

# จัดกลุ่มตาม category
def group_by_category():
    categories = {}
    for product in products:
        category = product['category']
        if category not in categories:
            categories[category] = []
        categories[category].append(product)
    return categories
```
### 6.2 ระบบจัดการผู้ใช้

```python
users = {
    1: {'name': 'John', 'email': 'john@email.com', 'role': 'admin'},
    2: {'name': 'Jane', 'email': 'jane@email.com', 'role': 'user'},
    3: {'name': 'Bob', 'email': 'bob@email.com', 'role': 'user'}
}

# เพิ่มผู้ใช้ใหม่
def add_user(user_id, user_data):
    users[user_id] = user_data

# ลบผู้ใช้
def remove_user(user_id):
    if user_id in users:
        del users[user_id]
        return True
    return False

# หาผู้ใช้ตาม role
def get_users_by_role(role):
    return {uid: user for uid, user in users.items() if user['role'] == role}

# อัพเดทข้อมูลผู้ใช้
def update_user(user_id, updates):
    if user_id in users:
        users[user_id].update(updates)
        return True
    return False
```
## 7. เทคนิคขั้นสูง

### 7.1 การจัดการข้อมูลขาดหาย

```python
# ใช้ get() กับ default value
user_data = {'name': 'John', 'age': 25}
city = user_data.get('city', 'Unknown')
print(city)  # 'Unknown'

# ใช้ setdefault()
user_data.setdefault('country', 'Thailand')
print(user_data)  # {'name': 'John', 'age': 25, 'country': 'Thailand'}

# ใช้ defaultdict
from collections import defaultdict

# สร้าง dict ที่มี default value เป็น list
groups = defaultdict(list)
groups['fruits'].append('apple')
groups['vegetables'].append('carrot')
print(dict(groups))  # {'fruits': ['apple'], 'vegetables': ['carrot']}
```
### 7.2 การเรียงลำดับข้อมูลซับซ้อน

```python
students = [
    {'name': 'John', 'age': 20, 'grade': 85},
    {'name': 'Jane', 'age': 19, 'grade': 92},
    {'name': 'Bob', 'age': 21, 'grade': 78}
]

# เรียงตาม grade (สูงไปต่ำ)
sorted_by_grade = sorted(students, key=lambda x: x['grade'], reverse=True)
print(sorted_by_grade)

# เรียงตาม age แล้วตาม grade
sorted_multi = sorted(students, key=lambda x: (x['age'], x['grade']))
print(sorted_multi)
```
### 7.3 การรวมและแยกข้อมูล

```python
# รวม dictionaries
dict1 = {'a': 1, 'b': 2}
dict2 = {'c': 3, 'd': 4}

# Python 3.9+
merged = dict1 | dict2
print(merged)  # {'a': 1, 'b': 2, 'c': 3, 'd': 4}

# Python 3.5+
merged = {**dict1, **dict2}
print(merged)

# แยก list เป็นหลาย lists
numbers = [1, 2, 3, 4, 5, 6]
evens = [n for n in numbers if n % 2 == 0]
odds = [n for n in numbers if n % 2 == 1]
print(evens)  # [2, 4, 6]
print(odds)   # [1, 3, 5]
```
## สรุป

Data Structures ใน Python ประกอบด้วย:

1. **Lists** - เก็บข้อมูลแบบเรียงลำดับ แก้ไขได้
2. **Dictionaries** - เก็บข้อมูลแบบ key-value pairs
3. **Tuples** - เก็บข้อมูลแบบเรียงลำดับ แก้ไขไม่ได้
4. **Sets** - เก็บข้อมูลที่ไม่ซ้ำกัน ไม่มีลำดับ
5. **Nested Structures** - การรวมโครงสร้างข้อมูลหลายแบบ

การเลือกใช้โครงสร้างข้อมูลที่เหมาะสมจะช่วยให้โค้ดมีประสิทธิภาพและอ่านง่ายขึ้น