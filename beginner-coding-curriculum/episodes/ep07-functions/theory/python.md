# Python Functions - ฟังก์ชันใน Python

## ฟังก์ชันคืออะไร?

ฟังก์ชัน (Function) คือกลุ่มของโค้ดที่ทำงานเฉพาะอย่างหนึ่ง เราสามารถเรียกใช้ฟังก์ชันได้หลายครั้งโดยไม่ต้องเขียนโค้ดซ้ำ

**ประโยชน์ของฟังก์ชัน:**
- ลดการเขียนโค้ดซ้ำ (DRY - Don't Repeat Yourself)
- ทำให้โค้ดเป็นระเบียบและอ่านง่าย
- ง่ายต่อการแก้ไขและดูแล
- สามารถทดสอบได้ง่าย

## การสร้างฟังก์ชัน

### ไวยากรณ์พื้นฐาน

```python
def function_name():
    """Docstring (คำอธิบายฟังก์ชัน)"""
    # โค้ดที่ต้องการทำงาน
    pass
```
### ตัวอย่างฟังก์ชันง่ายๆ

```python
def say_hello():
    """ฟังก์ชันสำหรับทักทาย"""
    print("สวัสดี!")

# เรียกใช้ฟังก์ชัน
say_hello()  # แสดงผล: สวัสดี!
```
### ฟังก์ชันที่มีหลายบรรทัด

```python
def introduce_myself():
    """ฟังก์ชันแนะนำตัว"""
    print("สวัสดีครับ!")
    print("ผมชื่อ Python")
    print("ยินดีที่ได้รู้จัก")

introduce_myself()
# แสดงผล:
# สวัสดีครับ!
# ผมชื่อ Python  
# ยินดีที่ได้รู้จัก
```
## Parameters และ Arguments

### Parameters คืออะไร?
Parameters คือตัวแปรที่เราประกาศในฟังก์ชันเพื่อรับค่าจากภายนอก

### Arguments คืออะไร?
Arguments คือค่าจริงที่เราส่งเข้าไปในฟังก์ชันตอนเรียกใช้

```python
# name เป็น parameter
def say_hello_to(name):
    """ทักทายคนที่ระบุชื่อ"""
    print(f"สวัสดี {name}!")

# "สมชาย" เป็น argument
say_hello_to("สมชาย")  # แสดงผล: สวัสดี สมชาย!
```
### หลาย Parameters

```python
def introduce(name, age, city):
    """แนะนำตัวแบบละเอียด"""
    print(f"ฉันชื่อ {name}")
    print(f"อายุ {age} ปี")
    print(f"อยู่ที่ {city}")

introduce("สมหญิง", 25, "กรุงเทพ")
# แสดงผล:
# ฉันชื่อ สมหญิง
# อายุ 25 ปี
# อยู่ที่ กรุงเทพ
```
### Default Parameters

```python
def greet_with_time(name, time="วันนี้"):
    """ทักทายพร้อมระบุเวลา"""
    print(f"สวัสดี {name} {time}!")

greet_with_time("สมศักดิ์")  # แสดงผล: สวัสดี สมศักดิ์ วันนี้!
greet_with_time("สมศักดิ์", "เช้านี้")  # แสดงผล: สวัสดี สมศักดิ์ เช้านี้!
```
### Keyword Arguments

```python
def create_profile(name, age, city, job="นักเรียน"):
    """สร้างโปรไฟล์ผู้ใช้"""
    print(f"ชื่อ: {name}")
    print(f"อายุ: {age}")
    print(f"เมือง: {city}")
    print(f"อาชีพ: {job}")

# เรียกใช้แบบปกติ
create_profile("สมชาย", 20, "เชียงใหม่")

# เรียกใช้แบบระบุชื่อ parameter
create_profile(name="สมหญิง", city="ภูเก็ต", age=22, job="นักศึกษา")

# ผสมกัน
create_profile("สมศักดิ์", age=25, city="กรุงเทพ")
```
## Return Values

ฟังก์ชันสามารถส่งค่ากลับมาได้โดยใช้คำสั่ง `return`

```python
def add(a, b):
    """บวกเลขสองตัว"""
    return a + b

result = add(5, 3)
print(result)  # แสดงผล: 8

# ใช้ได้เลย
print(add(10, 20))  # แสดงผล: 30
```
### ฟังก์ชันที่ไม่มี return

```python
def print_message(message):
    """แสดงข้อความ"""
    print(message)
    # ไม่มี return จะส่งกลับ None

result = print_message("Hello")
print(result)  # แสดงผล: None
```
### Return หลายค่า

```python
def get_name_and_age():
    """ส่งกลับชื่อและอายุ"""
    return "สมชาย", 30

# รับค่าแยก
name, age = get_name_and_age()
print(name, age)  # แสดงผล: สมชาย 30

# รับเป็น tuple
person_info = get_name_and_age()
print(person_info)  # แสดงผล: ('สมชาย', 30)
```
### Return Dictionary

```python
def get_person_info():
    """ส่งกลับข้อมูลบุคคล"""
    return {
        "name": "สมหญิง",
        "age": 25,
        "city": "เชียงใหม่"
    }

person = get_person_info()
print(person["name"])  # แสดงผล: สมหญิง
```
## Scope (ขอบเขตของตัวแปร)

### Local Scope

```python
def my_function():
    local_var = "ฉันอยู่ในฟังก์ชัน"
    print(local_var)  # ใช้ได้

my_function()
# print(local_var)  # Error! ไม่สามารถเข้าถึงได้
```
### Global Scope

```python
global_var = "ฉันเป็น global"

def show_global():
    print(global_var)  # เข้าถึงได้

show_global()  # แสดงผล: ฉันเป็น global
print(global_var)  # แสดงผล: ฉันเป็น global
```
### Global Keyword

```python
counter = 0  # global variable

def increment():
    global counter  # บอกว่าจะใช้ global variable
    counter += 1

print(counter)  # แสดงผล: 0
increment()
print(counter)  # แสดงผล: 1
```
### Nonlocal Keyword

```python
def outer_function():
    x = 10
    
    def inner_function():
        nonlocal x  # อ้างถึงตัวแปรใน outer function
        x += 1
        print(f"Inner: {x}")
    
    inner_function()
    print(f"Outer: {x}")

outer_function()
# แสดงผล:
# Inner: 11
# Outer: 11
```
## Built-in Functions ที่ใช้บ่อย

### String Functions

```python
text = "Hello World"

print(len(text))  # 11
print(text.upper())  # HELLO WORLD
print(text.lower())  # hello world
print(text[0:5])  # Hello
print("World" in text)  # True
```
### List Functions

```python
numbers = [1, 2, 3, 4, 5]

print(len(numbers))  # 5
print(max(numbers))  # 5
print(min(numbers))  # 1
print(sum(numbers))  # 15

# List methods
numbers.append(6)  # เพิ่มท้าย
print(numbers)  # [1, 2, 3, 4, 5, 6]
```
### Type Conversion Functions

```python
# แปลงประเภทข้อมูล
print(int("123"))    # 123
print(float("3.14")) # 3.14
print(str(456))      # "456"
print(list("hello")) # ['h', 'e', 'l', 'l', 'o']
```
### Math Functions

```python
import math

print(abs(-5))        # 5
print(round(4.7))     # 5
print(pow(2, 3))      # 8
print(math.sqrt(16))  # 4.0
print(math.ceil(4.1)) # 5
print(math.floor(4.9)) # 4
```
## Lambda Functions

Lambda คือฟังก์ชันแบบสั้นที่เขียนในบรรทัดเดียว

```python
# ฟังก์ชันปกติ
def square(x):
    return x ** 2

# Lambda function
square_lambda = lambda x: x ** 2

print(square(5))        # 25
print(square_lambda(5)) # 25

# ใช้กับ built-in functions
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x ** 2, numbers))
print(squared)  # [1, 4, 9, 16, 25]

evens = list(filter(lambda x: x % 2 == 0, numbers))
print(evens)  # [2, 4]
```
## Higher-Order Functions

ฟังก์ชันที่รับฟังก์ชันอื่นเป็น parameter หรือส่งฟังก์ชันกลับมา

```python
def apply_operation(numbers, operation):
    """ใช้ operation กับทุกตัวใน list"""
    result = []
    for num in numbers:
        result.append(operation(num))
    return result

def double(x):
    return x * 2

def square(x):
    return x ** 2

numbers = [1, 2, 3, 4]
doubled = apply_operation(numbers, double)
squared = apply_operation(numbers, square)

print(doubled)  # [2, 4, 6, 8]
print(squared)  # [1, 4, 9, 16]
```
## Decorators (พื้นฐาน)

Decorator คือฟังก์ชันที่ใช้ตกแต่งฟังก์ชันอื่น

```python
def my_decorator(func):
    """Decorator ที่เพิ่มการทำงานให้ฟังก์ชัน"""
    def wrapper():
        print("ก่อนเรียกฟังก์ชัน")
        func()
        print("หลังเรียกฟังก์ชัน")
    return wrapper

@my_decorator
def say_hello():
    print("สวัสดี!")

say_hello()
# แสดงผล:
# ก่อนเรียกฟังก์ชัน
# สวัสดี!
# หลังเรียกฟังก์ชัน
```
## *args และ **kwargs

### *args - รับ arguments จำนวนไม่จำกัด

```python
def sum_all(*args):
    """บวกเลขทั้งหมดที่ส่งมา"""
    total = 0
    for num in args:
        total += num
    return total

print(sum_all(1, 2, 3))        # 6
print(sum_all(1, 2, 3, 4, 5))  # 15
```
### **kwargs - รับ keyword arguments จำนวนไม่จำกัด

```python
def create_person(**kwargs):
    """สร้างข้อมูลบุคคล"""
    person = {}
    for key, value in kwargs.items():
        person[key] = value
    return person

person1 = create_person(name="สมชาย", age=25)
person2 = create_person(name="สมหญิง", age=22, city="กรุงเทพ", job="วิศวกร")

print(person1)  # {'name': 'สมชาย', 'age': 25}
print(person2)  # {'name': 'สมหญิง', 'age': 22, 'city': 'กรุงเทพ', 'job': 'วิศวกร'}
```
## Best Practices

### 1. ตั้งชื่อฟังก์ชันให้ชัดเจน

```python
# ไม่ดี
def calc(x, y):
    return x + y

# ดี
def calculate_sum(first_number, second_number):
    return first_number + second_number
```
### 2. เขียน Docstring

```python
def calculate_area(width, height):
    """
    คำนวณพื้นที่สี่เหลี่ยมผืนผ้า
    
    Args:
        width (float): ความกว้าง
        height (float): ความสูง
    
    Returns:
        float: พื้นที่
    """
    return width * height
```
### 3. ฟังก์ชันควรทำงานเดียว

```python
# ไม่ดี - ทำหลายอย่าง
def process_user_and_send_email(user):
    # validate user
    # save to database  
    # send email
    # log activity
    pass

# ดี - แยกเป็นฟังก์ชันย่อย
def validate_user(user):
    """ตรวจสอบข้อมูลผู้ใช้"""
    pass

def save_user(user):
    """บันทึกข้อมูลผู้ใช้"""
    pass

def send_welcome_email(user):
    """ส่งอีเมลต้อนรับ"""
    pass
```
### 4. ใช้ Type Hints (Python 3.5+)

```python
def add_numbers(a: int, b: int) -> int:
    """บวกเลขสองตัว"""
    return a + b

def greet_person(name: str, age: int) -> str:
    """สร้างข้อความทักทาย"""
    return f"สวัสดี {name} อายุ {age} ปี"
```
## สรุป

ฟังก์ชันใน Python เป็นเครื่องมือสำคัญที่ช่วยให้เราเขียนโค้ดที่:
- **นำกลับมาใช้ได้** (Reusable)
- **เป็นระเบียบ** (Organized)  
- **ง่ายต่อการดูแล** (Maintainable)
- **ทดสอบได้** (Testable)

การเข้าใจฟังก์ชันจะช่วยให้คุณเขียนโปรแกรม Python ได้ดีขึ้นมาก!