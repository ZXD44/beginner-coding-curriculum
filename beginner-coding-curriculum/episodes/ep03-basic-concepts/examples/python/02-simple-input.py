#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ตัวอย่างที่ 2: การรับ Input ง่ายๆ
Example 2: Simple Input
"""

import datetime

def get_user_info():
    """ฟังก์ชันสำหรับรับข้อมูลจากผู้ใช้"""
    print("🎯 โปรแกรมรับข้อมูลจากผู้ใช้")
    print("🎯 User Input Program")
    print("=" * 40)
    
    # รับข้อมูลพื้นฐาน
    name = input("👤 ใส่ชื่อของคุณ: ").strip()
    
    # ตรวจสอบชื่อ
    while not name:
        print("❌ กรุณาใส่ชื่อ!")
        name = input("👤 ใส่ชื่อของคุณ: ").strip()
    
    # รับอายุพร้อมตรวจสอบ
    while True:
        try:
            age = int(input("🎂 ใส่อายุของคุณ: "))
            if 0 <= age <= 150:
                break
            else:
                print("❌ อายุต้องอยู่ระหว่าง 0-150 ปี!")
        except ValueError:
            print("❌ กรุณาใส่ตัวเลข!")
    
    # รับงานอดิเรก
    hobby = input("🎨 ใส่งานอดิเรกของคุณ: ").strip()
    if not hobby:
        hobby = "ไม่ระบุ"
    
    # รับเมืองที่อยู่
    city = input("🏙️ ใส่เมืองที่คุณอยู่: ").strip()
    if not city:
        city = "ไม่ระบุ"
    
    return name, age, hobby, city

def analyze_user_data(name, age, hobby, city):
    """ฟังก์ชันวิเคราะห์ข้อมูลผู้ใช้"""
    
    # กำหนดกลุ่มอายุ
    if age < 13:
        age_group = "เด็ก"
        age_emoji = "👶"
    elif age < 20:
        age_group = "วัยรุ่น"
        age_emoji = "🧒"
    elif age < 30:
        age_group = "วัยหนุ่มสาว"
        age_emoji = "👨‍💼"
    elif age < 60:
        age_group = "ผู้ใหญ่"
        age_emoji = "👨‍💼"
    else:
        age_group = "ผู้สูงอายุ"
        age_emoji = "👴"
    
    # คำนวณปีเกิด
    current_year = datetime.datetime.now().year
    birth_year = current_year - age
    
    # สร้างข้อความทักทาย
    greeting = f"สวัสดี {name}! คุณเป็น{age_group}ที่อยู่ใน{city} และชอบ{hobby}"
    
    return age_group, age_emoji, birth_year, greeting

def display_user_profile(name, age, hobby, city, age_group, age_emoji, birth_year, greeting):
    """ฟังก์ชันแสดงโปรไฟล์ผู้ใช้"""
    
    print("\n" + "=" * 50)
    print("📋 โปรไฟล์ของคุณ")
    print("=" * 50)
    
    # ข้อมูลพื้นฐาน
    print(f"👤 ชื่อ: {name}")
    print(f"🎂 อายุ: {age} ปี")
    print(f"👥 กลุ่มอายุ: {age_emoji} {age_group}")
    print(f"🎨 งานอดิเรก: {hobby}")
    print(f"🏙️ เมืองที่อยู่: {city}")
    print(f"📅 ปีเกิด (โดยประมาณ): {birth_year}")
    
    # ข้อความทักทาย
    print(f"\n💬 ข้อความทักทาย:")
    print(f"   {greeting}")
    
    # ข้อมูลเพิ่มเติม
    print(f"\n📊 ข้อมูลเพิ่มเติม:")
    
    # คำนวณจำนวนวันที่มีชีวิต (โดยประมาณ)
    days_lived = age * 365
    print(f"   📆 คุณมีชีวิตมาแล้วประมาณ: {days_lived:,} วัน")
    
    # คำนวณจำนวนชั่วโมงที่มีชีวิต
    hours_lived = days_lived * 24
    print(f"   ⏰ หรือประมาณ: {hours_lived:,} ชั่วโมง")
    
    # ข้อความกำลังใจตามอายุ
    if age < 18:
        motivation = "🌟 คุณยังเป็นเด็ก/วัยรุ่น มีอนาคตที่สดใสรออยู่!"
    elif age < 30:
        motivation = "🚀 คุณอยู่ในวัยที่เต็มไปด้วยพลังและโอกาส!"
    elif age < 50:
        motivation = "💪 คุณมีประสบการณ์และภูมิปัญญาที่มีค่า!"
    else:
        motivation = "🏆 คุณมีประสบการณ์ชีวิตที่ล้ำค่ามาก!"
    
    print(f"   {motivation}")

def get_additional_info():
    """ฟังก์ชันรับข้อมูลเพิ่มเติม"""
    
    print("\n" + "=" * 40)
    print("📝 ข้อมูลเพิ่มเติม (ไม่บังคับ)")
    print("=" * 40)
    
    # รับคะแนนที่ชอบ
    favorite_subject = input("📚 วิชาที่ชอบ (หรือกด Enter เพื่อข้าม): ").strip()
    
    # รับสีที่ชอบ
    favorite_color = input("🎨 สีที่ชอบ (หรือกด Enter เพื่อข้าม): ").strip()
    
    # รับอาหารที่ชอบ
    favorite_food = input("🍕 อาหารที่ชอบ (หรือกด Enter เพื่อข้าม): ").strip()
    
    # รับความฝัน
    dream = input("💭 ความฝันของคุณ (หรือกด Enter เพื่อข้าม): ").strip()
    
    return favorite_subject, favorite_color, favorite_food, dream

def display_additional_info(favorite_subject, favorite_color, favorite_food, dream):
    """ฟังก์ชันแสดงข้อมูลเพิ่มเติม"""
    
    additional_info = []
    
    if favorite_subject:
        additional_info.append(f"📚 วิชาที่ชอบ: {favorite_subject}")
    
    if favorite_color:
        additional_info.append(f"🎨 สีที่ชอบ: {favorite_color}")
    
    if favorite_food:
        additional_info.append(f"🍕 อาหารที่ชอบ: {favorite_food}")
    
    if dream:
        additional_info.append(f"💭 ความฝัน: {dream}")
    
    if additional_info:
        print("\n📋 ข้อมูลเพิ่มเติม:")
        for info in additional_info:
            print(f"   {info}")

def create_summary_card(name, age, hobby, city):
    """สร้างการ์ดสรุปข้อมูล"""
    
    print("\n" + "=" * 50)
    print("🎴 การ์ดข้อมูลส่วนตัว")
    print("=" * 50)
    
    card = f"""
