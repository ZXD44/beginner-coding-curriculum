# Python: Operators and Expressions

## บทนำ (Introduction)

Operators ใน Python เป็นสัญลักษณ์พิเศษที่ใช้ในการดำเนินการกับข้อมูล Python มี operators ที่หลากหลายและมีความสามารถพิเศษบางอย่างที่ไม่มีในภาษาอื่น เช่น การยกกำลังและ floor division

## 1. Arithmetic Operators (ตัวดำเนินการทางคณิตศาสตร์)

### การบวก (+)
```python
a = 5
b = 3
sum_result = a + b  # ผลลัพธ์: 8
print(f"5 + 3 = {sum_result}")

# การบวกกับ string (String Concatenation)
first_name = "สมชาย"
last_name = "ใจดี"
full_name = first_name + " " + last_name  # ผลลัพธ์: "สมชาย ใจดี"
print(f"ชื่อเต็ม: {full_name}")

# การบวก list
list1 = [1, 2, 3]
list2 = [4, 5, 6]
combined_list = list1 + list2  # ผลลัพธ์: [1, 2, 3, 4, 5, 6]
print(f"รวม list: {combined_list}")
```
### การลบ (-)
```python
x = 10
y = 4
difference = x - y  # ผลลัพธ์: 6
print(f"10 - 4 = {difference}")

# การลบกับตัวแปร
score = 100
score = score - 15  # หรือเขียนแบบสั้นได้เป็น score -= 15
print(f"คะแนนหลังหัก: {score}")  # ผลลัพธ์: 85

# การใช้ลบกับ set
set1 = {1, 2, 3, 4, 5}
set2 = {3, 4, 5}
difference_set = set1 - set2  # ผลลัพธ์: {1, 2}
print(f"ผลต่าง set: {difference_set}")
```
### การคูณ (*)
```python
length = 5
width = 3
area = length * width  # ผลลัพธ์: 15
print(f"พื้นที่สี่เหลี่ยม: {area} ตารางหน่วย")

# การคูณกับทศนิยม
price = 25.50
quantity = 3
total = price * quantity  # ผลลัพธ์: 76.5
print(f"ราคารวม: {total} บาท")

# การคูณ string (String Repetition)
pattern = "* "
repeated = pattern * 5  # ผลลัพธ์: "* * * * * "
print(f"รูปแบบซ้ำ: {repeated}")

# การคูณ list
numbers = [1, 2, 3]
repeated_list = numbers * 3  # ผลลัพธ์: [1, 2, 3, 1, 2, 3, 1, 2, 3]
print(f"list ซ้ำ: {repeated_list}")
```
### การหาร (/)
```python
dividend = 20
divisor = 4
quotient = dividend / divisor  # ผลลัพธ์: 5.0 (เป็น float เสมอ)
print(f"20 ÷ 4 = {quotient}")

# การหารที่ได้ทศนิยม
a = 10
b = 3
result = a / b  # ผลลัพธ์: 3.3333333333333335
print(f"10 ÷ 3 = {result}")
print(f"ปัดเศษ 2 ตำแหน่ง: {result:.2f}")  # ผลลัพธ์: 3.33
```
### การหารแบบตัดทศนิยม (//)
```python
# Floor Division - หารแล้วตัดทศนิยมทิ้ง
a = 17
b = 5
floor_result = a // b  # ผลลัพธ์: 3
print(f"17 // 5 = {floor_result}")

# ใช้กับเลขลบ
negative_result = -17 // 5  # ผลลัพธ์: -4 (ปัดลงไปหาจำนวนเต็มที่น้อยกว่า)
print(f"-17 // 5 = {negative_result}")

# ตัวอย่างการใช้งานจริง - แบ่งหน้า
total_items = 47
items_per_page = 10
total_pages = total_items // items_per_page + (1 if total_items % items_per_page > 0 else 0)
print(f"จำนวนหน้าทั้งหมด: {total_pages}")
```
### การหารเอาเศษ (%)
```python
number = 17
remainder = number % 5  # ผลลัพธ์: 2 (เพราะ 17 ÷ 5 = 3 เศษ 2)
print(f"17 mod 5 = {remainder}")

# ตรวจสอบเลขคู่หรือเลขคี่
num = 8
if num % 2 == 0:
    print(f"{num} เป็นเลขคู่")
else:
    print(f"{num} เป็นเลขคี่")

# ตัวอย่างการใช้งาน - วันในสัปดาห์
day_number = 10
days = ["จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์", "อาทิตย์"]
day_name = days[day_number % 7]
print(f"วันที่ {day_number} คือวัน{day_name}")
```
### การยกกำลัง (**)
```python
base = 2
exponent = 3
power = base ** exponent  # ผลลัพธ์: 8 (2³)
print(f"2³ = {power}")

# ตัวอย่างการใช้งานจริง
radius = 5
area = 3.14159 * (radius ** 2)  # พื้นที่วงกลม
print(f"พื้นที่วงกลม รัศมี {radius} = {area:.2f}")

# รากที่สอง
number = 16
square_root = number ** 0.5  # ผลลัพธ์: 4.0
print(f"รากที่สองของ {number} = {square_root}")

# รากที่สาม
number = 27
cube_root = number ** (1/3)  # ผลลัพธ์: 3.0
print(f"รากที่สามของ {number} = {cube_root:.1f}")
```
## 2. Comparison Operators (ตัวดำเนินการเปรียบเทียบ)

