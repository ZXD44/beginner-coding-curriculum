# ตัวอย่างการจัดการ Error พื้นฐานใน Python

# 1. Try/Except พื้นฐาน
print("=== Try/Except พื้นฐาน ===")

try:
    result = 10 / 0  # จะเกิด ZeroDivisionError
    print("ผลลัพธ์:", result)
except ZeroDivisionError:
    print("ไม่สามารถหารด้วยศูนย์ได้")

# 2. การจัดการ Multiple Exceptions
print("\n=== การจัดการ Multiple Exceptions ===")

def process_input(user_input):
    try:
        # พยายามแปลงเป็นตัวเลข
        number = int(user_input)
        # พยายามหาร
        result = 100 / number
        print(f"ผลลัพธ์: {result}")
        return result
    except ValueError:
        print("ข้อมูลที่ใส่ไม่ใช่ตัวเลข")
    except ZeroDivisionError:
        print("ไม่สามารถหารด้วยศูนย์ได้")
    except Exception as e:
        print(f"เกิดข้อผิดพลาดที่ไม่คาดคิด: {e}")

# ทดสอบ
process_input("5")      # ปกติ
process_input("0")      # ZeroDivisionError
process_input("abc")    # ValueError

# 3. Try/Except/Else/Finally
print("\n=== Try/Except/Else/Finally ===")

def read_file_example(filename):
    try:
        print(f"กำลังเปิดไฟล์: {filename}")
        # จำลองการเปิดไฟล์
        if filename == "nonexistent.txt":
            raise FileNotFoundError("ไฟล์ไม่พบ")
        
        content = f"เนื้อหาของไฟล์ {filename}"
        
    except FileNotFoundError as e:
        print(f"Error: {e}")
        content = None
    else:
        # รันเมื่อไม่มี exception
        print("อ่านไฟล์สำเร็จ")
    finally:
        # รันเสมอ
        print("ปิดไฟล์แล้ว")
    
    return content

# ทดสอบ
read_file_example("data.txt")           # สำเร็จ
read_file_example("nonexistent.txt")    # ไม่พบไฟล์

# 4. การ Raise Exception เอง
print("\n=== การ Raise Exception เอง ===")

def validate_age(age):
    if not isinstance(age, int):
        raise TypeError("อายุต้องเป็นตัวเลขจำนวนเต็ม")
    
    if age < 0:
        raise ValueError("อายุไม่สามารถเป็นค่าลบได้")
    
    if age > 150:
        raise ValueError("อายุไม่สามารถมากกว่า 150 ปี")
    
    return True

# ทดสอบ
try:
    validate_age(25)        # ถูกต้อง
    print("อายุ 25 ปี ถูกต้อง")
except (TypeError, ValueError) as e:
    print(f"Validation Error: {e}")

try:
    validate_age(-5)        # ผิด
except (TypeError, ValueError) as e:
    print(f"Validation Error: {e}")

try:
    validate_age("25")      # ผิด
except (TypeError, ValueError) as e:
    print(f"Validation Error: {e}")

# 5. Custom Exception Classes
print("\n=== Custom Exception Classes ===")

class CustomError(Exception):
    """Exception ที่สร้างขึ้นเอง"""
    def __init__(self, message, error_code=None):
        self.message = message
        self.error_code = error_code
        super().__init__(self.message)

class ValidationError(CustomError):
    """Exception สำหรับ validation errors"""
    pass

class DatabaseError(CustomError):
    """Exception สำหรับ database errors"""
    pass

def validate_email(email):
    if not email:
        raise ValidationError("อีเมลไม่สามารถว่างได้", "EMAIL_EMPTY")
    
    if "@" not in email:
        raise ValidationError("รูปแบบอีเมลไม่ถูกต้อง", "EMAIL_INVALID")
    
    return True

# ทดสอบ Custom Exceptions
try:
    validate_email("user@example.com")
    print("อีเมลถูกต้อง")
except ValidationError as e:
    print(f"Validation Error: {e.message} (Code: {e.error_code})")

try:
    validate_email("invalid-email")
except ValidationError as e:
    print(f"Validation Error: {e.message} (Code: {e.error_code})")

# 6. Context Managers และ Exception Handling
print("\n=== Context Managers ===")

class DatabaseConnection:
    def __init__(self, db_name):
        self.db_name = db_name
        self.connected = False
    
    def __enter__(self):
        print(f"เชื่อมต่อกับฐานข้อมูล: {self.db_name}")
        self.connected = True
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        print(f"ปิดการเชื่อมต่อฐานข้อมูล: {self.db_name}")
        self.connected = False
        
        if exc_type:
            print(f"เกิดข้อผิดพลาด: {exc_val}")
        
        return False  # ไม่ suppress exception

# ใช้งาน Context Manager
try:
    with DatabaseConnection("mydb") as db:
        print("ทำงานกับฐานข้อมูล...")
        # จำลองข้อผิดพลาด
        raise DatabaseError("การเชื่อมต่อฐานข้อมูลล้มเหลว", "DB_CONNECTION_FAILED")
        
except DatabaseError as e:
    print(f"Database Error: {e.message} (Code: {e.error_code})")

