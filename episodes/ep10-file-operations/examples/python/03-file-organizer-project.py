# Episode 10: File Operations - Python Examples
# ตัวอย่างที่ 3: File Organizer Project (โปรเจกต์จัดระเบียบไฟล์)

import os
import shutil
import json
from datetime import datetime
from pathlib import Path
from collections import defaultdict

class FileOrganizer:
    """คลาสสำหรับจัดระเบียบไฟล์"""
    
    def __init__(self, source_directory="."):
        self.source_directory = Path(source_directory)
        self.file_types = {
            'images': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.svg', '.webp'],
            'documents': ['.pdf', '.doc', '.docx', '.txt', '.rtf', '.odt'],
            'spreadsheets': ['.xls', '.xlsx', '.csv', '.ods'],
            'presentations': ['.ppt', '.pptx', '.odp'],
            'videos': ['.mp4', '.avi', '.mkv', '.mov', '.wmv', '.flv', '.webm'],
            'audio': ['.mp3', '.wav', '.flac', '.aac', '.ogg', '.wma'],
            'archives': ['.zip', '.rar', '.7z', '.tar', '.gz', '.bz2'],
            'code': ['.py', '.js', '.html', '.css', '.java', '.cpp', '.c', '.php'],
            'executables': ['.exe', '.msi', '.deb', '.rpm', '.dmg', '.app']
        }
        self.stats = defaultdict(int)
        self.log = []
    
    def get_file_category(self, file_path):
        """หาประเภทของไฟล์"""
        extension = file_path.suffix.lower()
        
        for category, extensions in self.file_types.items():
            if extension in extensions:
                return category
        
        return 'others'
    
    def create_organized_structure(self, target_directory):
        """สร้างโครงสร้างโฟลเดอร์สำหรับจัดระเบียบ"""
        target_path = Path(target_directory)
        
        print(f"🏗️  สร้างโครงสร้างโฟลเดอร์ใน {target_path}")
        
        try:
            # สร้างโฟลเดอร์หลัก
            target_path.mkdir(exist_ok=True)
            
            # สร้างโฟลเดอร์ย่อยสำหรับแต่ละประเภท
            for category in self.file_types.keys():
                category_path = target_path / category
                category_path.mkdir(exist_ok=True)
                print(f"   📁 สร้างโฟลเดอร์: {category}")
            
            # สร้างโฟลเดอร์ others
            others_path = target_path / 'others'
            others_path.mkdir(exist_ok=True)
            print(f"   📁 สร้างโฟลเดอร์: others")
            
            return True
            
        except Exception as e:
            print(f"❌ เกิดข้อผิดพลาดในการสร้างโครงสร้าง: {e}")
            return False
    
    def scan_files(self):
        """สแกนไฟล์ในโฟลเดอร์"""
        print(f"🔍 สแกนไฟล์ใน {self.source_directory}")
        
        files_found = []
        
        try:
            for item in self.source_directory.iterdir():
                if item.is_file():
                    category = self.get_file_category(item)
                    files_found.append({
                        'path': item,
                        'name': item.name,
                        'size': item.stat().st_size,
                        'category': category,
                        'modified': datetime.fromtimestamp(item.stat().st_mtime)
                    })
                    self.stats[category] += 1
            
            print(f"📊 พบไฟล์ทั้งหมด: {len(files_found)} ไฟล์")
            
            # แสดงสถิติตามประเภท
            for category, count in self.stats.items():
                if count > 0:
                    print(f"   {category}: {count} ไฟล์")
            
            return files_found
            
        except Exception as e:
            print(f"❌ เกิดข้อผิดพลาดในการสแกน: {e}")
            return []
    
    def organize_files(self, target_directory, copy_mode=True):
        """จัดระเบียบไฟล์"""
        print(f"\n📦 เริ่มจัดระเบียบไฟล์...")
        print(f"โหมด: {'คัดลอก' if copy_mode else 'ย้าย'}")
        
        target_path = Path(target_directory)
        
        # สร้างโครงสร้างโฟลเดอร์
        if not self.create_organized_structure(target_path):
            return False
        
        # สแกนไฟล์
        files = self.scan_files()
        
        if not files:
            print("ไม่พบไฟล์ที่จะจัดระเบียบ")
            return False
        
        # จัดระเบียบไฟล์
        success_count = 0
        error_count = 0
        
        for file_info in files:
            try:
                source_path = file_info['path']
                category = file_info['category']
                
                # สร้าง path ปลายทาง
                target_category_path = target_path / category
                target_file_path = target_category_path / source_path.name
                
                # ตรวจสอบว่าไฟล์ซ้ำหรือไม่
                if target_file_path.exists():
                    # เพิ่มหมายเลขท้ายชื่อไฟล์
                    counter = 1
                    stem = target_file_path.stem
                    suffix = target_file_path.suffix
                    
                    while target_file_path.exists():
                        new_name = f"{stem}_{counter}{suffix}"
                        target_file_path = target_category_path / new_name
                        counter += 1
                
                # คัดลอกหรือย้ายไฟล์
                if copy_mode:
                    shutil.copy2(source_path, target_file_path)
                    action = "คัดลอก"
                else:
                    shutil.move(str(source_path), str(target_file_path))
                    action = "ย้าย"
                
                # บันทึก log
                log_entry = {
                    'timestamp': datetime.now().isoformat(),
                    'action': action,
                    'source': str(source_path),
                    'target': str(target_file_path),
                    'category': category,
                    'size': file_info['size']
                }
                self.log.append(log_entry)
                
                print(f"✅ {action} {source_path.name} -> {category}/")
                success_count += 1
                
            except Exception as e:
                print(f"❌ ไม่สามารถจัดการ {file_info['name']}: {e}")
                error_count += 1
        
        print(f"\n📊 สรุปผลลัพธ์:")
        print(f"   ✅ สำเร็จ: {success_count} ไฟล์")
        print(f"   ❌ ล้มเหลว: {error_count} ไฟล์")
        
        return success_count > 0
    
    def generate_report(self, report_file="organization_report.json"):
        """สร้างรายงานการจัดระเบียบ"""
        print(f"\n📄 สร้างรายงาน: {report_file}")
        
        try:
            report = {
                'timestamp': datetime.now().isoformat(),
                'source_directory': str(self.source_directory),
                'total_files_processed': len(self.log),
                'statistics': dict(self.stats),
                'operations': self.log
            }
            
            with open(report_file, 'w', encoding='utf-8') as file:
                json.dump(report, file, ensure_ascii=False, indent=2)
            
            print(f"✅ สร้างรายงานสำเร็จ: {report_file}")
            return True
            
        except Exception as e:
            print(f"❌ ไม่สามารถสร้างรายงานได้: {e}")
            return False
    
    def cleanup_empty_folders(self, directory):
        """ลบโฟลเดอร์ว่าง"""
        print(f"\n🧹 ลบโฟลเดอร์ว่างใน {directory}")
        
        try:
            directory_path = Path(directory)
            removed_count = 0
            
            # หาโฟลเดอร์ว่าง
            for item in directory_path.rglob('*'):
                if item.is_dir():
                    try:
                        # ลองลบโฟลเดอร์ (จะสำเร็จถ้าว่าง)
                        item.rmdir()
                        print(f"🗑️  ลบโฟลเดอร์ว่าง: {item.name}")
                        removed_count += 1
                    except OSError:
                        # โฟลเดอร์ไม่ว่าง
                        pass
            
            print(f"📊 ลบโฟลเดอร์ว่างทั้งหมด: {removed_count} โฟลเดอร์")
            return removed_count
            
        except Exception as e:
            print(f"❌ เกิดข้อผิดพลาด: {e}")
            return 0
    
    def show_disk_usage(self, directory):
        """แสดงการใช้งาน disk space"""
        print(f"\n💾 การใช้งาน Disk Space ใน {directory}")
        
        try:
            directory_path = Path(directory)
            category_sizes = defaultdict(int)
            total_size = 0
            
            for item in directory_path.rglob('*'):
                if item.is_file():
                    size = item.stat().st_size
                    category = item.parent.name
                    category_sizes[category] += size
                    total_size += size
            
            print(f"📊 ขนาดรวม: {self.format_size(total_size)}")
            print("📁 แยกตามประเภท:")
            
            # เรียงตามขนาด
            sorted_categories = sorted(category_sizes.items(), 
                                     key=lambda x: x[1], reverse=True)
            
            for category, size in sorted_categories:
                percentage = (size / total_size * 100) if total_size > 0 else 0
                print(f"   {category}: {self.format_size(size)} ({percentage:.1f}%)")
            
        except Exception as e:
            print(f"❌ เกิดข้อผิดพลาด: {e}")
    
    def format_size(self, bytes):
        """แปลงขนาดไฟล์เป็นรูปแบบที่อ่านง่าย"""
        if bytes == 0:
            return "0 B"
        
        units = ["B", "KB", "MB", "GB", "TB"]
        i = 0
        
        while bytes >= 1024 and i < len(units) - 1:
            bytes /= 1024
            i += 1
        
        return f"{bytes:.2f} {units[i]}"

