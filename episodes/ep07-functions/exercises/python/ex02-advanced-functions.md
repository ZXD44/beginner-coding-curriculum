# แบบฝึกหัดที่ 2: ฟังก์ชันขั้นสูง

## โจทย์ที่ 1: ฟังก์ชันที่ส่งกลับหลายค่า

สร้างฟังก์ชันชื่อ `get_circle_info` ที่รับรัศมีของวงกลม และส่งกลับ tuple ที่มีข้อมูลรัศมี เส้นรอบวง และพื้นที่

**สูตร:**
- เส้นรอบวง = 2 × π × รัศมี
- พื้นที่ = π × รัศมี²

**ตัวอย่างการใช้งาน:**
```python
radius, circumference, area = get_circle_info(5)
print(f"รัศมี: {radius}, เส้นรอบวง: {circumference:.2f}, พื้นที่: {area:.2f}")
# รัศมี: 5, เส้นรอบวง: 31.42, พื้นที่: 78.54
```

**คำใบ้:**
- ใช้ `math.pi` สำหรับค่า π
- ส่งกลับ tuple หรือ dictionary

<details>
<summary>เฉลย</summary>

```python
import math

def get_circle_info(radius):
    """คำนวณข้อมูลวงกลม"""
    circumference = 2 * math.pi * radius
    area = math.pi * radius ** 2
    return radius, circumference, area

# หรือส่งกลับ dictionary
def get_circle_info(radius):
    """คำนวณข้อมูลวงกลม"""
    circumference = 2 * math.pi * radius
    area = math.pi * radius ** 2
    return {
        'radius': radius,
        'circumference': round(circumference, 2),
        'area': round(area, 2)
    }
```
</details>

---

## โจทย์ที่ 2: Higher-Order Function

สร้างฟังก์ชันชื่อ `process_list` ที่รับ list และฟังก์ชัน แล้วใช้ฟังก์ชันนั้นกับทุกตัวใน list

**ตัวอย่างการใช้งาน:**
```python
numbers = [1, 2, 3, 4, 5]
doubled = process_list(numbers, lambda x: x * 2)
print(doubled)  # [2, 4, 6, 8, 10]

squared = process_list(numbers, lambda x: x ** 2)
print(squared)  # [1, 4, 9, 16, 25]
```

**คำใบ้:**
- ใช้ list comprehension หรือ loop
- เรียกใช้ฟังก์ชันที่ส่งมาเป็น parameter

<details>
<summary>เฉลย</summary>

```python
def process_list(lst, func):
    """ประมวลผล list ด้วยฟังก์ชันที่กำหนด"""
    return [func(item) for item in lst]

# หรือใช้ loop
def process_list(lst, func):
    """ประมวลผล list ด้วยฟังก์ชันที่กำหนด"""
    result = []
    for item in lst:
        result.append(func(item))
    return result
```
</details>

---

## โจทย์ที่ 3: Closure

สร้างฟังก์ชันชื่อ `create_counter` ที่ส่งกลับฟังก์ชันที่สามารถนับเลขได้ โดยเริ่มจากค่าที่กำหนด

**ตัวอย่างการใช้งาน:**
```python
counter1 = create_counter(0)
counter2 = create_counter(10)

print(counter1())  # 1
print(counter1())  # 2
print(counter2())  # 11
print(counter1())  # 3
```

**คำใบ้:**
- ใช้ closure เพื่อเก็บค่า count
- ใช้ `nonlocal` keyword

<details>
<summary>เฉลย</summary>

```python
def create_counter(start=0):
    """สร้าง counter ที่เริ่มจากค่าที่กำหนด"""
    count = start
    
    def counter():
        nonlocal count
        count += 1
        return count
    
    return counter
```
</details>

---

## โจทย์ที่ 4: Decorator

สร้าง decorator ชื่อ `timer` ที่วัดเวลาการทำงานของฟังก์ชัน

**ตัวอย่างการใช้งาน:**
```python
@timer
def slow_function():
    import time
    time.sleep(1)
    return "เสร็จแล้ว"

result = slow_function()
# แสดงผล: ฟังก์ชัน slow_function ใช้เวลา 1.0012 วินาที
```

**คำใบ้:**
- ใช้ `time.time()` เพื่อวัดเวลา
- ใช้ `functools.wraps` เพื่อรักษา metadata

