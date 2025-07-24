# ตัวอย่างการใช้งาน Lists พื้นฐานใน Python

print("=== การสร้าง Lists ===")

# การสร้าง List หลายแบบ
fruits = ['apple', 'banana', 'orange']
numbers = [1, 2, 3, 4, 5]
mixed = ['hello', 42, True, None]
empty = []

# สร้างด้วย list() constructor
colors = list(['red', 'green', 'blue'])

print("Fruits:", fruits)
print("Numbers:", numbers)
print("Mixed:", mixed)
print("Empty:", empty)
print("Colors:", colors)

print("\n=== การเข้าถึงข้อมูล ===")

# เข้าถึงข้อมูลด้วย index
print("First fruit:", fruits[0])        # 'apple'
print("Last fruit:", fruits[-1])        # 'orange' (index ติดลบ)
print("Second last:", fruits[-2])       # 'banana'
print("List length:", len(fruits))      # 3

# Slicing (การตัดส่วน)
print("First two fruits:", fruits[0:2])  # ['apple', 'banana']
print("From index 1:", fruits[1:])       # ['banana', 'orange']
print("Up to index 2:", fruits[:2])      # ['apple', 'banana']
print("All fruits:", fruits[:])          # ['apple', 'banana', 'orange']

# ตรวจสอบ index ที่ไม่มีข้อมูล (จะเกิด IndexError)
try:
    print("Index 10:", fruits[10])
except IndexError as e:
    print("Error:", e)

print("\n=== การแก้ไขข้อมูล ===")

# แก้ไขข้อมูลที่มีอยู่
fruits[1] = 'grape'
print("After change:", fruits)           # ['apple', 'grape', 'orange']

# เพิ่มข้อมูลท้าย List
fruits.append('mango')
print("After append:", fruits)           # ['apple', 'grape', 'orange', 'mango']

# เพิ่มข้อมูลตำแหน่งที่กำหนด
fruits.insert(1, 'strawberry')
print("After insert:", fruits)          # ['apple', 'strawberry', 'grape', 'orange', 'mango']

# เพิ่มหลายตัวพร้อมกัน
fruits.extend(['kiwi', 'pineapple'])
print("After extend:", fruits)          # ['apple', 'strawberry', 'grape', 'orange', 'mango', 'kiwi', 'pineapple']

print("\n=== การลบข้อมูล ===")

# ลบข้อมูลท้าย List
last_fruit = fruits.pop()
print("Removed:", last_fruit)            # 'pineapple'
print("After pop:", fruits)

# ลบข้อมูลตำแหน่งที่กำหนด
removed = fruits.pop(1)
print("Removed by index:", removed)     # 'strawberry'
print("After pop(1):", fruits)

# ลบข้อมูลโดยระบุค่า
fruits.remove('grape')
print("After remove:", fruits)          # ['apple', 'orange', 'mango', 'kiwi']

# ลบข้อมูลทั้งหมด
backup_fruits = fruits.copy()  # สำรองก่อนลบ
fruits.clear()
print("After clear:", fruits)           # []

# คืนค่าจาก backup
fruits = backup_fruits

print("\n=== การวนลูปผ่าน List ===")

colors = ['red', 'green', 'blue', 'yellow']

# วิธีที่ 1: for loop แบบง่าย
print("Simple for loop:")
for color in colors:
    print(f"  Color: {color}")

# วิธีที่ 2: for loop พร้อม index
print("For loop with range:")
for i in range(len(colors)):
    print(f"  Index {i}: {colors[i]}")

# วิธีที่ 3: enumerate (แนะนำ)
print("Enumerate:")
for index, color in enumerate(colors):
    print(f"  Index {index}: {color}")

# วิธีที่ 4: while loop
print("While loop:")
i = 0
while i < len(colors):
    print(f"  Index {i}: {colors[i]}")
    i += 1

print("\n=== List Methods ที่สำคัญ ===")

nums = [3, 1, 4, 1, 5, 9, 2, 6]
print("Original numbers:", nums)

# sort() - เรียงลำดับ (แก้ไข list เดิม)
nums_copy = nums.copy()
nums_copy.sort()
print("Sorted (ascending):", nums_copy)

nums_copy = nums.copy()
nums_copy.sort(reverse=True)
print("Sorted (descending):", nums_copy)

# sorted() - เรียงลำดับ (สร้าง list ใหม่)
sorted_nums = sorted(nums)
print("Original after sorted():", nums)  # ไม่เปลี่ยน
print("New sorted list:", sorted_nums)

# reverse() - กลับลำดับ
nums_copy = nums.copy()
nums_copy.reverse()
print("Reversed:", nums_copy)

