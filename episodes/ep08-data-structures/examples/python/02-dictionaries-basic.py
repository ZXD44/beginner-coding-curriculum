# ตัวอย่างการใช้งาน Dictionaries พื้นฐานใน Python

print("=== การสร้าง Dictionaries ===")

# การสร้าง Dictionary หลายแบบ
person = {
    'name': 'John',
    'age': 25,
    'city': 'Bangkok',
    'is_student': True
}

empty_dict = {}

# สร้างด้วย dict() constructor
car = dict(brand='Toyota', model='Camry', year=2023)

# สร้างจาก list ของ tuples
pairs = [('name', 'Alice'), ('age', 30), ('job', 'Engineer')]
person_dict = dict(pairs)

print("Person:", person)
print("Empty dict:", empty_dict)
print("Car:", car)
print("Person from pairs:", person_dict)

print("\n=== การเข้าถึงข้อมูล ===")

# เข้าถึงข้อมูลด้วย key
print("Name:", person['name'])           # 'John'
print("Age:", person['age'])             # 25

# ใช้ get() method (ปลอดภัยกว่า)
print("Name (get):", person.get('name'))        # 'John'
print("Country (get):", person.get('country'))  # None
print("Country (default):", person.get('country', 'Thailand'))  # 'Thailand'

# ตรวจสอบว่า key มีอยู่หรือไม่
print("Has name:", 'name' in person)     # True
print("Has country:", 'country' in person)  # False

# เข้าถึง key ที่ไม่มี (จะเกิด KeyError)
try:
    print("Country:", person['country'])
except KeyError as e:
    print("KeyError:", e)

print("\n=== การแก้ไขและเพิ่มข้อมูล ===")

# แก้ไขข้อมูลที่มีอยู่
person['age'] = 26
person['name'] = 'Jane'

# เพิ่ม key-value ใหม่
person['country'] = 'Thailand'
person['job'] = 'Developer'

print("After updates:", person)

# update() method - เพิ่มหลาย key-value พร้อมกัน
additional_info = {'salary': 50000, 'department': 'IT'}
person.update(additional_info)
print("After update():", person)

# setdefault() - เพิ่มเฉพาะเมื่อ key ไม่มี
person.setdefault('hobby', 'Reading')    # เพิ่มใหม่
person.setdefault('name', 'Default')     # ไม่เพิ่มเพราะมีอยู่แล้ว
print("After setdefault():", person)

print("\n=== การลบข้อมูล ===")

# ลบด้วย del
del person['is_student']
print("After del:", person)

# ลบด้วย pop() - คืนค่าที่ลบ
salary = person.pop('salary')
print("Removed salary:", salary)
print("After pop:", person)

# ลบด้วย pop() พร้อม default value
bonus = person.pop('bonus', 0)
print("Removed bonus (default):", bonus)

# ลบและคืน key-value pair สุดท้าย
last_item = person.popitem()
print("Removed last item:", last_item)
print("After popitem:", person)

# ลบข้อมูลทั้งหมด
backup_person = person.copy()  # สำรองก่อนลบ
person.clear()
print("After clear:", person)

# คืนค่าจาก backup
person = backup_person

print("\n=== การวนลูปผ่าน Dictionary ===")

student = {
    'name': 'Alice',
    'grade': 'A',
    'subject': 'Math',
    'score': 95
}

# วนลูปผ่าน keys
print("Keys only:")
for key in student:
    print(f"  {key}")

# วนลูปผ่าน keys (ชัดเจนกว่า)
print("Keys with .keys():")
for key in student.keys():
    print(f"  {key}: {student[key]}")

# วนลูปผ่าน values
print("Values only:")
for value in student.values():
    print(f"  {value}")

# วนลูปผ่าน key-value pairs
print("Key-value pairs:")
for key, value in student.items():
    print(f"  {key}: {value}")

print("\n=== Dictionary Methods ที่สำคัญ ===")

product = {
    'name': 'Laptop',
    'price': 25000,
    'category': 'Electronics'
}

# keys() - ได้ dict_keys object
print("Keys:", list(product.keys()))     # ['name', 'price', 'category']

# values() - ได้ dict_values object
print("Values:", list(product.values())) # ['Laptop', 25000, 'Electronics']

