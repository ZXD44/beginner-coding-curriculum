# Python File Operations and I/O

## บทนำ (Introduction)

Python มีความสามารถในการทำงานกับไฟล์ที่ยอดเยี่ยม ด้วย built-in functions และ modules ที่ใช้งานง่าย Python เป็นหนึ่งในภาษาที่เหมาะสำหรับการจัดการไฟล์และข้อมูลมากที่สุด

## การอ่านไฟล์ (Reading Files)

### 1. การอ่านไฟล์พื้นฐาน

```python
# วิธีที่ 1: อ่านไฟล์ทั้งหมด
try:
    with open('example.txt', 'r', encoding='utf-8') as file:
        content = file.read()
        print("เนื้อหาไฟล์:")
        print(content)
except FileNotFoundError:
    print("ไฟล์ไม่พบ")
except Exception as e:
    print(f"เกิดข้อผิดพลาด: {e}")
```
### 2. การอ่านไฟล์ทีละบรรทัด

```python
# วิธีที่ 1: ใช้ readlines()
try:
    with open('example.txt', 'r', encoding='utf-8') as file:
        lines = file.readlines()
        for i, line in enumerate(lines, 1):
            print(f"บรรทัดที่ {i}: {line.strip()}")
except FileNotFoundError:
    print("ไฟล์ไม่พบ")

# วิธีที่ 2: ใช้ for loop (แนะนำสำหรับไฟล์ขนาดใหญ่)
try:
    with open('example.txt', 'r', encoding='utf-8') as file:
        for line_number, line in enumerate(file, 1):
            print(f"บรรทัดที่ {line_number}: {line.strip()}")
except FileNotFoundError:
    print("ไฟล์ไม่พบ")
```
### 3. การอ่านไฟล์ทีละบรรทัดแบบ Generator

```python
def read_large_file(filename):
    """อ่านไฟล์ขนาดใหญ่อย่างมีประสิทธิภาพ"""
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            for line in file:
                yield line.strip()
    except FileNotFoundError:
        print(f"ไฟล์ {filename} ไม่พบ")
        return

# ตัวอย่างการใช้งาน
for line in read_large_file('large_file.txt'):
    print(line)
    # ประมวลผลทีละบรรทัด
```
## การเขียนไฟล์ (Writing Files)

### 1. การเขียนไฟล์ใหม่

```python
# เขียนไฟล์ใหม่ (จะเขียนทับไฟล์เดิม)
try:
    with open('output.txt', 'w', encoding='utf-8') as file:
        file.write("สวัสดีครับ!\n")
        file.write("นี่คือบรรทัดที่ 2\n")
        file.write("และนี่คือบรรทัดสุดท้าย")
    print("เขียนไฟล์สำเร็จ!")
except Exception as e:
    print(f"เกิดข้อผิดพลาด: {e}")
```
### 2. การเพิ่มข้อมูลในไฟล์เดิม

```python
# เพิ่มข้อมูลต่อท้ายไฟล์เดิม
try:
    with open('output.txt', 'a', encoding='utf-8') as file:
        file.write("\nบรรทัดใหม่ที่เพิ่มเข้าไป")
        file.write("\nอีกบรรทัดหนึ่ง")
    print("เพิ่มข้อมูลสำเร็จ!")
except Exception as e:
    print(f"เกิดข้อผิดพลาด: {e}")
```
### 3. การเขียนหลายบรรทัดพร้อมกัน

```python
lines = [
    "บรรทัดที่ 1",
    "บรรทัดที่ 2", 
    "บรรทัดที่ 3"
]

try:
    with open('multiple_lines.txt', 'w', encoding='utf-8') as file:
        # วิธีที่ 1: ใช้ writelines()
        file.writelines([line + '\n' for line in lines])
        
        # วิธีที่ 2: ใช้ join()
        # file.write('\n'.join(lines))
    print("เขียนหลายบรรทัดสำเร็จ!")
except Exception as e:
    print(f"เกิดข้อผิดพลาด: {e}")
```
## การทำงานกับ JSON Files

### การอ่าน JSON File

```python
import json

def read_json_file(filename):
    """อ่านไฟล์ JSON และคืนค่าเป็น dictionary"""
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            data = json.load(file)
            return data
    except FileNotFoundError:
        print(f"ไฟล์ {filename} ไม่พบ")
        return {}
    except json.JSONDecodeError as e:
        print(f"ไฟล์ JSON ผิดรูปแบบ: {e}")
        return {}
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return {}

# ตัวอย่างการใช้งาน
user_data = read_json_file('user_data.json')
print("ข้อมูลผู้ใช้:", user_data)
```
### การเขียน JSON File

