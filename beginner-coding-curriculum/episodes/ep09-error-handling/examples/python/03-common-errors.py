# ข้อผิดพลาดที่พบบ่อยใน Python และวิธีแก้ไข

print("=== ข้อผิดพลาดที่พบบ่อยใน Python ===")

# 1. SyntaxError - ไวยากรณ์ผิด
print("\n1. SyntaxError")

def demonstrate_syntax_error():
    print("SyntaxError เกิดขึ้นตอน parsing ไม่สามารถจับด้วย try/except ได้")
    
    print("""
    ❌ ข้อผิดพลาดที่พบบ่อย:
    - ขาด colon: if True print("Hello")
    - ขาด parentheses: print "Hello"
    - ขาด quotes: name = John
    - indentation ผิด: if True:
    print("Hello")  # ไม่มี indent
    - ขาด closing bracket: my_list = [1, 2, 3
    """)
    
    # ✅ ตัวอย่างที่ถูกต้อง
    if True:
        print("ไวยากรณ์ที่ถูกต้อง")
    
    my_list = [1, 2, 3]
    print("List ที่ถูกต้อง:", my_list)

demonstrate_syntax_error()

# 2. NameError - ตัวแปรไม่มีอยู่
print("\n2. NameError")

def demonstrate_name_error():
    try:
        # ❌ ผิด - ใช้ตัวแปรที่ไม่ได้ประกาศ
        print(undefined_variable)
    except NameError as e:
        print(f"NameError: {e}")
    
    # ✅ ถูก - ประกาศตัวแปรก่อนใช้
    defined_variable = "Hello World"
    print("ถูกต้อง:", defined_variable)
    
    # ✅ ตรวจสอบก่อนใช้
    try:
        print(some_variable)
    except NameError:
        print("ตัวแปร some_variable ไม่ได้ถูกประกาศ")
        some_variable = "ตอนนี้ประกาศแล้ว"
        print("ตัวแปรหลังประกาศ:", some_variable)

demonstrate_name_error()

# 3. TypeError - ใช้ข้อมูลผิดประเภท
print("\n3. TypeError")

def demonstrate_type_error():
    try:
        # ❌ ผิด - บวก string กับ int
        result = "Hello" + 5
    except TypeError as e:
        print(f"TypeError: {e}")
    
    # ✅ ถูก - แปลงประเภทข้อมูลก่อน
    result = "Hello" + str(5)
    print("ถูกต้อง:", result)
    
    try:
        # ❌ ผิด - เรียก method บน None
        none_value = None
        print(none_value.upper())
    except TypeError as e:
        print(f"TypeError: {e}")
    
    # ✅ ถูก - ตรวจสอบก่อนใช้
    value = None
    if value is not None:
        print(value.upper())
    else:
        print("ค่าเป็น None")

demonstrate_type_error()

# 4. ValueError - ค่าไม่เหมาะสม
print("\n4. ValueError")

def demonstrate_value_error():
    try:
        # ❌ ผิด - แปลง string ที่ไม่ใช่ตัวเลขเป็น int
        number = int("abc")
    except ValueError as e:
        print(f"ValueError: {e}")
    
    # ✅ ถูก - ตรวจสอบก่อนแปลง
    def safe_int_convert(value):
        try:
            return int(value)
        except ValueError:
            print(f"ไม่สามารถแปลง '{value}' เป็น int ได้")
            return None
    
    result1 = safe_int_convert("123")  # สำเร็จ
    result2 = safe_int_convert("abc")  # ล้มเหลว
    
    print("แปลง '123':", result1)
    print("แปลง 'abc':", result2)

demonstrate_value_error()

# 5. IndexError - เข้าถึง index ที่ไม่มี
print("\n5. IndexError")

def demonstrate_index_error():
    my_list = ["แอปเปิล", "กล้วย", "ส้ม"]
    
    try:
        # ❌ ผิด - เข้าถึง index ที่เกินขอบเขต
        print(my_list[10])
    except IndexError as e:
        print(f"IndexError: {e}")
    
    # ✅ ถูก - ตรวจสอบ index ก่อน
    index = 10
    if 0 <= index < len(my_list):
        print(f"ผลไม้ที่ index {index}:", my_list[index])
    else:
        print(f"Index {index} เกินขอบเขต (list มี {len(my_list)} elements)")
    
    # ✅ ใช้ negative indexing อย่างปลอดภัย
    if my_list:  # ตรวจสอบว่า list ไม่ว่าง
        print("ผลไม้ตัวสุดท้าย:", my_list[-1])

demonstrate_index_error()

# 6. KeyError - เข้าถึง key ที่ไม่มี
print("\n6. KeyError")

