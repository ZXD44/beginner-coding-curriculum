# Control Structures ใน Python

## บทนำ (Introduction)

Control Structures ใน Python เป็นเครื่องมือที่ช่วยให้เราควบคุมการทำงานของโปรแกรมได้ Python มีไวยากรณ์ที่เรียบง่ายและใช้การเยื้อง (indentation) ในการจัดกลุ่มโค้ด ทำให้อ่านง่ายและเข้าใจได้ชัดเจน

## 1. Conditional Statements (คำสั่งเงื่อนไข)

### 1.1 if Statement

```python
if condition:
    # โค้ดที่จะทำงานเมื่อเงื่อนไขเป็นจริง
    pass
```
**ตัวอย่าง:**
```python
age = 18

if age >= 18:
    print("คุณสามารถออกเสียงเลือกตั้งได้")
```
### 1.2 if-else Statement

```python
if condition:
    # โค้ดเมื่อเงื่อนไขเป็นจริง
    pass
else:
    # โค้ดเมื่อเงื่อนไขเป็นเท็จ
    pass
```
**ตัวอย่าง:**
```python
score = 75

if score >= 80:
    print("เกรด A")
else:
    print("เกรด B หรือต่ำกว่า")
```
### 1.3 elif Statement

```python
if condition1:
    # โค้ดสำหรับเงื่อนไขที่ 1
    pass
elif condition2:
    # โค้ดสำหรับเงื่อนไขที่ 2
    pass
else:
    # โค้ดเมื่อไม่มีเงื่อนไขไหนเป็นจริง
    pass
```
**ตัวอย่าง:**
```python
score = 85

if score >= 90:
    print("เกรด A+")
elif score >= 80:
    print("เกรด A")
elif score >= 70:
    print("เกรด B")
elif score >= 60:
    print("เกรด C")
else:
    print("เกรด F")
```
### 1.4 Conditional Expression (Ternary Operator)

```python
value_if_true if condition else value_if_false
```
**ตัวอย่าง:**
```python
age = 20
status = "ผู้ใหญ่" if age >= 18 else "เด็ก"
print(status)  # ผู้ใหญ่
```
### 1.5 Match Statement (Python 3.10+)

```python
match expression:
    case pattern1:
        # โค้ดสำหรับ pattern1
        pass
    case pattern2:
        # โค้ดสำหรับ pattern2
        pass
    case _:
        # โค้ดเมื่อไม่ตรงกับ pattern ไหน (default)
        pass
```
**ตัวอย่าง:**
```python
day = "จันทร์"

match day:
    case "จันทร์":
        print("วันแรกของสัปดาห์")
    case "ศุกร์":
        print("วันสุดท้ายของสัปดาห์ทำงาน")
    case "เสาร์" | "อาทิตย์":
        print("วันหยุดสุดสัปดาห์")
    case _:
        print("วันธรรมดา")
```
## 2. Loops (การวนซ้ำ)

### 2.1 for Loop

```python
for item in iterable:
    # โค้ดที่จะทำซ้ำ
    pass
```
**ตัวอย่าง:**
```python
# วนลูปผ่าน list
fruits = ["แอปเปิ้ล", "กล้วย", "ส้ม"]
for fruit in fruits:
    print(fruit)

# วนลูปด้วย range
for i in range(1, 6):  # 1 ถึง 5
    print(f"รอบที่ {i}")

# วนลูปด้วย enumerate (ได้ทั้ง index และ value)
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")
```
### 2.2 while Loop

```python
while condition:
    # โค้ดที่จะทำซ้ำ
    pass
```
**ตัวอย่าง:**
```python
count = 1

while count <= 5:
    print(f"นับ: {count}")
    count += 1  # สำคัญ! ต้องอัพเดทตัวแปรไม่งั้นจะเป็น infinite loop
```
### 2.3 for Loop กับ Dictionary

```python
person = {
    "name": "สมชาย",
    "age": 25,
    "city": "กรุงเทพ"
}

# วนลูปผ่าน keys
for key in person:
    print(f"{key}: {person[key]}")

# วนลูปผ่าน keys และ values
for key, value in person.items():
    print(f"{key}: {value}")

# วนลูปผ่าน values เท่านั้น
for value in person.values():
    print(value)
```
### 2.4 List Comprehension (การสร้าง list แบบย่อ)

```python
# แบบปกติ
squares = []
for i in range(1, 6):
    squares.append(i ** 2)

# แบบ list comprehension
squares = [i ** 2 for i in range(1, 6)]
print(squares)  # [1, 4, 9, 16, 25]

# พร้อมเงื่อนไข
even_squares = [i ** 2 for i in range(1, 11) if i % 2 == 0]
print(even_squares)  # [4, 16, 36, 64, 100]
```
## 3. Loop Control (การควบคุม Loop)

