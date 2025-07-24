# Exercise 1: Basic File Operations (Python)

## 📝 คำอธิบายแบบฝึกหัด

ในแบบฝึกหัดนี้ คุณจะได้ฝึกการทำงานกับไฟล์พื้นฐานใน Python โดยใช้ built-in functions และ modules ต่างๆ

## 🎯 วัตถุประสงค์

- เรียนรู้การอ่านและเขียนไฟล์ด้วย Python
- ฝึกการใช้ with statement
- เข้าใจการจัดการข้อผิดพลาด
- ฝึกการทำงานกับ pathlib และ os modules

## 📋 โจทย์

### โจทย์ที่ 1: Text File Analyzer
สร้างฟังก์ชัน `analyze_text_file(filename)` ที่:
- อ่านไฟล์ข้อความและวิเคราะห์เนื้อหา
- นับจำนวนบรรทัด คำ ตัวอักษร และย่อหน้า
- หาคำที่ใช้บ่อยที่สุด 5 คำแรก
- แสดงสถิติในรูปแบบที่อ่านง่าย

```python
# ตัวอย่างการใช้งาน
analyze_text_file('sample.txt')
# Output:
# 📊 สถิติไฟล์ sample.txt
# จำนวนบรรทัด: 15
# จำนวนคำ: 120
# จำนวนตัวอักษร: 800
# จำนวนย่อหน้า: 3
# คำที่ใช้บ่อยที่สุด:
#   1. และ (8 ครั้ง)
#   2. ใน (6 ครั้ง)
#   3. การ (5 ครั้ง)
```

### โจทย์ที่ 2: Student Grade Manager
สร้างคลาส `GradeManager` ที่:
- เก็บข้อมูลคะแนนนักเรียนในไฟล์ CSV
- เพิ่ม แก้ไข และลบข้อมูลนักเรียน
- คำนวณเกรดเฉลี่ย และสถิติต่างๆ
- สร้างรายงานเป็นไฟล์ text

```python
# ตัวอย่างการใช้งาน
gm = GradeManager('grades.csv')
gm.add_student('สมชาย', 85, 90, 78)
gm.add_student('สมหญิง', 92, 88, 95)
gm.calculate_statistics()
gm.generate_report('grade_report.txt')
```

### โจทย์ที่ 3: Log File Processor
สร้างฟังก์ชัน `process_log_file(log_file, output_file)` ที่:
- อ่านไฟล์ log และแยกข้อมูลตามรูปแบบ
- กรองเฉพาะ log level ที่ต้องการ (ERROR, WARNING)
- สร้างสรุปรายงานปัญหาที่พบ
- บันทึกผลลัพธ์ลงไฟล์ใหม่

```python
# ตัวอย่างการใช้งาน
process_log_file('application.log', 'error_summary.txt')
# สร้างไฟล์สรุป error และ warning
```

### โจทย์ที่ 4: File Backup System
สร้างคลาส `BackupSystem` ที่:
- สำรองไฟล์ที่สำคัญไปยังโฟลเดอร์ backup
- เก็บประวัติการสำรองในไฟล์ JSON
- ตรวจสอบความแตกต่างของไฟล์ (checksum)
- กู้คืนไฟล์จากสำเนา

```python
# ตัวอย่างการใช้งาน
backup = BackupSystem('./backup')
backup.backup_file('important.txt')
backup.list_backups()
backup.restore_file('important.txt', '2024-01-21_14:30:22')
```

### โจทย์ที่ 5: Configuration Manager
สร้างคลาส `ConfigManager` ที่:
- อ่านและเขียนไฟล์ config ในรูปแบบ JSON
- รองรับการตั้งค่าแบบ nested (ซ้อนกัน)
- มีระบบ default values
- ตรวจสอบความถูกต้องของค่า config

```python
# ตัวอย่างการใช้งาน
config = ConfigManager('app_config.json')
config.set('database.host', 'localhost')
config.set('database.port', 5432)
config.set('app.debug', True)
config.save()

host = config.get('database.host', 'default_host')
```

## 🔧 เริ่มต้นทำแบบฝึกหัด

### 1. สร้างไฟล์โครงการ

```bash
mkdir python-file-operations
cd python-file-operations
```

### 2. สร้างไฟล์ตัวอย่าง

