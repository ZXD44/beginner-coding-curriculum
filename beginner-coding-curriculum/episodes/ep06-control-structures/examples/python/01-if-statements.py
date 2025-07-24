# ตัวอย่าง if statements ใน Python

print("=== ตัวอย่าง if statements ===")

# 1. if statement พื้นฐาน
age = 20
if age >= 18:
    print("1. คุณสามารถออกเสียงเลือกตั้งได้")

# 2. if-else statement
score = 75
if score >= 80:
    print("2. เกรด A")
else:
    print("2. เกรด B หรือต่ำกว่า")

# 3. elif statement
grade = 85
if grade >= 90:
    print("3. เกรด A+")
elif grade >= 80:
    print("3. เกรด A")
elif grade >= 70:
    print("3. เกรด B")
elif grade >= 60:
    print("3. เกรด C")
else:
    print("3. เกรด F")

# 4. Conditional expression (ternary operator)
temperature = 30
weather = "ร้อน" if temperature > 25 else "เย็น"
print(f"4. อากาศ{weather} ({temperature}°C)")

# 5. Multiple conditions
is_weekend = True
has_work = False

if is_weekend and not has_work:
    print("5. วันหยุด ไม่มีงาน - พักผ่อนได้!")
elif is_weekend and has_work:
    print("5. วันหยุดแต่มีงาน - ต้องทำงาน")
else:
    print("5. วันทำงาน")

# 6. Checking for None
user_name = None
if user_name:
    print(f"6. สวัสดี {user_name}")
else:
    print("6. กรุณาเข้าสู่ระบบ")

# 7. Checking list length
items = ["แอปเปิ้ล", "กล้วย"]
if len(items) > 0:
    print(f"7. มีสินค้า {len(items)} รายการ")
else:
    print("7. ไม่มีสินค้า")

# หรือใช้แบบ Pythonic
if items:  # list ที่ไม่ว่างจะเป็น True
    print(f"7b. มีสินค้า {len(items)} รายการ (Pythonic way)")

# 8. Complex condition
user_age = 25
has_license = True
has_insurance = True

if user_age >= 18 and has_license and has_insurance:
    print("8. สามารถขับรถได้")
else:
    missing = []
    if user_age < 18:
        missing.append("อายุไม่ถึง 18")
    if not has_license:
        missing.append("ไม่มีใบขับขี่")
    if not has_insurance:
        missing.append("ไม่มีประกัน")
    print(f"8. ไม่สามารถขับรถได้: {', '.join(missing)}")

# 9. Using 'in' operator
print("\n9. การใช้ 'in' operator:")
grade_letter = "A"
if grade_letter in ["A+", "A", "A-"]:
    print("   เกรดดีมาก")
elif grade_letter in ["B+", "B", "B-"]:
    print("   เกรดดี")
else:
    print("   เกรดปานกลางหรือต่ำกว่า")

# 10. Checking multiple values
print("\n10. ตรวจสอบหลายค่า:")
day = "เสาร์"
if day in ["เสาร์", "อาทิตย์"]:
    print("   วันหยุดสุดสัปดาห์")
elif day in ["จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์"]:
    print("   วันทำงาน")

# 11. Nested if statements
print("\n11. Nested if statements:")
weather_condition = "แดด"
temp = 35

if weather_condition == "แดด":
    if temp > 30:
        print("   อากาศร้อนมาก ควรอยู่ในร่ม")
    elif temp > 20:
        print("   อากาศดี เหมาะสำหรับออกไปข้างนอก")
    else:
        print("   อากาศเย็นสบาย")
elif weather_condition == "ฝน":
    print("   ควรพกร่ม")
else:
    print("   สภาพอากาศปกติ")

# 12. การใช้ is กับ None, True, False
print("\n12. การใช้ 'is' operator:")
value = None
flag = True

if value is None:
    print("   ค่าเป็น None")

if flag is True:
    print("   flag เป็น True")

if flag is not False:
    print("   flag ไม่ใช่ False")

# 13. Short-circuit evaluation
print("\n13. Short-circuit evaluation:")
def check_positive(x):
    print(f"   ตรวจสอบ {x}")
    return x > 0

# and: ถ้าซ้ายเป็น False จะไม่ตรวจสอบขวา
if False and check_positive(5):
    print("   จะไม่พิมพ์")

# or: ถ้าซ้ายเป็น True จะไม่ตรวจสอบขวา  
if True or check_positive(5):
    print("   True or ... = True (ไม่ตรวจสอบขวา)")

# 14. การใช้ any() และ all()
print("\n14. การใช้ any() และ all():")
numbers = [2, 4, 6, 8]
mixed_numbers = [1, 2, 3, 4]

if all(n % 2 == 0 for n in numbers):
    print("   ทุกตัวเป็นเลขคู่")

if any(n % 2 == 0 for n in mixed_numbers):
    print("   มีเลขคู่อย่างน้อย 1 ตัว")

# 15. การจัดการ exception ใน if
print("\n15. การจัดการ exception:")
text_number = "123"

try:
    num = int(text_number)
    if num > 100:
        print(f"   {num} มากกว่า 100")
    else:
        print(f"   {num} น้อยกว่าหรือเท่ากับ 100")
except ValueError:
    print(f"   '{text_number}' ไม่ใช่ตัวเลข")