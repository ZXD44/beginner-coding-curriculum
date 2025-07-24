# แบบฝึกหัดที่ 5: Identity Operators (is, is not)

## โจทย์
สร้างโปรแกรมที่แสดงความแตกต่างระหว่าง `==` กับ `is` และการใช้งาน identity operators

## ความต้องการ
1. สร้างตัวอย่างการใช้ `is` และ `is not` กับ:
   - None
   - Boolean values
   - Lists และ objects
   - String interning
2. เปรียบเทียบผลลัพธ์ของ `==` และ `is`
3. แสดงการใช้งานจริงในการตรวจสอบ None

## ตัวอย่างผลลัพธ์
```
=== การเปรียบเทียบ == กับ is ===
a = [1, 2, 3]
b = [1, 2, 3]
c = a

a == b: True (ค่าเท่ากัน)
a is b: False (ไม่ใช่วัตถุเดียวกัน)
a is c: True (เป็นวัตถุเดียวกัน)

=== การใช้งานกับ None ===
value is None: True
value is not None: False

=== Boolean Identity ===
True is True: True
False is False: True
```

## เฉลย
```python
# แบบฝึกหัดที่ 5: Identity Operators (is, is not)

print("=== การเปรียบเทียบ == กับ is ===")

# สร้าง lists
a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(f"a = {a}")
print(f"b = {b}")
print(f"c = a")
print()

print(f"a == b: {a == b} (ค่าเท่ากัน)")
print(f"a is b: {a is b} (ไม่ใช่วัตถุเดียวกัน)")
print(f"a is c: {a is c} (เป็นวัตถุเดียวกัน)")
print()

# แสดง id ของ objects
print(f"id(a): {id(a)}")
print(f"id(b): {id(b)}")
print(f"id(c): {id(c)}")

print("\n=== การใช้งานกับ None ===")

def get_user_data(user_id):
    """จำลองการดึงข้อมูลผู้ใช้"""
    if user_id == 1:
        return {"name": "สมชาย", "age": 25}
    else:
        return None

# ทดสอบการตรวจสอบ None
user1 = get_user_data(1)
user2 = get_user_data(999)

print(f"user1: {user1}")
print(f"user2: {user2}")
print()

print(f"user1 is None: {user1 is None}")
print(f"user1 is not None: {user1 is not None}")
print(f"user2 is None: {user2 is None}")
print(f"user2 is not None: {user2 is not None}")

# การใช้งานจริงกับ None
if user1 is not None:
    print(f"พบข้อมูลผู้ใช้: {user1['name']}")
else:
    print("ไม่พบข้อมูลผู้ใช้")

if user2 is None:
    print("ไม่พบข้อมูลผู้ใช้ ID 999")

print("\n=== Boolean Identity ===")

# Boolean values
true_val1 = True
true_val2 = True
false_val1 = False
false_val2 = False

print(f"True is True: {True is True}")
print(f"False is False: {False is False}")
print(f"true_val1 is true_val2: {true_val1 is true_val2}")
print(f"false_val1 is false_val2: {false_val1 is false_val2}")

print("\n=== String Interning ===")

# String interning - Python เก็บ string สั้นๆ ไว้ใน memory เดียวกัน
str1 = "hello"
str2 = "hello"
str3 = "hello world"
str4 = "hello world"

print(f'str1 = "hello"')
print(f'str2 = "hello"')
print(f"str1 is str2: {str1 is str2} (string interning)")
print()

print(f'str3 = "hello world"')
print(f'str4 = "hello world"')
print(f"str3 is str4: {str3 is str4}")

# String ที่สร้างแบบ dynamic
dynamic_str1 = "hello" + " world"
dynamic_str2 = "hello" + " world"
print(f"dynamic_str1 is dynamic_str2: {dynamic_str1 is dynamic_str2}")
print(f"dynamic_str1 == dynamic_str2: {dynamic_str1 == dynamic_str2}")

print("\n=== การใช้งานกับ List และ Dictionary ===")

# Lists
list1 = [1, 2, 3]
list2 = list1.copy()  # สร้าง copy ใหม่
list3 = list1         # reference เดียวกัน

print("list1 = [1, 2, 3]")
print("list2 = list1.copy()")
print("list3 = list1")
print()

print(f"list1 == list2: {list1 == list2}")
print(f"list1 is list2: {list1 is list2}")
print(f"list1 is list3: {list1 is list3}")

# แก้ไข list1 และดูผลกระทบ
list1.append(4)
print(f"\nหลัง list1.append(4):")
print(f"list1: {list1}")
print(f"list2: {list2}")
print(f"list3: {list3}")

# Dictionaries
dict1 = {"name": "สมชาย"}
dict2 = {"name": "สมชาย"}
dict3 = dict1

print(f"\n=== Dictionary Identity ===")
print(f"dict1 == dict2: {dict1 == dict2}")
print(f"dict1 is dict2: {dict1 is dict2}")
print(f"dict1 is dict3: {dict1 is dict3}")

print("\n=== การใช้งานจริงในฟังก์ชัน ===")

def process_data(data=None):
    """ประมวลผลข้อมูล โดยตรวจสอบ None อย่างถูกต้อง"""
    if data is None:
        print("ไม่มีข้อมูลให้ประมวลผล")
        return []
    
    if not isinstance(data, list):
        print("ข้อมูลต้องเป็น list")
        return []
    
    # ประมวลผลข้อมูล
    result = [x * 2 for x in data if isinstance(x, (int, float))]
    return result

# ทดสอบฟังก์ชัน
print("ทดสอบ process_data:")
print(f"process_data(): {process_data()}")
print(f"process_data(None): {process_data(None)}")
print(f"process_data([1, 2, 3]): {process_data([1, 2, 3])}")
print(f"process_data('not a list'): {process_data('not a list')}")

print("\n=== การใช้ is กับ Class Instances ===")

class Person:
    def __init__(self, name):
        self.name = name
    
    def __eq__(self, other):
        if isinstance(other, Person):
            return self.name == other.name
        return False

# สร้าง instances
person1 = Person("สมชาย")
person2 = Person("สมชาย")
person3 = person1

print("person1 = Person('สมชาย')")
print("person2 = Person('สมชาย')")
print("person3 = person1")
print()

print(f"person1 == person2: {person1 == person2} (เปรียบเทียบ name)")
print(f"person1 is person2: {person1 is person2} (ไม่ใช่ instance เดียวกัน)")
print(f"person1 is person3: {person1 is person3} (เป็น instance เดียวกัน)")

# แสดง memory address
print(f"\nMemory addresses:")
print(f"person1: {hex(id(person1))}")
print(f"person2: {hex(id(person2))}")
print(f"person3: {hex(id(person3))}")
```

## คำใบ้
- ใช้ `is` เพื่อตรวจสอบว่าเป็น object เดียวกันหรือไม่
- ใช้ `==` เพื่อตรวจสอบว่าค่าเท่ากันหรือไม่
- ใช้ `is None` แทน `== None` เสมอ
- Python มี string interning สำหรับ string สั้นๆ
- ระวังการใช้ `is` กับตัวเลขและ string ที่ไม่แน่ใจ