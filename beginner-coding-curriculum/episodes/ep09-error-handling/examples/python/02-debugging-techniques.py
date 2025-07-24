# เทคนิคการ Debug ใน Python

import logging
import traceback
import pdb
from datetime import datetime
import sys

# 1. Print Debugging พื้นฐาน
print("=== Print Debugging ===")

def calculate_total(items):
    print(f"🔍 Debug: รายการสินค้าที่ได้รับ: {items}")
    print(f"🔍 Debug: จำนวนสินค้า: {len(items)}")
    
    total = 0
    for i, item in enumerate(items):
        print(f"🔍 Debug: กำลังประมวลผลสินค้าที่ {i}: {item}")
        
        if 'price' in item:
            total += item['price']
            print(f"🔍 Debug: ยอดรวมปัจจุบัน: {total}")
        else:
            print(f"⚠️ Debug: สินค้า {item} ไม่มีราคา")
    
    print(f"🔍 Debug: ยอดรวมสุดท้าย: {total}")
    return total

# ทดสอบ
products = [
    {"name": "หนังสือ", "price": 250},
    {"name": "ปากกา", "price": 50},
    {"name": "สมุด"},  # ไม่มีราคา
    {"name": "ยางลบ", "price": 15}
]

total = calculate_total(products)

# 2. Logging Module
print("\n=== Logging Module ===")

# ตั้งค่า logging
logging.basicConfig(
    level=logging.DEBUG,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler(sys.stdout)
    ]
)

logger = logging.getLogger(__name__)

def process_user_data(user_data):
    logger.info("เริ่มประมวลผลข้อมูลผู้ใช้")
    logger.debug(f"ข้อมูลที่ได้รับ: {user_data}")
    
    try:
        # ตรวจสอบข้อมูลพื้นฐาน
        if not user_data:
            logger.warning("ไม่มีข้อมูลผู้ใช้")
            return None
        
        if 'name' not in user_data:
            logger.error("ข้อมูลผู้ใช้ไม่มีชื่อ")
            raise ValueError("ชื่อผู้ใช้จำเป็น")
        
        # ประมวลผลข้อมูล
        processed_data = {
            'name': user_data['name'].strip().title(),
            'email': user_data.get('email', '').lower(),
            'age': int(user_data.get('age', 0))
        }
        
        logger.info(f"ประมวลผลข้อมูลสำเร็จ: {processed_data['name']}")
        logger.debug(f"ข้อมูลที่ประมวลผลแล้ว: {processed_data}")
        
        return processed_data
        
    except ValueError as e:
        logger.error(f"ข้อผิดพลาดในการประมวลผล: {e}")
        logger.debug(f"Stack trace: {traceback.format_exc()}")
        return None
    except Exception as e:
        logger.critical(f"ข้อผิดพลาดที่ไม่คาดคิด: {e}")
        logger.debug(f"Stack trace: {traceback.format_exc()}")
        return None

# ทดสอบ logging
process_user_data({"name": "  john doe  ", "email": "JOHN@EXAMPLE.COM", "age": "25"})
process_user_data({"email": "test@example.com"})  # ไม่มีชื่อ
process_user_data(None)  # ไม่มีข้อมูล

# 3. การใช้ pdb (Python Debugger)
print("\n=== Python Debugger (pdb) ===")

def complex_calculation(x, y, z):
    """ฟังก์ชันที่ซับซ้อนสำหรับทดสอบ debugger"""
    print("เริ่มการคำนวณที่ซับซ้อน...")
    
    # Uncomment บรรทัดด้านล่างเพื่อใช้ debugger
    # pdb.set_trace()  # จุดหยุดสำหรับ debugging
    
    step1 = x * 2
    print(f"Step 1: {x} * 2 = {step1}")
    
    step2 = step1 + y
    print(f"Step 2: {step1} + {y} = {step2}")
    
    step3 = step2 / z if z != 0 else 0
    print(f"Step 3: {step2} / {z} = {step3}")
    
    result = step3 ** 2
    print(f"Final result: {step3} ** 2 = {result}")
    
    return result

# ทดสอบ (ไม่ใช้ debugger ในตัวอย่างนี้)
result = complex_calculation(5, 10, 3)

print(f"""
📝 การใช้ pdb debugger:

1. เพิ่ม pdb.set_trace() ในโค้ด
2. รันโปรแกรม จะหยุดที่จุดนั้น
3. ใช้คำสั่ง pdb:
   - n (next): ไปบรรทัดถัดไป
   - s (step): เข้าไปใน function
   - c (continue): รันต่อ
   - p variable_name: แสดงค่าตัวแปร
   - pp variable_name: แสดงค่าตัวแปรแบบสวย
   - l (list): แสดงโค้ดรอบๆ
   - w (where): แสดง stack trace
   - q (quit): ออกจาก debugger

ตัวอย่าง:
(Pdb) p x
5
(Pdb) p step1
10
(Pdb) pp locals()
{{'step1': 10, 'x': 5, 'y': 10, 'z': 3}}
""")

