# File Organizer - โปรแกรมจัดระเบียบไฟล์อัตโนมัติ

## ภาพรวมโปรเจกต์

โปรแกรมนี้จะช่วยจัดระเบียบไฟล์ในโฟลเดอร์ที่ระบุ โดยแยกไฟล์ตามประเภท (extension) ไปยังโฟลเดอร์ย่อยต่างๆ อัตโนมัติ

## ฟีเจอร์หลัก

- 📁 จัดระเบียบไฟล์ตามประเภท (Images, Documents, Videos, Audio, etc.)
- 🔄 สามารถ undo การจัดระเบียบได้
- 📊 แสดงสถิติการจัดระเบียบ
- ⚙️ ตั้งค่าประเภทไฟล์ได้เอง
- 🛡️ ป้องกันการเขียนทับไฟล์ที่มีชื่อซ้ำ
- 📝 บันทึก log การทำงาน

## การติดตั้งและใช้งาน

### ความต้องการของระบบ
- Python 3.7+
- ไม่ต้องติดตั้ง library เพิ่มเติม (ใช้ built-in modules)

### วิธีใช้งาน

1. **รันโปรแกรม**:
```bash
python file_organizer.py
```

2. **เลือกโฟลเดอร์ที่ต้องการจัดระเบียบ**
3. **เลือกโหมดการทำงาน**:
   - Organize: จัดระเบียบไฟล์
   - Undo: ยกเลิกการจัดระเบียบ
   - Statistics: ดูสถิติ

## โครงสร้างโปรเจกต์

```
01-file-organizer/
├── file_organizer.py          # โปรแกรมหลัก
├── config.py                  # การตั้งค่า
├── utils.py                   # ฟังก์ชันช่วย
├── logs/                      # โฟลเดอร์เก็บ log
├── test_files/                # ไฟล์ทดสอบ
└── README.md                  # คู่มือการใช้งาน
```

## ตัวอย่างการใช้งาน

### ก่อนจัดระเบียบ
```
Downloads/
├── document.pdf
├── photo.jpg
├── music.mp3
├── video.mp4
├── presentation.pptx
└── data.xlsx
```

### หลังจัดระเบียบ
```
Downloads/
├── Documents/
│   ├── document.pdf
│   ├── presentation.pptx
│   └── data.xlsx
├── Images/
│   └── photo.jpg
├── Audio/
│   └── music.mp3
├── Videos/
│   └── video.mp4
└── .organizer_log.json
```

## TODO List สำหรับการพัฒนา

### Phase 1: Basic Functionality
- [ ] สร้างฟังก์ชันสแกนไฟล์ในโฟลเดอร์
- [ ] สร้างฟังก์ชันจำแนกประเภทไฟล์
- [ ] สร้างโฟลเดอร์ตามประเภทไฟล์
- [ ] ย้ายไฟล์ไปยังโฟลเดอร์ที่เหมาะสม

### Phase 2: Advanced Features
- [ ] เพิ่มฟังก์ชัน undo
- [ ] จัดการไฟล์ชื่อซ้ำ
- [ ] บันทึก log การทำงาน
- [ ] แสดงสถิติการจัดระเบียบ

### Phase 3: User Interface
- [ ] สร้าง command-line interface
- [ ] เพิ่มการตั้งค่าแบบ interactive
- [ ] แสดง progress bar
- [ ] เพิ่มการยืนยันก่อนทำงาน

### Phase 4: Configuration & Testing
- [ ] สร้างไฟล์ config
- [ ] เพิ่มการตั้งค่าประเภทไฟล์
- [ ] สร้างไฟล์ทดสอบ
- [ ] เขียน unit tests

## คำแนะนำการพัฒนา

### 1. เริ่มต้นด้วยฟังก์ชันพื้นฐาน
```python
import os
import shutil
from pathlib import Path

def scan_files(directory):
    """สแกนไฟล์ทั้งหมดในโฟลเดอร์"""
    pass

def get_file_category(file_extension):
    """จำแนกประเภทไฟล์จาก extension"""
    pass

def organize_files(source_dir):
    """จัดระเบียบไฟล์ในโฟลเดอร์"""
    pass
```

### 2. เพิ่มการจัดการ Error
```python
try:
    # ย้ายไฟล์
    shutil.move(source, destination)
except FileExistsError:
    # จัดการไฟล์ชื่อซ้ำ
    pass
except PermissionError:
    # จัดการไฟล์ที่ไม่สามารถย้ายได้
    pass
```

### 3. บันทึก Log
```python
import json
from datetime import datetime

def log_operation(operation, file_path, destination):
    """บันทึกการทำงานลง log file"""
    pass
```

## การทดสอบ

### สร้างไฟล์ทดสอบ
```python
# สร้างไฟล์ทดสอบใน test_files/
test_files = [
    'document.pdf', 'photo.jpg', 'music.mp3',
    'video.mp4', 'presentation.pptx', 'data.xlsx'
]

for filename in test_files:
    Path(f'test_files/{filename}').touch()
```

### ทดสอบฟังก์ชัน
```python
def test_file_categorization():
    assert get_file_category('.pdf') == 'Documents'
    assert get_file_category('.jpg') == 'Images'
    assert get_file_category('.mp3') == 'Audio'
```

## การขยายฟีเจอร์

### ฟีเจอร์เพิ่มเติมที่สามารถพัฒนาได้
- 🗓️ จัดระเบียบตามวันที่
- 📏 จัดระเบียบตามขนาดไฟล์
- 🔍 ค้นหาไฟล์ซ้ำ
- 🗜️ บีบอัดไฟล์เก่า
- 📱 GUI interface
- ⏰ Schedule การจัดระเบียบอัตโนมัติ

## การใช้งานจริง

โปรแกรมนี้สามารถนำไปใช้จัดระเบียบ:
- โฟลเดอร์ Downloads
- โฟลเดอร์ Desktop
- โฟลเดอร์เอกสารงาน
- โฟลเดอร์รูปภาพ
- โฟลเดอร์โปรเจกต์

## เทคนิคที่ได้เรียนรู้

- File I/O operations
- Path manipulation
- Error handling
- JSON data handling
- Command-line interfaces
- Logging systems
- Configuration management