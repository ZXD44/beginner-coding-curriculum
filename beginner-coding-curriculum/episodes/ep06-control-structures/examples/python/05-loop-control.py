# ตัวอย่าง loop control (break, continue) ใน Python

print("=== ตัวอย่าง loop control ===")

# 1. Break statement ใน for loop
print("1. Break ใน for loop:")
for i in range(1, 11):
    if i == 5:
        print(f"   หยุดที่ {i}")
        break  # ออกจาก loop ทันที
    print(f"   {i}")
print("   จบ for loop")

# 2. Continue statement ใน for loop
print("\n2. Continue ใน for loop:")
for i in range(1, 9):
    if i % 2 == 0:
        continue  # ข้ามรอบนี้ไปรอบถัดไป
    print(f"   เลขคี่: {i}")

# 3. Break ใน while loop
print("\n3. Break ใน while loop:")
count = 0
while True:  # infinite loop
    count += 1
    print(f"   รอบที่ {count}")
    
    if count == 4:
        print("   ถึงเงื่อนไขแล้ว - หยุด")
        break

# 4. Continue ใน while loop
print("\n4. Continue ใน while loop:")
num = 0
while num < 8:
    num += 1
    
    if num == 3 or num == 6:
        print(f"   ข้าม {num}")
        continue
    
    print(f"   ประมวลผล {num}")

# 5. Break กับ nested loops (ปกติ)
print("\n5. Break ใน nested loops (break เฉพาะ inner loop):")
for i in range(1, 4):
    print(f"   Outer loop: {i}")
    
    for j in range(1, 6):
        if j == 3:
            print(f"     Break inner loop ที่ j={j}")
            break  # ออกจาก inner loop เท่านั้น
        print(f"     Inner loop: {j}")

# 6. การใช้ flag เพื่อ break nested loops
print("\n6. ใช้ flag เพื่อ break nested loops:")
found = False
for i in range(1, 4):
    if found:
        break
    
    print(f"   Outer loop: {i}")
    
    for j in range(1, 6):
        if i == 2 and j == 3:
            print(f"     พบเงื่อนไข ที่ i={i}, j={j}")
            found = True
            break
        print(f"     Inner loop: {j}")

# 7. การใช้ function เพื่อ return จาก nested loops
print("\n7. ใช้ function return แทน break nested loops:")
def find_target():
    for i in range(1, 4):
        print(f"   Outer loop: {i}")
        
        for j in range(1, 6):
            if i == 2 and j == 4:
                print(f"     พบเป้าหมาย ที่ i={i}, j={j}")
                return (i, j)  # return จะออกจาก function ทันที
            print(f"     Inner loop: {j}")
    
    return None

result = find_target()
print(f"   ผลลัพธ์: {result}")

# 8. การใช้ break ในการหาค่า
print("\n8. ใช้ break ในการหาค่า:")
numbers = [2, 4, 7, 8, 12, 15, 20]
target = 12
found_index = -1

for i, num in enumerate(numbers):
    print(f"   ตรวจสอบ index {i}: {num}")
    
    if num == target:
        found_index = i
        print(f"   พบ {target} ที่ index {i}")
        break  # หยุดหาเมื่อเจอแล้ว

if found_index == -1:
    print(f"   ไม่พบ {target} ใน list")

# 9. การใช้ continue ในการกรองข้อมูล
print("\n9. ใช้ continue ในการกรองข้อมูล:")
scores = [85, -1, 92, 0, 78, 150, 88, -5]
valid_scores = []

for score in scores:
    # ข้ามคะแนนที่ไม่ถูกต้อง
    if score < 0 or score > 100:
        print(f"   ข้ามคะแนนไม่ถูกต้อง: {score}")
        continue
    
    valid_scores.append(score)
    print(f"   คะแนนถูกต้อง: {score}")

print(f"   คะแนนที่ถูกต้องทั้งหมด: {valid_scores}")

# 10. Break และ continue กับ while loop
print("\n10. Break และ continue กับ while loop:")
data = [1, 2, 0, 4, -1, 6, 7, 0, 9]
index = 0