# 7. Exception Chaining
print("\n=== Exception Chaining ===")

def process_file(filename):
    try:
        # จำลองการอ่านไฟล์
        if filename.endswith('.json'):
            # จำลอง JSON parsing error
            raise ValueError("JSON format ไม่ถูกต้อง")
        else:
            raise FileNotFoundError("ไฟล์ไม่พบ")
            
    except FileNotFoundError as e:
        raise ValueError(f"ไม่สามารถประมวลผลไฟล์ {filename}") from e
    except ValueError as e:
        raise RuntimeError(f"การประมวลผลไฟล์ {filename} ล้มเหลว") from e

# ทดสอบ Exception Chaining
try:
    process_file("data.json")
except RuntimeError as e:
    print(f"Runtime Error: {e}")
    print(f"Original Error: {e.__cause__}")

# 8. การใช้ Assert Statements
print("\n=== Assert Statements ===")

def calculate_average(numbers):
    assert isinstance(numbers, list), "ข้อมูลต้องเป็น list"
    assert len(numbers) > 0, "รายการตัวเลขไม่สามารถว่างได้"
    assert all(isinstance(n, (int, float)) for n in numbers), "ทุกตัวต้องเป็นตัวเลข"
    
    return sum(numbers) / len(numbers)

# ทดสอบ Assert
try:
    avg1 = calculate_average([1, 2, 3, 4, 5])
    print(f"ค่าเฉลี่ย: {avg1}")
except AssertionError as e:
    print(f"Assertion Error: {e}")

try:
    avg2 = calculate_average([])  # รายการว่าง
except AssertionError as e:
    print(f"Assertion Error: {e}")

try:
    avg3 = calculate_average([1, 2, "3"])  # มีข้อมูลที่ไม่ใช่ตัวเลข
except AssertionError as e:
    print(f"Assertion Error: {e}")

# 9. การจัดการ Exception ใน Functions
print("\n=== Exception Handling ใน Functions ===")

def safe_divide(a, b, default=None):
    """ฟังก์ชันหารที่ปลอดภัย"""
    try:
        return a / b
    except ZeroDivisionError:
        print("เตือน: พยายามหารด้วยศูนย์")
        return default
    except TypeError:
        print("เตือน: ข้อมูลไม่ใช่ตัวเลข")
        return default

def safe_int_convert(value, default=0):
    """แปลงค่าเป็น int อย่างปลอดภัย"""
    try:
        return int(value)
    except (ValueError, TypeError):
        print(f"ไม่สามารถแปลง '{value}' เป็น int ได้")
        return default

# ทดสอบ Safe Functions
print("ผลการหาร:", safe_divide(10, 2))          # 5.0
print("ผลการหาร:", safe_divide(10, 0, "N/A"))   # N/A
print("ผลการหาร:", safe_divide("10", 2, 0))     # 0

print("แปลงเป็น int:", safe_int_convert("123"))     # 123
print("แปลงเป็น int:", safe_int_convert("abc", -1)) # -1
print("แปลงเป็น int:", safe_int_convert(None, -1))  # -1

# 10. Error Logging
print("\n=== Error Logging ===")

import logging
import traceback
from datetime import datetime

# ตั้งค่า logging
logging.basicConfig(
    level=logging.DEBUG,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

def log_error(error, context=None):
    """Log error พร้อมข้อมูลเพิ่มเติม"""
    error_info = {
        'error_type': type(error).__name__,
        'error_message': str(error),
        'timestamp': datetime.now().isoformat(),
        'context': context or {}
    }
    
    logging.error(f"Error occurred: {error_info}")
    logging.debug(f"Stack trace: {traceback.format_exc()}")

def risky_operation(data):
    """ฟังก์ชันที่อาจเกิด error"""
    try:
        if not data:
            raise ValueError("ข้อมูลไม่สามารถว่างได้")
        
        result = 100 / len(data)
        return result
        
    except Exception as e:
        log_error(e, {
            'function': 'risky_operation',
            'input_data': data,
            'data_type': type(data).__name__
        })
        raise  # re-raise exception

# ทดสอบ Error Logging
try:
    risky_operation([1, 2, 3, 4, 5])  # ปกติ
    print("การดำเนินการสำเร็จ")
except Exception:
    pass

try:
    risky_operation([])  # จะเกิด error
except Exception:
    print("การดำเนินการล้มเหลว (ดู log ด้านบน)")

print("\n=== สรุป ===")
print("""
🐍 การจัดการ Exception ใน Python:

1. ใช้ try/except เพื่อจับ exceptions
2. จับ exception ที่เฉพาะเจาะจงแทนการใช้ except ทั่วไป
3. ใช้ else สำหรับโค้ดที่รันเมื่อไม่มี exception
4. ใช้ finally สำหรับโค้ดที่ต้องรันเสมอ
5. สร้าง custom exceptions เมื่อจำเป็น
6. ใช้ context managers สำหรับ resource management
7. ใช้ exception chaining เพื่อเก็บข้อมูล original error
8. Log errors อย่างมีระบบ
9. เขียน defensive code เพื่อป้องกัน errors
10. ทดสอบ error cases ใน unit tests
""")