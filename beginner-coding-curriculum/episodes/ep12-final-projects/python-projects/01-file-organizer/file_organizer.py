#!/usr/bin/env python3
"""
File Organizer - โปรแกรมจัดระเบียบไฟล์อัตโนมัติ
โปรแกรมนี้จะช่วยจัดระเบียบไฟล์ในโฟลเดอร์ที่ระบุ โดยแยกไฟล์ตามประเภทไปยังโฟลเดอร์ย่อยต่างๆ

Author: Beginner Coding Curriculum
Version: 1.0
"""

import os
import sys
import shutil
from pathlib import Path
from datetime import datetime

# Import modules ของเรา
from config import (
    DEFAULT_FOLDERS, IGNORE_ITEMS, SETTINGS, MESSAGES, 
    LOG_SETTINGS, UNKNOWN_FOLDER
)
from utils import (
    print_colored, get_file_category, create_safe_filename,
    get_file_info, load_log, save_log, log_operation,
    show_progress_bar, get_directory_stats, display_stats,
    confirm_action, validate_directory
)

class FileOrganizer:
    """คลาสหลักสำหรับจัดระเบียบไฟล์"""
    
    def __init__(self, directory_path):
        """
        สร้าง FileOrganizer instance
        
        Args:
            directory_path (str): path ของโฟลเดอร์ที่ต้องการจัดระเบียบ
        """
        self.directory = Path(directory_path)
        self.log_path = self.directory / LOG_SETTINGS['log_file']
        self.organized_files = []
        
    def scan_files(self):
        """
        สแกนไฟล์ทั้งหมดในโฟลเดอร์
        
        Returns:
            list: รายการไฟล์ที่ต้องจัดระเบียบ
        """
        files_to_organize = []
        
        try:
            for item in self.directory.iterdir():
                # ข้ามโฟลเดอร์และไฟล์ที่ไม่ต้องจัดระเบียบ
                if (item.is_file() and 
                    item.name not in IGNORE_ITEMS and 
                    not item.name.startswith('.')):
                    
                    files_to_organize.append(item)
                    
        except PermissionError:
            print_colored("ไม่มีสิทธิ์เข้าถึงโฟลเดอร์บางส่วน", 'YELLOW')
        except Exception as e:
            print_colored(f"เกิดข้อผิดพลาดในการสแกนไฟล์: {e}", 'RED')
        
        return files_to_organize
    
    def create_category_folders(self, categories):
        """
        สร้างโฟลเดอร์สำหรับแต่ละประเภทไฟล์
        
        Args:
            categories (set): ประเภทไฟล์ที่พบ
        """
        for category in categories:
            folder_name = DEFAULT_FOLDERS.get(category, category)
            folder_path = self.directory / folder_name
            
            try:
                folder_path.mkdir(parents=True, exist_ok=True)
                print_colored(f"📁 สร้างโฟลเดอร์: {folder_name}", 'BLUE')
            except Exception as e:
                print_colored(f"ไม่สามารถสร้างโฟลเดอร์ {folder_name}: {e}", 'RED')
    
    def move_file(self, file_path, category):
        """
        ย้ายไฟล์ไปยังโฟลเดอร์ที่เหมาะสม
        
        Args:
            file_path (Path): path ของไฟล์
            category (str): ประเภทไฟล์
        
        Returns:
            bool: True ถ้าย้ายสำเร็จ, False ถ้าไม่สำเร็จ
        """
        try:
            # หาโฟลเดอร์ปลายทาง
            folder_name = DEFAULT_FOLDERS.get(category, category)
            destination_dir = self.directory / folder_name
            
            # สร้างชื่อไฟล์ที่ปลอดภัย (ไม่ซ้ำ)
            if SETTINGS['handle_duplicates']:
                destination_path = create_safe_filename(file_path, destination_dir)
            else:
                destination_path = destination_dir / file_path.name
            
            # ย้ายไฟล์
            shutil.move(str(file_path), str(destination_path))
            
            # บันทึก log
            if SETTINGS['log_enabled']:
                log_operation(self.log_path, 'organize', file_path, destination_path)
            
            # เก็บข้อมูลสำหรับ undo
            self.organized_files.append({
                'original_path': str(file_path),
                'new_path': str(destination_path),
                'category': category
            })
            
            return True
            
        except FileExistsError:
            print_colored(f"ไฟล์ {file_path.name} มีอยู่แล้วในโฟลเดอร์ปลายทาง", 'YELLOW')
            if SETTINGS['log_enabled']:
                log_operation(self.log_path, 'organize', file_path, error="File exists")
            return False
            
        except PermissionError:
            print_colored(f"ไม่มีสิทธิ์ย้ายไฟล์ {file_path.name}", 'RED')
            if SETTINGS['log_enabled']:
                log_operation(self.log_path, 'organize', file_path, error="Permission denied")
            return False
            
        except Exception as e:
            print_colored(f"ไม่สามารถย้ายไฟล์ {file_path.name}: {e}", 'RED')
            if SETTINGS['log_enabled']:
                log_operation(self.log_path, 'organize', file_path, error=str(e))
            return False
    
    def organize_files(self):
        """จัดระเบียบไฟล์ทั้งหมด"""
        print_colored(MESSAGES['welcome'], 'CYAN')
        print_colored("=" * 60, 'CYAN')
        
        # สแกนไฟล์
        print_colored("🔍 กำลังสแกนไฟล์...", 'YELLOW')
        files_to_organize = self.scan_files()
        
        if not files_to_organize:
            print_colored(MESSAGES['no_files'], 'YELLOW')
            return
        
        print_colored(f"พบไฟล์ที่ต้องจัดระเบียบ: {len(files_to_organize)} ไฟล์", 'GREEN')
        
        # แสดงสถิติก่อนจัดระเบียบ
        if SETTINGS.get('show_stats', True):
            stats = get_directory_stats(self.directory)
            display_stats(stats)
        
        # ขอยืนยันจากผู้ใช้
        if SETTINGS['confirm_before_organize']:
            if not confirm_action("ต้องการเริ่มจัดระเบียบไฟล์หรือไม่?"):
                print_colored(MESSAGES['cancelled'], 'YELLOW')
                return
        
        # จำแนกประเภทไฟล์
        categories = set()
        file_categories = {}
        
        for file_path in files_to_organize:
            category = get_file_category(file_path.suffix)
            categories.add(category)
            file_categories[file_path] = category
        
        # สร้างโฟลเดอร์
        print_colored("📁 กำลังสร้างโฟลเดอร์...", 'BLUE')
        self.create_category_folders(categories)
        
        # ย้ายไฟล์
        print_colored(MESSAGES['organizing'], 'GREEN')
        successful_moves = 0
        
        for i, file_path in enumerate(files_to_organize):
            if SETTINGS['show_progress']:
                show_progress_bar(i + 1, len(files_to_organize), 'จัดระเบียบ')
            
            category = file_categories[file_path]
            if self.move_file(file_path, category):
                successful_moves += 1
        
        # แสดงผลลัพธ์
        print_colored(f"\n{MESSAGES['completed']}", 'GREEN')
        print_colored(f"✅ ย้ายไฟล์สำเร็จ: {successful_moves}/{len(files_to_organize)}", 'GREEN')
        
        if successful_moves < len(files_to_organize):
            failed = len(files_to_organize) - successful_moves
            print_colored(f"❌ ย้ายไฟล์ไม่สำเร็จ: {failed}", 'RED')
        
        # บันทึกข้อมูลสำหรับ undo
        if self.organized_files:
            self.save_undo_data()
    
    def save_undo_data(self):
        """บันทึกข้อมูลสำหรับการ undo"""
        undo_file = self.directory / '.organizer_undo.json'
        undo_data = {
            'timestamp': datetime.now().isoformat(),
            'organized_files': self.organized_files
        }
        
        try:
            import json
            with open(undo_file, 'w', encoding='utf-8') as f:
                json.dump(undo_data, f, ensure_ascii=False, indent=2)
            print_colored("💾 บันทึกข้อมูลสำหรับ undo เรียบร้อย", 'BLUE')
        except Exception as e:
            print_colored(f"ไม่สามารถบันทึกข้อมูล undo: {e}", 'RED')
    
    def undo_organization(self):
        """ยกเลิกการจัดระเบียบ (ย้ายไฟล์กลับที่เดิม)"""
        undo_file = self.directory / '.organizer_undo.json'
        
        if not undo_file.exists():
            print_colored(MESSAGES['no_undo_data'], 'YELLOW')
            return
        
        try:
            import json
            with open(undo_file, 'r', encoding='utf-8') as f:
                undo_data = json.load(f)
            
            organized_files = undo_data.get('organized_files', [])
            
            if not organized_files:
                print_colored(MESSAGES['no_undo_data'], 'YELLOW')
                return
            
            print_colored(f"พบข้อมูลการจัดระเบียบ: {len(organized_files)} ไฟล์", 'BLUE')
            
            if not confirm_action("ต้องการยกเลิกการจัดระเบียบหรือไม่?"):
                print_colored("ยกเลิกการ undo", 'YELLOW')
                return
            
            print_colored("🔄 กำลังยกเลิกการจัดระเบียบ...", 'YELLOW')
            successful_undos = 0
            
            for i, file_info in enumerate(organized_files):
                if SETTINGS['show_progress']:
                    show_progress_bar(i + 1, len(organized_files), 'Undo')
                
                try:
                    current_path = Path(file_info['new_path'])
                    original_path = Path(file_info['original_path'])
                    
                    if current_path.exists():
                        shutil.move(str(current_path), str(original_path))
                        successful_undos += 1
                        
                        if SETTINGS['log_enabled']:
                            log_operation(self.log_path, 'undo', current_path, original_path)
                
                except Exception as e:
                    print_colored(f"ไม่สามารถย้าย {file_info['new_path']}: {e}", 'RED')
                    if SETTINGS['log_enabled']:
                        log_operation(self.log_path, 'undo', Path(file_info['new_path']), error=str(e))
            
            print_colored(f"\n{MESSAGES['undo_success']}", 'GREEN')
            print_colored(f"✅ ย้ายไฟล์กลับสำเร็จ: {successful_undos}/{len(organized_files)}", 'GREEN')
            
            # ลบไฟล์ undo
            undo_file.unlink()
            
            # ลบโฟลเดอร์ว่างที่เหลือ
            self.remove_empty_folders()
            
        except Exception as e:
            print_colored(f"เกิดข้อผิดพลาดในการ undo: {e}", 'RED')
    
    def remove_empty_folders(self):
        """ลบโฟลเดอร์ว่างที่เหลือหลังจาก undo"""
        try:
            for folder_name in DEFAULT_FOLDERS.values():
                folder_path = self.directory / folder_name
                if folder_path.exists() and folder_path.is_dir():
                    try:
                        # ลองลบโฟลเดอร์ (จะลบได้ก็ต่อเมื่อว่าง)
                        folder_path.rmdir()
                        print_colored(f"🗑️  ลบโฟลเดอร์ว่าง: {folder_name}", 'BLUE')
                    except OSError:
                        # โฟลเดอร์ไม่ว่าง ไม่ต้องทำอะไร
                        pass
        except Exception as e:
            print_colored(f"ไม่สามารถลบโฟลเดอร์ว่าง: {e}", 'YELLOW')
    
    def show_statistics(self):
        """แสดงสถิติของโฟลเดอร์"""
        stats = get_directory_stats(self.directory)
        display_stats(stats)
        
        # แสดงข้อมูล log ล่าสุด
        log_data = load_log(self.log_path)
        if log_data:
            print_colored(f"\n📝 การทำงานล่าสุด: {len(log_data)} รายการ", 'CYAN')
            
            # แสดง 5 รายการล่าสุด
            recent_logs = log_data[-5:]
            for log_entry in recent_logs:
                timestamp = log_entry['timestamp']
                operation = log_entry['operation']
                source = Path(log_entry['source']).name
                
                if log_entry.get('error'):
                    print_colored(f"  ❌ {timestamp} - {operation}: {source} (Error: {log_entry['error']})", 'RED')
                else:
                    print_colored(f"  ✅ {timestamp} - {operation}: {source}", 'GREEN')

