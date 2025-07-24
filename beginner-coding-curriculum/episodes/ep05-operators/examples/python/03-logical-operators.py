# ตัวอย่างการใช้งาน Logical Operators

print("=== Logical Operators ===")

# AND (and)
print("=== AND (and) ===")
print("True and True:", True and True)    # True
print("True and False:", True and False)  # False
print("False and True:", False and True)  # False
print("False and False:", False and False) # False

# OR (or)
print("\n=== OR (or) ===")
print("True or True:", True or True)    # True
print("True or False:", True or False)  # True
print("False or True:", False or True)  # True
print("False or False:", False or False) # False

# NOT (not)
print("\n=== NOT (not) ===")
print("not True:", not True)    # False
print("not False:", not False)  # True

print("\n=== Practical Examples ===")

# ตัวอย่างการตรวจสอบสิทธิ์ขับรถ
has_license = True
has_insurance = True
age = 25

if has_license and has_insurance and age >= 18:
    print("✅ สามารถขับรถได้")
else:
    print("❌ ไม่สามารถขับรถได้")

# ตัวอย่างการตรวจสอบวันหยุด
is_weekend = False
is_holiday = True

if is_weekend or is_holiday:
    print("🎉 วันนี้เป็นวันหยุด")
else:
    print("💼 วันนี้เป็นวันทำงาน")

# ตัวอย่างการตรวจสอบสิทธิ์เข้าถึง
is_admin = False
is_moderator = True
is_owner = False

if is_admin or is_moderator or is_owner:
    print("🔑 มีสิทธิ์จัดการระบบ")
else:
    print("🚫 ไม่มีสิทธิ์จัดการระบบ")

# ตัวอย่างการใช้ not
is_logged_in = False

if not is_logged_in:
    print("กรุณาเข้าสู่ระบบ")
else:
    print("ยินดีต้อนรับ")

print("\n=== Short-circuit Evaluation ===")

def expensive_function():
    """ฟังก์ชันที่ใช้เวลานาน"""
    print("เรียกฟังก์ชันที่ใช้เวลานาน")
    return True

# การใช้ and - ถ้าเงื่อนไขแรกเป็น False จะไม่เรียกฟังก์ชันที่สอง
condition1 = False
print("ทดสอบ short-circuit กับ and:")
if condition1 and expensive_function():
    print("ทั้งสองเงื่อนไขเป็น True")
else:
    print("เงื่อนไขแรกเป็น False, ไม่เรียกฟังก์ชันที่สอง")

# การใช้ or - ถ้าเงื่อนไขแรกเป็น True จะไม่เรียกฟังก์ชันที่สอง
condition2 = True
print("\nทดสอบ short-circuit กับ or:")
if condition2 or expensive_function():
    print("เงื่อนไขแรกเป็น True, ไม่เรียกฟังก์ชันที่สอง")

print("\n=== การใช้ or สำหรับค่าเริ่มต้น ===")

# การใช้ or สำหรับกำหนดค่าเริ่มต้น
user_name = ""
display_name = user_name or "ผู้ใช้ไม่ระบุชื่อ"
print(f"ชื่อที่แสดง: {display_name}")

# ตัวอย่างการใช้งานกับหลายค่า
def get_name(first_name, last_name, nickname):
    """หาชื่อที่จะแสดง โดยเลือกค่าแรกที่ไม่ว่าง"""
    return first_name or last_name or nickname or "ไม่ระบุชื่อ"

print(f'get_name("", "", ""): {get_name("", "", "")}')           # "ไม่ระบุชื่อ"
print(f'get_name("", "", "โจ"): {get_name("", "", "โจ")}')         # "โจ"
print(f'get_name("", "สมิท", "โจ"): {get_name("", "สมิท", "โจ")}')     # "สมิท"
print(f'get_name("จอห์น", "สมิท", "โจ"): {get_name("จอห์น", "สมิท", "โจ")}') # "จอห์น"

print("\n=== Complex Conditions ===")

# ตัวอย่างการรวมเงื่อนไขซับซ้อน
temperature = 28
humidity = 70
is_raining = False

if (temperature > 25 and humidity > 60) or is_raining:
    print("🌧️ อากาศชื้นหรือฝนตก - ควรเตรียมร่ม")
else:
    print("☀️ อากาศดี")

# ตัวอย่างการตรวจสอบข้อมูลที่ซับซ้อน
def validate_registration(email, password, confirm_password, agree_terms):
    """ตรวจสอบข้อมูลการสมัครสมาชิก"""
    errors = []
    
    if not email:
        errors.append("กรุณากรอกอีเมล")
    elif "@" not in email:
        errors.append("รูปแบบอีเมลไม่ถูกต้อง")
    
    if not password:
        errors.append("กรุณากรอกรหัสผ่าน")
    elif len(password) < 6:
        errors.append("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร")
    
    if password != confirm_password:
        errors.append("รหัสผ่านไม่ตรงกัน")
    
    if not agree_terms:
        errors.append("กรุณายอมรับเงื่อนไขการใช้งาน")
    
    return len(errors) == 0, errors

# ทดสอบการตรวจสอบข้อมูล
test_cases = [
    ("user@example.com", "123456", "123456", True),
    ("", "123456", "123456", True),
    ("user@example.com", "123", "123", True),
    ("user@example.com", "123456", "654321", True),
    ("user@example.com", "123456", "123456", False),
    ("invalid-email", "123456", "123456", True),
]

print("การตรวจสอบข้อมูลการสมัครสมาชิก:")
for i, (email, password, confirm_password, agree_terms) in enumerate(test_cases, 1):
    is_valid, errors = validate_registration(email, password, confirm_password, agree_terms)
    print(f"\nกรณีที่ {i}:")
    print(f"  อีเมล: '{email}'")
    print(f"  รหัสผ่าน: '{password}'")
    print(f"  ยืนยันรหัสผ่าน: '{confirm_password}'")
    print(f"  ยอมรับเงื่อนไข: {agree_terms}")
    
    if is_valid:
        print("  ✅ ข้อมูลถูกต้อง")
    else:
        print("  ❌ ข้อมูลไม่ถูกต้อง:")
        for error in errors:
            print(f"    - {error}")

print("\n=== การใช้ not กับ Collections ===")

# การตรวจสอบ collection ว่าง
empty_list = []
empty_dict = {}
empty_string = ""

print("การตรวจสอบ collection ว่าง:")
if not empty_list:
    print("list ว่าง")

if not empty_dict:
    print("dictionary ว่าง")

if not empty_string:
    print("string ว่าง")

# ตัวอย่างการใช้งานจริง
def process_data(data):
    """ประมวลผลข้อมูล"""
    if not data:
        return "ไม่มีข้อมูลให้ประมวลผล"
    
    if not isinstance(data, (list, tuple)):
        return "ข้อมูลต้องเป็น list หรือ tuple"
    
    # ประมวลผลข้อมูล
    result = sum(x for x in data if isinstance(x, (int, float)))
    return f"ผลรวม: {result}"

# ทดสอบฟังก์ชัน
test_data = [
    [],
    [1, 2, 3, 4, 5],
    "not a list",
    [1, "text", 3, 4.5, "more text"],
    None
]

print("\nการประมวลผลข้อมูล:")
for data in test_data:
    result = process_data(data)
    print(f"ข้อมูล: {data} -> {result}")