# Exercise 1: Lists Basics

## จุดประสงค์
ฝึกการใช้งาน Lists พื้นฐานใน Python รวมถึงการสร้าง เข้าถึง แก้ไข และใช้ methods ต่างๆ

## โจทย์

### 1.1 การสร้างและเข้าถึง Lists
```python
# สร้าง list ของเลข 1-10
numbers = # เขียนโค้ดที่นี่

# สร้าง list ของสีต่างๆ
colors = # เขียนโค้ดที่นี่ (อย่างน้อย 5 สี)

# แสดงสีแรกและสีสุดท้าย
print("First color:", # เขียนโค้ดที่นี่)
print("Last color:", # เขียนโค้ดที่นี่)

# แสดงสี 3 ตัวแรก (slicing)
print("First 3 colors:", # เขียนโค้ดที่นี่)

# แสดงสีตัวที่ 2-4
print("Colors 2-4:", # เขียนโค้ดที่นี่)
```

### 1.2 การแก้ไขและเพิ่มข้อมูล
```python
fruits = ['apple', 'banana', 'orange']

# แก้ไข 'banana' เป็น 'grape'
# เขียนโค้ดที่นี่

# เพิ่ม 'mango' ท้าย list
# เขียนโค้ดที่นี่

# เพิ่ม 'strawberry' ตำแหน่งที่ 1
# เขียนโค้ดที่นี่

# เพิ่มหลายผลไม้พร้อมกัน ['kiwi', 'pineapple']
# เขียนโค้ดที่นี่

print("Modified fruits:", fruits)
```

### 1.3 การลบข้อมูล
```python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# ลบเลขสุดท้าย
removed = # เขียนโค้ดที่นี่
print("Removed:", removed)

# ลบเลขตำแหน่งที่ 2
removed = # เขียนโค้ดที่นี่
print("Removed at index 2:", removed)

# ลบเลข 5 (โดยระบุค่า)
# เขียนโค้ดที่นี่

print("Final numbers:", numbers)
```

### 1.4 List Methods และการเรียงลำดับ
```python
scores = [85, 92, 78, 96, 88, 92, 85]

# นับจำนวนครั้งที่ 85 ปรากฏ
count_85 = # เขียนโค้ดที่นี่

# หาตำแหน่งแรกของ 92
index_92 = # เขียนโค้ดที่นี่

# เรียงลำดับจากน้อยไปมาก (แก้ไข list เดิม)
# เขียนโค้ดที่นี่

print("Count of 85:", count_85)
print("Index of 92:", index_92)
print("Sorted scores:", scores)

# สร้าง list ใหม่ที่เรียงจากมากไปน้อย
scores_desc = # เขียนโค้ดที่นี่ (ใช้ sorted())
print("Descending scores:", scores_desc)
```

### 1.5 List Comprehension
```python
# สร้าง list ของเลขยกกำลัง 2 จาก 1-10
squares = # เขียนโค้ดที่นี่ (ใช้ list comprehension)

# สร้าง list ของเลขคู่จาก 1-20
even_numbers = # เขียนโค้ดที่นี่ (ใช้ list comprehension)

# สร้าง list ของความยาวคำจาก list ของคำ
words = ['hello', 'world', 'python', 'programming']
word_lengths = # เขียนโค้ดที่นี่ (ใช้ list comprehension)

print("Squares:", squares)
print("Even numbers:", even_numbers)
print("Word lengths:", word_lengths)
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

### 1.1 การสร้างและเข้าถึง Lists
```python
# สร้าง list ของเลข 1-10
numbers = list(range(1, 11))  # หรือ [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# สร้าง list ของสีต่างๆ
colors = ['red', 'green', 'blue', 'yellow', 'purple']

# แสดงสีแรกและสีสุดท้าย
print("First color:", colors[0])
print("Last color:", colors[-1])

# แสดงสี 3 ตัวแรก (slicing)
print("First 3 colors:", colors[:3])

# แสดงสีตัวที่ 2-4
print("Colors 2-4:", colors[1:4])
```

### 1.2 การแก้ไขและเพิ่มข้อมูล
```python
fruits = ['apple', 'banana', 'orange']

# แก้ไข 'banana' เป็น 'grape'
fruits[1] = 'grape'

# เพิ่ม 'mango' ท้าย list
fruits.append('mango')

# เพิ่ม 'strawberry' ตำแหน่งที่ 1
fruits.insert(1, 'strawberry')

# เพิ่มหลายผลไม้พร้อมกัน ['kiwi', 'pineapple']
fruits.extend(['kiwi', 'pineapple'])

print("Modified fruits:", fruits)
# ['apple', 'strawberry', 'grape', 'orange', 'mango', 'kiwi', 'pineapple']
```

### 1.3 การลบข้อมูล
```python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# ลบเลขสุดท้าย
removed = numbers.pop()
print("Removed:", removed)  # 10

# ลบเลขตำแหน่งที่ 2
removed = numbers.pop(2)
print("Removed at index 2:", removed)  # 3

# ลบเลข 5 (โดยระบุค่า)
numbers.remove(5)

print("Final numbers:", numbers)  # [1, 2, 4, 6, 7, 8, 9]
```

### 1.4 List Methods และการเรียงลำดับ
```python
scores = [85, 92, 78, 96, 88, 92, 85]

# นับจำนวนครั้งที่ 85 ปรากฏ
count_85 = scores.count(85)

# หาตำแหน่งแรกของ 92
index_92 = scores.index(92)

# เรียงลำดับจากน้อยไปมาก (แก้ไข list เดิม)
scores.sort()

print("Count of 85:", count_85)  # 2
print("Index of 92:", index_92)  # 1
print("Sorted scores:", scores)  # [78, 85, 85, 88, 92, 92, 96]

# สร้าง list ใหม่ที่เรียงจากมากไปน้อย
scores_desc = sorted(scores, reverse=True)
print("Descending scores:", scores_desc)  # [96, 92, 92, 88, 85, 85, 78]
```

### 1.5 List Comprehension
```python
# สร้าง list ของเลขยกกำลัง 2 จาก 1-10
squares = [x**2 for x in range(1, 11)]

# สร้าง list ของเลขคู่จาก 1-20
even_numbers = [x for x in range(1, 21) if x % 2 == 0]

# สร้าง list ของความยาวคำจาก list ของคำ
words = ['hello', 'world', 'python', 'programming']
word_lengths = [len(word) for word in words]

print("Squares:", squares)  # [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
print("Even numbers:", even_numbers)  # [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
print("Word lengths:", word_lengths)  # [5, 5, 6, 11]
```

</details>

## เคล็ดลับ
- Lists ใน Python เริ่มนับ index จาก 0
- ใช้ negative index เพื่อเข้าถึงจากท้าย list (-1 คือตัวสุดท้าย)
- Slicing syntax: `list[start:end:step]`
- List comprehension เป็นวิธีที่ pythonic ในการสร้าง list ใหม่
- Methods เช่น `append()`, `remove()`, `sort()` จะแก้ไข list เดิม
- Functions เช่น `sorted()`, `len()` จะคืนค่าใหม่โดยไม่แก้ไข list เดิม