```python
import json

def write_json_file(filename, data):
    """เขียนข้อมูลลงไฟล์ JSON"""
    try:
        with open(filename, 'w', encoding='utf-8') as file:
            json.dump(data, file, ensure_ascii=False, indent=2)
        print(f"บันทึกไฟล์ {filename} สำเร็จ!")
        return True
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return False

# ตัวอย่างข้อมูล
user_data = {
    "name": "สมชาย",
    "age": 25,
    "hobbies": ["อ่านหนังสือ", "เขียนโค้ด", "ฟังเพลง"],
    "address": {
        "city": "กรุงเทพฯ",
        "country": "ไทย"
    }
}

write_json_file('user_data.json', user_data)
```
## การทำงานกับ CSV Files

### การอ่าน CSV File

```python
import csv

def read_csv_file(filename):
    """อ่านไฟล์ CSV"""
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            # วิธีที่ 1: อ่านเป็น list
            csv_reader = csv.reader(file)
            
            # อ่าน header
            headers = next(csv_reader)
            print("หัวตาราง:", headers)
            
            # อ่านข้อมูล
            for row_number, row in enumerate(csv_reader, 1):
                print(f"แถวที่ {row_number}: {row}")
                
    except FileNotFoundError:
        print(f"ไฟล์ {filename} ไม่พบ")
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

def read_csv_as_dict(filename):
    """อ่านไฟล์ CSV เป็น dictionary"""
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            csv_reader = csv.DictReader(file)
            
            for row in csv_reader:
                print(row)  # แต่ละ row เป็น dictionary
                
    except FileNotFoundError:
        print(f"ไฟล์ {filename} ไม่พบ")
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

# ตัวอย่างการใช้งาน
read_csv_file('data.csv')
read_csv_as_dict('data.csv')
```
### การเขียน CSV File

```python
import csv

def write_csv_file(filename, data, headers):
    """เขียนข้อมูลลงไฟล์ CSV"""
    try:
        with open(filename, 'w', newline='', encoding='utf-8') as file:
            writer = csv.writer(file)
            
            # เขียน header
            writer.writerow(headers)
            
            # เขียนข้อมูล
            writer.writerows(data)
            
        print(f"บันทึกไฟล์ {filename} สำเร็จ!")
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

# ตัวอย่างข้อมูล
headers = ['ชื่อ', 'อายุ', 'เมือง']
data = [
    ['สมชาย', 25, 'กรุงเทพฯ'],
    ['สมหญิง', 23, 'เชียงใหม่'],
    ['สมศักดิ์', 30, 'ภูเก็ต']
]

write_csv_file('people.csv', data, headers)
```
## การรับ Input จากผู้ใช้

### 1. การรับ Input พื้นฐาน

```python
def get_user_input():
    """รับข้อมูลจากผู้ใช้"""
    try:
        name = input("ชื่อของคุณคือ? ")
        age = int(input("อายุของคุณคือ? "))
        
        print(f"สวัสดี {name}! คุณอายุ {age} ปี")
        
        return {"name": name, "age": age}
        
    except ValueError:
        print("กรุณาใส่ตัวเลขสำหรับอายุ")
        return None
    except KeyboardInterrupt:
        print("\nโปรแกรมถูกยกเลิก")
        return None

user_info = get_user_input()
```
### 2. การสร้าง Interactive Menu

```python
def show_menu():
    """แสดงเมนูหลัก"""
    print("\n=== เมนูหลัก ===")
    print("1. อ่านไฟล์")
    print("2. เขียนไฟล์")
    print("3. ลบไฟล์")
    print("4. แสดงรายการไฟล์")
    print("5. ออกจากโปรแกรม")
    print("================")

def get_menu_choice():
    """รับตัวเลือกจากผู้ใช้"""
    try:
        choice = int(input("เลือกตัวเลือก (1-5): "))
        if 1 <= choice <= 5:
            return choice
        else:
            print("กรุณาเลือกตัวเลข 1-5")
            return None
    except ValueError:
        print("กรุณาใส่ตัวเลข")
        return None

def run_interactive_menu():
    """รันเมนูแบบ interactive"""
    while True:
        show_menu()
        choice = get_menu_choice()
        
        if choice is None:
            continue
            
        if choice == 1:
            print("คุณเลือกอ่านไฟล์")
            # เรียกฟังก์ชันอ่านไฟล์
        elif choice == 2:
            print("คุณเลือกเขียนไฟล์")
            # เรียกฟังก์ชันเขียนไฟล์
        elif choice == 3:
            print("คุณเลือกลบไฟล์")
            # เรียกฟังก์ชันลบไฟล์
        elif choice == 4:
            print("คุณเลือกแสดงรายการไฟล์")
            # เรียกฟังก์ชันแสดงรายการไฟล์
        elif choice == 5:
            print("ขอบคุณที่ใช้งาน!")
            break

# รันโปรแกรม
run_interactive_menu()
```
### 3. การรับ Input แบบปลอดภัย

