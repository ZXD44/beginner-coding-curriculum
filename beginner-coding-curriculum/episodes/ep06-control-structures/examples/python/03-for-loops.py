# ตัวอย่าง for loops ใน Python

print("=== ตัวอย่าง for loops ===")

# 1. Basic for loop กับ range
print("1. Basic for loop กับ range:")
for i in range(1, 6):  # 1 ถึง 5
    print(f"   รอบที่ {i}")

# 2. For loop กับ list
print("\n2. For loop กับ list:")
fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม", "มะม่วง"]
for fruit in fruits:
    print(f"   ผลไม้: {fruit}")

# 3. For loop กับ enumerate (ได้ทั้ง index และ value)
print("\n3. For loop กับ enumerate:")
colors = ["แดง", "เขียว", "น้ำเงิน"]
for index, color in enumerate(colors):
    print(f"   {index + 1}. สี{color}")

# 4. For loop กับ dictionary
print("\n4. For loop กับ dictionary:")
person = {
    "name": "สมชาย",
    "age": 25,
    "city": "กรุงเทพ",
    "job": "โปรแกรมเมอร์"
}

# วนผ่าน keys
print("   Keys:")
for key in person:
    print(f"     {key}")

# วนผ่าน values
print("   Values:")
for value in person.values():
    print(f"     {value}")

# วนผ่าน key-value pairs
print("   Key-Value pairs:")
for key, value in person.items():
    print(f"     {key}: {value}")

# 5. Nested for loops
print("\n5. Nested for loops (ตารางคูณ):")
for i in range(1, 4):
    for j in range(1, 4):
        print(f"   {i} × {j} = {i * j}")
    print("   ---")

# 6. For loop กับ range ที่มี step
print("\n6. For loop กับ range step:")

# เลขคู่ 2-10
print("   เลขคู่ 2-10:")
for i in range(2, 11, 2):  # start=2, stop=11, step=2
    print(f"     {i}")

# นับถอยหลัง
print("   นับถอยหลัง 5-1:")
for i in range(5, 0, -1):  # start=5, stop=0, step=-1
    print(f"     {i}")

# 7. For loop กับ string
print("\n7. For loop กับ string:")
text = "Hello"
for index, char in enumerate(text):
    print(f"   ตำแหน่ง {index}: '{char}'")

# 8. List comprehension
print("\n8. List comprehension:")
numbers = [1, 2, 3, 4, 5]

# แบบปกติ
squares = []
for num in numbers:
    squares.append(num ** 2)
print(f"   แบบปกติ: {squares}")

# แบบ list comprehension
squares_comp = [num ** 2 for num in numbers]
print(f"   List comprehension: {squares_comp}")

# พร้อมเงื่อนไข
even_squares = [num ** 2 for num in numbers if num % 2 == 0]
print(f"   เลขคู่ยกกำลังสอง: {even_squares}")

# 9. การหาค่าใน list
print("\n9. การหาค่าใน list:")
scores = [85, 92, 78, 96, 88]
max_score = scores[0]
min_score = scores[0]

for score in scores:
    if score > max_score:
        max_score = score
    if score < min_score:
        min_score = score

print(f"   คะแนนสูงสุด: {max_score}")
print(f"   คะแนนต่ำสุด: {min_score}")

# หรือใช้ built-in functions
print(f"   สูงสุด (built-in): {max(scores)}")
print(f"   ต่ำสุด (built-in): {min(scores)}")

# 10. การกรองข้อมูล
print("\n10. การกรองข้อมูล:")
all_numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
even_numbers = []
odd_numbers = []

for num in all_numbers:
    if num % 2 == 0:
        even_numbers.append(num)
    else:
        odd_numbers.append(num)

print(f"   เลขคู่: {even_numbers}")
print(f"   เลขคี่: {odd_numbers}")

# แบบ list comprehension
even_comp = [n for n in all_numbers if n % 2 == 0]
odd_comp = [n for n in all_numbers if n % 2 != 0]
print(f"   เลขคู่ (comprehension): {even_comp}")
print(f"   เลขคี่ (comprehension): {odd_comp}")

# 11. For loop กับ zip
print("\n11. For loop กับ zip:")
names = ["Alice", "Bob", "Charlie"]
ages = [25, 30, 35]
cities = ["กรุงเทพ", "เชียงใหม่", "ภูเก็ต"]

for name, age, city in zip(names, ages, cities):
    print(f"   {name} อายุ {age} ปี อยู่ที่ {city}")

# 12. For loop กับ 2D list
print("\n12. For loop กับ 2D list:")
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

for i, row in enumerate(matrix):
    row_str = " ".join(str(x) for x in row)
    print(f"   แถว {i + 1}: {row_str}")

# หรือ nested loop
print("   แบบ nested loop:")
for i in range(len(matrix)):
    for j in range(len(matrix[i])):
        print(f"     matrix[{i}][{j}] = {matrix[i][j]}")

# 13. For loop กับ else clause
print("\n13. For loop กับ else clause:")
search_list = [2, 4, 6, 8, 10]
target = 7

for num in search_list:
    if num == target:
        print(f"   พบ {target} ใน list")
        break
else:
    print(f"   ไม่พบ {target} ใน list")

# 14. การประมวลผลไฟล์ (จำลอง)
print("\n14. การประมวลผลข้อมูล:")
data_lines = [
    "name:สมชาย,age:25",
    "name:สมหญิง,age:30", 
    "name:สมศักดิ์,age:35"
]

processed_data = []
for line in data_lines:
    # แยกข้อมูล
    parts = line.split(',')
    person_data = {}
    
    for part in parts:
        key, value = part.split(':')
        person_data[key] = value
    
    processed_data.append(person_data)

for person in processed_data:
    print(f"   {person['name']} อายุ {person['age']} ปี")

# 15. การใช้ for loop กับ generator
print("\n15. For loop กับ generator:")
def fibonacci_generator(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

print("   Fibonacci 10 ตัวแรก:")
for fib in fibonacci_generator(10):
    print(f"     {fib}")

# 16. การใช้ for loop กับ multiple assignment
print("\n16. Multiple assignment ใน for loop:")
coordinates = [(1, 2), (3, 4), (5, 6)]

for x, y in coordinates:
    print(f"   จุด ({x}, {y})")

# 17. For loop กับ set และ tuple
print("\n17. For loop กับ collections อื่นๆ:")

# Set
unique_numbers = {1, 2, 3, 2, 1}  # จะเหลือ {1, 2, 3}
print("   Set:")
for num in unique_numbers:
    print(f"     {num}")

# Tuple
point = (10, 20, 30)
print("   Tuple:")
for coord in point:
    print(f"     {coord}")