# items() - ได้ dict_items object
print("Items:", list(product.items()))   # [('name', 'Laptop'), ...]

# copy() - คัดลอก dictionary
product_copy = product.copy()
print("Copy:", product_copy)

# fromkeys() - สร้าง dict จาก keys
keys = ['a', 'b', 'c']
new_dict = dict.fromkeys(keys, 0)
print("From keys:", new_dict)            # {'a': 0, 'b': 0, 'c': 0}

print("\n=== Dictionary Comprehension ===")

# สร้าง dictionary ใหม่
numbers = [1, 2, 3, 4, 5]

# วิธีแบบเดิม
squares_dict = {}
for num in numbers:
    squares_dict[num] = num ** 2
print("Squares (traditional):", squares_dict)

# วิธี Dictionary Comprehension (แนะนำ)
squares_dict = {num: num ** 2 for num in numbers}
print("Squares (comprehension):", squares_dict)

# กรองข้อมูล
even_squares = {num: num ** 2 for num in numbers if num % 2 == 0}
print("Even squares:", even_squares)     # {2: 4, 4: 16}

# จาก list ของ strings
words = ['hello', 'world', 'python']
word_lengths = {word: len(word) for word in words}
print("Word lengths:", word_lengths)     # {'hello': 5, 'world': 5, 'python': 6}

# จาก dictionary อื่น
original = {'a': 1, 'b': 2, 'c': 3}
doubled = {k: v * 2 for k, v in original.items()}
print("Doubled values:", doubled)        # {'a': 2, 'b': 4, 'c': 6}

print("\n=== Nested Dictionaries ===")

# Dictionary ซ้อน Dictionary
company = {
    'name': 'Tech Corp',
    'address': {
        'street': '123 Main St',
        'city': 'Bangkok',
        'country': 'Thailand',
        'coordinates': {
            'lat': 13.7563,
            'lng': 100.5018
        }
    },
    'employees': {
        'count': 100,
        'departments': ['IT', 'HR', 'Finance'],
        'ceo': {
            'name': 'John Smith',
            'age': 45
        }
    }
}

# เข้าถึงข้อมูลซ้อน
print("Company name:", company['name'])
print("City:", company['address']['city'])
print("Employee count:", company['employees']['count'])
print("CEO name:", company['employees']['ceo']['name'])
print("Latitude:", company['address']['coordinates']['lat'])

# แก้ไขข้อมูลซ้อน
company['address']['postal_code'] = '10100'
company['employees']['departments'].append('Marketing')
company['employees']['ceo']['age'] = 46

print("Updated company:", company)

print("\n=== ตัวอย่างการใช้งานจริง ===")

# ระบบจัดการนักเรียน
classroom = {
    'teacher': 'Mr. Johnson',
    'subject': 'Mathematics',
    'students': [
        {'name': 'Alice', 'grade': 'A', 'score': 95},
        {'name': 'Bob', 'grade': 'B', 'score': 85},
        {'name': 'Charlie', 'grade': 'A', 'score': 92}
    ]
}

print("Classroom info:")
print(f"Teacher: {classroom['teacher']}")
print(f"Subject: {classroom['subject']}")
print("Students:")
for student in classroom['students']:
    print(f"  {student['name']}: {student['grade']} ({student['score']})")

# คำนวณคะแนนเฉลี่ย
total_score = sum(student['score'] for student in classroom['students'])
average_score = total_score / len(classroom['students'])
print(f"Average score: {average_score:.2f}")

# หานักเรียนเกรด A
grade_a_students = [s for s in classroom['students'] if s['grade'] == 'A']
print("Grade A students:", [s['name'] for s in grade_a_students])

# ระบบจัดการสินค้า
inventory = {
    'electronics': {
        'laptop': {'price': 25000, 'stock': 10, 'brand': 'Dell'},
        'phone': {'price': 15000, 'stock': 25, 'brand': 'Samsung'},
        'tablet': {'price': 12000, 'stock': 15, 'brand': 'Apple'}
    },
    'books': {
        'python_guide': {'price': 500, 'stock': 50, 'author': 'John Doe'},
        'web_development': {'price': 600, 'stock': 30, 'author': 'Jane Smith'}
    }
}