<details>
<summary>เฉลย</summary>

```python
import time
import functools

def timer(func):
    """Decorator สำหรับวัดเวลาการทำงาน"""
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start_time = time.time()
        result = func(*args, **kwargs)
        end_time = time.time()
        print(f"ฟังก์ชัน {func.__name__} ใช้เวลา {end_time - start_time:.4f} วินาที")
        return result
    return wrapper
```
</details>

---

## โจทย์ที่ 5: ฟังก์ชันตรวจสอบรหัสผ่าน

สร้างฟังก์ชันชื่อ `validate_password` ที่ตรวจสอบรหัสผ่านตามเงื่อนไข:
- ยาวอย่างน้อย 8 ตัวอักษร
- มีตัวอักษรใหญ่อย่างน้อย 1 ตัว
- มีตัวเลขอย่างน้อย 1 ตัว
- มีอักขระพิเศษอย่างน้อย 1 ตัว

**ตัวอย่างการใช้งาน:**
```python
result = validate_password("password")
print(result)
# {'valid': False, 'errors': ['ต้องมีตัวอักษรใหญ่', 'ต้องมีตัวเลข', 'ต้องมีอักขระพิเศษ']}

result = validate_password("Password123!")
print(result)
# {'valid': True, 'errors': []}
```

**คำใบ้:**
- ใช้ regular expressions หรือ built-in string methods
- ส่งกลับ dictionary

<details>
<summary>เฉลย</summary>

```python
import re

def validate_password(password):
    """ตรวจสอบความแข็งแกร่งของรหัสผ่าน"""
    errors = []
    
    if len(password) < 8:
        errors.append("ต้องมีอย่างน้อย 8 ตัวอักษร")
    
    if not re.search(r'[A-Z]', password):
        errors.append("ต้องมีตัวอักษรใหญ่")
    
    if not re.search(r'[0-9]', password):
        errors.append("ต้องมีตัวเลข")
    
    if not re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
        errors.append("ต้องมีอักขระพิเศษ")
    
    return {
        'valid': len(errors) == 0,
        'errors': errors
    }
```
</details>

---

## โจทย์ที่ 6: ฟังก์ชันคำนวณสถิติ

สร้างฟังก์ชันชื่อ `calculate_statistics` ที่รับ list ของตัวเลข และส่งกลับสถิติต่างๆ

**ตัวอย่างการใช้งาน:**
```python
numbers = [10, 20, 30, 40, 50]
stats = calculate_statistics(numbers)
print(stats)
# {
#     'count': 5,
#     'sum': 150,
#     'average': 30.0,
#     'median': 30.0,
#     'min': 10,
#     'max': 50
# }
```

**คำใบ้:**
- ใช้ built-in functions เช่น `min()`, `max()`, `sum()`
- คำนวณ median โดยเรียงลำดับก่อน

<details>
<summary>เฉลย</summary>

```python
def calculate_statistics(numbers):
    """คำนวณสถิติพื้นฐาน"""
    if not numbers:
        return {'error': 'รายการว่าง'}
    
    sorted_numbers = sorted(numbers)
    n = len(numbers)
    
    # คำนวณ median
    if n % 2 == 0:
        median = (sorted_numbers[n//2 - 1] + sorted_numbers[n//2]) / 2
    else:
        median = sorted_numbers[n//2]
    
    return {
        'count': n,
        'sum': sum(numbers),
        'average': sum(numbers) / n,
        'median': median,
        'min': min(numbers),
        'max': max(numbers)
    }
```
</details>

---

## โจทย์ที่ 7: Generator Function

สร้าง generator function ชื่อ `fibonacci` ที่สร้างลำดับฟีโบนัชชี

**ตัวอย่างการใช้งาน:**
```python
fib = fibonacci(10)
for num in fib:
    print(num, end=' ')
# 0 1 1 2 3 5 8 13 21 34
```

**คำใบ้:**
- ใช้ `yield` แทน `return`
- ฟีโบนัชชี: 0, 1, 1, 2, 3, 5, 8, 13, ...

<details>
<summary>เฉลย</summary>

