#!/usr/bin/env python3
"""
สคริปต์สำหรับสร้างข้อมูลตัวอย่างสำหรับ Data Analyzer
"""

import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random
from pathlib import Path

def create_sales_data():
    """สร้างข้อมูลยอดขายตัวอย่าง"""
    
    # สร้างข้อมูล 90 วันย้อนหลัง
    start_date = datetime.now() - timedelta(days=90)
    dates = [start_date + timedelta(days=x) for x in range(90)]
    
    products = ['Laptop', 'Smartphone', 'Tablet', 'Smartwatch', 'Headphones', 
                'Camera', 'Speaker', 'Monitor', 'Keyboard', 'Mouse']
    categories = ['Electronics', 'Accessories', 'Computing', 'Audio', 'Photography']
    regions = ['Bangkok', 'Chiang Mai', 'Phuket', 'Pattaya', 'Khon Kaen']
    
    data = []
    
    for date in dates:
        # สร้างข้อมูลสำหรับแต่ละวัน (3-8 รายการ)
        daily_records = random.randint(3, 8)
        
        for _ in range(daily_records):
            product = random.choice(products)
            
            # กำหนดหมวดหมู่ตามสินค้า
            if product in ['Laptop', 'Tablet', 'Monitor']:
                category = 'Computing'
            elif product in ['Smartphone', 'Smartwatch']:
                category = 'Electronics'
            elif product in ['Headphones', 'Speaker']:
                category = 'Audio'
            elif product == 'Camera':
                category = 'Photography'
            else:
                category = 'Accessories'
            
            # สร้างข้อมูลยอดขาย (มีแนวโน้มเพิ่มขึ้นเล็กน้อย)
            base_price = {
                'Laptop': 25000, 'Smartphone': 15000, 'Tablet': 12000,
                'Smartwatch': 8000, 'Headphones': 3000, 'Camera': 20000,
                'Speaker': 5000, 'Monitor': 8000, 'Keyboard': 2000, 'Mouse': 1000
            }
            
            price = base_price[product] + random.randint(-2000, 5000)
            quantity = random.randint(1, 10)
            sales = price * quantity
            
            # เพิ่มแนวโน้มเติบโต
            growth_factor = 1 + (dates.index(date) / 1000)  # เติบโต 0.1% ต่อวัน
            sales = int(sales * growth_factor)
            
            data.append({
                'Date': date.strftime('%Y-%m-%d'),
                'Product': product,
                'Category': category,
                'Region': random.choice(regions),
                'Price': price,
                'Quantity': quantity,
                'Sales': sales,
                'Discount': random.randint(0, 20),  # ส่วนลด 0-20%
                'Customer_Age': random.randint(18, 65),
                'Customer_Gender': random.choice(['Male', 'Female'])
            })
    
    df = pd.DataFrame(data)
    return df

def create_student_grades():
    """สร้างข้อมูลเกรดนักเรียนตัวอย่าง"""
    
    subjects = ['Mathematics', 'Science', 'English', 'History', 'Art', 'PE']
    grades = ['A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F']
    grade_points = {'A': 4.0, 'B+': 3.5, 'B': 3.0, 'C+': 2.5, 'C': 2.0, 'D+': 1.5, 'D': 1.0, 'F': 0.0}
    
    data = []
    
    # สร้างข้อมูลนักเรียน 200 คน
    for student_id in range(1, 201):
        student_name = f"Student_{student_id:03d}"
        age = random.randint(15, 18)
        gender = random.choice(['Male', 'Female'])
        
        # แต่ละคนเรียน 6 วิชา
        for subject in subjects:
            # นักเรียนเก่งจะได้เกรดดีในทุกวิชา
            student_ability = random.uniform(0.3, 1.0)  # ความสามารถของนักเรียน
            
            if student_ability > 0.8:
                possible_grades = ['A', 'B+', 'B']
            elif student_ability > 0.6:
                possible_grades = ['B+', 'B', 'C+', 'C']
            elif student_ability > 0.4:
                possible_grades = ['B', 'C+', 'C', 'D+']
            else:
                possible_grades = ['C', 'D+', 'D', 'F']
            
            grade = random.choice(possible_grades)
            score = random.randint(50, 100) if grade != 'F' else random.randint(0, 49)
            
            data.append({
                'Student_ID': student_id,
                'Student_Name': student_name,
                'Age': age,
                'Gender': gender,
                'Subject': subject,
                'Score': score,
                'Grade': grade,
                'Grade_Point': grade_points[grade],
                'Semester': random.choice(['1/2024', '2/2024']),
                'Attendance': random.randint(70, 100)  # เปอร์เซ็นต์การเข้าเรียน
            })
    
    df = pd.DataFrame(data)
    return df

