# Exercise 2: Dictionaries Basics

## จุดประสงค์
ฝึกการใช้งาน Dictionaries พื้นฐานใน Python รวมถึงการสร้าง เข้าถึง แก้ไข และใช้ methods ต่างๆ

## โจทย์

### 2.1 การสร้างและเข้าถึง Dictionaries
```python
# สร้าง dictionary ของข้อมูลนักเรียน
student = {
    # เขียนโค้ดที่นี่ - ให้มี keys: name, age, grade, subjects (list)
}

# เข้าถึงข้อมูลด้วย key
print("Student name:", # เขียนโค้ดที่นี่)
print("Student age:", # เขียนโค้ดที่นี่)

# ใช้ get() method
print("Student grade:", # เขียนโค้ดที่นี่)
print("Student country:", # เขียนโค้ดที่นี่ - ใช้ default value 'Unknown')

# ตรวจสอบว่ามี key หรือไม่
has_name = # เขียนโค้ดที่นี่
has_phone = # เขียนโค้ดที่นี่

print("Has name:", has_name)
print("Has phone:", has_phone)
```

### 2.2 การแก้ไขและเพิ่ม Key-Value Pairs
```python
book = {
    'title': 'Python Programming',
    'author': 'John Smith',
    'pages': 300
}

# แก้ไขจำนวนหน้า
# เขียนโค้ดที่นี่

# เพิ่ม key ใหม่
book['isbn'] = # เขียนโค้ดที่นี่
book['available'] = # เขียนโค้ดที่นี่

# ใช้ update() เพื่อเพิ่มหลาย key-value pairs
additional_info = {'publisher': 'Tech Books', 'year': 2024}
# เขียนโค้ดที่นี่

print("Updated book:", book)
```

### 2.3 การลบข้อมูลและ Dictionary Methods
```python
product = {
    'name': 'Laptop',
    'price': 25000,
    'category': 'Electronics',
    'brand': 'Dell',
    'in_stock': True
}

# ลบ key 'brand' ด้วย del
# เขียนโค้ดที่นี่

# ลบ key 'category' ด้วย pop() และเก็บค่าที่ลบ
removed_category = # เขียนโค้ดที่นี่

# ลบ key 'warranty' ด้วย pop() พร้อม default value
warranty = # เขียนโค้ดที่นี่ (default: 'No warranty')

print("Removed category:", removed_category)
print("Warranty:", warranty)
print("Product after deletion:", product)

# ใช้ dictionary methods
keys = # เขียนโค้ดที่นี่ (ได้ keys ทั้งหมด)
values = # เขียนโค้ดที่นี่ (ได้ values ทั้งหมด)
items = # เขียนโค้ดที่นี่ (ได้ key-value pairs)

print("Keys:", list(keys))
print("Values:", list(values))
print("Items:", list(items))
```

### 2.4 การวนลูปผ่าน Dictionary
```python
grades = {
    'Alice': 95,
    'Bob': 87,
    'Charlie': 92,
    'Diana': 89
}

# วนลูปผ่าน keys
print("Students:")
# เขียนโค้ดที่นี่

# วนลูปผ่าน values
print("Grades:")
# เขียนโค้ดที่นี่

# วนลูปผ่าน key-value pairs
print("Student grades:")
# เขียนโค้ดที่นี่
```

### 2.5 Dictionary Comprehension
```python
# สร้าง dictionary ของเลขและกำลังสอง (1-5)
squares = # เขียนโค้ดที่นี่ (ใช้ dict comprehension)

# กรองนักเรียนที่ได้คะแนนมากกว่า 90
high_performers = # เขียนโค้ดที่นี่ (จาก grades dictionary ข้างต้น)

# สร้าง dictionary ของคำและความยาว
words = ['python', 'programming', 'dictionary', 'comprehension']
word_lengths = # เขียนโค้ดที่นี่

print("Squares:", squares)
print("High performers:", high_performers)
print("Word lengths:", word_lengths)
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

### 2.1 การสร้างและเข้าถึง Dictionaries
```python
# สร้าง dictionary ของข้อมูลนักเรียน
student = {
    'name': 'Alice Johnson',
    'age': 20,
    'grade': 'A',
    'subjects': ['Math', 'Physics', 'Chemistry']
}

