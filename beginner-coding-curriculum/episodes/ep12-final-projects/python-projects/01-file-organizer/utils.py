"""
Utility functions for File Organizer
ฟังก์ชันช่วยสำหรับโปรแกรมจัดระเบียบไฟล์
"""

import os
import json
import shutil
from datetime import datetime
from pathlib import Path
from config import FILE_CATEGORIES, UNKNOWN_FOLDER, COLORS, LOG_SETTINGS

def print_colored(message, color='WHITE'):
    """แสดงข้อความสีใน terminal"""
    print(f"{COLORS[color]}{message}{COLORS['END']}")

def get_file_category(file_extension):
    """
    จำแนกประเภทไฟล์จาก extension
    
    Args:
        file_extension (str): นามสกุลไฟล์ (เช่น '.jpg')
    
    Returns:
        str: ประเภทไฟล์ หรือ 'Others' ถ้าไม่รู้จัก
    """
    file_extension = file_extension.lower()
    
    for category, extensions in FILE_CATEGORIES.items():
        if file_extension in extensions:
            return category
    
    return UNKNOWN_FOLDER

def create_safe_filename(filepath, destination_dir):
    """
    สร้างชื่อไฟล์ที่ปลอดภัย (ไม่ซ้ำกับไฟล์ที่มีอยู่)
    
    Args:
        filepath (Path): path ของไฟล์ต้นฉบับ
        destination_dir (Path): โฟลเดอร์ปลายทาง
    
    Returns:
        Path: path ของไฟล์ใหม่ที่ไม่ซ้ำ
    """
    filename = filepath.name
    name_without_ext = filepath.stem
    extension = filepath.suffix
    
    destination_path = destination_dir / filename
    counter = 1
    
    # ถ้าไฟล์ซ้ำ ให้เพิ่มหมายเลขต่อท้าย
    while destination_path.exists():
        new_filename = f"{name_without_ext}_{counter}{extension}"
        destination_path = destination_dir / new_filename
        counter += 1
    
    return destination_path

def get_file_info(filepath):
    """
    ดึงข้อมูลของไฟล์
    
    Args:
        filepath (Path): path ของไฟล์
    
    Returns:
        dict: ข้อมูลไฟล์
    """
    try:
        stat = filepath.stat()
        return {
            'name': filepath.name,
            'size': stat.st_size,
            'modified': datetime.fromtimestamp(stat.st_mtime).strftime('%Y-%m-%d %H:%M:%S'),
            'extension': filepath.suffix.lower(),
            'category': get_file_category(filepath.suffix)
        }
    except Exception as e:
        return {
            'name': filepath.name,
            'size': 0,
            'modified': 'Unknown',
            'extension': filepath.suffix.lower(),
            'category': UNKNOWN_FOLDER,
            'error': str(e)
        }

def format_file_size(size_bytes):
    """
    แปลงขนาดไฟล์เป็นรูปแบบที่อ่านง่าย
    
    Args:
        size_bytes (int): ขนาดไฟล์ในหน่วย bytes
    
    Returns:
        str: ขนาดไฟล์ในรูปแบบที่อ่านง่าย
    """
    if size_bytes == 0:
        return "0 B"
    
    size_names = ["B", "KB", "MB", "GB", "TB"]
    i = 0
    
    while size_bytes >= 1024 and i < len(size_names) - 1:
        size_bytes /= 1024.0
        i += 1
    
    return f"{size_bytes:.1f} {size_names[i]}"

def load_log(log_path):
    """
    โหลดข้อมูล log จากไฟล์
    
    Args:
        log_path (Path): path ของไฟล์ log
    
    Returns:
        list: รายการ log entries
    """
    try:
        if log_path.exists():
            with open(log_path, 'r', encoding='utf-8') as f:
                return json.load(f)
        return []
    except Exception as e:
        print_colored(f"ไม่สามารถโหลด log ได้: {e}", 'RED')
        return []

def save_log(log_path, log_data):
    """
    บันทึกข้อมูล log ลงไฟล์
    
    Args:
        log_path (Path): path ของไฟล์ log
        log_data (list): รายการ log entries
    """
    try:
        # จำกัดจำนวน log entries
        max_entries = LOG_SETTINGS['max_log_entries']
        if len(log_data) > max_entries:
            log_data = log_data[-max_entries:]
        
        with open(log_path, 'w', encoding='utf-8') as f:
            json.dump(log_data, f, ensure_ascii=False, indent=2)
    except Exception as e:
        print_colored(f"ไม่สามารถบันทึก log ได้: {e}", 'RED')

def log_operation(log_path, operation, source_path, destination_path=None, error=None):
    """
    บันทึกการทำงานลง log
    
    Args:
        log_path (Path): path ของไฟล์ log
        operation (str): ประเภทการทำงาน (organize, undo)
        source_path (Path): path ต้นทาง
        destination_path (Path): path ปลายทาง (optional)
        error (str): ข้อผิดพลาด (optional)
    """
    log_data = load_log(log_path)
    
    entry = {
        'timestamp': datetime.now().strftime(LOG_SETTINGS['date_format']),
        'operation': operation,
        'source': str(source_path),
        'destination': str(destination_path) if destination_path else None,
        'error': error
    }
    
    log_data.append(entry)
    save_log(log_path, log_data)