### เท่ากับ (==)
```python
# Python ไม่มี === เหมือน JavaScript
# == จะเปรียบเทียบค่าโดยอัตโนมัติ
print(5 == 5)        # True
print(5 == "5")      # False (ไม่แปลงชนิดข้อมูลอัตโนมัติ)
print(True == 1)     # True
print(False == 0)    # True

# ตัวอย่างการใช้งานจริง
user_input = "18"
minimum_age = 18

# ต้องแปลงชนิดข้อมูลเอง
if int(user_input) == minimum_age:
    print("อายุพอ")

# การเปรียบเทียบ list
list1 = [1, 2, 3]
list2 = [1, 2, 3]
list3 = [3, 2, 1]
print(list1 == list2)  # True
print(list1 == list3)  # False
```
### ไม่เท่ากับ (!=)
```python
print(5 != 3)        # True
print(5 != 5)        # False
print("hello" != "world")  # True

# ตัวอย่างการใช้งาน
password = "123456"
confirm_password = "123456"

if password != confirm_password:
    print("รหัสผ่านไม่ตรงกัน")
else:
    print("รหัสผ่านตรงกัน")
```
### มากกว่า (>) และน้อยกว่า (<)
```python
score1 = 85
score2 = 92

print(score2 > score1)   # True (92 > 85)
print(score1 < score2)   # True (85 < 92)

# ตัวอย่างการใช้งานจริง
temperature = 35

if temperature > 30:
    print("อากาศร้อน")
elif temperature < 20:
    print("อากาศเย็น")
else:
    print("อากาศปกติ")

# การเปรียบเทียบ string
name1 = "Alice"
name2 = "Bob"
print(name1 < name2)  # True (เรียงตามตัวอักษร A มาก่อน B)

# การเปรียบเทียบ list (เปรียบเทียบทีละตัว)
list1 = [1, 2, 3]
list2 = [1, 2, 4]
print(list1 < list2)  # True (เพราะ 3 < 4)
```
### มากกว่าหรือเท่ากับ (>=) และน้อยกว่าหรือเท่ากับ (<=)
```python
min_score = 60
student_score = 75

if student_score >= min_score:
    print("ผ่านเกณฑ์")
else:
    print("ไม่ผ่านเกณฑ์")

# ตัวอย่างการตรวจสอบช่วงอายุ
age = 18

if 18 <= age <= 65:  # Python สามารถเขียนแบบนี้ได้
    print("อายุในช่วงทำงาน")
else:
    print("อายุไม่ในช่วงทำงาน")

# เทียบกับการเขียนแบบปกติ
if age >= 18 and age <= 65:
    print("อายุในช่วงทำงาน (แบบปกติ)")
```
### การตรวจสอบสมาชิก (in, not in)
```python
# ตรวจสอบว่าอยู่ใน collection หรือไม่
fruits = ["แอปเปิล", "กล้วย", "ส้ม"]
print("กล้วย" in fruits)      # True
print("มะม่วง" in fruits)     # False
print("มะม่วง" not in fruits) # True

# ใช้กับ string
text = "สวัสดีครับ"
print("สวัสดี" in text)       # True
print("ค" in text)            # True

# ใช้กับ dictionary (ตรวจสอบ key)
student = {"name": "สมชาย", "age": 20, "grade": "A"}
print("name" in student)      # True
print("address" in student)   # False

# ตัวอย่างการใช้งานจริง
valid_grades = ["A", "B", "C", "D", "F"]
user_grade = "B"

if user_grade in valid_grades:
    print(f"เกรด {user_grade} ถูกต้อง")
else:
    print("เกรดไม่ถูกต้อง")
```
### การตรวจสอบ Identity (is, is not)
```python
# is ตรวจสอบว่าเป็นวัตถุเดียวกันหรือไม่
a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)   # True (ค่าเท่ากัน)
print(a is b)   # False (ไม่ใช่วัตถุเดียวกัน)
print(a is c)   # True (เป็นวัตถุเดียวกัน)

# ใช้กับ None
value = None
if value is None:
    print("ค่าเป็น None")

if value is not None:
    print("ค่าไม่เป็น None")
else:
    print("ค่าเป็น None")

# ตัวอย่างการใช้งาน
def get_user_data(user_id):
    # สมมติว่าไม่พบข้อมูล
    return None

user_data = get_user_data(123)
if user_data is not None:
    print(f"พบข้อมูลผู้ใช้: {user_data}")
else:
    print("ไม่พบข้อมูลผู้ใช้")
```
## 3. Logical Operators (ตัวดำเนินการทางตรรกะ)