╔══════════════════════════════════════════════════╗
║                  PROFILE CARD                    ║
╠══════════════════════════════════════════════════╣
║ 👤 ชื่อ: {name:<40} ║
║ 🎂 อายุ: {age} ปี{' ' * (37 - len(str(age)))}║
║ 🎨 งานอดิเรก: {hobby:<32} ║
║ 🏙️ เมือง: {city:<36} ║
║                                                  ║
║ 📅 สร้างเมื่อ: {datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S'):<28} ║
╚══════════════════════════════════════════════════╝
"""
    
    print(card)

def main():
    """ฟังก์ชันหลัก"""
    
    try:
        # รับข้อมูลจากผู้ใช้
        name, age, hobby, city = get_user_info()
        
        # วิเคราะห์ข้อมูล
        age_group, age_emoji, birth_year, greeting = analyze_user_data(name, age, hobby, city)
        
        # แสดงโปรไฟล์
        display_user_profile(name, age, hobby, city, age_group, age_emoji, birth_year, greeting)
        
        # ถามว่าต้องการใส่ข้อมูลเพิ่มเติมหรือไม่
        want_more = input("\n❓ ต้องการใส่ข้อมูลเพิ่มเติมหรือไม่? (y/n): ").lower().strip()
        
        if want_more == 'y' or want_more == 'yes':
            favorite_subject, favorite_color, favorite_food, dream = get_additional_info()
            display_additional_info(favorite_subject, favorite_color, favorite_food, dream)
        
        # สร้างการ์ดสรุป
        create_summary_card(name, age, hobby, city)
        
        # ข้อความสรุป
        print("\n🎉 ขอบคุณที่ใช้โปรแกรม!")
        print(f"👋 แล้วพบกันใหม่ {name}!")
        
    except KeyboardInterrupt:
        print("\n\n⚠️ โปรแกรมถูกยกเลิกโดยผู้ใช้")
        print("👋 แล้วพบกันใหม่!")
    except Exception as e:
        print(f"\n❌ เกิดข้อผิดพลาด: {e}")
        print("💡 กรุณาลองใหม่อีกครั้ง")

# ตัวอย่างการใช้งานแบบง่าย (สำหรับการเรียนรู้)
def simple_input_example():
    """ตัวอย่างการรับ input แบบง่าย"""
    
    print("📚 ตัวอย่างการรับ Input แบบง่าย:")
    print("-" * 30)
    
    # รับข้อความ
    text = input("ใส่ข้อความ: ")
    print(f"คุณใส่: {text}")
    
    # รับตัวเลข
    try:
        number = int(input("ใส่ตัวเลข: "))
        print(f"ตัวเลขที่คุณใส่: {number}")
        print(f"ตัวเลขคูณ 2: {number * 2}")
    except ValueError:
        print("ไม่ใช่ตัวเลข!")
    
    # รับค่า boolean
    yes_no = input("ตอบ yes หรือ no: ").lower()
    if yes_no in ['yes', 'y']:
        print("คุณตอบ Yes!")
    elif yes_no in ['no', 'n']:
        print("คุณตอบ No!")
    else:
        print("คำตอบไม่ชัดเจน")

# เรียกใช้โปรแกรมหลัก
if __name__ == "__main__":
    main()
    
    # เรียกใช้ตัวอย่างเพิ่มเติม (comment ออกถ้าไม่ต้องการ)
    # print("\n" + "="*50)
    # simple_input_example()