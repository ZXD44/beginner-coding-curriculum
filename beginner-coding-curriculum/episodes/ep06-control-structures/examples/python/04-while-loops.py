# ตัวอย่าง while loops ใน Python

print("=== ตัวอย่าง while loops ===")

# 1. Basic while loop
print("1. Basic while loop:")
count = 1
while count <= 5:
    print(f"   นับ: {count}")
    count += 1  # สำคัญ! ต้องเพิ่มค่าไม่งั้นจะเป็น infinite loop

# 2. While loop กับ list
print("\n2. While loop กับ list:")
fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"]
i = 0
while i < len(fruits):
    print(f"   {i + 1}. {fruits[i]}")
    i += 1

# 3. While loop สำหรับหาค่า
print("\n3. หาตัวเลขที่หารด้วย 7 ลงตัว:")
number = 1
while number % 7 != 0:
    number += 1
print(f"   ตัวเลขแรกที่หารด้วย 7 ลงตัว: {number}")

# 4. While loop กับเงื่อนไขซับซ้อน
print("\n4. While loop กับเงื่อนไขซับซ้อน:")
import random

balance = 1000
day = 1

while balance > 0 and day <= 10:
    expense = random.randint(50, 250)  # ค่าใช้จ่าย 50-250
    balance -= expense
    print(f"   วันที่ {day}: ใช้จ่าย {expense} บาท, เหลือ {max(0, balance)} บาท")
    day += 1

if balance <= 0:
    print("   เงินหมด!")
else:
    print("   ครบ 10 วันแล้ว")

# 5. While loop กับ input (จำลอง)
print("\n5. While loop กับ input simulation:")
attempts = 0
max_attempts = 3
correct_password = "password123"

# จำลองการรับ input
inputs = ["", "hello", "password123"]

while attempts < max_attempts:
    # จำลองการรับ input
    user_input = inputs[attempts] if attempts < len(inputs) else ""
    attempts += 1
    
    print(f"   ครั้งที่ {attempts}: ใส่รหัสผ่าน '{user_input}'")
    
    if user_input == correct_password:
        print("   รหัสผ่านถูกต้อง!")
        break
    else:
        print("   รหัสผ่านผิด")
        if attempts < max_attempts:
            print("   ลองใหม่")

if attempts >= max_attempts and user_input != correct_password:
    print("   ล็อกอิน 3 ครั้งแล้ว บัญชีถูกล็อก")

# 6. While loop กับ break และ continue
print("\n6. While loop กับ break และ continue:")
num = 0
while num < 10:
    num += 1
    
    if num == 3:
        print(f"   ข้าม {num}")
        continue  # ข้ามรอบนี้
    
    if num == 7:
        print(f"   หยุดที่ {num}")
        break  # ออกจาก loop
    
    print(f"   ประมวลผล {num}")

# 7. While True (infinite loop) กับ break
print("\n7. While True กับ break:")
counter = 0
while True:  # infinite loop
    counter += 1
    print(f"   รอบที่ {counter}")
    
    if counter >= 5:
        print("   ถึงเงื่อนไขแล้ว - หยุด")
        break

# 8. While loop กับ else clause
print("\n8. While loop กับ else clause:")
search_list = [2, 4, 6, 8, 10]
target = 6
index = 0

while index < len(search_list):
    if search_list[index] == target:
        print(f"   พบ {target} ที่ index {index}")
        break
    index += 1
else:
    print(f"   ไม่พบ {target} ใน list")

# ทดสอบกรณีไม่พบ
target2 = 7
index = 0
while index < len(search_list):
    if search_list[index] == target2:
        print(f"   พบ {target2} ที่ index {index}")
        break
    index += 1
else:
    print(f"   ไม่พบ {target2} ใน list")

# 9. While loop สำหรับ menu system
print("\n9. Menu system simulation:")
menu_choices = ["1", "2", "invalid", "3"]
choice_index = 0

while choice_index < len(menu_choices):
    choice = menu_choices[choice_index]
    choice_index += 1
    
    print(f"   เลือกเมนู: {choice}")
    
    if choice == "1":
        print("   -> ดูข้อมูลส่วนตัว")
    elif choice == "2":
        print("   -> แก้ไขข้อมูล")
    elif choice == "3":
        print("   -> ออกจากระบบ")
        break
    else:
        print("   -> เมนูไม่ถูกต้อง")

# 10. While loop กับการประมวลผลข้อมูล
print("\n10. ประมวลผลข้อมูลจนกว่าจะเจอเงื่อนไข:")
data = [5, 12, 8, 23, 15, 30, 7, 18]
index = 0
total = 0

while index < len(data) and total < 50:
    total += data[index]
    print(f"   เพิ่ม {data[index]}, รวม = {total}")
    index += 1

print(f"   หยุดที่ index {index}, ผลรวม = {total}")

# 11. While loop กับ string processing
print("\n11. ประมวลผล string:")
text = "Hello World"
char_index = 0
vowel_count = 0
vowels = "aeiouAEIOU"

while char_index < len(text):
    char = text[char_index]
    if char in vowels:
        vowel_count += 1
        print(f"   พบสระ: '{char}' ที่ตำแหน่ง {char_index}")
    char_index += 1

print(f"   รวมสระทั้งหมด: {vowel_count} ตัว")

# 12. Nested while loop
print("\n12. Nested while loop:")
row = 1
while row <= 3:
    col = 1
    line = ""
    
    while col <= 3:
        line += f"({row},{col}) "
        col += 1
    
    print(f"   แถว {row}: {line}")
    row += 1

# 13. While loop กับ error handling
print("\n13. While loop กับ error handling:")
attempts = 0
max_attempts = 3
success = False

while attempts < max_attempts and not success:
    attempts += 1
    
    # จำลองการทำงานที่อาจจะล้มเหลว
    random_success = random.random() > 0.5
    
    print(f"   ความพยายามครั้งที่ {attempts}")
    
    if random_success:
        print("   สำเร็จ!")
        success = True
    else:
        print("   ล้มเหลว")
        if attempts < max_attempts:
            print("   ลองใหม่...")

if not success:
    print("   ล้มเหลวหลังจากพยายาม 3 ครั้ง")

# 14. While loop กับ list modification
print("\n14. While loop กับการแก้ไข list:")
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
print(f"   ตัวเลขเดิม: {numbers}")

# ลบเลขคู่ออกจาก list
i = 0
while i < len(numbers):
    if numbers[i] % 2 == 0:
        removed = numbers.pop(i)
        print(f"   ลบ {removed}")
        # ไม่เพิ่ม i เพราะ element ถัดไปจะมาอยู่ที่ index เดิม
    else:
        i += 1

print(f"   ตัวเลขที่เหลือ: {numbers}")

# 15. While loop กับ generator
print("\n15. While loop กับ iterator:")
def countdown(start):
    while start > 0:
        yield start
        start -= 1

print("   Countdown จาก 5:")
for num in countdown(5):
    print(f"     {num}")

# 16. While loop กับ file processing (จำลอง)
print("\n16. การประมวลผลไฟล์ (จำลอง):")
file_lines = [
    "line 1: data",
    "line 2: more data", 
    "line 3: end",
    "line 4: after end"
]

line_index = 0
while line_index < len(file_lines):
    line = file_lines[line_index]
    print(f"   ประมวลผล: {line}")
    
    # หยุดเมื่อเจอ "end"
    if "end" in line:
        print("   พบ 'end' - หยุดการประมวลผล")
        break
    
    line_index += 1