#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ตัวอย่างที่ 1: Hello World - โปรแกรมแรกของทุกคน
Example 1: Hello World - Everyone's first program
"""

# การแสดงข้อความพื้นฐาน
print("🎉 ยินดีต้อนรับสู่ Python!")
print("🎉 Welcome to Python!")

# การแสดงข้อความหลายบรรทัด
print("=" * 40)
print("นี่คือโปรแกรม Python แรกของคุณ!")
print("This is your first Python program!")
print("=" * 40)

# การใช้ตัวแปรเก็บข้อความ
greeting = "สวัสดีโลก!"
english_greeting = "Hello World!"

print(greeting)
print(english_greeting)

# การรวมข้อความ (String Concatenation)
name = "นักเรียนใหม่"
message = "สวัสดี " + name + "!"
print(message)

# การใช้ f-string (แนะนำ - Python 3.6+)
modern_message = f"สวัสดี {name}! ยินดีต้อนรับสู่การเขียนโปรแกรม"
print(modern_message)

# การใช้ .format() method
format_message = "สวัสดี {}! คุณกำลังเรียน {}".format(name, "Python")
print(format_message)

# การแสดงข้อมูลประเภทต่างๆ
print("ข้อความ:", "Hello")
print("ตัวเลข:", 42)
print("ทศนิยม:", 3.14)
print("ค่าความจริง:", True)
print("รายการ:", [1, 2, 3, 4, 5])
print("พจนานุกรม:", {"ชื่อ": "Python", "ปี": 1991})

# การแสดงข้อมูลหลายค่าในบรรทัดเดียว
print("ชื่อ:", name, "อายุ:", 20, "คะแนน:", 95.5)

# การใช้ sep และ end parameters
print("A", "B", "C", sep="-")  # แยกด้วย -
print("บรรทัดนี้", end=" ")    # ไม่ขึ้นบรรทัดใหม่
print("ต่อจากบรรทัดเดิม")

# การแสดงวันที่และเวลาปัจจุบัน
import datetime
current_time = datetime.datetime.now()
print(f"วันที่และเวลาปัจจุบัน: {current_time.strftime('%Y-%m-%d %H:%M:%S')}")

# การแสดงข้อมูลระบบ
import sys
print(f"Python version: {sys.version}")
print(f"Platform: {sys.platform}")

# การใช้ triple quotes สำหรับข้อความหลายบรรทัด
multi_line_text = """
🐍 Python เป็นภาษาโปรแกรมมิ่งที่:
   ✅ เรียนรู้ง่าย
   ✅ อ่านเข้าใจง่าย
   ✅ มี library มากมาย
   ✅ ใช้งานได้หลากหลาย
"""
print(multi_line_text)

# การแสดงข้อมูลในรูปแบบตาราง (ใช้ string formatting)
print("\n📊 ข้อมูล Python:")
print("-" * 30)
print(f"{'หัวข้อ':<15} {'ข้อมูล':<15}")
print("-" * 30)
print(f"{'ชื่อ':<15} {'Python':<15}")
print(f"{'ปีที่สร้าง':<15} {'1991':<15}")
print(f"{'ผู้สร้าง':<15} {'Guido van Rossum':<15}")
print(f"{'ใช้สำหรับ':<15} {'หลากหลาย':<15}")
print("-" * 30)

# การใช้ ASCII Art
python_art = """
    🐍 Python Programming 🐍
    
      ____        _   _                 
     |  _ \ _   _| |_| |__   ___  _ __  
     | |_) | | | | __| '_ \ / _ \| '_ \ 
     |  __/| |_| | |_| | | | (_) | | | |
     |_|    \__, |\__|_| |_|\___/|_| |_|
            |___/                      
"""
print(python_art)

# การแสดงข้อมูลสี (ถ้า terminal รองรับ)
class Colors:
    RED = '\033[91m'
    GREEN = '\033[92m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    PURPLE = '\033[95m'
    CYAN = '\033[96m'
    WHITE = '\033[97m'
    END = '\033[0m'  # สิ้นสุดสี

print(f"{Colors.GREEN}✅ สีเขียว: สำเร็จ!{Colors.END}")
print(f"{Colors.RED}❌ สีแดง: ข้อผิดพลาด!{Colors.END}")
print(f"{Colors.YELLOW}⚠️ สีเหลือง: คำเตือน!{Colors.END}")
print(f"{Colors.BLUE}ℹ️ สีน้ำเงิน: ข้อมูล{Colors.END}")

# การแสดงความคืบหน้า (Progress Bar แบบง่าย)
import time

print("\n⏳ กำลังโหลด...")
for i in range(11):
    progress = "█" * i + "░" * (10 - i)
    percentage = i * 10
    print(f"\r[{progress}] {percentage}%", end="", flush=True)
    time.sleep(0.1)

print("\n\n🎯 คุณได้รันโปรแกรม Python แรกสำเร็จแล้ว!")
print("🎯 You've successfully run your first Python program!")

# ข้อมูลเพิ่มเติมสำหรับการเรียนรู้
print("\n📚 เคล็ดลับ Python:")
tips = [
    "ใช้ f-string สำหรับการจัดรูปแบบข้อความ",
    "ใช้ help() function เพื่อดูเอกสาร",
    "ใช้ type() เพื่อดูชนิดข้อมูล",
    "ใช้ dir() เพื่อดู methods ที่ใช้ได้",
    "อ่าน PEP 8 สำหรับ coding style"
]

for i, tip in enumerate(tips, 1):
    print(f"   {i}. {tip}")

print(f"\n💡 ลองพิมพ์ help(print) เพื่อดูวิธีใช้ print function!")
print(f"💡 ลองพิมพ์ type('Hello') เพื่อดูชนิดข้อมูล!")

# ตัวอย่างการใช้ help และ type (comment ออกเพื่อไม่ให้รบกวนการรัน)
# help(print)
# print(type("Hello"))
# print(type(42))
# print(type(3.14))
# print(type(True))