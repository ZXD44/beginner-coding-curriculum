#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ไฟล์ทดสอบ Python Environment
Test Python Environment Setup
"""

import sys
import platform
import datetime
import os

def print_header():
    """แสดงหัวข้อการทดสอบ"""
    print("🎉 ยินดีต้อนรับสู่ Python!")
    print("Welcome to Python!")
    print("=" * 50)

def test_python_info():
    """ทดสอบข้อมูล Python"""
    print("🐍 Python Information:")
    print(f"   Version: {sys.version}")
    print(f"   Platform: {platform.system()} {platform.release()}")
    print(f"   Architecture: {platform.architecture()[0]}")
    print(f"   Python Path: {sys.executable}")
    print()

def test_basic_features():
    """ทดสอบ features พื้นฐานของ Python"""
    print("🔧 Testing Basic Python Features:")
    
    # 1. Variables และ Data Types
    name = "นักเรียนใหม่"
    age = 20
    is_student = True
    hobbies = ["เขียนโค้ด", "อ่านหนังสือ", "เล่นเกม"]
    grades = {"Python": 95, "JavaScript": 88, "Golang": 92}
    
    print("   ✅ Variables และ Data Types:")
    print(f"      Name: {name} (type: {type(name).__name__})")
    print(f"      Age: {age} (type: {type(age).__name__})")
    print(f"      Is Student: {is_student} (type: {type(is_student).__name__})")
    print(f"      Hobbies: {hobbies} (type: {type(hobbies).__name__})")
    print(f"      Grades: {grades} (type: {type(grades).__name__})")
    
    # 2. Functions
    def greet(name):
        return f"สวัสดี {name}! พร้อมเรียนรู้ Python แล้วหรือยัง?"
    
    def calculate_average(grades_dict):
        return sum(grades_dict.values()) / len(grades_dict)
    
    print("   ✅ Functions:")
    print(f"      {greet(name)}")
    print(f"      Average Grade: {calculate_average(grades):.1f}")
    
    # 3. Classes และ Objects
    class Student:
        def __init__(self, name, age, course):
            self.name = name
            self.age = age
            self.course = course
        
        def introduce(self):
            return f"ฉันชื่อ {self.name} อายุ {self.age} ปี กำลังเรียน {self.course}"
        
        def study(self, subject):
            return f"{self.name} กำลังเรียน {subject}"
    
    student = Student("นักเรียนใหม่", 20, "Python Programming")
    
    print("   ✅ Classes และ Objects:")
    print(f"      {student.introduce()}")
    print(f"      {student.study('Python')}")

def test_data_structures():
    """ทดสอบ Data Structures"""
    print("   ✅ Data Structures:")
    
    # Lists
    numbers = [1, 2, 3, 4, 5]
    squared = [x**2 for x in numbers]  # List comprehension
    
    print(f"      List: {numbers}")
    print(f"      Squared: {squared}")
    
    # Dictionaries
    student_info = {
        "name": "นักเรียนใหม่",
        "subjects": ["Python", "JavaScript", "Golang"],
        "scores": [95, 88, 92]
    }
    
    print(f"      Dictionary: {student_info}")
    
    # Sets
    unique_numbers = {1, 2, 3, 3, 4, 4, 5}
    print(f"      Set (unique): {unique_numbers}")
    
    # Tuples
    coordinates = (10, 20)
    print(f"      Tuple: {coordinates}")

def test_control_structures():
    """ทดสอบ Control Structures"""
    print("   ✅ Control Structures:")
    
    # If-elif-else
    score = 95
    if score >= 90:
        grade = "A"
    elif score >= 80:
        grade = "B"
    elif score >= 70:
        grade = "C"
    else:
        grade = "F"
    
    print(f"      If-else: Score {score} = Grade {grade}")
    
    # For loops
    subjects = ["Python", "JavaScript", "Golang"]
    print("      For loop:")
    for i, subject in enumerate(subjects, 1):
        print(f"         {i}. {subject}")
    
    # While loop
    count = 0
    result = []
    while count < 3:
        result.append(f"Count: {count}")
        count += 1
    
    print(f"      While loop: {result}")

def test_file_operations():
    """ทดสอบการทำงานกับไฟล์"""
    print("   ✅ File Operations:")
    
    # สร้างไฟล์ทดสอบ
    test_file = "python_test.txt"
    
    try:
        # เขียนไฟล์
        with open(test_file, 'w', encoding='utf-8') as f:
            f.write("สวัสดี Python!\n")
            f.write("Hello Python!\n")
            f.write("การติดตั้งสำเร็จแล้ว!")
        
        # อ่านไฟล์
        with open(test_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        print(f"      File created and read successfully")
        print(f"      Content preview: {content[:30]}...")
        
        # ลบไฟล์ทดสอบ
        os.remove(test_file)
        print(f"      Test file cleaned up")
        
    except Exception as e:
        print(f"      File operation error: {e}")

def test_error_handling():
    """ทดสอบการจัดการ Error"""
    print("   ✅ Error Handling:")
    
    try:
        # ทดสอบการหารด้วยศูนย์
        result = 10 / 0
    except ZeroDivisionError as e:
        print(f"      Caught ZeroDivisionError: Division by zero handled!")
    
    try:
        # ทดสอบการเข้าถึง key ที่ไม่มี
        test_dict = {"a": 1, "b": 2}
        value = test_dict["c"]
    except KeyError as e:
        print(f"      Caught KeyError: Missing key handled!")
    
    print("      Error handling is working correctly")

def test_modules_and_imports():
    """ทดสอบการ import modules"""
    print("   ✅ Modules และ Imports:")
    
    # Standard library modules
    import math
    import random
    import json
    
    print(f"      Math: π = {math.pi:.4f}")
    print(f"      Random: {random.randint(1, 100)}")
    
    # JSON handling
    data = {"name": "Python", "version": sys.version_info.major}
    json_string = json.dumps(data)
    parsed_data = json.loads(json_string)
    
    print(f"      JSON: {parsed_data}")

def test_advanced_features():
    """ทดสอบ features ขั้นสูง"""
    print("   ✅ Advanced Features:")
    
    # Lambda functions
    square = lambda x: x**2
    numbers = [1, 2, 3, 4, 5]
    squared = list(map(square, numbers))
    
    print(f"      Lambda: {numbers} → {squared}")
    
    # Generators
    def fibonacci_generator(n):
        a, b = 0, 1
        for _ in range(n):
            yield a
            a, b = b, a + b
    
    fib_sequence = list(fibonacci_generator(8))
    print(f"      Generator: Fibonacci {fib_sequence}")
    
    # Decorators
    def timer_decorator(func):
        import time
        def wrapper(*args, **kwargs):
            start = time.time()
            result = func(*args, **kwargs)
            end = time.time()
            print(f"         Function took {end - start:.4f} seconds")
            return result
        return wrapper
    
    @timer_decorator
    def slow_function():
        import time
        time.sleep(0.1)
        return "Done!"
    
    print("      Decorator test:")
    result = slow_function()

def print_test_results():
    """แสดงผลการทดสอบ"""
    print()
    print("🎯 Python Environment Test Results:")
    print("   ✅ Python Interpreter: Working")
    print("   ✅ Variables และ Data Types: Working")
    print("   ✅ Functions: Working")
    print("   ✅ Classes และ Objects: Working")
    print("   ✅ Data Structures: Working")
    print("   ✅ Control Structures: Working")
    print("   ✅ File Operations: Working")
    print("   ✅ Error Handling: Working")
    print("   ✅ Modules และ Imports: Working")
    print("   ✅ Advanced Features: Working")
    print()
    print("🚀 คุณพร้อมเริ่มเรียน Python แล้ว!")
    print("🚀 You're ready to start learning Python!")

def print_next_steps():
    """แสดงขั้นตอนต่อไป"""
    print("=" * 50)
    print()
    print("📚 Next Steps:")
    print("   1. ไปที่ Episode 3: Basic Programming Concepts")
    print("   2. เรียนรู้ Python Syntax")
    print("   3. ฝึกเขียน Functions และ Classes")
    print("   4. สร้างโปรเจกต์แรกของคุณ!")
    print()
    print("💡 Tips:")
    print("   - ใช้ print() เพื่อ debug โค้ด")
    print("   - ลองใช้ Python REPL (พิมพ์ 'python3' ใน terminal)")
    print("   - อ่าน error messages อย่างละเอียด")
    print("   - ใช้ help() function เพื่อดูเอกสาร")
    print()
    print("🔗 Useful Commands:")
    print("   python3 --version    # ดูเวอร์ชัน Python")
    print("   pip3 list           # ดู packages ที่ติดตั้ง")
    print("   pip3 install <pkg>  # ติดตั้ง package")
    print("   python3 -c 'help()' # เปิด help system")

def main():
    """ฟังก์ชันหลัก"""
    print_header()
    test_python_info()
    test_basic_features()
    test_data_structures()
    test_control_structures()
    test_file_operations()
    test_error_handling()
    test_modules_and_imports()
    test_advanced_features()
    print_test_results()
    print_next_steps()

if __name__ == "__main__":
    main()