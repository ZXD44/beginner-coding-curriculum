#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ตัวอย่างที่ 3: เครื่องคิดเลขง่ายๆ
Example 3: Simple Calculator
"""

import math
import datetime

class Calculator:
    """คลาสเครื่องคิดเลข"""
    
    def __init__(self):
        self.history = []  # เก็บประวัติการคำนวณ
        self.calculation_count = 0
    
    def add(self, a, b):
        """บวก"""
        return a + b
    
    def subtract(self, a, b):
        """ลบ"""
        return a - b
    
    def multiply(self, a, b):
        """คูณ"""
        return a * b
    
    def divide(self, a, b):
        """หาร"""
        if b == 0:
            raise ValueError("ไม่สามารถหารด้วยศูนย์ได้!")
        return a / b
    
    def power(self, a, b):
        """ยกกำลัง"""
        return a ** b
    
    def square_root(self, a):
        """รากที่สอง"""
        if a < 0:
            raise ValueError("ไม่สามารถหารากที่สองของจำนวนลบได้!")
        return math.sqrt(a)
    
    def percentage(self, a, b):
        """เปอร์เซ็นต์ (a เปอร์เซ็นต์ของ b)"""
        return (a / 100) * b
    
    def calculate(self, num1, operator, num2=None):
        """ฟังก์ชันคำนวณหลัก"""
        
        operations = {
            '+': self.add,
            '-': self.subtract,
            '*': self.multiply,
            '/': self.divide,
            '**': self.power,
            '^': self.power,
            '%': self.percentage
        }
        
        # การดำเนินการที่ต้องใช้ตัวเลขเดียว
        single_operations = {
            'sqrt': self.square_root,
            '√': self.square_root
        }
        
        if operator in single_operations:
            result = single_operations[operator](num1)
            calculation = f"{operator}({num1}) = {result}"
        elif operator in operations:
            if num2 is None:
                raise ValueError("ต้องการตัวเลขที่สอง!")
            result = operations[operator](num1, num2)
            calculation = f"{num1} {operator} {num2} = {result}"
        else:
            raise ValueError("เครื่องหมายไม่ถูกต้อง!")
        
        # บันทึกประวัติ
        self.history.append({
            'calculation': calculation,
            'result': result,
            'timestamp': datetime.datetime.now()
        })
        self.calculation_count += 1
        
        return result, calculation

def display_menu():
    """แสดงเมนูการใช้งาน"""
    print("\n🧮 เครื่องคิดเลขง่ายๆ")
    print("🧮 Simple Calculator")
    print("=" * 50)
    print("📋 การดำเนินการที่รองรับ:")
    print("   + : บวก (Addition)")
    print("   - : ลบ (Subtraction)")
    print("   * : คูณ (Multiplication)")
    print("   / : หาร (Division)")
    print("   ** หรือ ^ : ยกกำลัง (Power)")
    print("   % : เปอร์เซ็นต์ (Percentage)")
    print("   sqrt หรือ √ : รากที่สอง (Square Root)")
    print("=" * 50)

def get_number(prompt, allow_negative=True):
    """รับตัวเลขจากผู้ใช้พร้อมตรวจสอบ"""
    while True:
        try:
            number = float(input(prompt))
            if not allow_negative and number < 0:
                print("❌ ตัวเลขต้องเป็นบวก!")
                continue
            return number
        except ValueError:
            print("❌ กรุณาใส่ตัวเลขที่ถูกต้อง!")

def get_operator():
    """รับเครื่องหมายจากผู้ใช้"""
    valid_operators = ['+', '-', '*', '/', '**', '^', '%', 'sqrt', '√']
    
    while True:
        operator = input("🔢 เลือกการดำเนินการ: ").strip()
        if operator in valid_operators:
            return operator
        else:
            print(f"❌ เครื่องหมายไม่ถูกต้อง! ใช้ได้: {', '.join(valid_operators)}")

def display_calculation_result(calculation, result, num1, operator, num2=None):
    """แสดงผลการคำนวณ"""
    print("\n" + "=" * 50)
    print("📊 ผลการคำนวณ:")
    print("=" * 50)
    print(f"📥 การคำนวณ: {calculation}")
    print(f"📤 ผลลัพธ์: {result}")
    
    # แสดงข้อมูลเพิ่มเติม
    if operator == '/':
        print(f"💡 ทศนิยม 4 ตำแหน่ง: {result:.4f}")
        if result == int(result):
            print(f"💡 ผลลัพธ์เป็นจำนวนเต็ม: {int(result)}")
    
    elif operator == '*':
        print(f"💡 {num1} คูณด้วย {num2} เท่ากับ {result}")
    
    elif operator == '+':
        print(f"💡 ผลรวมของ {num1} และ {num2} คือ {result}")
    
    elif operator == '-':
        print(f"💡 ผลต่างของ {num1} และ {num2} คือ {result}")
    
    elif operator in ['**', '^']:
        print(f"💡 {num1} ยกกำลัง {num2} เท่ากับ {result}")
    
    elif operator == '%':
        print(f"💡 {num1}% ของ {num2} เท่ากับ {result}")
    
    elif operator in ['sqrt', '√']:
        print(f"💡 รากที่สองของ {num1} เท่ากับ {result}")
    
    # แสดงประเภทของผลลัพธ์
    if isinstance(result, float) and result.is_integer():
        print(f"🔢 ประเภท: จำนวนเต็ม ({int(result)})")
    elif isinstance(result, float):
        print(f"🔢 ประเภท: จำนวนทศนิยม")
    else:
        print(f"🔢 ประเภท: {type(result).__name__}")

def display_history(calculator):
    """แสดงประวัติการคำนวณ"""
    if not calculator.history:
        print("\n📝 ยังไม่มีประวัติการคำนวณ")
        return
    
    print("\n" + "=" * 50)
    print("📝 ประวัติการคำนวณ:")
    print("=" * 50)
    
    for i, record in enumerate(calculator.history[-10:], 1):  # แสดง 10 รายการล่าสุด
        timestamp = record['timestamp'].strftime('%H:%M:%S')
        print(f"{i:2d}. [{timestamp}] {record['calculation']}")
    
    if len(calculator.history) > 10:
        print(f"... และอีก {len(calculator.history) - 10} รายการ")

def display_statistics(calculator):
    """แสดงสถิติการใช้งาน"""
    if calculator.calculation_count == 0:
        print("\n📊 ยังไม่มีการคำนวณ")
        return
    
    print("\n" + "=" * 50)
    print("📊 สถิติการใช้งาน:")
    print("=" * 50)
    print(f"🔢 จำนวนการคำนวณทั้งหมด: {calculator.calculation_count} ครั้ง")
    
    # นับการใช้งานแต่ละการดำเนินการ
    operations_count = {}
    for record in calculator.history:
        calc = record['calculation']
        if '+' in calc:
            operations_count['+'] = operations_count.get('+', 0) + 1
        elif '-' in calc:
            operations_count['-'] = operations_count.get('-', 0) + 1
        elif '*' in calc:
            operations_count['*'] = operations_count.get('*', 0) + 1
        elif '/' in calc:
            operations_count['/'] = operations_count.get('/', 0) + 1
        elif 'sqrt' in calc or '√' in calc:
            operations_count['sqrt'] = operations_count.get('sqrt', 0) + 1
    
    if operations_count:
        print("📈 การใช้งานแต่ละการดำเนินการ:")
        for op, count in operations_count.items():
            print(f"   {op}: {count} ครั้ง")
    
    # หาผลลัพธ์ที่ใหญ่ที่สุดและเล็กที่สุด
    if calculator.history:
        results = [record['result'] for record in calculator.history]
        print(f"📊 ผลลัพธ์ที่ใหญ่ที่สุด: {max(results)}")
        print(f"📊 ผลลัพธ์ที่เล็กที่สุด: {min(results)}")
        print(f"📊 ผลลัพธ์เฉลี่ย: {sum(results)/len(results):.2f}")

def advanced_calculator_demo():
    """ตัวอย่างการใช้งานขั้นสูง"""
    print("\n" + "=" * 50)
    print("🚀 ตัวอย่างการคำนวณขั้นสูง:")
    print("=" * 50)
    
    calc = Calculator()
    
    examples = [
        (10, '+', 5),
        (20, '-', 8),
        (6, '*', 7),
        (100, '/', 4),
        (2, '**', 8),
        (25, 'sqrt', None),
        (15, '%', 200)
    ]
    
    for example in examples:
        try:
            if example[2] is None:
                result, calculation = calc.calculate(example[0], example[1])
            else:
                result, calculation = calc.calculate(example[0], example[1], example[2])
            print(f"✅ {calculation}")
        except Exception as e:
            print(f"❌ ข้อผิดพลาด: {e}")

def main():
    """ฟังก์ชันหลัก"""
    calculator = Calculator()
    
    display_menu()
    
    while True:
        try:
            print("\n" + "-" * 30)
            print(f"🔄 การคำนวณครั้งที่ {calculator.calculation_count + 1}")
            
            # รับการดำเนินการ
            operator = get_operator()
            
            # รับตัวเลขแรก
            if operator in ['sqrt', '√']:
                num1 = get_number("📥 ใส่ตัวเลข: ", allow_negative=False)
                num2 = None
            else:
                num1 = get_number("📥 ใส่ตัวเลขแรก: ")
                num2 = get_number("📥 ใส่ตัวเลขที่สอง: ")
            
            # คำนวณ
            result, calculation = calculator.calculate(num1, operator, num2)
            
            # แสดงผล
            display_calculation_result(calculation, result, num1, operator, num2)
            
            # ถามว่าต้องการทำอะไรต่อ
            print("\n❓ ต้องการทำอะไรต่อ?")
            print("1. คำนวณต่อ (c)")
            print("2. ดูประวัติ (h)")
            print("3. ดูสถิติ (s)")
            print("4. ตัวอย่างขั้นสูง (d)")
            print("5. ออกจากโปรแกรม (q)")
            
            choice = input("เลือก (c/h/s/d/q): ").lower().strip()
            
            if choice == 'q' or choice == 'quit':
                break
            elif choice == 'h' or choice == 'history':
                display_history(calculator)
            elif choice == 's' or choice == 'stats':
                display_statistics(calculator)
            elif choice == 'd' or choice == 'demo':
                advanced_calculator_demo()
            elif choice == 'c' or choice == 'continue' or choice == '':
                continue
            else:
                print("❌ ตัวเลือกไม่ถูกต้อง!")
                
        except ValueError as e:
            print(f"❌ ข้อผิดพลาด: {e}")
            print("💡 กรุณาลองใหม่อีกครั้ง")
        except KeyboardInterrupt:
            print("\n\n⚠️ โปรแกรมถูกยกเลิกโดยผู้ใช้")
            break
        except Exception as e:
            print(f"❌ เกิดข้อผิดพลาดที่ไม่คาดคิด: {e}")
            print("💡 กรุณาลองใหม่อีกครั้ง")
    
    # แสดงสรุปการใช้งาน
    print("\n" + "=" * 50)
    print("📊 สรุปการใช้งาน:")
    print("=" * 50)
    print(f"🔢 จำนวนการคำนวณทั้งหมด: {calculator.calculation_count} ครั้ง")
    print("🎉 ขอบคุณที่ใช้เครื่องคิดเลข!")
    print("👋 แล้วพบกันใหม่!")

# ตัวอย่างการใช้งานแบบง่าย (สำหรับการเรียนรู้)
def simple_calculator_example():
    """ตัวอย่างเครื่องคิดเลขแบบง่าย"""
    print("📚 ตัวอย่างการคำนวณแบบง่าย:")
    print("-" * 30)
    
    # ตัวอย่างการคำนวณพื้นฐาน
    a, b = 10, 5
    
    print(f"{a} + {b} = {a + b}")
    print(f"{a} - {b} = {a - b}")
    print(f"{a} * {b} = {a * b}")
    print(f"{a} / {b} = {a / b}")
    print(f"{a} ** {b} = {a ** b}")
    print(f"√{a} = {math.sqrt(a):.2f}")

# เรียกใช้โปรแกรมหลัก
if __name__ == "__main__":
    main()
    
    # เรียกใช้ตัวอย่างเพิ่มเติม (comment ออกถ้าไม่ต้องการ)
    # print("\n" + "="*50)
    # simple_calculator_example()