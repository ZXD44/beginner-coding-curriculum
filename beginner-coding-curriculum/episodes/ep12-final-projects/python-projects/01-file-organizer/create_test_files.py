#!/usr/bin/env python3
"""
สคริปต์สำหรับสร้างไฟล์ทดสอบ File Organizer
"""

import os
from pathlib import Path

def create_test_files():
    """สร้างไฟล์ทดสอบในโฟลเดอร์ test_files"""
    
    # สร้างโฟลเดอร์ test_files
    test_dir = Path('test_files')
    test_dir.mkdir(exist_ok=True)
    
    # รายการไฟล์ทดสอบ
    test_files = [
        # Images
        'vacation_photo.jpg',
        'profile_picture.png',
        'logo.svg',
        'screenshot.gif',
        
        # Documents
        'resume.pdf',
        'report.docx',
        'notes.txt',
        'manual.rtf',
        
        # Spreadsheets
        'budget.xlsx',
        'data.csv',
        'inventory.ods',
        
        # Presentations
        'presentation.pptx',
        'slides.odp',
        'keynote.key',
        
        # Videos
        'tutorial.mp4',
        'movie.avi',
        'clip.mov',
        
        # Audio
        'song.mp3',
        'podcast.wav',
        'sound.flac',
        
        # Archives
        'backup.zip',
        'files.rar',
        'archive.7z',
        
        # Code
        'script.py',
        'webpage.html',
        'styles.css',
        'app.js',
        
        # Executables
        'installer.exe',
        'program.msi',
        
        # Others
        'unknown.xyz',
        'data.bin'
    ]
    
    print("🔧 กำลังสร้างไฟล์ทดสอบ...")
    
    for filename in test_files:
        file_path = test_dir / filename
        
        # สร้างไฟล์ว่างพร้อมเนื้อหาตัวอย่าง
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(f"This is a test file: {filename}\n")
            f.write(f"Created for File Organizer testing\n")
            f.write(f"File type: {file_path.suffix}\n")
        
        print(f"✅ สร้างไฟล์: {filename}")
    
    print(f"\n🎉 สร้างไฟล์ทดสอบเสร็จสิ้น!")
    print(f"📁 ไฟล์ทั้งหมด {len(test_files)} ไฟล์ อยู่ในโฟลเดอร์ 'test_files'")
    print(f"💡 ใช้คำสั่ง: python file_organizer.py")
    print(f"   แล้วเลือกโฟลเดอร์ 'test_files' เพื่อทดสอบ")

if __name__ == "__main__":
    create_test_files()