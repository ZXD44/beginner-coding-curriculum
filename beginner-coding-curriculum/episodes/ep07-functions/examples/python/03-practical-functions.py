# ตัวอย่างที่ 3: ฟังก์ชันที่ใช้งานได้จริง
# Practical Functions in Python

import math
import random
import time
from datetime import datetime

print("=== ฟังก์ชันคำนวณ ===")

# 1. เครื่องคิดเลขง่ายๆ
def calculator(operation: str, a: float, b: float) -> float:
    """เครื่องคิดเลขพื้นฐาน"""
    operations = {
        'add': lambda x, y: x + y,
        'subtract': lambda x, y: x - y,
        'multiply': lambda x, y: x * y,
        'divide': lambda x, y: x / y if y != 0 else "ไม่สามารถหารด้วย 0 ได้"
    }
    
    if operation in operations:
        return operations[operation](a, b)
    else:
        return "การดำเนินการไม่ถูกต้อง"

print(f"10 + 5 = {calculator('add', 10, 5)}")
print(f"10 - 5 = {calculator('subtract', 10, 5)}")
print(f"10 × 5 = {calculator('multiply', 10, 5)}")
print(f"10 ÷ 5 = {calculator('divide', 10, 5)}")

# 2. คำนวณดอกเบี้ย
def calculate_interest(principal: float, rate: float, time: float) -> dict:
    """คำนวณดอกเบี้ยง่าย"""
    interest = (principal * rate * time) / 100
    total = principal + interest
    
    return {
        'principal': principal,
        'interest': interest,
        'total': total
    }

loan = calculate_interest(100000, 5, 2)
print(f"\nเงินต้น: {loan['principal']:,.0f} บาท")
print(f"ดอกเบี้ย: {loan['interest']:,.0f} บาท")
print(f"รวมทั้งหมด: {loan['total']:,.0f} บาท")

# 3. คำนวณ BMI
def calculate_bmi(weight: float, height: float) -> dict:
    """คำนวณค่า BMI และประเมินผล"""
    bmi = weight / (height ** 2)
    
    if bmi < 18.5:
        category = "น้ำหนักน้อย"
    elif bmi < 25:
        category = "น้ำหนักปกติ"
    elif bmi < 30:
        category = "น้ำหนักเกิน"
    else:
        category = "อ้วน"
    
    return {
        'bmi': round(bmi, 2),
        'category': category
    }

bmi_result = calculate_bmi(70, 1.75)
print(f"\nBMI: {bmi_result['bmi']} ({bmi_result['category']})")

print("\n=== ฟังก์ชันจัดการข้อความ ===")

# 4. ตรวจสอบรหัสผ่าน
def validate_password(password: str) -> dict:
    """ตรวจสอบความแข็งแกร่งของรหัสผ่าน"""
    import re
    
    errors = []
    
    if len(password) < 8:
        errors.append("รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร")
    
    if not re.search(r'[A-Z]', password):
        errors.append("ต้องมีตัวอักษรใหญ่")
    
    if not re.search(r'[a-z]', password):
        errors.append("ต้องมีตัวอักษรเล็ก")
    
    if not re.search(r'\d', password):
        errors.append("ต้องมีตัวเลข")
    
    if not re.search(r'[!@#$%^&*]', password):
        errors.append("ต้องมีอักขระพิเศษ")
    
    return {
        'is_valid': len(errors) == 0,
        'errors': errors
    }

password1 = validate_password("123456")
password2 = validate_password("MyPass123!")

print("รหัสผ่าน '123456':")
print(f"ถูกต้อง: {password1['is_valid']}")
if not password1['is_valid']:
    for error in password1['errors']:
        print(f"- {error}")

print("\nรหัสผ่าน 'MyPass123!':")
print(f"ถูกต้อง: {password2['is_valid']}")

