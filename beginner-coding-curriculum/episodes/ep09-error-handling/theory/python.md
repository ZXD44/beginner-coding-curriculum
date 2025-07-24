# Python Error Handling and Debugging

## ประเภทของ Exceptions ใน Python

### 1. SyntaxError
ข้อผิดพลาดในการเขียน syntax

```python
# ผิด - ขาด colon
if True
    print("Hello")

# ถูก
if True:
    print("Hello")
```
### 2. NameError
ข้อผิดพลาดเมื่อเรียกใช้ตัวแปรที่ไม่มีอยู่

```python
# ผิด - ตัวแปร my_variable ไม่ได้ประกาศ
print(my_variable)

# ถูก
my_variable = "Hello"
print(my_variable)
```
### 3. TypeError
ข้อผิดพลาดเมื่อใช้ข้อมูลผิดประเภท

```python
# ผิด - ไม่สามารถบวก string กับ int
result = "Hello" + 5

# ถูก
result = "Hello" + str(5)
# หรือ
result = "Hello" + "5"
```
### 4. ValueError
ข้อผิดพลาดเมื่อค่าไม่เหมาะสม

```python
# ผิด - ไม่สามารถแปลง "abc" เป็น int
number = int("abc")

# ถูก
try:
    number = int("123")
except ValueError:
    print("ไม่สามารถแปลงเป็นตัวเลขได้")
```
## Try/Except Statements

### พื้นฐาน Try/Except

```python
try:
    # โค้ดที่อาจเกิด exception
    result = 10 / 0
    print(result)
except ZeroDivisionError:
    # จัดการ exception
    print("ไม่สามารถหารด้วยศูนย์ได้")
```
### Try/Except/Else/Finally

```python
try:
    # โค้ดที่อาจเกิด exception
    file = open("data.txt", "r")
    content = file.read()
except FileNotFoundError:
    # จัดการเมื่อไฟล์ไม่พบ
    print("ไม่พบไฟล์")
except IOError:
    # จัดการ I/O errors อื่นๆ
    print("เกิดข้อผิดพลาดในการอ่านไฟล์")
else:
    # รันเมื่อไม่มี exception
    print("อ่านไฟล์สำเร็จ")
    print(content)
finally:
    # รันเสมอ
    try:
        file.close()
        print("ปิดไฟล์แล้ว")
    except:
        pass
```
### การจับ Multiple Exceptions

```python
try:
    user_input = input("กรุณาใส่ตัวเลข: ")
    number = int(user_input)
    result = 100 / number
    print(f"ผลลัพธ์: {result}")
except (ValueError, TypeError):
    print("กรุณาใส่ตัวเลขที่ถูกต้อง")
except ZeroDivisionError:
    print("ไม่สามารถหารด้วยศูนย์ได้")
except Exception as e:
    print(f"เกิดข้อผิดพลาดที่ไม่คาดคิด: {e}")
```
## การ Raise Exception เอง

### การ Raise Exception พื้นฐาน

```python
def divide(a, b):
    if b == 0:
        raise ValueError("ไม่สามารถหารด้วยศูนย์ได้")
    return a / b

try:
    result = divide(10, 0)
    print(result)
except ValueError as e:
    print(f"Error: {e}")
```
### การสร้าง Custom Exception

```python
class CustomError(Exception):
    """Exception ที่สร้างขึ้นเอง"""
    def __init__(self, message):
        self.message = message
        super().__init__(self.message)

def validate_age(age):
    if age < 0:
        raise CustomError("อายุไม่สามารถเป็นค่าลบได้")
    if age > 150:
        raise CustomError("อายุไม่สามารถมากกว่า 150 ปี")
    return True

try:
    validate_age(-5)
except CustomError as e:
    print(f"Validation Error: {e}")
```
## เทคนิคการ Debug

### 1. Print Debugging