สร้างไฟล์ `sample.txt`:
```
นี่คือไฟล์ตัวอย่างสำหรับการทดสอบ
การทำงานกับไฟล์ในภาษา Python

Python เป็นภาษาโปรแกรมมิ่งที่มีความสามารถสูง
ในการจัดการไฟล์และข้อมูล

ไฟล์นี้มีหลายย่อหน้า
เพื่อทดสอบการนับย่อหน้า

บรรทัดสุดท้าย
```

สร้างไฟล์ `application.log`:
```
2024-01-21 10:30:15 [INFO] Application started
2024-01-21 10:30:16 [INFO] Database connected
2024-01-21 10:31:22 [WARNING] High memory usage: 85%
2024-01-21 10:32:45 [ERROR] Failed to connect to API
2024-01-21 10:33:12 [INFO] User login: user123
2024-01-21 10:34:33 [ERROR] Database query failed
2024-01-21 10:35:44 [INFO] Processing completed
2024-01-21 10:36:55 [WARNING] Disk space low: 15%
```

### 3. สร้างไฟล์ `exercise.py`

```python
import os
import json
import csv
import hashlib
from datetime import datetime
from pathlib import Path
from collections import Counter

# โจทย์ที่ 1: Text File Analyzer
def analyze_text_file(filename):
    """วิเคราะห์ไฟล์ข้อความ"""
    # เขียนโค้ดที่นี่
    pass

# โจทย์ที่ 2: Student Grade Manager
class GradeManager:
    def __init__(self, csv_file):
        self.csv_file = csv_file
        # เขียนโค้ดที่นี่
    
    def add_student(self, name, *grades):
        """เพิ่มนักเรียนใหม่"""
        # เขียนโค้ดที่นี่
        pass
    
    def calculate_statistics(self):
        """คำนวณสถิติ"""
        # เขียนโค้ดที่นี่
        pass
    
    def generate_report(self, report_file):
        """สร้างรายงาน"""
        # เขียนโค้ดที่นี่
        pass

# โจทย์ที่ 3: Log File Processor
def process_log_file(log_file, output_file):
    """ประมวลผลไฟล์ log"""
    # เขียนโค้ดที่นี่
    pass

# โจทย์ที่ 4: File Backup System
class BackupSystem:
    def __init__(self, backup_dir):
        self.backup_dir = Path(backup_dir)
        # เขียนโค้ดที่นี่
    
    def backup_file(self, filename):
        """สำรองไฟล์"""
        # เขียนโค้ดที่นี่
        pass
    
    def list_backups(self):
        """แสดงรายการสำเนา"""
        # เขียนโค้ดที่นี่
        pass
    
    def restore_file(self, filename, timestamp):
        """กู้คืนไฟล์"""
        # เขียนโค้ดที่นี่
        pass

# โจทย์ที่ 5: Configuration Manager
class ConfigManager:
    def __init__(self, config_file):
        self.config_file = config_file
        # เขียนโค้ดที่นี่
    
    def get(self, key, default=None):
        """ดึงค่า config"""
        # เขียนโค้ดที่นี่
        pass
    
    def set(self, key, value):
        """ตั้งค่า config"""
        # เขียนโค้ดที่นี่
        pass
    
    def save(self):
        """บันทึกการตั้งค่า"""
        # เขียนโค้ดที่นี่
        pass

# ฟังก์ชันทดสอบ
def run_tests():
    print("🧪 ทดสอบแบบฝึกหัด File Operations")
    print("=====================================")
    
    # ทดสอบโจทย์ที่ 1
    print("\n📊 ทดสอบ Text File Analyzer:")
    analyze_text_file('sample.txt')
    
    # ทดสอบโจทย์ที่ 2
    print("\n📚 ทดสอบ Grade Manager:")
    gm = GradeManager('grades.csv')
    gm.add_student('สมชาย', 85, 90, 78)
    gm.add_student('สมหญิง', 92, 88, 95)
    gm.calculate_statistics()
    gm.generate_report('grade_report.txt')
    
    # ทดสอบโจทย์ที่ 3
    print("\n📋 ทดสอบ Log Processor:")
    process_log_file('application.log', 'error_summary.txt')
    
    # ทดสอบโจทย์ที่ 4
    print("\n💾 ทดสอบ Backup System:")
    backup = BackupSystem('./backup')
    backup.backup_file('sample.txt')
    backup.list_backups()
    
    # ทดสอบโจทย์ที่ 5
    print("\n⚙️ ทดสอบ Config Manager:")
    config = ConfigManager('app_config.json')
    config.set('database.host', 'localhost')
    config.set('database.port', 5432)
    config.save()
    print(f"Database host: {config.get('database.host')}")

if __name__ == "__main__":
    run_tests()
```