# count() - นับจำนวน
print("Count of 1:", nums.count(1))      # 2

# index() - หาตำแหน่งแรกที่พบ
print("Index of 4:", nums.index(4))      # 2

# in operator - ตรวจสอบว่ามีข้อมูลหรือไม่
print("3 in nums:", 3 in nums)           # True
print("10 in nums:", 10 in nums)         # False

print("\n=== List Comprehension ===")

# สร้าง list ใหม่จาก list เดิม
numbers = [1, 2, 3, 4, 5]

# วิธีแบบเดิม
squares = []
for num in numbers:
    squares.append(num ** 2)
print("Squares (traditional):", squares)

# วิธี List Comprehension (แนะนำ)
squares = [num ** 2 for num in numbers]
print("Squares (comprehension):", squares)

# กรองข้อมูลพร้อมแปลง
even_squares = [num ** 2 for num in numbers if num % 2 == 0]
print("Even squares:", even_squares)     # [4, 16]

# ตัวอย่างซับซ้อนขึ้น
words = ['hello', 'world', 'python', 'programming']
lengths = [len(word) for word in words]
print("Word lengths:", lengths)          # [5, 5, 6, 11]

# Nested list comprehension
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flattened = [num for row in matrix for num in row]
print("Flattened matrix:", flattened)    # [1, 2, 3, 4, 5, 6, 7, 8, 9]

print("\n=== ตัวอย่างการใช้งานจริง ===")

# จัดการรายการสินค้า
shopping_cart = [
    {'name': 'Apple', 'price': 30, 'quantity': 3},
    {'name': 'Banana', 'price': 20, 'quantity': 5},
    {'name': 'Orange', 'price': 25, 'quantity': 2}
]

print("Shopping cart:", shopping_cart)

# คำนวณราคารวม
total_price = sum(item['price'] * item['quantity'] for item in shopping_cart)
print(f"Total price: {total_price} บาท")

# หาสินค้าที่ราคาแพงกว่า 20 บาท
expensive_items = [item for item in shopping_cart if item['price'] > 20]
print("Expensive items:", [item['name'] for item in expensive_items])

# สร้างรายการชื่อสินค้า
item_names = [item['name'] for item in shopping_cart]
print("Item names:", item_names)

# จัดการข้อมูลนักเรียน
students = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve']
grades = [85, 92, 78, 96, 88]

# รวมข้อมูลด้วย zip
student_grades = list(zip(students, grades))
print("Student grades:", student_grades)

# หานักเรียนที่ได้คะแนนมากกว่า 85
high_performers = [(name, grade) for name, grade in student_grades if grade > 85]
print("High performers:", high_performers)

# คำนวณคะแนนเฉลี่ย
average_grade = sum(grades) / len(grades)
print(f"Average grade: {average_grade:.2f}")

# หานักเรียนที่ได้คะแนนสูงสุด
max_grade = max(grades)
top_student_index = grades.index(max_grade)
top_student = students[top_student_index]
print(f"Top student: {top_student} with {max_grade} points")

print("\n=== การจัดการ List ขั้นสูง ===")

# การรวม lists
list1 = [1, 2, 3]
list2 = [4, 5, 6]

# วิธีที่ 1: + operator
combined = list1 + list2
print("Combined with +:", combined)

# วิธีที่ 2: extend
list1_copy = list1.copy()
list1_copy.extend(list2)
print("Combined with extend:", list1_copy)

# วิธีที่ 3: unpacking (Python 3.5+)
combined = [*list1, *list2]
print("Combined with unpacking:", combined)

# การคัดลอก list
original = [1, 2, [3, 4]]

# Shallow copy
shallow = original.copy()
shallow[2][0] = 99
print("Original after shallow copy change:", original)  # [1, 2, [99, 4]] - เปลี่ยนด้วย!

# Deep copy
import copy
original = [1, 2, [3, 4]]  # reset
deep = copy.deepcopy(original)
deep[2][0] = 99
print("Original after deep copy change:", original)     # [1, 2, [3, 4]] - ไม่เปลี่ยน

# การหาค่าสถิติ
data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

print(f"Min: {min(data)}")
print(f"Max: {max(data)}")
print(f"Sum: {sum(data)}")
print(f"Average: {sum(data) / len(data)}")
print(f"Length: {len(data)}")

# การหา median
sorted_data = sorted(data)
n = len(sorted_data)
if n % 2 == 0:
    median = (sorted_data[n//2 - 1] + sorted_data[n//2]) / 2
else:
    median = sorted_data[n//2]
print(f"Median: {median}")