### AND (and)
```python
# ทั้งสองเงื่อนไขต้องเป็น True
has_license = True
has_insurance = True
age = 25

if has_license and has_insurance and age >= 18:
    print("สามารถขับรถได้")
else:
    print("ไม่สามารถขับรถได้")

# Short-circuit evaluation
def expensive_function():
    print("เรียกฟังก์ชันที่ใช้เวลานาน")
    return True

condition1 = False
condition2 = expensive_function()  # จะไม่ถูกเรียกถ้า condition1 เป็น False

if condition1 and condition2:
    print("ทั้งสองเงื่อนไขเป็น True")

# ตัวอย่างการตรวจสอบหลายเงื่อนไข
username = "admin"
password = "12345"
is_logged_in = False

if username == "admin" and password == "12345" and not is_logged_in:
    is_logged_in = True
    print("เข้าสู่ระบบสำเร็จ")
```
### OR (or)
```python
# เงื่อนไขใดเงื่อนไขหนึ่งเป็น True ก็พอ
is_weekend = True
is_holiday = False

if is_weekend or is_holiday:
    print("วันหยุด")
else:
    print("วันทำงาน")

# การใช้ or สำหรับกำหนดค่าเริ่มต้น
user_name = ""
display_name = user_name or "ผู้ใช้ไม่ระบุชื่อ"
print(f"ชื่อที่แสดง: {display_name}")

# ตัวอย่างการตรวจสอบสิทธิ์
is_admin = False
is_moderator = True
is_owner = False

if is_admin or is_moderator or is_owner:
    print("มีสิทธิ์จัดการ")
else:
    print("ไม่มีสิทธิ์จัดการ")

# การใช้ or กับหลายค่า
def get_name(first_name, last_name, nickname):
    return first_name or last_name or nickname or "ไม่ระบุชื่อ"

print(get_name("", "", ""))           # "ไม่ระบุชื่อ"
print(get_name("", "", "โจ"))         # "โจ"
print(get_name("", "สมิท", "โจ"))     # "สมิท"
```
### NOT (not)
```python
# กลับค่าความจริง
is_logged_in = False
is_guest = not is_logged_in  # True

print(f"เข้าสู่ระบบ: {is_logged_in}")  # False
print(f"เป็นแขก: {is_guest}")          # True

# การใช้ not กับเงื่อนไข
is_empty = ""
if not is_empty:
    print("ข้อมูลว่าง")

# การใช้ not กับ collection
my_list = []
if not my_list:
    print("list ว่าง")

my_dict = {}
if not my_dict:
    print("dictionary ว่าง")

# ตัวอย่างการใช้งานจริง
def validate_input(user_input):
    if not user_input:
        return "กรุณากรอกข้อมูล"
    
    if not user_input.strip():
        return "กรุณากรอกข้อมูลที่ไม่ใช่ช่องว่าง"
    
    return "ข้อมูลถูกต้อง"

print(validate_input(""))      # "กรุณากรอกข้อมูล"
print(validate_input("   "))   # "กรุณากรอกข้อมูลที่ไม่ใช่ช่องว่าง"
print(validate_input("hello")) # "ข้อมูลถูกต้อง"
```
## 4. Assignment Operators (ตัวดำเนินการกำหนดค่า)