# 5. จัดรูปแบบชื่อ
def format_name(first_name: str, last_name: str) -> dict:
    """จัดรูปแบบชื่อหลายแบบ"""
    def capitalize_thai(text: str) -> str:
        return text.strip().title()
    
    return {
        'full': f"{capitalize_thai(first_name)} {capitalize_thai(last_name)}",
        'initials': f"{first_name[0].upper()}.{last_name[0].upper()}.",
        'reversed': f"{capitalize_thai(last_name)}, {capitalize_thai(first_name)}"
    }

name = format_name("สมชาย", "ใจดี")
print(f"\nชื่อเต็ม: {name['full']}")
print(f"ชื่อย่อ: {name['initials']}")
print(f"นามสกุลก่อน: {name['reversed']}")

print("\n=== ฟังก์ชันจัดการข้อมูล ===")

# 6. หาค่าสถิติ
def get_statistics(numbers: list) -> dict:
    """คำนวณค่าสถิติพื้นฐาน"""
    if not numbers:
        return {'error': 'รายการว่าง'}
    
    total = sum(numbers)
    count = len(numbers)
    average = total / count
    
    sorted_nums = sorted(numbers)
    median = (sorted_nums[count // 2] if count % 2 == 1 
             else (sorted_nums[count // 2 - 1] + sorted_nums[count // 2]) / 2)
    
    return {
        'count': count,
        'sum': total,
        'average': round(average, 2),
        'median': median,
        'max': max(numbers),
        'min': min(numbers),
        'range': max(numbers) - min(numbers)
    }

scores = [85, 92, 78, 96, 88, 79, 94]
stats = get_statistics(scores)

print("คะแนนสอบ:", scores)
print(f"จำนวน: {stats['count']} คน")
print(f"รวม: {stats['sum']} คะแนน")
print(f"เฉลี่ย: {stats['average']} คะแนน")
print(f"มัธยฐาน: {stats['median']} คะแนน")
print(f"สูงสุด: {stats['max']} คะแนน")
print(f"ต่ำสุด: {stats['min']} คะแนน")
print(f"พิสัย: {stats['range']} คะแนน")

# 7. จัดกลุ่มข้อมูล
def group_by(data: list, key: str) -> dict:
    """จัดกลุ่มข้อมูลตาม key ที่กำหนด"""
    groups = {}
    for item in data:
        group_key = item.get(key)
        if group_key not in groups:
            groups[group_key] = []
        groups[group_key].append(item)
    return groups

students = [
    {'name': 'สมชาย', 'grade': 'A', 'subject': 'คณิต'},
    {'name': 'สมหญิง', 'grade': 'B', 'subject': 'คณิต'},
    {'name': 'สมศักดิ์', 'grade': 'A', 'subject': 'วิทย์'},
    {'name': 'สมพร', 'grade': 'B', 'subject': 'วิทย์'},
    {'name': 'สมใจ', 'grade': 'A', 'subject': 'คณิต'}
]

grouped_by_grade = group_by(students, 'grade')
print(f"\nจัดกลุ่มตามเกรด:")
for grade, student_list in grouped_by_grade.items():
    names = [s['name'] for s in student_list]
    print(f"เกรด {grade}: {', '.join(names)}")

print("\n=== ฟังก์ชันไฟล์และข้อมูล ===")

# 8. อ่านและเขียนไฟล์
def save_data_to_file(data: list, filename: str) -> bool:
    """บันทึกข้อมูลลงไฟล์"""
    try:
        with open(filename, 'w', encoding='utf-8') as file:
            for item in data:
                file.write(f"{item}\n")
        return True
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return False

def read_data_from_file(filename: str) -> list:
    """อ่านข้อมูลจากไฟล์"""
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            return [line.strip() for line in file.readlines()]
    except FileNotFoundError:
        print(f"ไม่พบไฟล์ {filename}")
        return []
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return []

# ตัวอย่างการใช้งาน
sample_data = ["แอปเปิ้ล", "กล้วย", "ส้ม", "มะม่วง"]
if save_data_to_file(sample_data, "fruits.txt"):
    print("บันทึกข้อมูลสำเร็จ")
    
loaded_data = read_data_from_file("fruits.txt")
print(f"ข้อมูลที่อ่านได้: {loaded_data}")

print("\n=== ฟังก์ชัน Utility ===")

# 9. สุ่มข้อมูล
def random_choice(items: list, count: int = 1) -> list:
    """สุ่มเลือกข้อมูลจาก list"""
    if count > len(items):
        return items.copy()
    return random.sample(items, count)

def random_between(min_val: int, max_val: int) -> int:
    """สุ่มเลขในช่วงที่กำหนด"""
    return random.randint(min_val, max_val)

colors = ["แดง", "เขียว", "น้ำเงิน", "เหลือง", "ม่วง"]
print(f"สุ่มสี 1 สี: {random_choice(colors)}")
print(f"สุ่มสี 3 สี: {random_choice(colors, 3)}")
print(f"เลขสุ่ม 1-100: {random_between(1, 100)}")

# 10. วันที่และเวลา
def format_datetime(dt: datetime = None) -> dict:
    """จัดรูปแบบวันที่และเวลา"""
    if dt is None:
        dt = datetime.now()
    
    thai_months = [
        "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน",
        "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม",
        "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
    ]
    
    return {
        'date': dt.strftime("%d/%m/%Y"),
        'time': dt.strftime("%H:%M:%S"),
        'thai_date': f"{dt.day} {thai_months[dt.month-1]} {dt.year + 543}",
        'iso': dt.isoformat(),
        'timestamp': int(dt.timestamp())
    }

now = datetime.now()
formatted = format_datetime(now)
print(f"\nวันที่ปัจจุบัน:")
print(f"รูปแบบ DD/MM/YYYY: {formatted['date']}")
print(f"เวลา: {formatted['time']}")
print(f"วันที่แบบไทย: {formatted['thai_date']}")

# 11. Performance timer
def time_function(func, *args, **kwargs):
    """วัดเวลาการทำงานของฟังก์ชัน"""
    start_time = time.time()
    result = func(*args, **kwargs)
    end_time = time.time()
    
    return {
        'result': result,
        'execution_time': round(end_time - start_time, 4)
    }

# ทดสอบ
def slow_calculation(n):
    """การคำนวณที่ช้า"""
    total = 0
    for i in range(n):
        total += i ** 2
    return total

timed_result = time_function(slow_calculation, 100000)
print(f"\nผลลัพธ์: {timed_result['result']}")
print(f"เวลาที่ใช้: {timed_result['execution_time']} วินาที")

print("\n=== ฟังก์ชันตรวจสอบข้อมูล ===")

# 12. ตรวจสอบอีเมล
def validate_email(email: str) -> bool:
    """ตรวจสอบรูปแบบอีเมล"""
    import re
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))

emails = ["test@example.com", "invalid-email", "user@domain.co.th"]
for email in emails:
    print(f"{email}: {'ถูกต้อง' if validate_email(email) else 'ไม่ถูกต้อง'}")

# 13. ทำความสะอาดข้อมูล
def clean_data(data: list) -> list:
    """ทำความสะอาดข้อมูล"""
    cleaned = []
    for item in data:
        if isinstance(item, str):
            # ลบช่องว่างหน้าหลัง และแปลงเป็นตัวเล็ก
            cleaned_item = item.strip().lower()
            if cleaned_item and cleaned_item not in cleaned:
                cleaned.append(cleaned_item)
        elif item is not None:
            if item not in cleaned:
                cleaned.append(item)
    return cleaned

messy_data = ["  Apple  ", "banana", "ORANGE", "", "apple", None, "Banana", "grape"]
clean_result = clean_data(messy_data)
print(f"\nข้อมูลเดิม: {messy_data}")
print(f"ข้อมูลสะอาด: {clean_result}")