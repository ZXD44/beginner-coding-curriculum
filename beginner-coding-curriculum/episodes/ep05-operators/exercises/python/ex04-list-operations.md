# แบบฝึกหัดที่ 4: การดำเนินการกับ List (List Operations)

## โจทย์
สร้างโปรแกรมที่ใช้ operators กับ list และ string ในรูปแบบต่างๆ

## ความต้องการ
1. สร้าง list ตัวเลข และใช้ operators ต่างๆ:
   - การบวก list (+)
   - การคูณ list (*)
   - การเปรียบเทียบ list
2. สร้าง string และใช้ operators:
   - การบวก string (+)
   - การคูณ string (*)
   - การใช้ assignment operators กับ string
3. แสดงผลการดำเนินการทั้งหมด

## ตัวอย่างผลลัพธ์
```
=== การดำเนินการกับ List ===
list1: [1, 2, 3]
list2: [4, 5, 6]
list1 + list2: [1, 2, 3, 4, 5, 6]
list1 * 3: [1, 2, 3, 1, 2, 3, 1, 2, 3]

=== การเปรียบเทียบ List ===
[1, 2, 3] == [1, 2, 3]: True
[1, 2, 3] < [1, 2, 4]: True

=== การดำเนินการกับ String ===
"Hello" + " " + "World": Hello World
"*" * 10: **********
การสร้างเส้นขอบ: ==================
```

## เฉลย
```python
# แบบฝึกหัดที่ 4: การดำเนินการกับ List

print("=== การดำเนินการกับ List ===")

# สร้าง list
list1 = [1, 2, 3]
list2 = [4, 5, 6]
list3 = [1, 2, 3]

print(f"list1: {list1}")
print(f"list2: {list2}")

# การบวก list
combined_list = list1 + list2
print(f"list1 + list2: {combined_list}")

# การคูณ list
repeated_list = list1 * 3
print(f"list1 * 3: {repeated_list}")

# การใช้ assignment operators กับ list
numbers = [1, 2]
print(f"\nเริ่มต้น numbers: {numbers}")

numbers += [3, 4]  # เหมือนกับ numbers.extend([3, 4])
print(f"หลัง numbers += [3, 4]: {numbers}")

numbers *= 2  # เหมือนกับ numbers = numbers * 2
print(f"หลัง numbers *= 2: {numbers}")

print("\n=== การเปรียบเทียบ List ===")

# การเปรียบเทียบ list
print(f"{list1} == {list3}: {list1 == list3}")
print(f"{list1} == {list2}: {list1 == list2}")
print(f"{list1} < [1, 2, 4]: {list1 < [1, 2, 4]}")
print(f"[1, 2, 4] > {list1}: {[1, 2, 4] > list1}")

# การเปรียบเทียบ list ที่ซับซ้อน
list_a = [1, 2, 3]
list_b = [1, 2, 3, 4]
list_c = [1, 3, 2]

print(f"\n{list_a} < {list_b}: {list_a < list_b}")  # True (เพราะ list_a สั้นกว่า)
print(f"{list_a} < {list_c}: {list_a < list_c}")    # True (เพราะ 2 < 3 ที่ตำแหน่งที่ 2)

print("\n=== การดำเนินการกับ String ===")

# การบวก string
first_name = "สม"
last_name = "ชาย"
full_name = first_name + last_name
print(f'"{first_name}" + "{last_name}": {full_name}')

# การคูณ string
star = "*"
line = star * 10
print(f'"*" * 10: {line}')

# การสร้างเส้นขอบ
border = "=" * 20
print(f"การสร้างเส้นขอบ: {border}")

# การใช้ assignment operators กับ string
message = "สวัสดี"
print(f'\nเริ่มต้น message: "{message}"')

message += " ครับ"
print(f'หลัง message += " ครับ": "{message}"')

message *= 2
print(f'หลัง message *= 2: "{message}"')

print("\n=== การสร้างรูปแบบ (Pattern) ===")

# สร้างรูปแบบต่างๆ
def create_box(width, height, char="*"):
    """สร้างกล่องด้วยตัวอักษรที่กำหนด"""
    top_bottom = char * width
    middle = char + " " * (width - 2) + char
    
    print(top_bottom)
    for _ in range(height - 2):
        print(middle)
    if height > 1:
        print(top_bottom)

print("กล่อง 10x5:")
create_box(10, 5)

print("\nกล่อง 8x3 ด้วย #:")
create_box(8, 3, "#")

# การสร้างตาราง
print("\n=== การสร้างตาราง ===")
def create_table_row(items, width=10):
    """สร้างแถวของตาราง"""
    row = "|"
    for item in items:
        # ใช้ string formatting และ operators
        cell = f" {str(item):<{width-2}} "
        row += cell + "|"
    return row

headers = ["ชื่อ", "อายุ", "เกรด"]
data = [
    ["สมชาย", 20, "A"],
    ["สมหญิง", 19, "B"],
    ["สมศักดิ์", 21, "A"]
]

# สร้างเส้นขอบตาราง
border_line = "+" + ("-" * 8 + "+") * len(headers)

print(border_line)
print(create_table_row(headers, 8))
print(border_line)

for row in data:
    print(create_table_row(row, 8))
print(border_line)

print("\n=== การทำงานกับ List Comprehension และ Operators ===")

# ใช้ operators ใน list comprehension
numbers = [1, 2, 3, 4, 5]
doubled = [x * 2 for x in numbers]
print(f"ตัวเลขเดิม: {numbers}")
print(f"คูณ 2: {doubled}")

# การกรองด้วย operators
even_numbers = [x for x in numbers if x % 2 == 0]
odd_numbers = [x for x in numbers if x % 2 != 0]
print(f"เลขคู่: {even_numbers}")
print(f"เลขคี่: {odd_numbers}")

# การสร้าง list ด้วย operators
squares = [x ** 2 for x in range(1, 6)]
print(f"เลขยกกำลัง 2: {squares}")

# การรวม list หลายตัว
list_of_lists = [[1, 2], [3, 4], [5, 6]]
flattened = []
for sublist in list_of_lists:
    flattened += sublist
print(f"รวม list: {flattened}")
```

## คำใบ้
- การบวก list (+) จะสร้าง list ใหม่
- การคูณ list (*) จะทำซ้ำ elements
- การเปรียบเทียบ list จะเปรียบเทียบทีละ element
- ใช้ assignment operators (+=, *=) เพื่อแก้ไข list เดิม
- ลองสร้างรูปแบบและตารางแบบอื่นๆ