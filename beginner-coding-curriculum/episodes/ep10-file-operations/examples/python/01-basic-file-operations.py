# Episode 10: File Operations - Python Examples
# ตัวอย่างที่ 1: การทำงานกับไฟล์พื้นฐาน

import os
from datetime import datetime

def read_file_example():
    """ตัวอย่างการอ่านไฟล์"""
    print("=== การอ่านไฟล์ ===")
    
    try:
        # อ่านไฟล์ทั้งหมด
        with open('sample.txt', 'r', encoding='utf-8') as file:
            content = file.read()
            print("เนื้อหาไฟล์:")
            print(content)
    except FileNotFoundError:
        print("ไฟล์ไม่พบ - สร้างไฟล์ตัวอย่าง")
        create_sample_file()
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

def write_file_example():
    """ตัวอย่างการเขียนไฟล์"""
    print("\n=== การเขียนไฟล์ ===")
    
    try:
        content = f"""สวัสดีครับ! นี่คือไฟล์ที่สร้างด้วย Python
วันที่: {datetime.now().strftime('%d/%m/%Y')}
เวลา: {datetime.now().strftime('%H:%M:%S')}

ข้อมูลตัวอย่าง:
- บรรทัดที่ 1
- บรรทัดที่ 2
- บรรทัดที่ 3"""

        with open('output.txt', 'w', encoding='utf-8') as file:
            file.write(content)
        
        print("เขียนไฟล์ output.txt สำเร็จ!")
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

def append_file_example():
    """ตัวอย่างการเพิ่มข้อมูลในไฟล์"""
    print("\n=== การเพิ่มข้อมูลในไฟล์ ===")
    
    try:
        additional_content = f"""

--- เพิ่มข้อมูลใหม่ ---
เพิ่มเมื่อ: {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}
ข้อมูลเพิ่มเติม: นี่คือข้อมูลที่เพิ่มเข้าไป"""

        with open('output.txt', 'a', encoding='utf-8') as file:
            file.write(additional_content)
        
        print("เพิ่มข้อมูลในไฟล์ output.txt สำเร็จ!")
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

def read_file_line_by_line():
    """ตัวอย่างการอ่านไฟล์ทีละบรรทัด"""
    print("\n=== การอ่านไฟล์ทีละบรรทัด ===")
    
    try:
        with open('output.txt', 'r', encoding='utf-8') as file:
            for line_number, line in enumerate(file, 1):
                print(f"บรรทัดที่ {line_number}: {line.strip()}")
                
    except FileNotFoundError:
        print("ไฟล์ output.txt ไม่พบ")
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

def create_sample_file():
    """สร้างไฟล์ตัวอย่าง"""
    sample_content = f"""นี่คือไฟล์ตัวอย่าง
สร้างขึ้นเพื่อการทดสอบ

เนื้อหาตัวอย่าง:
1. Python File Operations
2. การอ่านและเขียนไฟล์
3. การจัดการข้อผิดพลาด

สร้างเมื่อ: {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}"""

    try:
        with open('sample.txt', 'w', encoding='utf-8') as file:
            file.write(sample_content)
        print("สร้างไฟล์ sample.txt สำเร็จ!")
    except Exception as e:
        print(f"ไม่สามารถสร้างไฟล์ตัวอย่างได้: {e}")

def get_file_info(filename):
    """ดูข้อมูลไฟล์"""
    print(f"\n=== ข้อมูลไฟล์ {filename} ===")
    
    try:
        if os.path.exists(filename):
            stat = os.stat(filename)
            
            print(f"ขนาดไฟล์: {stat.st_size} bytes")
            print(f"สร้างเมื่อ: {datetime.fromtimestamp(stat.st_ctime).strftime('%d/%m/%Y %H:%M:%S')}")
            print(f"แก้ไขล่าสุด: {datetime.fromtimestamp(stat.st_mtime).strftime('%d/%m/%Y %H:%M:%S')}")
            print(f"เป็นไฟล์: {os.path.isfile(filename)}")
            print(f"เป็นโฟลเดอร์: {os.path.isdir(filename)}")
            
            # ถ้าเป็นไฟล์ text ให้นับบรรทัดและคำ
            if filename.endswith(('.txt', '.py', '.md')):
                try:
                    with open(filename, 'r', encoding='utf-8') as file:
                        content = file.read()
                        lines = len(content.split('\n'))
                        words = len(content.split())
                        chars = len(content)
                        
                        print(f"จำนวนบรรทัด: {lines}")
                        print(f"จำนวนคำ: {words}")
                        print(f"จำนวนตัวอักษร: {chars}")
                except:
                    print("ไม่สามารถอ่านเนื้อหาได้")
        else:
            print(f"ไฟล์ {filename} ไม่พบ")
            
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