```python
def fibonacci(n):
    """สร้างลำดับฟีโบนัชชี n ตัวแรก"""
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

# หรือแบบไม่จำกัด
def fibonacci_infinite():
    """สร้างลำดับฟีโบนัชชีไม่จำกัด"""
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b
```
</details>

---

## โจทย์ที่ 8: ฟังก์ชันที่ใช้ **kwargs

สร้างฟังก์ชันชื่อ `create_person` ที่รับข้อมูลบุคคลแบบ keyword arguments และส่งกลับ dictionary

**ตัวอย่างการใช้งาน:**
```python
person1 = create_person(name="สมชาย", age=25, city="กรุงเทพ")
person2 = create_person(name="สมหญิง", age=22, job="วิศวกร", hobby="อ่านหนังสือ")

print(person1)  # {'name': 'สมชาย', 'age': 25, 'city': 'กรุงเทพ'}
print(person2)  # {'name': 'สมหญิง', 'age': 22, 'job': 'วิศวกร', 'hobby': 'อ่านหนังสือ'}
```

**คำใบ้:**
- ใช้ `**kwargs` เพื่อรับ keyword arguments
- ส่งกลับ dictionary

<details>
<summary>เฉลย</summary>

```python
def create_person(**kwargs):
    """สร้างข้อมูลบุคคลจาก keyword arguments"""
    person = {}
    for key, value in kwargs.items():
        person[key] = value
    return person

# หรือแบบสั้น
def create_person(**kwargs):
    """สร้างข้อมูลบุคคลจาก keyword arguments"""
    return dict(kwargs)
```
</details>

---

## โจทย์ที่ 9: ฟังก์ชันแคช (Memoization)

สร้างฟังก์ชันชื่อ `memoize` ที่ทำให้ฟังก์ชันจำผลลัพธ์ที่เคยคำนวณแล้ว

**ตัวอย่างการใช้งาน:**
```python
def expensive_function(n):
    print(f"คำนวณ {n}...")
    return n ** 2

cached_function = memoize(expensive_function)
print(cached_function(5))  # คำนวณ 5... -> 25
print(cached_function(5))  # ใช้ค่าที่จำไว้ -> 25
```

**คำใบ้:**
- ใช้ dictionary เพื่อเก็บผลลัพธ์
- ตรวจสอบว่าเคยคำนวณแล้วหรือไม่

<details>
<summary>เฉลย</summary>

```python
def memoize(func):
    """สร้าง cached version ของฟังก์ชัน"""
    cache = {}
    
    def wrapper(*args, **kwargs):
        # สร้าง key จาก arguments
        key = str(args) + str(sorted(kwargs.items()))
        
        if key in cache:
            print("ใช้ค่าที่จำไว้")
            return cache[key]
        
        result = func(*args, **kwargs)
        cache[key] = result
        return result
    
    return wrapper

# หรือใช้ functools.lru_cache
from functools import lru_cache

@lru_cache(maxsize=128)
def fibonacci_cached(n):
    if n < 2:
        return n
    return fibonacci_cached(n-1) + fibonacci_cached(n-2)
```
</details>

---

## โจทย์ที่ 10: Context Manager

สร้างฟังก์ชันที่ทำงานเป็น context manager โดยใช้ `contextlib`

**ตัวอย่างการใช้งาน:**
```python
with timer_context():
    import time
    time.sleep(1)
    print("ทำงานเสร็จ")
# แสดงผล: เริ่มต้นจับเวลา
# ทำงานเสร็จ
# จบการจับเวลา: 1.0012 วินาที
```

**คำใบ้:**
- ใช้ `contextlib.contextmanager`
- ใช้ `yield` เพื่อแบ่งส่วน setup และ cleanup

<details>
<summary>เฉลย</summary>

```python
import time
from contextlib import contextmanager

@contextmanager
def timer_context():
    """Context manager สำหรับจับเวลา"""
    print("เริ่มต้นจับเวลา")
    start_time = time.time()
    
    try:
        yield
    finally:
        end_time = time.time()
        print(f"จบการจับเวลา: {end_time - start_time:.4f} วินาที")

# หรือสร้าง class-based context manager
class TimerContext:
    def __enter__(self):
        print("เริ่มต้นจับเวลา")
        self.start_time = time.time()
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        end_time = time.time()
        print(f"จบการจับเวลา: {end_time - self.start_time:.4f} วินาที")
```
</details>