```python
def calculate_total(items):
    print(f"Input items: {items}")  # Debug: ดูข้อมูลที่เข้ามา
    
    total = 0
    for i, item in enumerate(items):
        print(f"Processing item {i}: {item}")  # Debug: ดูแต่ละ item
        total += item['price']
        print(f"Current total: {total}")  # Debug: ดู total ปัจจุบัน
    
    print(f"Final total: {total}")  # Debug: ดูผลลัพธ์สุดท้าย
    return total
```
### 2. Logging Module

```python
import logging

# ตั้งค่า logging
logging.basicConfig(
    level=logging.DEBUG,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

def process_data(data):
    logging.info("เริ่มประมวลผลข้อมูล")
    logging.debug(f"ข้อมูลที่ได้รับ: {data}")
    
    try:
        result = data * 2
        logging.info("ประมวลผลสำเร็จ")
        return result
    except Exception as e:
        logging.error(f"เกิดข้อผิดพลาด: {e}")
        raise
```
### 3. Python Debugger (pdb)

```python
import pdb

def complex_calculation(x, y):
    step1 = x * 2
    pdb.set_trace()  # หยุดที่นี่เพื่อตรวจสอบ
    
    step2 = step1 + y
    pdb.set_trace()  # หยุดที่นี่อีกครั้ง
    
    return step2 / 2

# การใช้งาน pdb commands:
# n (next) - ไปบรรทัดถัดไป
# s (step) - เข้าไปใน function
# c (continue) - รันต่อ
# p variable_name - แสดงค่าตัวแปร
# l (list) - แสดงโค้ดรอบๆ
# q (quit) - ออกจาก debugger
```
## ประเภทของ Built-in Exceptions

### 1. ValueError
```python
try:
    int("abc")  # ไม่สามารถแปลงได้
except ValueError as e:
    print(f"ValueError: {e}")
```
### 2. TypeError
```python
try:
    "hello" + 5  # ไม่สามารถบวก string กับ int
except TypeError as e:
    print(f"TypeError: {e}")
```
### 3. IndexError
```python
try:
    my_list = [1, 2, 3]
    print(my_list[10])  # index เกินขอบเขต
except IndexError as e:
    print(f"IndexError: {e}")
```
### 4. KeyError
```python
try:
    my_dict = {"name": "John"}
    print(my_dict["age"])  # key ไม่มีอยู่
except KeyError as e:
    print(f"KeyError: {e}")
```
### 5. FileNotFoundError
```python
try:
    with open("nonexistent.txt", "r") as file:
        content = file.read()
except FileNotFoundError as e:
    print(f"FileNotFoundError: {e}")
```
## การใช้ Assert Statements

```python
def calculate_average(numbers):
    assert len(numbers) > 0, "รายการตัวเลขไม่สามารถว่างได้"
    assert all(isinstance(n, (int, float)) for n in numbers), "ทุกตัวต้องเป็นตัวเลข"
    
    return sum(numbers) / len(numbers)

try:
    avg = calculate_average([])
except AssertionError as e:
    print(f"Assertion Error: {e}")
```
## Context Managers และ Exception Handling

### การใช้ with statement

```python
# ไม่ต้องกังวลเรื่องการปิดไฟล์
try:
    with open("data.txt", "r") as file:
        content = file.read()
        print(content)
except FileNotFoundError:
    print("ไม่พบไฟล์")
except IOError:
    print("เกิดข้อผิดพลาดในการอ่านไฟล์")
```
### การสร้าง Custom Context Manager

```python
class DatabaseConnection:
    def __enter__(self):
        print("เชื่อมต่อฐานข้อมูล")
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        print("ปิดการเชื่อมต่อฐานข้อมูล")
        if exc_type:
            print(f"เกิดข้อผิดพลาด: {exc_val}")
        return False  # ไม่ suppress exception

try:
    with DatabaseConnection() as db:
        # ทำงานกับฐานข้อมูล
        raise ValueError("เกิดข้อผิดพลาดในการประมวลผล")
except ValueError as e:
    print(f"จัดการ error: {e}")
```
## Best Practices

### 1. การจับ Exception ที่เฉพาะเจาะจง

