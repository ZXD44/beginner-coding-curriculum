# ตัวอย่างที่ 2: ฟังก์ชันขั้นสูง
# Advanced Functions in Python

print("=== Scope (ขอบเขตตัวแปร) ===")

# 1. Global vs Local Scope
global_message = "ฉันเป็น global variable"

def test_scope():
    local_message = "ฉันเป็น local variable"
    
    print(global_message)  # เข้าถึงได้
    print(local_message)   # เข้าถึงได้

test_scope()
print(global_message)  # เข้าถึงได้
# print(local_message)  # Error! ไม่สามารถเข้าถึงได้

# 2. Global keyword
counter = 0

def increment():
    global counter
    counter += 1
    print(f"Counter: {counter}")

print(f"เริ่มต้น: {counter}")
increment()
increment()
print(f"สุดท้าย: {counter}")

print("\n=== *args และ **kwargs ===")

# 3. *args - รับ arguments จำนวนไม่จำกัด
def sum_all(*args):
    """บวกเลขทั้งหมดที่ส่งมา"""
    total = 0
    for num in args:
        total += num
    return total

print(f"sum_all(1, 2, 3) = {sum_all(1, 2, 3)}")
print(f"sum_all(1, 2, 3, 4, 5) = {sum_all(1, 2, 3, 4, 5)}")

# 4. **kwargs - รับ keyword arguments จำนวนไม่จำกัด
def create_person(**kwargs):
    """สร้างข้อมูลบุคคล"""
    person = {}
    for key, value in kwargs.items():
        person[key] = value
    return person

person1 = create_person(name="สมชาย", age=25)
person2 = create_person(name="สมหญิง", age=22, city="กรุงเทพ", job="วิศวกร")

print(f"\nบุคคลที่ 1: {person1}")
print(f"บุคคลที่ 2: {person2}")

# 5. ผสม args และ kwargs
def flexible_function(required_arg, *args, **kwargs):
    """ฟังก์ชันที่รับ argument หลายแบบ"""
    print(f"Required: {required_arg}")
    print(f"Args: {args}")
    print(f"Kwargs: {kwargs}")

print("\nเรียกใช้ flexible_function:")
flexible_function("ต้องมี", 1, 2, 3, name="สมชาย", age=25)

print("\n=== Lambda Functions ===")

# 6. Lambda functions
square = lambda x: x ** 2
add = lambda x, y: x + y

print(f"square(5) = {square(5)}")
print(f"add(3, 4) = {add(3, 4)}")

# 7. ใช้ lambda กับ built-in functions
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# map - แปลงทุกตัว
squared = list(map(lambda x: x ** 2, numbers))
print(f"\nตัวเลขเดิม: {numbers}")
print(f"ยกกำลัง 2: {squared}")

# filter - กรองเฉพาะที่ต้องการ
evens = list(filter(lambda x: x % 2 == 0, numbers))
print(f"เลขคู่: {evens}")

# sorted - เรียงลำดับ
words = ["กล้วย", "แอปเปิ้ล", "ส้ม", "มะม่วง"]
sorted_by_length = sorted(words, key=lambda x: len(x))
print(f"เรียงตามความยาว: {sorted_by_length}")

print("\n=== Higher-Order Functions ===")

# 8. ฟังก์ชันที่รับฟังก์ชันอื่นเป็น parameter
def apply_operation(numbers, operation):
    """ใช้ operation กับทุกตัวใน list"""
    result = []
    for num in numbers:
        result.append(operation(num))
    return result

def double(x):
    return x * 2

def cube(x):
    return x ** 3

numbers = [1, 2, 3, 4]
doubled = apply_operation(numbers, double)
cubed = apply_operation(numbers, cube)

print(f"ตัวเลขเดิม: {numbers}")
print(f"คูณ 2: {doubled}")
print(f"ยกกำลัง 3: {cubed}")

# 9. ฟังก์ชันที่ส่งฟังก์ชันกลับมา
def create_multiplier(factor):
    """สร้างฟังก์ชันคูณด้วยตัวเลขที่กำหนด"""
    def multiplier(x):
        return x * factor
    return multiplier

multiply_by_3 = create_multiplier(3)
multiply_by_5 = create_multiplier(5)

print(f"\nmultiply_by_3(4) = {multiply_by_3(4)}")
print(f"multiply_by_5(6) = {multiply_by_5(6)}")

print("\n=== Decorators (พื้นฐาน) ===")

# 10. Decorator ง่ายๆ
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

# 11. Decorator ที่รับ arguments
def timer_decorator(func):
    """Decorator ที่วัดเวลาการทำงาน"""
    import time
    
    def wrapper(*args, **kwargs):
        start_time = time.time()
        result = func(*args, **kwargs)
        end_time = time.time()
        print(f"ฟังก์ชัน {func.__name__} ใช้เวลา {end_time - start_time:.4f} วินาที")
        return result
    return wrapper

@timer_decorator
def slow_function():
    """ฟังก์ชันที่ทำงานช้า"""
    import time
    time.sleep(1)
    return "เสร็จแล้ว"

print(f"\nผลลัพธ์: {slow_function()}")

print("\n=== Closure ===")

# 12. Closure example
def create_counter(start=0):
    """สร้าง counter ที่เริ่มจากค่าที่กำหนด"""
    count = start
    
    def counter():
        nonlocal count
        count += 1
        return count
    
    return counter

counter1 = create_counter()
counter2 = create_counter(10)

print(f"Counter 1: {counter1()}")  # 1
print(f"Counter 1: {counter1()}")  # 2
print(f"Counter 2: {counter2()}")  # 11
print(f"Counter 1: {counter1()}")  # 3

print("\n=== Generator Functions ===")

# 13. Generator function
def count_up_to(max_count):
    """Generator ที่นับจาก 1 ถึง max_count"""
    count = 1
    while count <= max_count:
        yield count
        count += 1

print("Generator:")
for num in count_up_to(5):
    print(f"  {num}")

# 14. Generator expression
squares = (x**2 for x in range(1, 6))
print(f"\nSquares generator: {list(squares)}")

print("\n=== Type Hints (Python 3.5+) ===")

# 15. Type hints
def add_numbers(a: int, b: int) -> int:
    """บวกเลขสองตัว"""
    return a + b

def greet_person(name: str, age: int) -> str:
    """สร้างข้อความทักทาย"""
    return f"สวัสดี {name} อายุ {age} ปี"

print(f"add_numbers(5, 3) = {add_numbers(5, 3)}")
print(f"greet_person('สมชาย', 25) = {greet_person('สมชาย', 25)}")