### 3.1 break Statement

ใช้เพื่อออกจาก loop ทันที

```python
for i in range(1, 11):
    if i == 5:
        break  # ออกจาก loop เมื่อ i เท่ากับ 5
    print(i)
# จะพิมพ์: 1, 2, 3, 4
```
### 3.2 continue Statement

ใช้เพื่อข้ามรอบปัจจุบันและไปรอบถัดไป

```python
for i in range(1, 6):
    if i == 3:
        continue  # ข้ามรอบที่ i เท่ากับ 3
    print(i)
# จะพิมพ์: 1, 2, 4, 5
```
### 3.3 else Clause ใน Loops

Python มีคุณสมบัติพิเศษคือ else clause ใน loops

```python
# else ใน for loop
for i in range(1, 4):
    print(i)
else:
    print("Loop เสร็จสิ้นโดยไม่มี break")

# else จะไม่ทำงานถ้ามี break
for i in range(1, 6):
    if i == 3:
        break
    print(i)
else:
    print("จะไม่พิมพ์ข้อความนี้")
```
## 4. Nested Structures (โครงสร้างซ้อน)

### 4.1 Nested if Statements

```python
weather = "แดด"
temperature = 35

if weather == "แดด":
    if temperature > 30:
        print("อากาศร้อนมาก ควรอยู่ในร่ม")
    else:
        print("อากาศดี เหมาะสำหรับออกไปข้างนอก")
elif weather == "ฝน":
    print("ควรพกร่ม")
```
### 4.2 Nested Loops

```python
# สร้างตารางคูณ
for i in range(1, 4):
    for j in range(1, 4):
        print(f"{i} x {j} = {i * j}")
    print("---")  # แยกแต่ละชุด
```
## 5. Practical Examples (ตัวอย่างการใช้งานจริง)

### 5.1 Input Validation

```python
def validate_age(age):
    """ตรวจสอบความถูกต้องของอายุ"""
    if age < 0:
        return "อายุไม่สามารถเป็นลบได้"
    elif age > 150:
        return "อายุไม่สามารถมากกว่า 150 ปี"
    elif age >= 18:
        return "ผู้ใหญ่"
    else:
        return "เด็ก"

# ทดสอบ
print(validate_age(25))  # ผู้ใหญ่
print(validate_age(-5))  # อายุไม่สามารถเป็นลบได้
```
### 5.2 Menu System

```python
def show_menu():
    """แสดงเมนูและรับคำสั่งจากผู้ใช้"""
    while True:
        print("\n=== เมนูหลัก ===")
        print("1. ดูข้อมูลส่วนตัว")
        print("2. แก้ไขข้อมูล")
        print("3. ออกจากระบบ")
        
        choice = input("เลือกเมนู (1-3): ")
        
        if choice == "1":
            print("แสดงข้อมูลส่วนตัว...")
        elif choice == "2":
            print("แก้ไขข้อมูล...")
        elif choice == "3":
            print("ออกจากระบบ")
            break
        else:
            print("กรุณาเลือกเมนู 1-3 เท่านั้น")

# เรียกใช้งาน
# show_menu()
```
### 5.3 Data Processing

```python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
even_numbers = []
odd_numbers = []

for number in numbers:
    if number % 2 == 0:
        even_numbers.append(number)
    else:
        odd_numbers.append(number)

print(f"เลขคู่: {even_numbers}")
print(f"เลขคี่: {odd_numbers}")

# หรือใช้ list comprehension
even_numbers = [n for n in numbers if n % 2 == 0]
odd_numbers = [n for n in numbers if n % 2 != 0]
```
### 5.4 Pattern Printing

```python
# พิมพ์รูปสามเหลี่ยม
def print_triangle(height):
    """พิมพ์รูปสามเหลี่ยมด้วยดาว"""
    for i in range(1, height + 1):
        # พิมพ์ช่องว่าง
        for j in range(height - i):
            print(" ", end="")
        # พิมพ์ดาว
        for k in range(2 * i - 1):
            print("*", end="")
        print()  # ขึ้นบรรทัดใหม่

print_triangle(5)
```
## 6. Advanced Features (คุณสมบัติขั้นสูง)

### 6.1 Multiple Conditions