```python
# ไม่ดี - จับทุก exception
try:
    risky_operation()
except:
    print("เกิดข้อผิดพลาด")

# ดี - จับ exception ที่เฉพาะเจาะจง
try:
    risky_operation()
except ValueError as e:
    print(f"ข้อมูลไม่ถูกต้อง: {e}")
except ConnectionError as e:
    print(f"ปัญหาการเชื่อมต่อ: {e}")
```
### 2. การ Log Exception อย่างมีประสิทธิภาพ

```python
import logging
import traceback

def log_exception(e, context=None):
    logging.error(f"Exception occurred: {e}")
    if context:
        logging.error(f"Context: {context}")
    logging.error(f"Traceback: {traceback.format_exc()}")

try:
    risky_operation()
except Exception as e:
    log_exception(e, {"user_id": 123, "operation": "data_processing"})
```
### 3. การใช้ Exception Chaining

```python
def process_file(filename):
    try:
        with open(filename, 'r') as file:
            data = file.read()
            return json.loads(data)
    except FileNotFoundError as e:
        raise ValueError(f"ไม่สามารถประมวลผลไฟล์ {filename}") from e
    except json.JSONDecodeError as e:
        raise ValueError(f"ไฟล์ {filename} ไม่ใช่ JSON ที่ถูกต้อง") from e
```
## ข้อผิดพลาดที่พบบ่อย

### 1. IndentationError
```python
# ปัญหา
if True:
print("Hello")  # ไม่มี indentation

# แก้ไข
if True:
    print("Hello")  # มี indentation ถูกต้อง
```
### 2. UnboundLocalError
```python
# ปัญหา
x = 10
def my_function():
    print(x)  # Error เพราะ x ถูกกำหนดใหม่ข้างล่าง
    x = 20

# แก้ไข
x = 10
def my_function():
    global x
    print(x)
    x = 20
```
### 3. AttributeError
```python
# ปัญหา
my_string = "Hello"
my_string.append("World")  # string ไม่มี method append

# แก้ไข
my_list = ["Hello"]
my_list.append("World")
```
## การใช้ IDE Debugger

### VS Code Debugging
1. ตั้ง breakpoint โดยคลิกที่หมายเลขบรรทัด
2. กด F5 เพื่อเริ่ม debug
3. ใช้ F10 (step over), F11 (step into), F5 (continue)

### PyCharm Debugging
1. คลิกขวาที่ไฟล์และเลือก "Debug"
2. ใช้ debug console เพื่อตรวจสอบตัวแปร
3. ดู call stack และ variables panel

## Error Handling Patterns

### 1. EAFP (Easier to Ask for Forgiveness than Permission)
```python
# Python style - ลองทำก่อน แล้วจัดการ exception
try:
    value = my_dict[key]
except KeyError:
    value = default_value
```
### 2. LBYL (Look Before You Leap)
```python
# ตรวจสอบก่อนทำ
if key in my_dict:
    value = my_dict[key]
else:
    value = default_value
```
### 3. Graceful Degradation
```python
def get_user_data(user_id):
    try:
        # ลองดึงข้อมูลจาก API
        return fetch_from_api(user_id)
    except ConnectionError:
        # ถ้าไม่ได้ ใช้ cache
        try:
            return get_from_cache(user_id)
        except CacheError:
            # ถ้าไม่ได้ ใช้ข้อมูลเริ่มต้น
            return get_default_user_data()
```
## สรุป

การจัดการ exception และการ debug ใน Python:

1. **ใช้ try/except** เพื่อจัดการ exception ที่คาดการณ์ได้
2. **จับ exception ที่เฉพาะเจาะจง** แทนการใช้ except ทั่วไป
3. **ใช้ logging** แทน print เพื่อ debug
4. **ใช้ debugger tools** เพื่อตรวจสอบโค้ดอย่างละเอียด
5. **เขียนโค้ดแบบ EAFP** ตาม Python philosophy
6. **สร้าง custom exceptions** เมื่อจำเป็น