while index < len(data):
    value = data[index]
    index += 1
    
    # ข้ามค่า 0
    if value == 0:
        print(f"   ข้ามค่า 0")
        continue
    
    # หยุดเมื่อเจอค่าลบ
    if value < 0:
        print(f"   พบค่าลบ {value} - หยุด")
        break
    
    print(f"   ประมวลผล: {value}")

# 11. การใช้ else กับ for loop และ break
print("\n11. For loop กับ else clause:")
# กรณีที่ไม่มี break
for i in range(1, 4):
    print(f"   รอบที่ {i}")
else:
    print("   Loop เสร็จสิ้นโดยไม่มี break")

# กรณีที่มี break
for i in range(1, 6):
    if i == 3:
        print(f"   Break ที่ {i}")
        break
    print(f"   รอบที่ {i}")
else:
    print("   จะไม่พิมพ์ข้อความนี้เพราะมี break")

# 12. การใช้ else กับ while loop และ break
print("\n12. While loop กับ else clause:")
search_list = [2, 4, 6, 8, 10]
target = 7
index = 0

while index < len(search_list):
    if search_list[index] == target:
        print(f"   พบ {target} ที่ index {index}")
        break
    index += 1
else:
    print(f"   ไม่พบ {target} ใน list (else clause)")

# 13. การจัดการ exception กับ continue
print("\n13. การจัดการ exception กับ continue:")
data = ["10", "abc", "20", "", "30", "xyz", "40"]

for item in data:
    print(f"   ประมวลผล: '{item}'")
    
    # ข้ามข้อมูลที่ว่าง
    if not item:
        print("     ข้ามข้อมูลว่าง")
        continue
    
    # พยายามแปลงเป็นตัวเลข
    try:
        number = int(item)
        print(f"     ตัวเลข: {number}, กำลังสอง: {number ** 2}")
    except ValueError:
        print("     ไม่ใช่ตัวเลข - ข้าม")
        continue

# 14. การใช้ break กับ input validation
print("\n14. Input validation กับ break:")
valid_inputs = ["yes", "no", "maybe"]
test_inputs = ["invalid", "yes"]  # จำลอง input

for user_input in test_inputs:
    print(f"   ผู้ใช้ใส่: '{user_input}'")
    
    if user_input in valid_inputs:
        print(f"   Input ถูกต้อง: {user_input}")
        break
    else:
        print("   Input ไม่ถูกต้อง ลองใหม่")

# 15. การใช้ continue กับ list comprehension
print("\n15. List comprehension กับเงื่อนไข (คล้าย continue):")
numbers = range(1, 11)

# แบบปกติด้วย continue
result1 = []
for num in numbers:
    if num % 2 == 0:
        continue  # ข้ามเลขคู่
    if num > 7:
        break  # หยุดเมื่อมากกว่า 7
    result1.append(num ** 2)

print(f"   แบบปกติ: {result1}")

# แบบ list comprehension
result2 = [num ** 2 for num in numbers if num % 2 != 0 and num <= 7]
print(f"   List comprehension: {result2}")

# 16. การใช้ break กับ generator
print("\n16. Break กับ generator:")
def number_generator():
    num = 1
    while True:
        yield num
        num += 1

print("   ใช้ generator จนกว่าจะเจอเลขที่หารด้วย 7 ลงตัว:")
for num in number_generator():
    print(f"     ตรวจสอบ: {num}")
    if num % 7 == 0:
        print(f"     พบเลขที่หารด้วย 7 ลงตัว: {num}")
        break
    if num > 20:  # ป้องกัน infinite loop
        print("     หยุดที่ 20")
        break

# 17. การใช้ pass statement
print("\n17. การใช้ pass statement:")
for i in range(1, 6):
    if i == 3:
        pass  # ไม่ทำอะไร แต่ไม่ error
    else:
        print(f"   ประมวลผล: {i}")

# pass มักใช้เป็น placeholder
def future_function():
    pass  # จะเขียนโค้ดทีหลัง

class FutureClass:
    pass  # จะเขียนโค้ดทีหลัง