def copy_file(source, destination):
    """คัดลอกไฟล์"""
    print(f"\n=== คัดลอกไฟล์ {source} ไป {destination} ===")
    
    try:
        with open(source, 'r', encoding='utf-8') as src_file:
            content = src_file.read()
        
        with open(destination, 'w', encoding='utf-8') as dst_file:
            dst_file.write(content)
        
        print(f"คัดลอกไฟล์สำเร็จ!")
        
    except FileNotFoundError:
        print(f"ไฟล์ {source} ไม่พบ")
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

def list_files_in_directory(directory='.'):
    """แสดงรายการไฟล์ในโฟลเดอร์"""
    print(f"\n=== รายการไฟล์ในโฟลเดอร์ {directory} ===")
    
    try:
        items = os.listdir(directory)
        
        if not items:
            print("ไม่มีไฟล์ในโฟลเดอร์นี้")
            return
        
        # แยกโฟลเดอร์และไฟล์
        folders = []
        files = []
        
        for item in items:
            item_path = os.path.join(directory, item)
            if os.path.isdir(item_path):
                folders.append(item)
            else:
                files.append(item)
        
        # แสดงโฟลเดอร์
        if folders:
            print("📁 โฟลเดอร์:")
            for folder in sorted(folders):
                print(f"   📁 {folder}/")
        
        # แสดงไฟล์
        if files:
            print("📄 ไฟล์:")
            for file in sorted(files):
                try:
                    file_path = os.path.join(directory, file)
                    size = os.path.getsize(file_path)
                    modified = datetime.fromtimestamp(os.path.getmtime(file_path))
                    print(f"   📄 {file} ({format_file_size(size)}, แก้ไข: {modified.strftime('%d/%m/%Y')})")
                except:
                    print(f"   📄 {file} (ไม่สามารถดูข้อมูลได้)")
        
        print(f"\nรวม: {len(folders)} โฟลเดอร์, {len(files)} ไฟล์")
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

def format_file_size(bytes):
    """แปลงขนาดไฟล์เป็นรูปแบบที่อ่านง่าย"""
    if bytes == 0:
        return "0 Bytes"
    
    k = 1024
    sizes = ["Bytes", "KB", "MB", "GB"]
    i = 0
    
    while bytes >= k and i < len(sizes) - 1:
        bytes /= k
        i += 1
    
    return f"{bytes:.2f} {sizes[i]}"

def safe_file_operation(filename, operation):
    """การทำงานกับไฟล์แบบปลอดภัย"""
    print(f"\n=== การทำงานกับไฟล์แบบปลอดภัย: {operation} ===")
    
    try:
        if operation == "read":
            if not os.path.exists(filename):
                print(f"ไฟล์ {filename} ไม่พบ")
                return None
            
            with open(filename, 'r', encoding='utf-8') as file:
                content = file.read()
                print(f"อ่านไฟล์ {filename} สำเร็จ")
                return content
                
        elif operation == "backup":
            if not os.path.exists(filename):
                print(f"ไฟล์ {filename} ไม่พบ")
                return False
            
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
            backup_name = f"{filename}.backup_{timestamp}"
            
            with open(filename, 'r', encoding='utf-8') as src:
                content = src.read()
            
            with open(backup_name, 'w', encoding='utf-8') as dst:
                dst.write(content)
            
            print(f"สำรองไฟล์เป็น {backup_name} สำเร็จ")
            return True
            
    except PermissionError:
        print(f"ไม่มีสิทธิ์เข้าถึงไฟล์ {filename}")
    except UnicodeDecodeError:
        print(f"ไม่สามารถอ่านไฟล์ {filename} ด้วย encoding UTF-8")
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
    
    return None

def main():
    """ฟังก์ชันหลักสำหรับรันตัวอย่าง"""
    print("🚀 Python File Operations Examples")
    print("==================================")
    
    # ทดสอบการอ่านไฟล์
    read_file_example()
    
    # ทดสอบการเขียนไฟล์
    write_file_example()
    
    # ทดสอบการเพิ่มข้อมูล
    append_file_example()
    
    # ทดสอบการอ่านทีละบรรทัด
    read_file_line_by_line()
    
    # ดูข้อมูลไฟล์
    get_file_info('output.txt')
    
    # คัดลอกไฟล์
    copy_file('output.txt', 'output_copy.txt')
    
    # แสดงรายการไฟล์
    list_files_in_directory()
    
    # ทดสอบการทำงานแบบปลอดภัย
    safe_file_operation('output.txt', 'read')
    safe_file_operation('output.txt', 'backup')
    
    print("\n✅ เสร็จสิ้นการทดสอบ!")

if __name__ == "__main__":
    main()