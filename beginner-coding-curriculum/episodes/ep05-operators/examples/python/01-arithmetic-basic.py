# ตัวอย่างการใช้งาน Arithmetic Operators พื้นฐาน

print("=== Arithmetic Operators ===")

# การบวก (+)
a = 10
b = 5
sum_result = a + b
print(f"{a} + {b} = {sum_result}")  # 10 + 5 = 15

# การลบ (-)
difference = a - b
print(f"{a} - {b} = {difference}")  # 10 - 5 = 5

# การคูณ (*)
product = a * b
print(f"{a} * {b} = {product}")  # 10 * 5 = 50

# การหาร (/)
quotient = a / b
print(f"{a} / {b} = {quotient}")  # 10 / 5 = 2.0

# การหารแบบตัดทศนิยม (//)
floor_division = a // b
print(f"{a} // {b} = {floor_division}")  # 10 // 5 = 2

# การหารเอาเศษ (%)
remainder = a % b
print(f"{a} % {b} = {remainder}")  # 10 % 5 = 0

# การยกกำลัง (**)
power = a ** 2
print(f"{a} ** 2 = {power}")  # 10 ** 2 = 100

print("\n=== String Operations ===")

# การบวก string
first_name = "สม"
last_name = "ชาย"
full_name = first_name + last_name
print(f"ชื่อเต็ม: {full_name}")  # ชื่อเต็ม: สมชาย

# การคูณ string (String Repetition)
pattern = "* "
repeated = pattern * 5
print(f"รูปแบบซ้ำ: {repeated}")  # รูปแบบซ้ำ: * * * * * 

# การบวก string กับตัวเลข (ต้องแปลงก่อน)
age = 25
message = "อายุ " + str(age) + " ปี"
print(message)  # อายุ 25 ปี

# หรือใช้ f-string (แนะนำ)
message_f = f"อายุ {age} ปี"
print(message_f)  # อายุ 25 ปี

print("\n=== List Operations ===")

# การบวก list
list1 = [1, 2, 3]
list2 = [4, 5, 6]
combined_list = list1 + list2
print(f"รวม list: {combined_list}")  # รวม list: [1, 2, 3, 4, 5, 6]

# การคูณ list
numbers = [1, 2, 3]
repeated_list = numbers * 3
print(f"list ซ้ำ: {repeated_list}")  # list ซ้ำ: [1, 2, 3, 1, 2, 3, 1, 2, 3]

print("\n=== Advanced Examples ===")

# ตัวอย่างการคำนวณพื้นที่วงกลม
import math
radius = 5
area = math.pi * (radius ** 2)
print(f"พื้นที่วงกลม รัศมี {radius} = {area:.2f}")

# ตัวอย่างการคำนวณรากที่สอง
number = 16
square_root = number ** 0.5
print(f"รากที่สองของ {number} = {square_root}")

# ตัวอย่างการคำนวณรากที่สาม
number = 27
cube_root = number ** (1/3)
print(f"รากที่สามของ {number} = {cube_root:.1f}")

# ตัวอย่างการใช้ floor division กับเลขลบ
print(f"\nFloor Division กับเลขลบ:")
print(f"17 // 5 = {17 // 5}")    # 3
print(f"-17 // 5 = {-17 // 5}")  # -4 (ปัดลงไปหาจำนวนเต็มที่น้อยกว่า)
print(f"17 // -5 = {17 // -5}")  # -4
print(f"-17 // -5 = {-17 // -5}") # 3

# ตัวอย่างการแบ่งหน้า
total_items = 47
items_per_page = 10
total_pages = total_items // items_per_page + (1 if total_items % items_per_page > 0 else 0)
print(f"\nการแบ่งหน้า:")
print(f"รายการทั้งหมด: {total_items}")
print(f"รายการต่อหน้า: {items_per_page}")
print(f"จำนวนหน้าทั้งหมด: {total_pages}")

# ตัวอย่างการตรวจสอบเลขคู่/คี่
numbers_to_check = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
print(f"\nการตรวจสอบเลขคู่/คี่:")
for num in numbers_to_check:
    if num % 2 == 0:
        print(f"{num} เป็นเลขคู่")
    else:
        print(f"{num} เป็นเลขคี่")