```python
def safe_input(prompt, input_type=str, validator=None):
    """รับ input แบบปลอดภัยพร้อมการตรวจสอบ"""
    while True:
        try:
            user_input = input(prompt)
            
            # แปลงประเภทข้อมูล
            if input_type == int:
                value = int(user_input)
            elif input_type == float:
                value = float(user_input)
            else:
                value = user_input
            
            # ตรวจสอบด้วย validator function
            if validator and not validator(value):
                print("ข้อมูลไม่ถูกต้อง กรุณาลองใหม่")
                continue
                
            return value
            
        except ValueError:
            print(f"กรุณาใส่ข้อมูลประเภท {input_type.__name__}")
        except KeyboardInterrupt:
            print("\nโปรแกรมถูกยกเลิก")
            return None

# ตัวอย่างการใช้งาน
def validate_age(age):
    return 0 <= age <= 150

name = safe_input("ชื่อของคุณ: ")
age = safe_input("อายุของคุณ: ", int, validate_age)
```
## การจัดการไฟล์และโฟลเดอร์

### ใช้ os Module

```python
import os

def file_operations_demo():
    """ตัวอย่างการจัดการไฟล์และโฟลเดอร์"""
    
    # ตรวจสอบว่าไฟล์มีอยู่หรือไม่
    filename = 'example.txt'
    if os.path.exists(filename):
        print(f"ไฟล์ {filename} มีอยู่")
    else:
        print(f"ไฟล์ {filename} ไม่มีอยู่")
    
    # ตรวจสอบว่าเป็นไฟล์หรือโฟลเดอร์
    if os.path.isfile(filename):
        print(f"{filename} เป็นไฟล์")
    elif os.path.isdir(filename):
        print(f"{filename} เป็นโฟลเดอร์")
    
    # ดูข้อมูลไฟล์
    if os.path.exists(filename):
        stat = os.stat(filename)
        print(f"ขนาดไฟล์: {stat.st_size} bytes")
        print(f"แก้ไขล่าสุด: {stat.st_mtime}")
    
    # สร้างโฟลเดอร์
    folder_name = 'test_folder'
    if not os.path.exists(folder_name):
        os.makedirs(folder_name)
        print(f"สร้างโฟลเดอร์ {folder_name} สำเร็จ")
    
    # แสดงรายการไฟล์ในโฟลเดอร์
    print("ไฟล์ในโฟลเดอร์ปัจจุบัน:")
    for item in os.listdir('.'):
        if os.path.isfile(item):
            print(f"  📄 {item}")
        else:
            print(f"  📁 {item}")

file_operations_demo()
```
### ใช้ pathlib Module (แนะนำ)

```python
from pathlib import Path

def pathlib_demo():
    """ตัวอย่างการใช้ pathlib (วิธีใหม่ที่แนะนำ)"""
    
    # สร้าง Path object
    file_path = Path('example.txt')
    folder_path = Path('test_folder')
    
    # ตรวจสอบว่าไฟล์มีอยู่หรือไม่
    if file_path.exists():
        print(f"ไฟล์ {file_path} มีอยู่")
        
        # ดูข้อมูลไฟล์
        print(f"ขนาดไฟล์: {file_path.stat().st_size} bytes")
        print(f"นามสกุลไฟล์: {file_path.suffix}")
        print(f"ชื่อไฟล์ (ไม่มีนามสกุล): {file_path.stem}")
    
    # สร้างโฟลเดอร์
    folder_path.mkdir(exist_ok=True)
    print(f"สร้างโฟลเดอร์ {folder_path} สำเร็จ")
    
    # แสดงรายการไฟล์
    current_dir = Path('.')
    print("ไฟล์ในโฟลเดอร์ปัจจุบัน:")
    for item in current_dir.iterdir():
        if item.is_file():
            print(f"  📄 {item.name}")
        else:
            print(f"  📁 {item.name}")
    
    # ค้นหาไฟล์ตามรูปแบบ
    print("\nไฟล์ .txt ทั้งหมด:")
    for txt_file in current_dir.glob('*.txt'):
        print(f"  📄 {txt_file.name}")

pathlib_demo()
```
## การจัดการข้อผิดพลาด (Error Handling)

### ข้อผิดพลาดที่พบบ่อย