### การกำหนดค่าพื้นฐาน (=)
```python
name = "สมชาย"
age = 25
is_student = True

print(f"ชื่อ: {name}")
print(f"อายุ: {age}")
print(f"เป็นนักเรียน: {is_student}")

# Multiple assignment
a, b, c = 1, 2, 3
print(f"a={a}, b={b}, c={c}")

# การสลับค่า
x, y = 10, 20
print(f"ก่อนสลับ: x={x}, y={y}")
x, y = y, x
print(f"หลังสลับ: x={x}, y={y}")
```
### การกำหนดค่าแบบรวม
```python
score = 100

# การบวกแล้วกำหนดค่า (+=)
score += 10  # เหมือนกับ score = score + 10
print(f"คะแนนหลังเพิ่ม: {score}")  # 110

# การลบแล้วกำหนดค่า (-=)
score -= 5   # เหมือนกับ score = score - 5
print(f"คะแนนหลังลด: {score}")     # 105

# การคูณแล้วกำหนดค่า (*=)
multiplier = 2
score *= multiplier  # เหมือนกับ score = score * multiplier
print(f"คะแนนหลังคูณ: {score}")    # 210

# การหารแล้วกำหนดค่า (/=)
score /= 3   # เหมือนกับ score = score / 3
print(f"คะแนนหลังหาร: {score}")    # 70.0

# การหารแบบตัดทศนิยมแล้วกำหนดค่า (//=)
score //= 2  # เหมือนกับ score = score // 2
print(f"คะแนนหลัง floor division: {score}")  # 35.0

# การหารเอาเศษแล้วกำหนดค่า (%=)
number = 17
number %= 5  # เหมือนกับ number = number % 5
print(f"17 mod 5: {number}")   # 2

# การยกกำลังแล้วกำหนดค่า (**=)
base = 2
base **= 3   # เหมือนกับ base = base ** 3
print(f"2 ยกกำลัง 3: {base}")      # 8

# ใช้กับ string
message = "สวัสดี"
message += " ครับ"  # String concatenation
print(message)  # "สวัสดี ครับ"

# ใช้กับ list
my_list = [1, 2, 3]
my_list += [4, 5]  # เหมือนกับ my_list.extend([4, 5])
print(my_list)  # [1, 2, 3, 4, 5]
```
## 5. Operator Precedence (ลำดับการดำเนินการ)

```python
# ลำดับการดำเนินการ (จากสูงไปต่ำ)
# 1. () - วงเล็บ
# 2. ** - ยกกำลัง
# 3. +x, -x, not x - unary operators
# 4. *, /, //, % - คูณ, หาร, floor division, modulo
# 5. +, - - บวก, ลบ
# 6. in, not in, is, is not, <, <=, >, >=, !=, == - comparisons
# 7. not - logical NOT
# 8. and - logical AND
# 9. or - logical OR

result1 = 2 + 3 * 4        # ผลลัพธ์: 14 (ไม่ใช่ 20)
result2 = (2 + 3) * 4      # ผลลัพธ์: 20
result3 = 2 ** 3 * 4       # ผลลัพธ์: 32 (8 * 4)
result4 = 2 ** (3 * 4)     # ผลลัพธ์: 4096 (2^12)

print(f"2 + 3 * 4 = {result1}")
print(f"(2 + 3) * 4 = {result2}")
print(f"2 ** 3 * 4 = {result3}")
print(f"2 ** (3 * 4) = {result4}")

# ตัวอย่างที่ซับซ้อน
a = 5
b = 10
c = 15

complex_result = a + b * c > 100 and a < b or c % 5 == 0
# การดำเนินการ: 5 + (10 * 15) > 100 and 5 < 10 or 15 % 5 == 0
# = 5 + 150 > 100 and True or 0 == 0
# = 155 > 100 and True or True
# = True and True or True
# = True or True
# = True
print(f"ผลลัพธ์ซับซ้อน: {complex_result}")  # True

# ตัวอย่างการใช้ not
result = not False and True or False
# = True and True or False
# = True or False
# = True
print(f"not False and True or False = {result}")
```
## 6. ตัวอย่างการใช้งานจริง