# 4. การสร้าง Debug Decorator
print("\n=== Debug Decorator ===")

def debug_function(func):
    """Decorator สำหรับ debug function calls"""
    def wrapper(*args, **kwargs):
        logger.debug(f"🔧 เรียกใช้ {func.__name__}")
        logger.debug(f"🔧 Arguments: args={args}, kwargs={kwargs}")
        
        try:
            result = func(*args, **kwargs)
            logger.debug(f"🔧 {func.__name__} ส่งคืน: {result}")
            return result
        except Exception as e:
            logger.error(f"🔧 {func.__name__} เกิดข้อผิดพลาด: {e}")
            raise
    
    return wrapper

@debug_function
def divide_numbers(a, b):
    """ฟังก์ชันหารที่มี debug decorator"""
    if b == 0:
        raise ValueError("ไม่สามารถหารด้วยศูนย์ได้")
    return a / b

# ทดสอบ debug decorator
try:
    result1 = divide_numbers(10, 2)
    result2 = divide_numbers(10, 0)  # จะเกิด error
except ValueError as e:
    print(f"จับ error ได้: {e}")

# 5. การ Debug Variables และ Data Structures
print("\n=== Debug Variables และ Data Structures ===")

def debug_data_structures():
    """ตัวอย่างการ debug โครงสร้างข้อมูล"""
    
    # Debug list
    numbers = [1, 2, 3, 4, 5]
    print(f"🔍 List: {numbers}")
    print(f"🔍 List length: {len(numbers)}")
    print(f"🔍 List type: {type(numbers)}")
    
    # Debug dictionary
    person = {
        "name": "สมชาย",
        "age": 30,
        "hobbies": ["อ่านหนังสือ", "ฟังเพลง"],
        "address": {
            "city": "กรุงเทพ",
            "country": "ไทย"
        }
    }
    
    print(f"🔍 Dictionary: {person}")
    print(f"🔍 Dictionary keys: {list(person.keys())}")
    print(f"🔍 Nested value: {person['address']['city']}")
    
    # Debug list comprehension
    squares = [x**2 for x in range(5)]
    print(f"🔍 List comprehension result: {squares}")
    
    # Debug with vars() และ locals()
    local_var = "test"
    print(f"🔍 Local variables: {locals()}")

debug_data_structures()

# 6. การ Debug Exceptions
print("\n=== Debug Exceptions ===")

def debug_exception_info():
    """แสดงข้อมูลละเอียดของ exception"""
    try:
        # สร้าง exception จงใจ
        data = {"name": "John"}
        print(data["age"])  # KeyError
        
    except Exception as e:
        print(f"🚨 Exception Type: {type(e).__name__}")
        print(f"🚨 Exception Message: {str(e)}")
        print(f"🚨 Exception Args: {e.args}")
        
        # แสดง stack trace
        print("🚨 Stack Trace:")
        traceback.print_exc()
        
        # ได้ stack trace เป็น string
        stack_trace = traceback.format_exc()
        print(f"🚨 Stack Trace (string):\n{stack_trace}")

debug_exception_info()

# 7. การ Debug Performance
print("\n=== Debug Performance ===")

import time

def performance_debug(func):
    """Decorator สำหรับวัดประสิทธิภาพ"""
    def wrapper(*args, **kwargs):
        start_time = time.time()
        
        result = func(*args, **kwargs)
        
        end_time = time.time()
        execution_time = end_time - start_time
        
        print(f"⏱️ {func.__name__} ใช้เวลา: {execution_time:.4f} วินาที")
        return result
    
    return wrapper

@performance_debug
def slow_function():
    """ฟังก์ชันที่ใช้เวลานาน"""
    time.sleep(0.1)  # จำลองการประมวลผลที่ใช้เวลา
    return sum(range(100000))

result = slow_function()

# 8. การสร้าง Debug Context Manager
print("\n=== Debug Context Manager ===")

class DebugContext:
    """Context manager สำหรับ debugging"""
    
    def __init__(self, name):
        self.name = name
        self.start_time = None
    
    def __enter__(self):
        self.start_time = time.time()
        print(f"🔧 เริ่ม debug context: {self.name}")
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        end_time = time.time()
        duration = end_time - self.start_time
        
        if exc_type:
            print(f"🚨 Error ใน {self.name}: {exc_val}")
            print(f"🚨 ใช้เวลา: {duration:.4f} วินาที")
        else:
            print(f"✅ สำเร็จ {self.name} ใช้เวลา: {duration:.4f} วินาที")
        
        return False  # ไม่ suppress exception

# ใช้งาน Debug Context Manager
with DebugContext("การคำนวณ"):
    result = sum(range(10000))
    print(f"ผลรวม: {result}")

try:
    with DebugContext("การดำเนินการที่ผิดพลาด"):
        raise ValueError("เกิดข้อผิดพลาดจงใจ")