def create_sample_files():
    """สร้างไฟล์ตัวอย่างสำหรับทดสอบ"""
    print("🏗️  สร้างไฟล์ตัวอย่างสำหรับทดสอบ...")
    
    sample_files = [
        ("document1.pdf", "นี่คือไฟล์ PDF ตัวอย่าง"),
        ("image1.jpg", "fake image data"),
        ("video1.mp4", "fake video data"),
        ("music1.mp3", "fake audio data"),
        ("code1.py", "print('Hello World')"),
        ("data.csv", "name,age\nJohn,25\nJane,30"),
        ("archive.zip", "fake zip data"),
        ("presentation.pptx", "fake presentation data"),
        ("spreadsheet.xlsx", "fake excel data"),
        ("readme.txt", "นี่คือไฟล์ README")
    ]
    
    try:
        for filename, content in sample_files:
            with open(filename, 'w', encoding='utf-8') as file:
                file.write(content)
            print(f"✅ สร้าง: {filename}")
        
        print(f"📊 สร้างไฟล์ตัวอย่างทั้งหมด: {len(sample_files)} ไฟล์")
        return True
        
    except Exception as e:
        print(f"❌ เกิดข้อผิดพลาด: {e}")
        return False

def interactive_menu():
    """เมนูแบบ interactive"""
    organizer = FileOrganizer()
    
    while True:
        print("\n" + "="*50)
        print("📁 File Organizer - เครื่องมือจัดระเบียบไฟล์")
        print("="*50)
        print("1. 🔍 สแกนไฟล์ในโฟลเดอร์ปัจจุบัน")
        print("2. 📦 จัดระเบียบไฟล์ (คัดลอก)")
        print("3. 🚚 จัดระเบียบไฟล์ (ย้าย)")
        print("4. 📄 สร้างรายงาน")
        print("5. 🧹 ลบโฟลเดอร์ว่าง")
        print("6. 💾 แสดงการใช้งาน Disk Space")
        print("7. 🏗️  สร้างไฟล์ตัวอย่าง")
        print("0. 🚪 ออกจากโปรแกรม")
        print("="*50)
        
        choice = input("เลือกตัวเลือก (0-7): ").strip()
        
        if choice == "1":
            organizer.scan_files()
            
        elif choice == "2":
            target = input("โฟลเดอร์ปลายทาง (เช่น organized_files): ").strip()
            if target:
                organizer.organize_files(target, copy_mode=True)
            else:
                print("❌ กรุณาระบุโฟลเดอร์ปลายทาง")
                
        elif choice == "3":
            target = input("โฟลเดอร์ปลายทาง (เช่น organized_files): ").strip()
            if target:
                confirm = input("⚠️  คุณแน่ใจหรือไม่ที่จะย้ายไฟล์? (y/N): ").strip().lower()
                if confirm in ['y', 'yes']:
                    organizer.organize_files(target, copy_mode=False)
                else:
                    print("ยกเลิกการย้ายไฟล์")
            else:
                print("❌ กรุณาระบุโฟลเดอร์ปลายทาง")
                
        elif choice == "4":
            report_file = input("ชื่อไฟล์รายงาน (กด Enter สำหรับ organization_report.json): ").strip()
            if not report_file:
                report_file = "organization_report.json"
            organizer.generate_report(report_file)
            
        elif choice == "5":
            directory = input("โฟลเดอร์ที่ต้องการลบโฟลเดอร์ว่าง (กด Enter สำหรับโฟลเดอร์ปัจจุบัน): ").strip()
            if not directory:
                directory = "."
            organizer.cleanup_empty_folders(directory)
            
        elif choice == "6":
            directory = input("โฟลเดอร์ที่ต้องการดู (กด Enter สำหรับโฟลเดอร์ปัจจุบัน): ").strip()
            if not directory:
                directory = "."
            organizer.show_disk_usage(directory)
            
        elif choice == "7":
            create_sample_files()
            
        elif choice == "0":
            print("👋 ขอบคุณที่ใช้งาน File Organizer!")
            break
            
        else:
            print("❌ ตัวเลือกไม่ถูกต้อง กรุณาเลือกใหม่")
        
        input("\nกด Enter เพื่อดำเนินการต่อ...")

def main():
    """ฟังก์ชันหลัก"""
    print("🚀 File Organizer Project")
    print("========================")
    
    # ทดสอบแบบอัตโนมัติ
    print("\n🧪 ทดสอบการทำงานแบบอัตโนมัติ:")
    
    # สร้างไฟล์ตัวอย่าง
    create_sample_files()
    
    # สร้าง organizer
    organizer = FileOrganizer()
    
    # จัดระเบียบไฟล์
    organizer.organize_files("organized_files", copy_mode=True)
    
    # สร้างรายงาน
    organizer.generate_report()
    
    # แสดงการใช้งาน disk space
    organizer.show_disk_usage("organized_files")
    
    print("\n" + "="*50)
    print("🎯 ทดสอบเสร็จสิ้น! ต้องการใช้งานแบบ Interactive หรือไม่?")
    
    choice = input("เริ่ม Interactive Mode? (y/N): ").strip().lower()
    if choice in ['y', 'yes']:
        interactive_menu()

if __name__ == "__main__":
    main()