### เครื่องคิดเลขง่าย
```python
def calculator(num1, operator, num2):
    """เครื่องคิดเลขง่ายๆ"""
    if operator == '+':
        result = num1 + num2
    elif operator == '-':
        result = num1 - num2
    elif operator == '*':
        result = num1 * num2
    elif operator == '/':
        if num2 != 0:
            result = num1 / num2
        else:
            return "ไม่สามารถหารด้วย 0 ได้"
    elif operator == '//':
        if num2 != 0:
            result = num1 // num2
        else:
            return "ไม่สามารถหารด้วย 0 ได้"
    elif operator == '%':
        if num2 != 0:
            result = num1 % num2
        else:
            return "ไม่สามารถหารด้วย 0 ได้"
    elif operator == '**':
        result = num1 ** num2
    else:
        return "ตัวดำเนินการไม่ถูกต้อง"
    
    return f"{num1} {operator} {num2} = {result}"

# ทดสอบการใช้งาน
print(calculator(10, '+', 5))   # "10 + 5 = 15"
print(calculator(10, '/', 3))   # "10 / 3 = 3.3333333333333335"
print(calculator(10, '//', 3))  # "10 // 3 = 3"
print(calculator(2, '**', 8))   # "2 ** 8 = 256"
```
### ระบบให้คะแนน
```python
def grade_calculator(score):
    """คำนวณเกรดจากคะแนน"""
    if score >= 80:
        grade = 'A'
        status = 'ดีเยี่ยม'
    elif score >= 70:
        grade = 'B'
        status = 'ดี'
    elif score >= 60:
        grade = 'C'
        status = 'พอใช้'
    elif score >= 50:
        grade = 'D'
        status = 'ต้องปรับปรุง'
    else:
        grade = 'F'
        status = 'ไม่ผ่าน'
    
    is_passed = score >= 50
    
    return {
        'score': score,
        'grade': grade,
        'status': status,
        'passed': is_passed
    }

# ทดสอบการใช้งาน
student_score = 75
result = grade_calculator(student_score)
print(f"คะแนน: {result['score']}")
print(f"เกรด: {result['grade']}")
print(f"สถานะ: {result['status']}")
print(f"ผ่าน: {'ใช่' if result['passed'] else 'ไม่'}")
```
### ตัวอย่างการใช้งาน Operators กับ Data Structures
```python
# การใช้ operators กับ list
numbers = [1, 2, 3, 4, 5]
doubled = [x * 2 for x in numbers]  # List comprehension
print(f"เลขคู่: {doubled}")

# การกรองข้อมูล
even_numbers = [x for x in numbers if x % 2 == 0]
print(f"เลขคู่: {even_numbers}")

# การใช้ operators กับ dictionary
students = {
    'สมชาย': 85,
    'สมหญิง': 92,
    'สมศักดิ์': 78
}

# หาคะแนนเฉลี่ย
total_score = sum(students.values())
average = total_score / len(students)
print(f"คะแนนเฉลี่ย: {average:.2f}")

# หานักเรียนที่ได้คะแนนสูงกว่าเฉลี่ย
above_average = {name: score for name, score in students.items() if score > average}
print(f"นักเรียนที่ได้คะแนนสูงกว่าเฉลี่ย: {above_average}")
```
## สรุป (Summary)

Operators ใน Python มีหลายประเภท:

1. **Arithmetic Operators**: +, -, *, /, //, %, **
2. **Comparison Operators**: ==, !=, >, <, >=, <=, in, not in, is, is not
3. **Logical Operators**: and, or, not
4. **Assignment Operators**: =, +=, -=, *=, /=, //=, %=, **=

**จุดเด่นของ Python**:
- สามารถเขียน `a <= x <= b` ได้
- มี floor division (//) และ modulo (%) ที่ทำงานได้ดีกับเลขลบ
- มี `in` และ `not in` สำหรับตรวจสอบสมาชิก
- มี `is` และ `is not` สำหรับตรวจสอบ identity
- Operators ทำงานได้กับ data structures หลายประเภท

**ข้อควรจำ**:
- Python ไม่แปลงชนิดข้อมูลอัตโนมัติเหมือน JavaScript
- การหาร (/) จะได้ float เสมอ
- ใช้ floor division (//) เมื่อต้องการจำนวนเต็ม
- ระวัง operator precedence
- ใช้วงเล็บเมื่อไม่แน่ใจลำดับการดำเนินการ