def show_progress_bar(current, total, prefix='Progress', length=50):
    """
    แสดง progress bar
    
    Args:
        current (int): ความคืบหน้าปัจจุบัน
        total (int): ความคืบหน้าทั้งหมด
        prefix (str): ข้อความนำหน้า
        length (int): ความยาวของ progress bar
    """
    if total == 0:
        return
    
    percent = (current / total) * 100
    filled_length = int(length * current // total)
    bar = '█' * filled_length + '-' * (length - filled_length)
    
    print(f'\r{prefix}: |{bar}| {percent:.1f}% ({current}/{total})', end='', flush=True)
    
    if current == total:
        print()  # New line when complete

def get_directory_stats(directory_path):
    """
    ดึงสถิติของโฟลเดอร์
    
    Args:
        directory_path (Path): path ของโฟลเดอร์
    
    Returns:
        dict: สถิติของโฟลเดอร์
    """
    stats = {
        'total_files': 0,
        'total_size': 0,
        'categories': {},
        'largest_file': None,
        'oldest_file': None,
        'newest_file': None
    }
    
    try:
        for item in directory_path.iterdir():
            if item.is_file():
                file_info = get_file_info(item)
                category = file_info['category']
                
                stats['total_files'] += 1
                stats['total_size'] += file_info['size']
                
                # นับตามประเภท
                if category not in stats['categories']:
                    stats['categories'][category] = {'count': 0, 'size': 0}
                
                stats['categories'][category]['count'] += 1
                stats['categories'][category]['size'] += file_info['size']
                
                # หาไฟล์ที่ใหญ่ที่สุด
                if not stats['largest_file'] or file_info['size'] > stats['largest_file']['size']:
                    stats['largest_file'] = file_info
                
                # หาไฟล์เก่าที่สุดและใหม่ที่สุด
                modified_time = item.stat().st_mtime
                if not stats['oldest_file'] or modified_time < stats['oldest_file']['modified_time']:
                    stats['oldest_file'] = {**file_info, 'modified_time': modified_time}
                
                if not stats['newest_file'] or modified_time > stats['newest_file']['modified_time']:
                    stats['newest_file'] = {**file_info, 'modified_time': modified_time}
    
    except Exception as e:
        print_colored(f"ไม่สามารถดึงสถิติได้: {e}", 'RED')
    
    return stats

def display_stats(stats):
    """
    แสดงสถิติของโฟลเดอร์
    
    Args:
        stats (dict): สถิติที่ได้จาก get_directory_stats
    """
    print_colored("\n📊 สถิติโฟลเดอร์", 'CYAN')
    print_colored("=" * 50, 'CYAN')
    
    print(f"📁 จำนวนไฟล์ทั้งหมด: {stats['total_files']}")
    print(f"💾 ขนาดรวม: {format_file_size(stats['total_size'])}")
    
    if stats['categories']:
        print_colored("\n📂 แยกตามประเภท:", 'YELLOW')
        for category, info in sorted(stats['categories'].items()):
            percentage = (info['count'] / stats['total_files']) * 100
            print(f"  {category}: {info['count']} ไฟล์ ({percentage:.1f}%) - {format_file_size(info['size'])}")
    
    if stats['largest_file']:
        print_colored(f"\n🏆 ไฟล์ใหญ่ที่สุด: {stats['largest_file']['name']} ({format_file_size(stats['largest_file']['size'])})", 'GREEN')
    
    if stats['oldest_file']:
        print_colored(f"⏰ ไฟล์เก่าที่สุด: {stats['oldest_file']['name']} ({stats['oldest_file']['modified']})", 'PURPLE')
    
    if stats['newest_file']:
        print_colored(f"🆕 ไฟล์ใหม่ที่สุด: {stats['newest_file']['name']} ({stats['newest_file']['modified']})", 'BLUE')

def confirm_action(message):
    """
    ขอยืนยันการทำงานจากผู้ใช้
    
    Args:
        message (str): ข้อความที่ต้องการยืนยัน
    
    Returns:
        bool: True ถ้าผู้ใช้ยืนยัน, False ถ้าไม่ยืนยัน
    """
    while True:
        response = input(f"{message} (y/n): ").lower().strip()
        if response in ['y', 'yes', 'ใช่']:
            return True
        elif response in ['n', 'no', 'ไม่']:
            return False
        else:
            print("กรุณาตอบ y (ใช่) หรือ n (ไม่)")

def validate_directory(directory_path):
    """
    ตรวจสอบความถูกต้องของโฟลเดอร์
    
    Args:
        directory_path (str): path ของโฟลเดอร์
    
    Returns:
        tuple: (is_valid, error_message)
    """
    try:
        path = Path(directory_path)
        
        if not path.exists():
            return False, "โฟลเดอร์ไม่มีอยู่จริง"
        
        if not path.is_dir():
            return False, "path ที่ระบุไม่ใช่โฟลเดอร์"
        
        # ตรวจสอบสิทธิ์การเขียน
        test_file = path / '.test_write_permission'
        try:
            test_file.touch()
            test_file.unlink()
        except PermissionError:
            return False, "ไม่มีสิทธิ์เขียนในโฟลเดอร์นี้"
        
        return True, None
        
    except Exception as e:
        return False, f"เกิดข้อผิดพลาด: {str(e)}"