```python
def robust_file_operation(filename):
    """การจัดการไฟล์แบบปลอดภัย"""
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            content = file.read()
            return content
            
    except FileNotFoundError:
        print(f"ไฟล์ {filename} ไม่พบ")
        return None
        
    except PermissionError:
        print(f"ไม่มีสิทธิ์เข้าถึงไฟล์ {filename}")
        return None
        
    except IsADirectoryError:
        print(f"{filename} เป็นโฟลเดอร์ ไม่ใช่ไฟล์")
        return None
        
    except UnicodeDecodeError:
        print(f"ไม่สามารถอ่านไฟล์ {filename} ด้วย encoding UTF-8")
        # ลองใช้ encoding อื่น
        try:
            with open(filename, 'r', encoding='cp874') as file:
                return file.read()
        except:
            print("ไม่สามารถอ่านไฟล์ได้")
            return None
            
    except Exception as e:
        print(f"เกิดข้อผิดพลาดไม่ทราบสาเหตุ: {e}")
        return None

# ตัวอย่างการใช้งาน
content = robust_file_operation('example.txt')
if content:
    print("อ่านไฟล์สำเร็จ!")
```
## การทำงานกับไฟล์ขนาดใหญ่

### การอ่านไฟล์ขนาดใหญ่อย่างมีประสิทธิภาพ

```python
def process_large_file(filename, chunk_size=1024):
    """ประมวลผลไฟล์ขนาดใหญ่ทีละส่วน"""
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            line_count = 0
            word_count = 0
            
            while True:
                chunk = file.read(chunk_size)
                if not chunk:
                    break
                    
                # นับบรรทัดและคำ
                line_count += chunk.count('\n')
                word_count += len(chunk.split())
                
                # ประมวลผลข้อมูลทีละส่วน
                print(f"ประมวลผล {len(chunk)} ตัวอักษร...")
            
            print(f"จำนวนบรรทัด: {line_count}")
            print(f"จำนวนคำ: {word_count}")
            
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

# ตัวอย่างการใช้งาน
process_large_file('large_file.txt')
```
## การสำรองและกู้คืนข้อมูล

```python
import shutil
from datetime import datetime

def backup_file(filename):
    """สำรองไฟล์ก่อนแก้ไข"""
    try:
        if not os.path.exists(filename):
            print(f"ไฟล์ {filename} ไม่พบ")
            return False
        
        # สร้างชื่อไฟล์สำรอง
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        backup_name = f"{filename}.backup_{timestamp}"
        
        # คัดลอกไฟล์
        shutil.copy2(filename, backup_name)
        print(f"สำรองไฟล์เป็น {backup_name} สำเร็จ")
        return True
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาดในการสำรอง: {e}")
        return False

def restore_file(backup_filename, original_filename):
    """กู้คืนไฟล์จากสำเนา"""
    try:
        if not os.path.exists(backup_filename):
            print(f"ไฟล์สำรอง {backup_filename} ไม่พบ")
            return False
        
        shutil.copy2(backup_filename, original_filename)
        print(f"กู้คืนไฟล์ {original_filename} สำเร็จ")
        return True
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาดในการกู้คืน: {e}")
        return False

# ตัวอย่างการใช้งาน
backup_file('important_data.txt')
```
## Best Practices

### 1. ใช้ with statement เสมอ

```python
# ✅ แนะนำ - ใช้ with statement
with open('file.txt', 'r') as file:
    content = file.read()
# ไฟล์จะถูกปิดอัตโนมัติ

# ❌ ไม่แนะนำ - ไม่ใช้ with statement
file = open('file.txt', 'r')
content = file.read()
file.close()  # ต้องจำปิดไฟล์เอง
```
### 2. ระบุ encoding เสมอ

```python
# ✅ แนะนำ - ระบุ encoding
with open('file.txt', 'r', encoding='utf-8') as file:
    content = file.read()

# ❌ ไม่แนะนำ - ไม่ระบุ encoding
with open('file.txt', 'r') as file:
    content = file.read()
```
### 3. จัดการข้อผิดพลาดอย่างเหมาะสม

```python
# ✅ แนะนำ - จัดการข้อผิดพลาดเฉพาะเจาะจง
try:
    with open('file.txt', 'r', encoding='utf-8') as file:
        content = file.read()
except FileNotFoundError:
    print("ไฟล์ไม่พบ")
except PermissionError:
    print("ไม่มีสิทธิ์เข้าถึง")
except Exception as e:
    print(f"เกิดข้อผิดพลาด: {e}")
```
## สรุป (Summary)

Python มีเครื่องมือที่ยอดเยี่ยมสำหรับการทำงานกับไฟล์:

1. **Built-in Functions**: `open()`, `read()`, `write()` ใช้งานง่าย
2. **Context Manager**: `with` statement จัดการทรัพยากรอัตโนมัติ
3. **Multiple Formats**: รองรับ JSON, CSV และรูปแบบอื่นๆ
4. **Error Handling**: จัดการข้อผิดพลาดได้หลากหลาย
5. **Path Management**: `pathlib` สำหรับจัดการ path แบบใหม่

การเรียนรู้ File Operations ใน Python จะช่วยให้คุณสามารถสร้างแอปพลิเคชันที่ทำงานกับข้อมูลจริงได้อย่างมีประสิทธิภาพและปลอดภัย!