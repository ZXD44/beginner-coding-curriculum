# ตัวอย่างที่ 1: ฟังก์ชันพื้นฐาน
# Basic Functions in Python

print("=== ฟังก์ชันพื้นฐาน ===")

# 1. ฟังก์ชันง่ายๆ
def say_hello():
    """ฟังก์ชันทักทาย"""
    print("สวัสดี! ฉันเป็นฟังก์ชัน")

# เรียกใช้ฟังก์ชัน
say_hello()

# 2. ฟังก์ชันที่มีหลายบรรทัด
def introduce_myself():
    """ฟังก์ชันแนะนำตัว"""
    print("สวัสดีครับ!")
    print("ผมชื่อ Python")
    print("ยินดีที่ได้รู้จัก")

introduce_myself()

print("\n=== ฟังก์ชันที่มี Parameters ===")

# 3. ฟังก์ชันที่รับ parameter
def greet_person(name):
    """ทักทายคนที่ระบุชื่อ"""
    print(f"สวัสดี {name}!")

greet_person("สมชาย")
greet_person("สมหญิง")

# 4. หลาย parameters
def introduce(name, age, city):
    """แนะนำตัวแบบละเอียด"""
    print(f"ฉันชื่อ {name}")
    print(f"อายุ {age} ปี")
    print(f"อยู่ที่ {city}")

introduce("สมศักดิ์", 25, "กรุงเทพ")

# 5. Default parameters
def greet_with_time(name, time="วันนี้"):
    """ทักทายพร้อมระบุเวลา"""
    print(f"สวัสดี {name} {time}!")

greet_with_time("สมพร")
greet_with_time("สมพร", "เช้านี้")

# 6. Keyword arguments
def create_profile(name, age, city, job="นักเรียน"):
    """สร้างโปรไฟล์ผู้ใช้"""
    print(f"ชื่อ: {name}")
    print(f"อายุ: {age}")
    print(f"เมือง: {city}")
    print(f"อาชีพ: {job}")

print("\nโปรไฟล์ 1:")
create_profile("สมชาย", 20, "เชียงใหม่")

print("\nโปรไฟล์ 2 (ใช้ keyword arguments):")
create_profile(name="สมหญิง", city="ภูเก็ต", age=22, job="นักศึกษา")

print("\n=== ฟังก์ชันที่ Return ค่า ===")

# 7. ฟังก์ชันที่ return ค่า
def add(a, b):
    """บวกเลขสองตัว"""
    return a + b

result = add(5, 3)
print(f"5 + 3 = {result}")

# 8. ฟังก์ชันคำนวณพื้นที่
def calculate_area(width, height):
    """คำนวณพื้นที่สี่เหลี่ยมผืนผ้า"""
    area = width * height
    return area

print(f"พื้นที่ 5x3 = {calculate_area(5, 3)} ตารางหน่วย")

# 9. ฟังก์ชันตรวจสอบเลขคู่คี่
def is_even(number):
    """ตรวจสอบว่าเป็นเลขคู่หรือไม่"""
    return number % 2 == 0

print(f"4 เป็นเลขคู่หรือไม่? {is_even(4)}")
print(f"7 เป็นเลขคู่หรือไม่? {is_even(7)}")

# 10. Return หลายค่า
def get_name_and_age():
    """ส่งกลับชื่อและอายุ"""
    return "สมชาย", 30

name, age = get_name_and_age()
print(f"\nชื่อ: {name}, อายุ: {age}")

# 11. Return dictionary
def get_person_info():
    """ส่งกลับข้อมูลบุคคล"""
    return {
        "name": "สมหญิง",
        "age": 25,
        "city": "เชียงใหม่"
    }

person = get_person_info()
print(f"{person['name']} อายุ {person['age']} ปี อยู่ที่ {person['city']}")

print("\n=== ฟังก์ชันที่มี Docstring ===")

# 12. ฟังก์ชันที่มี docstring ละเอียด
def calculate_bmi(weight, height):
    """
    คำนวณค่า BMI (Body Mass Index)
    
    Args:
        weight (float): น้ำหนักในหน่วยกิโลกรัม
        height (float): ส่วนสูงในหน่วยเมตร
    
    Returns:
        float: ค่า BMI
        
    Example:
        >>> calculate_bmi(70, 1.75)
        22.86
    """
    bmi = weight / (height ** 2)
    return round(bmi, 2)

bmi = calculate_bmi(70, 1.75)
print(f"BMI = {bmi}")

# ดู docstring
print(f"\nDocstring ของฟังก์ชัน calculate_bmi:")
print(calculate_bmi.__doc__)