def demonstrate_key_error():
    person = {"name": "สมชาย", "age": 30}
    
    try:
        # ❌ ผิด - เข้าถึง key ที่ไม่มี
        print(person["address"])
    except KeyError as e:
        print(f"KeyError: {e}")
    
    # ✅ ถูก - ตรวจสอบ key ก่อน
    if "address" in person:
        print("ที่อยู่:", person["address"])
    else:
        print("ไม่มีข้อมูลที่อยู่")
    
    # ✅ ใช้ get() method
    address = person.get("address", "ไม่มีข้อมูล")
    email = person.get("email", "ไม่มีอีเมล")
    
    print("ที่อยู่ (get):", address)
    print("อีเมล (get):", email)

demonstrate_key_error()

# 7. AttributeError - เข้าถึง attribute ที่ไม่มี
print("\n7. AttributeError")

def demonstrate_attribute_error():
    my_string = "Hello World"
    
    try:
        # ❌ ผิด - string ไม่มี method append
        my_string.append("!")
    except AttributeError as e:
        print(f"AttributeError: {e}")
    
    # ✅ ถูก - ใช้ method ที่ถูกต้อง
    result = my_string + "!"
    print("ถูกต้อง:", result)
    
    # ✅ ตรวจสอบ attribute ก่อนใช้
    if hasattr(my_string, "upper"):
        print("String มี method upper:", my_string.upper())
    
    if hasattr(my_string, "append"):
        my_string.append("!")
    else:
        print("String ไม่มี method append")

demonstrate_attribute_error()

# 8. FileNotFoundError - ไฟล์ไม่พบ
print("\n8. FileNotFoundError")

def demonstrate_file_not_found_error():
    try:
        # ❌ ผิด - เปิดไฟล์ที่ไม่มี
        with open("nonexistent_file.txt", "r") as file:
            content = file.read()
    except FileNotFoundError as e:
        print(f"FileNotFoundError: {e}")
    
    # ✅ ถูก - ตรวจสอบไฟล์ก่อนเปิด
    import os
    
    filename = "test_file.txt"
    if os.path.exists(filename):
        with open(filename, "r") as file:
            content = file.read()
            print("เนื้อหาไฟล์:", content)
    else:
        print(f"ไฟล์ {filename} ไม่พบ")
        
        # สร้างไฟล์ใหม่
        with open(filename, "w") as file:
            file.write("สวัสดีครับ!")
        print(f"สร้างไฟล์ {filename} แล้ว")

demonstrate_file_not_found_error()

# 9. ZeroDivisionError - หารด้วยศูนย์
print("\n9. ZeroDivisionError")

def demonstrate_zero_division_error():
    try:
        # ❌ ผิด - หารด้วยศูนย์
        result = 10 / 0
    except ZeroDivisionError as e:
        print(f"ZeroDivisionError: {e}")
    
    # ✅ ถูก - ตรวจสอบก่อนหาร
    def safe_divide(a, b):
        if b == 0:
            print("ไม่สามารถหารด้วยศูนย์ได้")
            return None
        return a / b
    
    result1 = safe_divide(10, 2)
    result2 = safe_divide(10, 0)
    
    print("10 ÷ 2 =", result1)
    print("10 ÷ 0 =", result2)

demonstrate_zero_division_error()

print("\n=== สรุปและแนวทางการป้องกัน ===")
print("""
🐍 ข้อผิดพลาดที่พบบ่อยใน Python และวิธีป้องกัน:

1. SyntaxError
   ✅ ตรวจสอบ syntax ด้วย IDE/editor
   ✅ ใช้ linting tools เช่น pylint, flake8

2. NameError
   ✅ ประกาศตัวแปรก่อนใช้
   ✅ ตรวจสอบ spelling ของชื่อตัวแปร

3. TypeError
   ✅ ตรวจสอบประเภทข้อมูลก่อนใช้
   ✅ ใช้ type hints

4. ValueError
   ✅ validate input ก่อนประมวลผล
   ✅ ใช้ try/except สำหรับการแปลงข้อมูล

5. IndexError
   ✅ ตรวจสอบขอบเขตก่อนเข้าถึง array
   ✅ ใช้ negative indexing อย่างระวัง

6. KeyError
   ✅ ใช้ in operator ตรวจสอบ key
   ✅ ใช้ dict.get() method

7. AttributeError
   ✅ ใช้ hasattr() ตรวจสอบ attribute
   ✅ อ่าน documentation ของ object

8. FileNotFoundError
   ✅ ใช้ os.path.exists() ตรวจสอบไฟล์
   ✅ ใช้ try/except กับ file operations

9. ZeroDivisionError
   ✅ ตรวจสอบตัวหารก่อนหาร
   ✅ สร้าง safe division function

💡 แนวทางการป้องกัน Error:
- เขียน unit tests
- ใช้ type hints และ mypy
- ใช้ linting tools
- เขียน defensive code
- validate input ทุกครั้ง
- ใช้ logging แทน print
- จัดการ resources ด้วย context managers
- อ่าน error messages อย่างละเอียด
""")