## ✅ เฉลย

<details>
<summary>คลิกเพื่อดูเฉลย</summary>

```python
import os
import json
import csv
import hashlib
import shutil
from datetime import datetime
from pathlib import Path
from collections import Counter
import re

# โจทย์ที่ 1: Text File Analyzer
def analyze_text_file(filename):
    """วิเคราะห์ไฟล์ข้อความ"""
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            content = file.read()
        
        # นับสถิติ
        lines = len(content.split('\n'))
        words = len(content.split())
        chars = len(content)
        paragraphs = len([p for p in content.split('\n\n') if p.strip()])
        
        # หาคำที่ใช้บ่อยที่สุด
        words_list = re.findall(r'\b\w+\b', content.lower())
        word_counts = Counter(words_list)
        top_words = word_counts.most_common(5)
        
        print(f"📊 สถิติไฟล์ {filename}")
        print(f"จำนวนบรรทัด: {lines}")
        print(f"จำนวนคำ: {words}")
        print(f"จำนวนตัวอักษร: {chars}")
        print(f"จำนวนย่อหน้า: {paragraphs}")
        print("คำที่ใช้บ่อยที่สุด:")
        for i, (word, count) in enumerate(top_words, 1):
            print(f"  {i}. {word} ({count} ครั้ง)")
            
    except FileNotFoundError:
        print(f"ไฟล์ {filename} ไม่พบ")
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

# โจทย์ที่ 2: Student Grade Manager
class GradeManager:
    def __init__(self, csv_file):
        self.csv_file = csv_file
        self.students = []
        self.load_data()
    
    def load_data(self):
        """โหลดข้อมูลจากไฟล์ CSV"""
        if os.path.exists(self.csv_file):
            try:
                with open(self.csv_file, 'r', encoding='utf-8') as file:
                    reader = csv.DictReader(file)
                    self.students = list(reader)
                    # แปลงคะแนนเป็นตัวเลข
                    for student in self.students:
                        for key in student:
                            if key != 'name':
                                student[key] = float(student[key])
            except Exception as e:
                print(f"ไม่สามารถโหลดข้อมูลได้: {e}")
                self.students = []
    
    def save_data(self):
        """บันทึกข้อมูลลงไฟล์ CSV"""
        if self.students:
            fieldnames = self.students[0].keys()
            with open(self.csv_file, 'w', newline='', encoding='utf-8') as file:
                writer = csv.DictWriter(file, fieldnames=fieldnames)
                writer.writeheader()
                writer.writerows(self.students)
    
    def add_student(self, name, *grades):
        """เพิ่มนักเรียนใหม่"""
        student = {'name': name}
        for i, grade in enumerate(grades):
            student[f'grade_{i+1}'] = grade
        
        self.students.append(student)
        self.save_data()
        print(f"เพิ่มนักเรียน {name} สำเร็จ")
    
    def calculate_statistics(self):
        """คำนวณสถิติ"""
        if not self.students:
            print("ไม่มีข้อมูลนักเรียน")
            return
        
        print("\n📊 สถิติคะแนน:")
        
        # คำนวณเฉลี่ยของแต่ละคน
        for student in self.students:
            grades = [v for k, v in student.items() if k != 'name']
            avg = sum(grades) / len(grades)
            student['average'] = avg
            print(f"{student['name']}: เฉลี่ย {avg:.2f}")
        
        # คำนวณสถิติรวม
        all_averages = [s['average'] for s in self.students]
        class_avg = sum(all_averages) / len(all_averages)
        print(f"\nเฉลี่ยของชั้น: {class_avg:.2f}")
        print(f"คะแนนสูงสุด: {max(all_averages):.2f}")
        print(f"คะแนนต่ำสุด: {min(all_averages):.2f}")
    
    def generate_report(self, report_file):
        """สร้างรายงาน"""
        try:
            with open(report_file, 'w', encoding='utf-8') as file:
                file.write("รายงานคะแนนนักเรียน\n")
                file.write("=" * 30 + "\n\n")
                file.write(f"วันที่: {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}\n\n")
                
                for student in self.students:
                    file.write(f"ชื่อ: {student['name']}\n")
                    grades = [v for k, v in student.items() if k not in ['name', 'average']]
                    file.write(f"คะแนน: {', '.join(map(str, grades))}\n")
                    if 'average' in student:
                        file.write(f"เฉลี่ย: {student['average']:.2f}\n")
                    file.write("-" * 20 + "\n")
            
            print(f"สร้างรายงาน {report_file} สำเร็จ")
            
        except Exception as e:
            print(f"ไม่สามารถสร้างรายงานได้: {e}")

# โจทย์ที่ 3: Log File Processor
def process_log_file(log_file, output_file):
    """ประมวลผลไฟล์ log"""
    try:
        errors = []
        warnings = []
        
        with open(log_file, 'r', encoding='utf-8') as file:
            for line in file:
                line = line.strip()
                if '[ERROR]' in line:
                    errors.append(line)
                elif '[WARNING]' in line:
                    warnings.append(line)
        
        # สร้างรายงาน
        with open(output_file, 'w', encoding='utf-8') as file:
            file.write("สรุปปัญหาจาก Log File\n")
            file.write("=" * 30 + "\n\n")
            file.write(f"วิเคราะห์จากไฟล์: {log_file}\n")
            file.write(f"วันที่: {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}\n\n")
            
            file.write(f"จำนวน ERROR: {len(errors)}\n")
            file.write(f"จำนวน WARNING: {len(warnings)}\n\n")
            
            if errors:
                file.write("รายการ ERROR:\n")
                file.write("-" * 20 + "\n")
                for error in errors:
                    file.write(f"{error}\n")
                file.write("\n")
            
            if warnings:
                file.write("รายการ WARNING:\n")
                file.write("-" * 20 + "\n")
                for warning in warnings:
                    file.write(f"{warning}\n")
        
        print(f"ประมวลผล log เสร็จสิ้น: {len(errors)} errors, {len(warnings)} warnings")
        print(f"สร้างรายงาน: {output_file}")
        
    except FileNotFoundError:
        print(f"ไฟล์ {log_file} ไม่พบ")
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

# โจทย์ที่ 4: File Backup System
class BackupSystem:
    def __init__(self, backup_dir):
        self.backup_dir = Path(backup_dir)
        self.backup_dir.mkdir(exist_ok=True)
        self.history_file = self.backup_dir / 'backup_history.json'
        self.load_history()
    
    def load_history(self):
        """โหลดประวัติการสำรอง"""
        if self.history_file.exists():
            try:
                with open(self.history_file, 'r', encoding='utf-8') as file:
                    self.history = json.load(file)
            except:
                self.history = {}
        else:
            self.history = {}
    
    def save_history(self):
        """บันทึกประวัติการสำรอง"""
        with open(self.history_file, 'w', encoding='utf-8') as file:
            json.dump(self.history, file, ensure_ascii=False, indent=2)
    
    def get_file_checksum(self, filename):
        """คำนวณ checksum ของไฟล์"""
        hash_md5 = hashlib.md5()
        with open(filename, "rb") as f:
            for chunk in iter(lambda: f.read(4096), b""):
                hash_md5.update(chunk)
        return hash_md5.hexdigest()
    
    def backup_file(self, filename):
        """สำรองไฟล์"""
        try:
            source_path = Path(filename)
            if not source_path.exists():
                print(f"ไฟล์ {filename} ไม่พบ")
                return
            
            timestamp = datetime.now().strftime('%Y-%m-%d_%H-%M-%S')
            backup_name = f"{source_path.stem}_{timestamp}{source_path.suffix}"
            backup_path = self.backup_dir / backup_name
            
            # คัดลอกไฟล์
            shutil.copy2(source_path, backup_path)
            
            # บันทึกประวัติ
            checksum = self.get_file_checksum(filename)
            if filename not in self.history:
                self.history[filename] = []
            
            self.history[filename].append({
                'timestamp': timestamp,
                'backup_file': backup_name,
                'checksum': checksum,
                'size': source_path.stat().st_size
            })
            
            self.save_history()
            print(f"สำรองไฟล์ {filename} เป็น {backup_name} สำเร็จ")
            
        except Exception as e:
            print(f"ไม่สามารถสำรองไฟล์ได้: {e}")
    
    def list_backups(self):
        """แสดงรายการสำเนา"""
        if not self.history:
            print("ไม่มีประวัติการสำรอง")
            return
        
        print("\n💾 รายการไฟล์สำรอง:")
        for filename, backups in self.history.items():
            print(f"\n📄 {filename}:")
            for backup in backups:
                print(f"  - {backup['timestamp']} ({backup['size']} bytes)")
    
    def restore_file(self, filename, timestamp):
        """กู้คืนไฟล์"""
        try:
            if filename not in self.history:
                print(f"ไม่พบประวัติการสำรอง {filename}")
                return
            
            # หาสำเนาที่ต้องการ
            backup_info = None
            for backup in self.history[filename]:
                if backup['timestamp'] == timestamp:
                    backup_info = backup
                    break
            
            if not backup_info:
                print(f"ไม่พบสำเนาจากเวลา {timestamp}")
                return
            
            backup_path = self.backup_dir / backup_info['backup_file']
            if not backup_path.exists():
                print(f"ไฟล์สำรอง {backup_info['backup_file']} ไม่พบ")
                return
            
            # กู้คืนไฟล์
            shutil.copy2(backup_path, filename)
            print(f"กู้คืนไฟล์ {filename} จาก {timestamp} สำเร็จ")
            
        except Exception as e:
            print(f"ไม่สามารถกู้คืนไฟล์ได้: {e}")

# โจทย์ที่ 5: Configuration Manager
class ConfigManager:
    def __init__(self, config_file):
        self.config_file = config_file
        self.config = {}
        self.load_config()
    
    def load_config(self):
        """โหลดการตั้งค่า"""
        if os.path.exists(self.config_file):
            try:
                with open(self.config_file, 'r', encoding='utf-8') as file:
                    self.config = json.load(file)
            except Exception as e:
                print(f"ไม่สามารถโหลด config ได้: {e}")
                self.config = {}
    
    def get(self, key, default=None):
        """ดึงค่า config"""
        keys = key.split('.')
        value = self.config
        
        try:
            for k in keys:
                value = value[k]
            return value
        except (KeyError, TypeError):
            return default
    
    def set(self, key, value):
        """ตั้งค่า config"""
        keys = key.split('.')
        config = self.config
        
        # สร้าง nested dict ถ้าจำเป็น
        for k in keys[:-1]:
            if k not in config:
                config[k] = {}
            config = config[k]
        
        config[keys[-1]] = value
    
    def save(self):
        """บันทึกการตั้งค่า"""
        try:
            with open(self.config_file, 'w', encoding='utf-8') as file:
                json.dump(self.config, file, ensure_ascii=False, indent=2)
            print(f"บันทึกการตั้งค่าลง {self.config_file} สำเร็จ")
        except Exception as e:
            print(f"ไม่สามารถบันทึก config ได้: {e}")
```

</details>

## 🎯 เป้าหมายการเรียนรู้

หลังจากทำแบบฝึกหัดนี้เสร็จ คุณควรจะ:

- ✅ เข้าใจการใช้ with statement สำหรับจัดการไฟล์
- ✅ สามารถอ่านและเขียนไฟล์ในรูปแบบต่างๆ ได้
- ✅ จัดการข้อผิดพลาดได้อย่างเหมาะสม
- ✅ ใช้ pathlib และ os modules ได้
- ✅ สร้างระบบจัดการไฟล์ที่ซับซ้อนได้

## 🚀 ความท้าทายเพิ่มเติม

1. **File Encryption**: เข้ารหัสและถอดรหัสไฟล์
2. **Database to File**: Export ข้อมูลจาก database เป็นไฟล์
3. **File Monitoring**: ติดตามการเปลี่ยนแปลงไฟล์แบบ real-time
4. **Batch Processing**: ประมวลผลไฟล์หลายไฟล์พร้อมกัน
5. **File Validation**: ตรวจสอบความถูกต้องของไฟล์ตามรูปแบบ