print("\nInventory Management:")
for category, items in inventory.items():
    print(f"\n{category.upper()}:")
    for item_name, details in items.items():
        print(f"  {item_name}:")
        for key, value in details.items():
            print(f"    {key}: {value}")

# คำนวณมูลค่าสินค้าคงคลัง
total_value = 0
for category in inventory.values():
    for item in category.values():
        total_value += item['price'] * item['stock']

print(f"\nTotal inventory value: {total_value:,} บาท")

# หาสินค้าที่ราคาแพงกว่า 10,000 บาท
expensive_items = []
for category_name, category in inventory.items():
    for item_name, details in category.items():
        if details['price'] > 10000:
            expensive_items.append({
                'name': item_name,
                'category': category_name,
                'price': details['price']
            })

print("Expensive items (>10,000):")
for item in expensive_items:
    print(f"  {item['name']} ({item['category']}): {item['price']:,} บาท")

print("\n=== การจัดการข้อมูลขาดหาย ===")

# ใช้ get() กับ default value
user_data = {'name': 'John', 'age': 25}
city = user_data.get('city', 'Unknown')
print("City:", city)                     # 'Unknown'

# ใช้ setdefault()
user_data.setdefault('country', 'Thailand')
print("User data:", user_data)           # มี country เพิ่มเข้ามา

# ใช้ defaultdict
from collections import defaultdict

# สร้าง dict ที่มี default value เป็น list
groups = defaultdict(list)
groups['fruits'].append('apple')
groups['vegetables'].append('carrot')
print("Groups:", dict(groups))           # {'fruits': ['apple'], 'vegetables': ['carrot']}

# สร้าง dict ที่มี default value เป็น int
counter = defaultdict(int)
text = "hello world"
for char in text:
    counter[char] += 1
print("Character count:", dict(counter))

print("\n=== การรวมและแยก Dictionaries ===")

# รวม dictionaries
dict1 = {'a': 1, 'b': 2}
dict2 = {'c': 3, 'd': 4}
dict3 = {'b': 20, 'e': 5}  # มี key ซ้ำ

# Python 3.9+
try:
    merged = dict1 | dict2
    print("Merged with |:", merged)
except TypeError:
    print("| operator not available in this Python version")

# Python 3.5+
merged = {**dict1, **dict2}
print("Merged with **:", merged)

# update() method
merged = dict1.copy()
merged.update(dict2)
merged.update(dict3)  # key ซ้ำจะถูกเขียนทับ
print("Merged with update:", merged)

# แยก dictionary
original = {'name': 'John', 'age': 25, 'city': 'Bangkok', 'job': 'Developer'}

# แยกตาม keys ที่ต้องการ
personal_info = {k: v for k, v in original.items() if k in ['name', 'age']}
work_info = {k: v for k, v in original.items() if k in ['job', 'city']}

print("Personal info:", personal_info)
print("Work info:", work_info)

print("\n=== การเรียงลำดับ Dictionary ===")

# เรียงตาม keys
data = {'c': 3, 'a': 1, 'b': 2}
sorted_by_keys = dict(sorted(data.items()))
print("Sorted by keys:", sorted_by_keys)

# เรียงตาม values
sorted_by_values = dict(sorted(data.items(), key=lambda x: x[1]))
print("Sorted by values:", sorted_by_values)

# เรียงตาม values (สูงไปต่ำ)
sorted_by_values_desc = dict(sorted(data.items(), key=lambda x: x[1], reverse=True))
print("Sorted by values (desc):", sorted_by_values_desc)

# ตัวอย่างซับซ้อน - เรียงนักเรียนตามคะแนน
students_data = {
    'Alice': {'score': 95, 'grade': 'A'},
    'Bob': {'score': 85, 'grade': 'B'},
    'Charlie': {'score': 92, 'grade': 'A'},
    'Diana': {'score': 88, 'grade': 'B'}
}

# เรียงตามคะแนน (สูงไปต่ำ)
sorted_students = dict(sorted(students_data.items(), 
                             key=lambda x: x[1]['score'], 
                             reverse=True))

print("Students sorted by score:")
for name, info in sorted_students.items():
    print(f"  {name}: {info['score']} ({info['grade']})")