```python
# ใช้ and, or, not
age = 25
has_license = True
has_car = False

if age >= 18 and has_license:
    print("สามารถขับรถได้")
    
if has_license and not has_car:
    print("มีใบขับขี่แต่ไม่มีรถ")

# ใช้ in operator
grade = "A"
if grade in ["A", "B", "C"]:
    print("ผ่าน")
```
### 6.2 Walrus Operator (Python 3.8+)

```python
# แบบเก่า
data = input("ใส่ข้อมูล: ")
if len(data) > 5:
    print(f"ข้อมูลยาว: {data}")

# แบบใหม่ด้วย walrus operator
if (data_length := len(input("ใส่ข้อมูล: "))) > 5:
    print(f"ข้อมูลยาว {data_length} ตัวอักษร")
```
### 6.3 Exception Handling ใน Loops

```python
numbers = ["1", "2", "abc", "4", "5"]

for num_str in numbers:
    try:
        num = int(num_str)
        print(f"ตัวเลข: {num}")
    except ValueError:
        print(f"'{num_str}' ไม่ใช่ตัวเลข - ข้าม")
        continue
```
## 7. Best Practices (แนวปฏิบัติที่ดี)

### 7.1 ใช้การเยื้องที่สม่ำเสมอ

```python
# ดี - ใช้ 4 spaces
if condition:
    do_something()
    if another_condition:
        do_another_thing()

# หลีกเลี่ยง - ใช้ tab หรือ spaces ไม่สม่ำเสมอ
```
### 7.2 ใช้ is สำหรับ None, True, False

```python
# ดี
if value is None:
    pass

if flag is True:
    pass

# หลีกเลี่ยง
if value == None:
    pass
```
### 7.3 ใช้ enumerate แทนการนับ index เอง

```python
# ดี
items = ["a", "b", "c"]
for index, item in enumerate(items):
    print(f"{index}: {item}")

# หลีกเลี่ยง
for i in range(len(items)):
    print(f"{i}: {items[i]}")
```
### 7.4 ใช้ zip สำหรับ loop หลาย list

```python
# ดี
names = ["Alice", "Bob", "Charlie"]
ages = [25, 30, 35]

for name, age in zip(names, ages):
    print(f"{name} อายุ {age} ปี")

# หลีกเลี่ยง
for i in range(len(names)):
    print(f"{names[i]} อายุ {ages[i]} ปี")
```
## 8. Common Mistakes (ข้อผิดพลาดที่พบบ่อย)

### 8.1 การเยื้องผิด

```python
# ผิด
if condition:
print("Hello")  # ไม่มีการเยื้อง

# ถูก
if condition:
    print("Hello")  # เยื้อง 4 spaces
```
### 8.2 ใช้ = แทน ==

```python
# ผิด
if x = 5:  # SyntaxError
    pass

# ถูก
if x == 5:
    pass
```
### 8.3 Infinite Loops

```python
# ผิด - infinite loop
i = 0
while i < 10:
    print(i)
    # ลืมเพิ่มค่า i

# ถูก
i = 0
while i < 10:
    print(i)
    i += 1  # อย่าลืมเพิ่มค่า
```
### 8.4 Modifying List While Iterating

```python
# ผิด
numbers = [1, 2, 3, 4, 5]
for num in numbers:
    if num % 2 == 0:
        numbers.remove(num)  # อันตราย!

# ถูก
numbers = [1, 2, 3, 4, 5]
numbers = [num for num in numbers if num % 2 != 0]
```
## 9. Performance Tips (เคล็ดลับประสิทธิภาพ)

### 9.1 ใช้ List Comprehension

```python
# ช้ากว่า
result = []
for i in range(1000):
    if i % 2 == 0:
        result.append(i * 2)

# เร็วกว่า
result = [i * 2 for i in range(1000) if i % 2 == 0]
```
### 9.2 ใช้ any() และ all()

```python
# ช้ากว่า
has_positive = False
for num in numbers:
    if num > 0:
        has_positive = True
        break

# เร็วกว่า
has_positive = any(num > 0 for num in numbers)
```
## สรุป (Summary)

Control Structures ใน Python ประกอบด้วย:

1. **Conditional Statements**: if, elif, else, match (3.10+)
2. **Loops**: for, while พร้อม else clause
3. **Loop Control**: break, continue
4. **Advanced Features**: list comprehension, walrus operator, multiple conditions
5. **Best Practices**: การเยื้องที่ถูกต้อง, ใช้ enumerate, zip

Python มีไวยากรณ์ที่เรียบง่ายและมีคุณสมบัติพิเศษหลายอย่างที่ทำให้เขียนโค้ดได้อย่างมีประสิทธิภาพ ฝึกฝนให้มากๆ เพื่อให้เกิดความชำนาญ!