except ValueError:
    print("จัดการ error แล้ว")

# 9. การ Debug Memory Usage
print("\n=== Debug Memory Usage ===")

import sys

def debug_memory_usage():
    """ตรวจสอบการใช้ memory"""
    
    # สร้างข้อมูลขนาดใหญ่
    big_list = list(range(100000))
    
    # ตรวจสอบขนาดของ object
    print(f"🧠 ขนาดของ big_list: {sys.getsizeof(big_list)} bytes")
    print(f"🧠 จำนวน elements: {len(big_list)}")
    
    # ตรวจสอบ reference count
    print(f"🧠 Reference count ของ big_list: {sys.getrefcount(big_list)}")
    
    # สร้าง reference เพิ่ม
    another_ref = big_list
    print(f"🧠 Reference count หลังสร้าง reference ใหม่: {sys.getrefcount(big_list)}")
    
    # ลบ reference
    del another_ref
    print(f"🧠 Reference count หลังลบ reference: {sys.getrefcount(big_list)}")

debug_memory_usage()

# 10. การสร้าง Debug Utility Class
print("\n=== Debug Utility Class ===")

class Debugger:
    """Utility class สำหรับ debugging"""
    
    def __init__(self, enabled=True):
        self.enabled = enabled
        self.call_count = {}
    
    def log(self, message, level="DEBUG"):
        """Log message ถ้า debugging เปิดอยู่"""
        if self.enabled:
            timestamp = datetime.now().strftime("%H:%M:%S.%f")[:-3]
            print(f"[{timestamp}] {level}: {message}")
    
    def trace_calls(self, func):
        """Decorator สำหรับติดตาม function calls"""
        def wrapper(*args, **kwargs):
            func_name = func.__name__
            
            # นับจำนวนครั้งที่เรียกใช้
            self.call_count[func_name] = self.call_count.get(func_name, 0) + 1
            
            self.log(f"เรียกใช้ {func_name} ครั้งที่ {self.call_count[func_name]}")
            self.log(f"Arguments: {args}, {kwargs}")
            
            try:
                result = func(*args, **kwargs)
                self.log(f"{func_name} ส่งคืน: {result}")
                return result
            except Exception as e:
                self.log(f"{func_name} เกิดข้อผิดพลาด: {e}", "ERROR")
                raise
        
        return wrapper
    
    def dump_variables(self, local_vars):
        """แสดงตัวแปรทั้งหมด"""
        self.log("=== ตัวแปรในปัจจุบัน ===")
        for name, value in local_vars.items():
            if not name.startswith('__'):
                self.log(f"{name}: {value} ({type(value).__name__})")
    
    def get_call_stats(self):
        """แสดงสถิติการเรียกใช้ function"""
        self.log("=== สถิติการเรียกใช้ Function ===")
        for func_name, count in self.call_count.items():
            self.log(f"{func_name}: {count} ครั้ง")

# ใช้งาน Debug Utility
debugger = Debugger(enabled=True)

@debugger.trace_calls
def fibonacci(n):
    """คำนวณ fibonacci number"""
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

# ทดสอบ
result = fibonacci(5)
debugger.log(f"Fibonacci(5) = {result}")

# แสดงสถิติ
debugger.get_call_stats()

# แสดงตัวแปร local
test_var = "Hello"
another_var = [1, 2, 3]
debugger.dump_variables(locals())

print("\n=== สรุปเทคนิคการ Debug ===")
print("""
🐛 เทคนิคการ Debug ใน Python:

1. Print Debugging
   - ใช้ print() เพื่อแสดงค่าตัวแปร
   - เพิ่ม emoji หรือ prefix เพื่อแยกแยะ

2. Logging Module
   - ใช้ logging แทน print สำหรับ production
   - ตั้งค่า level (DEBUG, INFO, WARNING, ERROR, CRITICAL)

3. Python Debugger (pdb)
   - ใช้ pdb.set_trace() เพื่อหยุดการทำงาน
   - ใช้คำสั่ง pdb เพื่อตรวจสอบโค้ด

4. Debug Decorators
   - สร้าง decorator เพื่อ debug function calls
   - วัดประสิทธิภาพและติดตาม arguments

5. Exception Debugging
   - ใช้ traceback module เพื่อดู stack trace
   - แสดงข้อมูลละเอียดของ exception

6. Performance Debugging
   - วัดเวลาการทำงานของ function
   - ตรวจสอบการใช้ memory

7. Context Managers
   - สร้าง context manager สำหรับ debugging
   - จัดการ resources และ error handling

8. Debug Utilities
   - สร้าง class หรือ function สำหรับ debugging
   - รวม debug tools ไว้ในที่เดียว

💡 Tips:
- ใช้ IDE debugger สำหรับ debugging ที่ซับซ้อน
- เขียน unit tests เพื่อตรวจสอบโค้ด
- ใช้ type hints เพื่อป้องกัน type errors
- ใช้ linting tools เช่น pylint, flake8
""")