def create_weather_data():
    """สร้างข้อมูลสภาพอากาศตัวอย่าง"""
    
    # สร้างข้อมูล 365 วัน
    start_date = datetime.now() - timedelta(days=365)
    dates = [start_date + timedelta(days=x) for x in range(365)]
    
    cities = ['Bangkok', 'Chiang Mai', 'Phuket', 'Pattaya', 'Khon Kaen']
    
    data = []
    
    for date in dates:
        for city in cities:
            # อุณหภูมิขึ้นอยู่กับเมืองและฤดูกาล
            base_temp = {
                'Bangkok': 30, 'Chiang Mai': 28, 'Phuket': 29,
                'Pattaya': 30, 'Khon Kaen': 29
            }
            
            # ปรับตามฤดูกาล (เดือน)
            month = date.month
            if month in [12, 1, 2]:  # หน้าหนาว
                temp_adjustment = -3
            elif month in [3, 4, 5]:  # หน้าร้อน
                temp_adjustment = 5
            else:  # หน้าฝน
                temp_adjustment = 0
            
            temperature = base_temp[city] + temp_adjustment + random.randint(-5, 5)
            humidity = random.randint(60, 90)
            
            # ฝนมากในหน้าฝน
            if month in [6, 7, 8, 9, 10]:
                rainfall = random.randint(0, 50)
            else:
                rainfall = random.randint(0, 10)
            
            wind_speed = random.randint(5, 25)
            
            # สภาพอากาศ
            if rainfall > 20:
                weather = 'Rainy'
            elif temperature > 35:
                weather = 'Very Hot'
            elif temperature < 20:
                weather = 'Cool'
            elif humidity > 80:
                weather = 'Humid'
            else:
                weather = 'Clear'
            
            data.append({
                'Date': date.strftime('%Y-%m-%d'),
                'City': city,
                'Temperature': temperature,
                'Humidity': humidity,
                'Rainfall': rainfall,
                'Wind_Speed': wind_speed,
                'Weather': weather,
                'Month': date.strftime('%B'),
                'Season': 'Winter' if month in [12, 1, 2] else 'Summer' if month in [3, 4, 5] else 'Rainy'
            })
    
    df = pd.DataFrame(data)
    return df

def main():
    """สร้างไฟล์ข้อมูลตัวอย่างทั้งหมด"""
    
    # สร้างโฟลเดอร์ sample_data
    sample_dir = Path('sample_data')
    sample_dir.mkdir(exist_ok=True)
    
    print("📊 กำลังสร้างข้อมูลตัวอย่าง...")
    
    # 1. สร้างข้อมูลยอดขาย
    print("💰 สร้างข้อมูลยอดขาย...")
    sales_df = create_sales_data()
    sales_df.to_csv(sample_dir / 'sales_data.csv', index=False)
    print(f"✅ sales_data.csv - {len(sales_df)} แถว")
    
    # 2. สร้างข้อมูลเกรดนักเรียน
    print("🎓 สร้างข้อมูลเกรดนักเรียน...")
    grades_df = create_student_grades()
    grades_df.to_csv(sample_dir / 'student_grades.csv', index=False)
    print(f"✅ student_grades.csv - {len(grades_df)} แถว")
    
    # 3. สร้างข้อมูลสภาพอากาศ
    print("🌤️ สร้างข้อมูลสภาพอากาศ...")
    weather_df = create_weather_data()
    weather_df.to_csv(sample_dir / 'weather_data.csv', index=False)
    print(f"✅ weather_data.csv - {len(weather_df)} แถว")
    
    print(f"\n🎉 สร้างข้อมูลตัวอย่างเสร็จสิ้น!")
    print(f"📁 ไฟล์ทั้งหมดอยู่ในโฟลเดอร์ 'sample_data'")
    print(f"💡 ใช้คำสั่ง: python data_analyzer.py")
    print(f"   แล้วเลือกไฟล์ในโฟลเดอร์ sample_data เพื่อทดสอบ")
    
    # แสดงตัวอย่างข้อมูล
    print(f"\n👀 ตัวอย่างข้อมูลยอดขาย:")
    print(sales_df.head().to_string())

if __name__ == "__main__":
    main()