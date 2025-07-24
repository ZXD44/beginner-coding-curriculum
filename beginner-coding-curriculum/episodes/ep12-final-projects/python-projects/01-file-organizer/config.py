"""
Configuration file for File Organizer
ไฟล์การตั้งค่าสำหรับโปรแกรมจัดระเบียบไฟล์
"""

# การจำแนกประเภทไฟล์ตาม extension
FILE_CATEGORIES = {
    'Images': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.svg', '.webp', '.ico'],
    'Documents': ['.pdf', '.doc', '.docx', '.txt', '.rtf', '.odt', '.pages'],
    'Spreadsheets': ['.xls', '.xlsx', '.csv', '.ods', '.numbers'],
    'Presentations': ['.ppt', '.pptx', '.odp', '.key'],
    'Videos': ['.mp4', '.avi', '.mkv', '.mov', '.wmv', '.flv', '.webm', '.m4v'],
    'Audio': ['.mp3', '.wav', '.flac', '.aac', '.ogg', '.wma', '.m4a'],
    'Archives': ['.zip', '.rar', '.7z', '.tar', '.gz', '.bz2', '.xz'],
    'Code': ['.py', '.js', '.html', '.css', '.java', '.cpp', '.c', '.php', '.rb', '.go'],
    'Executables': ['.exe', '.msi', '.deb', '.rpm', '.dmg', '.pkg', '.app'],
    'Fonts': ['.ttf', '.otf', '.woff', '.woff2', '.eot']
}

# โฟลเดอร์เริ่มต้นสำหรับแต่ละประเภท
DEFAULT_FOLDERS = {
    'Images': 'Images',
    'Documents': 'Documents', 
    'Spreadsheets': 'Documents/Spreadsheets',
    'Presentations': 'Documents/Presentations',
    'Videos': 'Videos',
    'Audio': 'Audio',
    'Archives': 'Archives',
    'Code': 'Code',
    'Executables': 'Programs',
    'Fonts': 'Fonts'
}

# โฟลเดอร์สำหรับไฟล์ที่ไม่รู้จักประเภท
UNKNOWN_FOLDER = 'Others'

# ไฟล์และโฟลเดอร์ที่ไม่ต้องจัดระเบียบ
IGNORE_ITEMS = [
    '.DS_Store',           # macOS system file
    'Thumbs.db',          # Windows thumbnail cache
    '.organizer_log.json', # Log file ของโปรแกรมเรา
    'desktop.ini',        # Windows folder settings
    '.git',               # Git repository
    '.gitignore',         # Git ignore file
    '__pycache__',        # Python cache
    'node_modules',       # Node.js modules
]

# การตั้งค่าการทำงาน
SETTINGS = {
    'create_date_folders': False,    # สร้างโฟลเดอร์ตามวันที่หรือไม่
    'handle_duplicates': True,       # จัดการไฟล์ชื่อซ้ำ
    'backup_enabled': True,          # สร้าง backup ก่อนจัดระเบียบ
    'log_enabled': True,             # บันทึก log การทำงาน
    'confirm_before_organize': True, # ขอยืนยันก่อนจัดระเบียบ
    'show_progress': True,           # แสดง progress bar
}

# การตั้งค่า log
LOG_SETTINGS = {
    'log_file': '.organizer_log.json',
    'max_log_entries': 1000,
    'date_format': '%Y-%m-%d %H:%M:%S'
}

# ข้อความแสดงผล
MESSAGES = {
    'welcome': '🗂️  File Organizer - โปรแกรมจัดระเบียบไฟล์อัตโนมัติ',
    'select_directory': 'กรุณาเลือกโฟลเดอร์ที่ต้องการจัดระเบียบ:',
    'organizing': 'กำลังจัดระเบียบไฟล์...',
    'completed': '✅ จัดระเบียบไฟล์เสร็จสิ้น!',
    'no_files': 'ไม่พบไฟล์ที่ต้องจัดระเบียบ',
    'error': '❌ เกิดข้อผิดพลาด:',
    'confirm': 'ต้องการดำเนินการต่อหรือไม่? (y/n): ',
    'cancelled': 'ยกเลิกการจัดระเบียบ',
    'undo_success': '✅ ยกเลิกการจัดระเบียบเสร็จสิ้น!',
    'no_undo_data': 'ไม่พบข้อมูลการจัดระเบียบที่สามารถยกเลิกได้'
}

# สีสำหรับแสดงผลใน terminal (ANSI colors)
COLORS = {
    'RED': '\033[91m',
    'GREEN': '\033[92m', 
    'YELLOW': '\033[93m',
    'BLUE': '\033[94m',
    'PURPLE': '\033[95m',
    'CYAN': '\033[96m',
    'WHITE': '\033[97m',
    'BOLD': '\033[1m',
    'END': '\033[0m'
}