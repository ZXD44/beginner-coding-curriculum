# Exercise 1: Basic Error Handling

## วัตถุประสงค์
ฝึกการใช้ try/except statements และการจัดการ exception พื้นฐานใน Python

## โจทย์

### 1. Safe Division Function
สร้างฟังก์ชัน `safe_divide(a, b)` ที่:
- รับพารามิเตอร์ 2 ตัว (a, b)
- ตรวจสอบว่า b ไม่เป็น 0
- ถ้า b เป็น 0 ให้ raise ValueError พร้อมข้อความ "Cannot divide by zero"
- ถ้าไม่มีปัญหาให้ return ผลการหาร

```python
def safe_divide(a, b):
    # เขียนโค้ดที่นี่
    pass

# ทดสอบ
try:
    print(safe_divide(10, 2))  # ควรได้ 5.0
    print(safe_divide(10, 0))  # ควรเกิด exception
except ValueError as e:
    print("Error:", e)
```

### 2. Safe Integer Conversion
สร้างฟังก์ชัน `safe_int_convert(value, default=0)` ที่:
- พยายามแปลง value เป็น int
- ถ้าแปลงสำเร็จให้ return ค่าที่แปลงแล้ว
- ถ้าแปลงไม่สำเร็จให้ return default value

```python
def safe_int_convert(value, default=0):
    # เขียนโค้ดที่นี่
    pass

# ทดสอบ
print(safe_int_convert("123"))      # ควรได้ 123
print(safe_int_convert("abc"))      # ควรได้ 0
print(safe_int_convert("xyz", -1))  # ควรได้ -1
```

### 3. File Reader with Error Handling
สร้างฟังก์ชัน `read_file_safely(filename)` ที่:
- พยายามอ่านไฟล์
- ถ้าไฟล์ไม่พบให้ return "File not found"
- ถ้าไม่มีสิทธิ์อ่านให้ return "Permission denied"
- ถ้าเกิด error อื่นๆ ให้ return "Unknown error occurred"
- ถ้าอ่านสำเร็จให้ return เนื้อหาไฟล์

```python
def read_file_safely(filename):
    # เขียนโค้ดที่นี่
    pass

# ทดสอบ
print(read_file_safely("existing_file.txt"))    # ถ้ามีไฟล์
print(read_file_safely("nonexistent_file.txt")) # ไฟล์ไม่มี
```

### 4. User Validation Class
สร้าง class `UserValidator` ที่มี method `validate(user_data)` ที่:
- ตรวจสอบว่า user_data เป็น dictionary
- ตรวจสอบว่ามี key 'name', 'email', 'age'
- ตรวจสอบว่า name ไม่ว่าง
- ตรวจสอบว่า email มี '@'
- ตรวจสอบว่า age เป็น int และมากกว่า 0
- ถ้าผ่านทุกเงื่อนไขให้ return True
- ถ้าไม่ผ่านให้ raise ValueError พร้อมข้อความที่เหมาะสม

```python
class UserValidator:
    def validate(self, user_data):
        # เขียนโค้ดที่นี่
        pass

# ทดสอบ
validator = UserValidator()

users = [
    {"name": "John", "email": "john@example.com", "age": 25},
    {"name": "", "email": "jane@example.com", "age": 30},
    {"name": "Bob", "email": "invalid-email", "age": 35},
    {"name": "Alice", "email": "alice@example.com", "age": -5}
]

for i, user in enumerate(users):
    try:
        validator.validate(user)
        print(f"User {i+1}: Valid")
    except ValueError as e:
        print(f"User {i+1}: {e}")
```

## คำใบ้
1. ใช้ `raise ValueError("message")` เพื่อสร้าง exception
2. ใช้ `try/except` เพื่อจับ exception
3. ใช้ `isinstance()` เพื่อตรวจสอบประเภทข้อมูล
4. ใช้ `in` operator เพื่อตรวจสอบ key ใน dictionary
5. ใช้ `FileNotFoundError` และ `PermissionError` สำหรับ file operations

## เฉลย

<details>
<summary>คลิกเพื่อดูเฉลย</summary>

```python
# 1. Safe Division Function
def safe_divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

# 2. Safe Integer Conversion
def safe_int_convert(value, default=0):
    try:
        return int(value)
    except (ValueError, TypeError):
        return default

# 3. File Reader with Error Handling
def read_file_safely(filename):
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            return file.read()
    except FileNotFoundError:
        return "File not found"
    except PermissionError:
        return "Permission denied"
    except Exception:
        return "Unknown error occurred"

# 4. User Validation Class
class UserValidator:
    def validate(self, user_data):
        if not isinstance(user_data, dict):
            raise ValueError("User data must be a dictionary")
        
        required_keys = ['name', 'email', 'age']
        for key in required_keys:
            if key not in user_data:
                raise ValueError(f"Missing required field: {key}")
        
        if not user_data['name'] or user_data['name'].strip() == '':
            raise ValueError("Name cannot be empty")
        
        if '@' not in user_data['email']:
            raise ValueError("Invalid email format")
        
        if not isinstance(user_data['age'], int) or user_data['age'] <= 0:
            raise ValueError("Age must be a positive integer")
        
        return True
```

</details>