def main():
    """ฟังก์ชันหลักของโปรแกรม"""
    print_colored(MESSAGES['welcome'], 'CYAN')
    print_colored("=" * 60, 'CYAN')
    
    # รับ path ของโฟลเดอร์จากผู้ใช้
    while True:
        directory_path = input(f"\n{MESSAGES['select_directory']} ").strip()
        
        if not directory_path:
            print_colored("กรุณาระบุ path ของโฟลเดอร์", 'RED')
            continue
        
        # ตรวจสอบความถูกต้องของโฟลเดอร์
        is_valid, error_message = validate_directory(directory_path)
        if not is_valid:
            print_colored(f"{MESSAGES['error']} {error_message}", 'RED')
            continue
        
        break
    
    # สร้าง FileOrganizer instance
    organizer = FileOrganizer(directory_path)
    
    # เมนูหลัก
    while True:
        print_colored("\n📋 เลือกการทำงาน:", 'CYAN')
        print("1. 🗂️  จัดระเบียบไฟล์")
        print("2. 🔄 ยกเลิกการจัดระเบียบ (Undo)")
        print("3. 📊 แสดงสถิติ")
        print("4. ❌ ออกจากโปรแกรม")
        
        choice = input("\nเลือกตัวเลข (1-4): ").strip()
        
        if choice == '1':
            organizer.organize_files()
        elif choice == '2':
            organizer.undo_organization()
        elif choice == '3':
            organizer.show_statistics()
        elif choice == '4':
            print_colored("👋 ขอบคุณที่ใช้งาน File Organizer!", 'GREEN')
            break
        else:
            print_colored("กรุณาเลือกตัวเลข 1-4", 'RED')

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print_colored("\n\n👋 โปรแกรมถูกยกเลิกโดยผู้ใช้", 'YELLOW')
    except Exception as e:
        print_colored(f"\n{MESSAGES['error']} {e}", 'RED')
        sys.exit(1)