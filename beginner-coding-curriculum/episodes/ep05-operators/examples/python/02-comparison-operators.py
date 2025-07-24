# ตัวอย่างการใช้งาน Comparison Operators

print("=== Comparison Operators ===")

x = 10
y = 5
z = "10"

# เท่ากับ (==)
print(f"{x} == {y}: {x == y}")        # False
print(f"{x} == {z}: {x == z}")        # False (Python ไม่แปลงชนิดข้อมูลอัตโนมัติ)
print(f"{x} == int({z}): {x == int(z)}")  # True (ต้องแปลงเอง)

# ไม่เท่ากับ (!=)
print(f"{x} != {y}: {x != y}")        # True
print(f"{x} != {z}: {x != z}")        # True

# มากกว่าและน้อยกว่า
print(f"{x} > {y}: {x > y}")          # True
print(f"{x} < {y}: {x < y}")          # False
print(f"{x} >= {y}: {x >= y}")        # True
print(f"{x} <= {y}: {x <= y}")        # False

print("\n=== String Comparison ===")

name1 = "Alice"
name2 = "Bob"
name3 = "Alice"

print(f'"{name1}" == "{name3}": {name1 == name3}')  # True
print(f'"{name1}" < "{name2}": {name1 < name2}')    # True (A มาก่อน B)

# การเปรียบเทียบ string ภาษาไทย
thai1 = "กบ"
thai2 = "ไก่"
print(f'"{thai1}" < "{thai2}": {thai1 < thai2}')    # True

print("\n=== List Comparison ===")

list1 = [1, 2, 3]
list2 = [1, 2, 3]
list3 = [1, 2, 4]
list4 = [1, 2]

print(f"{list1} == {list2}: {list1 == list2}")  # True
print(f"{list1} == {list3}: {list1 == list3}")  # False
print(f"{list1} > {list4}: {list1 > list4}")    # True (เปรียบเทียบทีละตัว)

print("\n=== Membership Operators (in, not in) ===")

# ตรวจสอบใน list
fruits = ["แอปเปิล", "กล้วย", "ส้ม"]
print(f'"กล้วย" in {fruits}: {"กล้วย" in fruits}')      # True
print(f'"มะม่วง" in {fruits}: {"มะม่วง" in fruits}')     # False
print(f'"มะม่วง" not in {fruits}: {"มะม่วง" not in fruits}') # True

# ตรวจสอบใน string
text = "สวัสดีครับ"
print(f'"สวัสดี" in "{text}": {"สวัสดี" in text}')       # True
print(f'"ค" in "{text}": {"ค" in text}')            # True

# ตรวจสอบใน dictionary (ตรวจสอบ key)
student = {"name": "สมชาย", "age": 20, "grade": "A"}
print(f'"name" in student: {"name" in student}')      # True
print(f'"address" in student: {"address" in student}')   # False

print("\n=== Identity Operators (is, is not) ===")

# is ตรวจสอบว่าเป็นวัตถุเดียวกันหรือไม่
a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(f"a == b: {a == b}")   # True (ค่าเท่ากัน)
print(f"a is b: {a is b}")   # False (ไม่ใช่วัตถุเดียวกัน)
print(f"a is c: {a is c}")   # True (เป็นวัตถุเดียวกัน)

# ใช้กับ None
value = None
print(f"value is None: {value is None}")        # True
print(f"value is not None: {value is not None}") # False

print("\n=== Chained Comparisons ===")

# Python สามารถเขียนการเปรียบเทียบแบบต่อเนื่องได้
age = 25
print(f"18 <= {age} <= 65: {18 <= age <= 65}")  # True

# เทียบกับการเขียนแบบปกติ
print(f"age >= 18 and age <= 65: {age >= 18 and age <= 65}")  # True

# ตัวอย่างการใช้งานกับช่วงคะแนน
score = 75
print(f"60 <= {score} < 80: {60 <= score < 80}")  # True

print("\n=== Practical Examples ===")

# ตัวอย่างการตรวจสอบอายุ
user_age = 18
minimum_age = 18

if user_age >= minimum_age:
    print("✅ อายุพอสำหรับการสมัคร")
else:
    print("❌ อายุไม่พอสำหรับการสมัคร")

# ตัวอย่างการตรวจสอบคะแนน
test_scores = [45, 65, 78, 82, 91]

for i, score in enumerate(test_scores, 1):
    print(f"นักเรียนคนที่ {i} (คะแนน {score}): ", end="")
    if score >= 80:
        print("เกรด A - ดีเยี่ยม")
    elif score >= 70:
        print("เกรด B - ดี")
    elif score >= 60:
        print("เกรด C - พอใช้")
    elif score >= 50:
        print("เกรด D - ต้องปรับปรุง")
    else:
        print("เกรด F - ไม่ผ่าน")

# ตัวอย่างการตรวจสอบเกรดที่ถูกต้อง
valid_grades = ["A", "B", "C", "D", "F"]
user_grades = ["A", "B+", "C", "X", "F"]

print(f"\nการตรวจสอบเกรดที่ถูกต้อง:")
for grade in user_grades:
    if grade in valid_grades:
        print(f"✅ เกรด {grade} ถูกต้อง")
    else:
        print(f"❌ เกรด {grade} ไม่ถูกต้อง")

# ตัวอย่างการเปรียบเทียบราคา
products = [
    {"name": "โทรศัพท์", "price": 15000},
    {"name": "แท็บเล็ต", "price": 8000},
    {"name": "หูฟัง", "price": 2500}
]
budget = 10000

print(f"\nสินค้าที่ซื้อได้ด้วยงบประมาณ {budget:,} บาท:")
for product in products:
    if product["price"] <= budget:
        print(f"✅ {product['name']}: {product['price']:,} บาท")
    else:
        print(f"❌ {product['name']}: {product['price']:,} บาท (เกินงบประมาณ)")

# ตัวอย่างการตรวจสอบรหัสผ่าน
def check_password_strength(password):
    """ตรวจสอบความแข็งแกร่งของรหัสผ่าน"""
    if len(password) < 8:
        return "รหัสผ่านสั้นเกินไป (ต้องมีอย่างน้อย 8 ตัวอักษร)"
    elif password.isdigit():
        return "รหัสผ่านเป็นตัวเลขอย่างเดียว (ควรมีตัวอักษรด้วย)"
    elif password.isalpha():
        return "รหัสผ่านเป็นตัวอักษรอย่างเดียว (ควรมีตัวเลขด้วย)"
    else:
        return "รหัสผ่านแข็งแกร่ง"

passwords = ["123", "12345678", "password", "pass123", "MyPass123"]
print(f"\nการตรวจสอบความแข็งแกร่งของรหัสผ่าน:")
for pwd in passwords:
    result = check_password_strength(pwd)
    print(f'"{pwd}": {result}')