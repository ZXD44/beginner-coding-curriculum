#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Python Exercise Validator
ระบบตรวจสอบคำตอบสำหรับโจทย์ Python
"""

import os
import sys
import subprocess
import json
from typing import Dict, List, Tuple, Any

class PythonValidator:
    def __init__(self):
        self.language = 'python'
    
    def validate_answer(self, exercise_id: str, answer_file_path: str) -> Dict[str, Any]:
        """ตรวจสอบคำตอบโจทย์ Python"""
        try:
            # ตรวจสอบไฟล์คำตอบ
            if not os.path.exists(answer_file_path):
                return self.create_result(False, 'ไม่พบไฟล์คำตอบ', 0, ['ตรวจสอบว่าไฟล์อยู่ในตำแหน่งที่ถูกต้อง'])
            
            # อ่านโค้ดคำตอบ
            with open(answer_file_path, 'r', encoding='utf-8') as f:
                code = f.read()
            
            # รันโค้ดและจับผลลัพธ์
            output = self.run_python_code(answer_file_path)
            
            # ตรวจสอบตามโจทย์
            result = self.check_exercise_specific(exercise_id, code, output)
            
            return result
            
        except Exception as error:
            return self.create_result(False, f'เกิดข้อผิดพลาด: {str(error)}', 0, [
                'ตรวจสอบ syntax ของโค้ด',
                'ตรวจสอบว่าใช้คำสั่งที่ถูกต้อง'
            ])
    
    def run_python_code(self, file_path: str) -> str:
        """รันโค้ด Python"""
        try:
            result = subprocess.run(
                [sys.executable, file_path],
                capture_output=True,
                text=True,
                encoding='utf-8',
                timeout=5
            )
            
            if result.returncode != 0:
                raise Exception(f'Runtime error: {result.stderr}')
            
            return result.stdout.strip()
            
        except subprocess.TimeoutExpired:
            raise Exception('โค้ดใช้เวลานานเกินไป')
        except Exception as error:
            raise Exception(f'ไม่สามารถรันโค้ดได้: {str(error)}')
    
    def check_exercise_specific(self, exercise_id: str, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบตามโจทย์เฉพาะ"""
        exercise_checkers = {
            'ep01-ex01': self.check_hello_world,
            'ep01-ex02': self.check_display_name,
            'ep01-ex03': self.check_multiple_lines,
            'ep01-ex04': self.check_comments,
            'ep01-ex05': self.check_first_program,
            'ep02-ex01': self.check_environment,
            'ep02-ex02': self.check_math,
            'ep02-ex03': self.check_strings,
            'ep03-ex01': self.check_calculation,
            'ep03-ex02': self.check_temperature,
            'ep04-ex01': self.check_variables,
            'ep04-ex02': self.check_variable_operations,
        }
        
        checker = exercise_checkers.get(exercise_id)
        if checker:
            return checker(code, output)
        else:
            return self.create_result(False, 'ไม่พบโจทย์นี้ในระบบ', 0, ['ตรวจสอบ ID ของโจทย์'])
    
    def check_hello_world(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์ Hello World"""
        expected_output = 'Hello, World!'
        has_print = 'print(' in code
        has_correct_output = expected_output in output
        
        score = 0
        hints = []
        
        if has_print:
            score += 50
        else:
            hints.append('ใช้ print() เพื่อแสดงข้อความ')
        
        if has_correct_output:
            score += 50
        else:
            hints.append('ข้อความต้องเป็น "Hello, World!" ตรงตัว')
        
        success = score == 100
        message = '🎉 ยินดีด้วย! คุณเขียนโปรแกรม Hello World สำเร็จแล้ว!' if success else '📝 ใกล้ถูกแล้ว ลองดูคำใบ้และปรับปรุงโค้ด'
        
        return self.create_result(success, message, score, hints)
    
    def check_display_name(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์แสดงชื่อ"""
        has_print = 'print(' in code
        has_name_pattern = 'My name is:' in output or 'ชื่อของฉันคือ' in output
        
        score = 0
        hints = []
        
        if has_print:
            score += 50
        else:
            hints.append('ใช้ print() เพื่อแสดงข้อความ')
        
        if has_name_pattern:
            score += 50
        else:
            hints.append('ข้อความต้องมี "My name is:" หรือ "ชื่อของฉันคือ"')
        
        success = score == 100
        message = '🎉 เยี่ยม! คุณแสดงชื่อได้ถูกต้อง!' if success else '📝 ลองตรวจสอบรูปแบบข้อความอีกครั้ง'
        
        return self.create_result(success, message, score, hints)
    
    def check_multiple_lines(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์หลายบรรทัด"""
        has_welcome = 'Welcome to Programming!' in output
        has_first_program = 'This is my first Python program' in output
        has_learning = "I'm learning Python" in output
        
        score = 0
        hints = []
        
        if has_welcome:
            score += 33
        else:
            hints.append('ต้องมีข้อความ "Welcome to Programming!"')
        
        if has_first_program:
            score += 33
        else:
            hints.append('ต้องมีข้อความ "This is my first Python program"')
        
        if has_learning:
            score += 34
        else:
            hints.append('ต้องมีข้อความ "I\'m learning Python"')
        
        success = score >= 90
        message = '🎉 ดีมาก! คุณแสดงข้อความหลายบรรทัดได้ถูกต้อง!' if success else '📝 ตรวจสอบข้อความทั้ง 3 บรรทัดให้ครบถ้วน'
        
        return self.create_result(success, message, score, hints)
    
    def check_comments(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์คอมเมนต์"""
        has_single_comment = '#' in code
        has_multi_comment = '"""' in code or "'''" in code
        has_hello_output = 'Hello, Python World!' in output
        has_comments_output = 'Comments help explain code' in output
        
        score = 0
        hints = []
        
        if has_single_comment:
            score += 25
        else:
            hints.append('ใช้ # สำหรับคอมเมนต์บรรทัดเดียว')
        
        if has_multi_comment:
            score += 25
        else:
            hints.append('ใช้ """ """ สำหรับคอมเมนต์หลายบรรทัด')
        
        if has_hello_output:
            score += 25
        else:
            hints.append('ต้องแสดงข้อความ "Hello, Python World!"')
        
        if has_comments_output:
            score += 25
        else:
            hints.append('ต้องแสดงข้อความ "Comments help explain code"')
        
        success = score >= 90
        message = '🎉 ยอดเยี่ยม! คุณใช้คอมเมนต์ได้ถูกต้อง!' if success else '📝 ตรวจสอบการใช้คอมเมนต์และข้อความที่แสดง'
        
        return self.create_result(success, message, score, hints)
    
    def check_first_program(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์โปรแกรมแรก"""
        has_multi_comment = '"""' in code or "'''" in code
        has_single_comment = '#' in code
        has_title = '=== My First Python Program ===' in output
        has_name = 'My name is:' in output or 'ชื่อของฉันคือ' in output
        has_date = 'Date:' in output or 'วันที่' in output
        has_learning = "I'm learning Python" in output
        has_awesome = 'Python is awesome' in output
        
        score = 0
        hints = []
        
        if has_multi_comment or has_single_comment:
            score += 15
        else:
            hints.append('เพิ่มคอมเมนต์อธิบายโปรแกรม')
        
        if has_title:
            score += 15
        else:
            hints.append('ต้องมีหัวข้อ "=== My First Python Program ==="')
        
        if has_name:
            score += 20
        else:
            hints.append('ต้องแสดงชื่อของคุณ')
        
        if has_date:
            score += 15
        else:
            hints.append('ต้องแสดงวันที่')
        
        if has_learning:
            score += 15
        else:
            hints.append('ต้องมีข้อความเกี่ยวกับการเรียน Python')
        
        if has_awesome:
            score += 20
        else:
            hints.append('ต้องมีข้อความเกี่ยวกับ Python ที่ยอดเยี่ยม')
        
        success = score >= 90
        message = '🎉 ยินดีด้วย! โปรแกรม Python แรกของคุณสมบูรณ์แล้ว!' if success else '📝 เกือบสมบูรณ์แล้ว ตรวจสอบรายละเอียดตามคำใบ้'
        
        return self.create_result(success, message, score, hints)
    
    def check_environment(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์ทดสอบสภาพแวดล้อม"""
        has_working = 'Python is working!' in output
        has_version = 'Python version:' in output or 'version' in output
        
        score = 0
        hints = []
        
        if has_working:
            score += 50
        else:
            hints.append('ต้องแสดงข้อความ "Python is working!"')
        
        if has_version:
            score += 50
        else:
            hints.append('ต้องแสดงเวอร์ชันของ Python')
        
        success = score == 100
        message = '🎉 ยอดเยี่ยม! สภาพแวดล้อม Python ทำงานได้ถูกต้อง!' if success else '📝 ตรวจสอบการแสดงข้อความและเวอร์ชัน'
        
        return self.create_result(success, message, score, hints)
    
    def check_math(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์คณิตศาสตร์"""
        has_addition = ('5 + 3 = 8' in output) or ('Addition' in output)
        has_subtraction = ('10 - 4 = 6' in output) or ('Subtraction' in output)
        has_multiplication = ('6 * 7 = 42' in output) or ('Multiplication' in output)
        has_division = ('15 / 3 = 5' in output) or ('Division' in output)
        
        score = 0
        hints = []
        
        if has_addition:
            score += 25
        else:
            hints.append('ต้องมีการบวก 5 + 3')
        
        if has_subtraction:
            score += 25
        else:
            hints.append('ต้องมีการลบ 10 - 4')
        
        if has_multiplication:
            score += 25
        else:
            hints.append('ต้องมีการคูณ 6 * 7')
        
        if has_division:
            score += 25
        else:
            hints.append('ต้องมีการหาร 15 / 3')
        
        success = score >= 90
        message = '🎉 เยี่ยม! การคำนวณทั้งหมดถูกต้อง!' if success else '📝 ตรวจสอบการคำนวณให้ครบทั้ง 4 แบบ'
        
        return self.create_result(success, message, score, hints)
    
    def check_strings(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์ string"""
        has_language = 'Language:' in output and 'Python' in output
        has_subject = 'Subject:' in output and 'Programming' in output
        has_combined = 'Combined:' in output and 'Python Programming' in output
        has_length = 'Length:' in output and '18' in output
        has_uppercase = 'PYTHON PROGRAMMING' in output
        has_lowercase = 'python programming' in output
        
        score = 0
        hints = []
        
        if has_language:
            score += 15
        else:
            hints.append('ต้องแสดง Language: Python')
        
        if has_subject:
            score += 15
        else:
            hints.append('ต้องแสดง Subject: Programming')
        
        if has_combined:
            score += 20
        else:
            hints.append('ต้องรวมข้อความเป็น "Python Programming"')
        
        if has_length:
            score += 15
        else:
            hints.append('ต้องแสดงความยาวของข้อความ')
        
        if has_uppercase:
            score += 15
        else:
            hints.append('ต้องแปลงเป็นตัวพิมพ์ใหญ่')
        
        if has_lowercase:
            score += 20
        else:
            hints.append('ต้องแปลงเป็นตัวพิมพ์เล็ก')
        
        success = score >= 90
        message = '🎉 ยอดเยี่ยม! การจัดการ string ถูกต้องทั้งหมด!' if success else '📝 ตรวจสอบการจัดการ string ให้ครบถ้วน'
        
        return self.create_result(success, message, score, hints)
    
    def check_calculation(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์การคำนวณ"""
        has_width = 'Width: 5' in output
        has_length = 'Length: 8' in output
        has_area = 'Area: 40' in output
        has_variables = any(var in code for var in ['width', 'length', 'area'])
        
        score = 0
        hints = []
        
        if has_variables:
            score += 25
        else:
            hints.append('ใช้ตัวแปรเก็บค่าความกว้างและความยาว')
        
        if has_width:
            score += 25
        else:
            hints.append('ต้องแสดง Width: 5')
        
        if has_length:
            score += 25
        else:
            hints.append('ต้องแสดง Length: 8')
        
        if has_area:
            score += 25
        else:
            hints.append('ต้องคำนวณและแสดง Area: 40')
        
        success = score >= 90
        message = '🎉 เยี่ยม! การคำนวณพื้นที่ถูกต้อง!' if success else '📝 ตรวจสอบการใช้ตัวแปรและการคำนวณ'
        
        return self.create_result(success, message, score, hints)
    
    def check_temperature(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์แปลงอุณหภูมิ"""
        has_celsius = 'Celsius: 25' in output or '25°C' in output
        has_fahrenheit = 'Fahrenheit: 77' in output or '77°F' in output
        has_formula = '9/5' in code or '1.8' in code or '* 9 / 5' in code
        
        score = 0
        hints = []
        
        if has_formula:
            score += 40
        else:
            hints.append('ใช้สูตร F = (C * 9/5) + 32')
        
        if has_celsius:
            score += 30
        else:
            hints.append('ต้องแสดงอุณหภูมิเซลเซียส 25°C')
        
        if has_fahrenheit:
            score += 30
        else:
            hints.append('ต้องแสดงอุณหภูมิฟาเรนไฮต์ 77°F')
        
        success = score >= 90
        message = '🎉 ยอดเยี่ยม! การแปลงอุณหภูมิถูกต้อง!' if success else '📝 ตรวจสอบสูตรและการแสดงผล'
        
        return self.create_result(success, message, score, hints)
    
    def check_variables(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์ตัวแปร"""
        has_name = 'Name:' in output and 'str' in output
        has_age = 'Age:' in output and 'int' in output
        has_student = 'Student:' in output and 'bool' in output
        has_type_check = 'type(' in code or 'isinstance(' in code
        
        score = 0
        hints = []
        
        if has_name:
            score += 25
        else:
            hints.append('สร้างตัวแปร name และแสดงชนิดข้อมูล str')
        
        if has_age:
            score += 25
        else:
            hints.append('สร้างตัวแปร age และแสดงชนิดข้อมูล int')
        
        if has_student:
            score += 25
        else:
            hints.append('สร้างตัวแปร is_student และแสดงชนิดข้อมูล bool')
        
        if has_type_check:
            score += 25
        else:
            hints.append('ใช้ type() เพื่อตรวจสอบชนิดข้อมูล')
        
        success = score >= 90
        message = '🎉 ยอดเยี่ยม! การสร้างตัวแปรถูกต้องทั้งหมด!' if success else '📝 ตรวจสอบการสร้างตัวแปรและการแสดงชนิดข้อมูล'
        
        return self.create_result(success, message, score, hints)
    
    def check_variable_operations(self, code: str, output: str) -> Dict[str, Any]:
        """ตรวจสอบโจทย์การดำเนินการกับตัวแปร"""
        has_initial = 'Initial score: 85' in output
        has_bonus = 'After bonus: 95' in output
        has_message = 'Your score is: 95' in output
        has_operation = '+' in code or '+=' in code
        
        score = 0
        hints = []
        
        if has_initial:
            score += 25
        else:
            hints.append('ต้องแสดงคะแนนเริ่มต้น 85')
        
        if has_operation:
            score += 25
        else:
            hints.append('ใช้การบวกเพื่อเพิ่มคะแนน')
        
        if has_bonus:
            score += 25
        else:
            hints.append('ต้องแสดงคะแนนหลังเพิ่ม 95')
        
        if has_message:
            score += 25
        else:
            hints.append('ต้องรวมข้อความกับคะแนน')
        
        success = score >= 90
        message = '🎉 เยี่ยม! การดำเนินการกับตัวแปรถูกต้อง!' if success else '📝 ตรวจสอบการเปลี่ยนแปลงค่าตัวแปรและการแสดงผล'
        
        return self.create_result(success, message, score, hints)
    
    def create_result(self, success: bool, message: str, score: int, hints: List[str] = None) -> Dict[str, Any]:
        """สร้างผลลัพธ์"""
        if hints is None:
            hints = []
        
        return {
            'success': success,
            'message': message,
            'score': score,
            'hints': hints,
            'language': self.language
        }

def main():
    """ฟังก์ชันหลักสำหรับรันจาก command line"""
    if len(sys.argv) != 3:
        print('Usage: python validator.py <exercise_id> <answer_file_path>')
        print('Example: python validator.py ep01-ex01 ep01_ex01_answer.py')
        sys.exit(1)
    
    exercise_id, answer_file_path = sys.argv[1], sys.argv[2]
    
    validator = PythonValidator()
    result = validator.validate_answer(exercise_id, answer_file_path)
    
    print('=' * 50)
    print(f'📚 Exercise: {exercise_id} (Python)')
    print('=' * 50)
    print(result['message'])
    print(f"📊 Score: {result['score']}/100")
    
    if result['hints']:
        print('\n💡 Hints:')
        for i, hint in enumerate(result['hints'], 1):
            print(f'  {i}. {hint}')
    
    print('=' * 50)

if __name__ == '__main__':
    main()