# เข้าถึงข้อมูลด้วย key
print("Student name:", student['name'])
print("Student age:", student['age'])

# ใช้ get() method
print("Student grade:", student.get('grade'))
print("Student country:", student.get('country', 'Unknown'))

# ตรวจสอบว่ามี key หรือไม่
has_name = 'name' in student
has_phone = 'phone' in student

print("Has name:", has_name)  # True
print("Has phone:", has_phone)  # False
```

### 2.2 การแก้ไขและเพิ่ม Key-Value Pairs
```python
book = {
    'title': 'Python Programming',
    'author': 'John Smith',
    'pages': 300
}

# แก้ไขจำนวนหน้า
book['pages'] = 350

# เพิ่ม key ใหม่
book['isbn'] = '978-1234567890'
book['available'] = True

# ใช้ update() เพื่อเพิ่มหลาย key-value pairs
additional_info = {'publisher': 'Tech Books', 'year': 2024}
book.update(additional_info)

print("Updated book:", book)
```

### 2.3 การลบข้อมูลและ Dictionary Methods
```python
product = {
    'name': 'Laptop',
    'price': 25000,
    'category': 'Electronics',
    'brand': 'Dell',
    'in_stock': True
}

# ลบ key 'brand' ด้วย del
del product['brand']

# ลบ key 'category' ด้วย pop() และเก็บค่าที่ลบ
removed_category = product.pop('category')

# ลบ key 'warranty' ด้วย pop() พร้อม default value
warranty = product.pop('warranty', 'No warranty')

print("Removed category:", removed_category)  # Electronics
print("Warranty:", warranty)  # No warranty
print("Product after deletion:", product)

# ใช้ dictionary methods
keys = product.keys()
values = product.values()
items = product.items()

print("Keys:", list(keys))
print("Values:", list(values))
print("Items:", list(items))
```

### 2.4 การวนลูปผ่าน Dictionary
```python
grades = {
    'Alice': 95,
    'Bob': 87,
    'Charlie': 92,
    'Diana': 89
}

# วนลูปผ่าน keys
print("Students:")
for student in grades:
    print(f"  {student}")

# วนลูปผ่าน values
print("Grades:")
for grade in grades.values():
    print(f"  {grade}")

# วนลูปผ่าน key-value pairs
print("Student grades:")
for student, grade in grades.items():
    print(f"  {student}: {grade}")
```

### 2.5 Dictionary Comprehension
```python
# สร้าง dictionary ของเลขและกำลังสอง (1-5)
squares = {x: x**2 for x in range(1, 6)}

# กรองนักเรียนที่ได้คะแนนมากกว่า 90
high_performers = {name: grade for name, grade in grades.items() if grade > 90}

# สร้าง dictionary ของคำและความยาว
words = ['python', 'programming', 'dictionary', 'comprehension']
word_lengths = {word: len(word) for word in words}

print("Squares:", squares)  # {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}
print("High performers:", high_performers)  # {'Alice': 95, 'Charlie': 92}
print("Word lengths:", word_lengths)  # {'python': 6, 'programming': 11, ...}
```

</details>

## เคล็ดลับ
- Dictionary keys ต้องเป็น immutable types (string, number, tuple)
- ใช้ `get()` method เพื่อหลีกเลี่ยง KeyError
- Dictionary comprehension มีรูปแบบ `{key: value for item in iterable}`
- Methods เช่น `keys()`, `values()`, `items()` คืน view objects ที่สามารถแปลงเป็น list ได้
- Dictionary ใน Python 3.7+ จะรักษาลำดับการเพิ่ม key