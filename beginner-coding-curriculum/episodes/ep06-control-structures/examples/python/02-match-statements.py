# ตัวอย่าง match statements ใน Python (Python 3.10+)

print("=== ตัวอย่าง match statements ===")

# 1. Basic match statement
day = "จันทร์"
match day:
    case "จันทร์":
        print("1. วันแรกของสัปดาห์")
    case "ศุกร์":
        print("1. วันสุดท้ายของสัปดาห์ทำงาน")
    case "เสาร์" | "อาทิตย์":  # OR pattern
        print("1. วันหยุดสุดสัปดาห์")
    case _:  # default case
        print("1. วันธรรมดา")

# 2. Match with numbers
month = 3
match month:
    case 1:
        print("2. มกราคม")
    case 2:
        print("2. กุมภาพันธ์")
    case 3:
        print("2. มีนาคม")
    case 4:
        print("2. เมษายน")
    case _:
        print("2. เดือนอื่นๆ")

# 3. Match with conditions (guard)
score = 85
match score:
    case x if x >= 90:
        print(f"3. คะแนน {x} ได้เกรด A+")
    case x if x >= 80:
        print(f"3. คะแนน {x} ได้เกรด A")
    case x if x >= 70:
        print(f"3. คะแนน {x} ได้เกรด B")
    case x if x >= 60:
        print(f"3. คะแนน {x} ได้เกรด C")
    case _:
        print(f"3. คะแนน {score} ได้เกรด F")

# 4. Match with multiple values
user_type = "admin"
match user_type:
    case "admin" | "administrator":
        print("4. ผู้ดูแลระบบ - สิทธิ์เต็ม")
    case "user" | "member":
        print("4. ผู้ใช้ทั่วไป - สิทธิ์จำกัด")
    case "guest" | "visitor":
        print("4. ผู้เยี่ยมชม - สิทธิ์อ่านอย่างเดียว")
    case _:
        print("4. ประเภทผู้ใช้ไม่ถูกต้อง")

# 5. Match with tuples
point = (3, 4)
match point:
    case (0, 0):
        print("5. จุดกำเนิด")
    case (0, y):
        print(f"5. บนแกน Y ที่ y={y}")
    case (x, 0):
        print(f"5. บนแกน X ที่ x={x}")
    case (x, y):
        print(f"5. จุด ({x}, {y})")

# 6. Match with lists
data = [1, 2, 3]
match data:
    case []:
        print("6. รายการว่าง")
    case [x]:
        print(f"6. รายการมี 1 ตัว: {x}")
    case [x, y]:
        print(f"6. รายการมี 2 ตัว: {x}, {y}")
    case [x, y, z]:
        print(f"6. รายการมี 3 ตัว: {x}, {y}, {z}")
    case [x, *rest]:
        print(f"6. รายการเริ่มด้วย {x}, ที่เหลือ: {rest}")

# 7. Match with dictionaries
person = {"name": "สมชาย", "age": 25, "city": "กรุงเทพ"}
match person:
    case {"name": name, "age": age} if age >= 18:
        print(f"7. ผู้ใหญ่: {name} อายุ {age} ปี")
    case {"name": name, "age": age}:
        print(f"7. เด็ก: {name} อายุ {age} ปี")
    case {"name": name}:
        print(f"7. ไม่ทราบอายุของ {name}")
    case _:
        print("7. ข้อมูลไม่ครบถ้วน")

# 8. Match with classes (ต้องมี class ก่อน)
class Shape:
    pass

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

shape = Circle(5)
match shape:
    case Circle(radius=r):
        print(f"8. วงกลมรัศมี {r}")
    case Rectangle(width=w, height=h):
        print(f"8. สี่เหลี่ยม {w}x{h}")
    case _:
        print("8. รูปร่างไม่ทราบ")

# 9. Match กับ calculator
operation = "+"
a, b = 10, 5

match operation:
    case "+":
        result = a + b
        print(f"9. {a} + {b} = {result}")
    case "-":
        result = a - b
        print(f"9. {a} - {b} = {result}")
    case "*":
        result = a * b
        print(f"9. {a} × {b} = {result}")
    case "/":
        if b != 0:
            result = a / b
            print(f"9. {a} ÷ {b} = {result}")
        else:
            print("9. ไม่สามารถหารด้วย 0 ได้")
    case _:
        print("9. การดำเนินการไม่ถูกต้อง")

# 10. Match กับ HTTP status codes
status_code = 404
match status_code:
    case 200:
        print("10. สำเร็จ")
    case 201:
        print("10. สร้างสำเร็จ")
    case 400:
        print("10. คำขอไม่ถูกต้อง")
    case 401:
        print("10. ไม่ได้รับอนุญาต")
    case 404:
        print("10. ไม่พบหน้า")
    case 500:
        print("10. ข้อผิดพลาดเซิร์ฟเวอร์")
    case code if 200 <= code < 300:
        print(f"10. สำเร็จ (รหัส {code})")
    case code if 400 <= code < 500:
        print(f"10. ข้อผิดพลาดจากผู้ใช้ (รหัส {code})")
    case code if 500 <= code < 600:
        print(f"10. ข้อผิดพลาดเซิร์ฟเวอร์ (รหัส {code})")
    case _:
        print(f"10. รหัสสถานะไม่ทราบ: {status_code}")

# 11. Match กับ nested patterns
command = ("move", "up", 5)
match command:
    case ("move", direction, distance):
        print(f"11. เคลื่อนที่ {direction} ระยะ {distance}")
    case ("rotate", angle):
        print(f"11. หมุน {angle} องศา")
    case ("stop",):
        print("11. หยุด")
    case _:
        print("11. คำสั่งไม่ถูกต้อง")

# 12. Match กับ range patterns (ใช้ guard)
temperature = 25
match temperature:
    case temp if temp < 0:
        print("12. น้ำแข็ง")
    case temp if 0 <= temp < 10:
        print("12. หนาวมาก")
    case temp if 10 <= temp < 20:
        print("12. เย็น")
    case temp if 20 <= temp < 30:
        print("12. สบาย")
    case temp if 30 <= temp < 40:
        print("12. ร้อน")
    case temp if temp >= 40:
        print("12. ร้อนมาก")

# 13. การเปรียบเทียบ match กับ if-elif
print("\n13. เปรียบเทียบ match กับ if-elif:")

# แบบ match
grade_letter = "B"
match grade_letter:
    case "A+":
        grade_point = 4.0
    case "A":
        grade_point = 3.5
    case "B+":
        grade_point = 3.0
    case "B":
        grade_point = 2.5
    case _:
        grade_point = 0.0

print(f"   Match: เกรด {grade_letter} = {grade_point} คะแนน")

# แบบ if-elif (เปรียบเทียบ)
if grade_letter == "A+":
    grade_point2 = 4.0
elif grade_letter == "A":
    grade_point2 = 3.5
elif grade_letter == "B+":
    grade_point2 = 3.0
elif grade_letter == "B":
    grade_point2 = 2.5
else:
    grade_point2 = 0.0

print(f"   If-elif: เกรด {grade_letter} = {grade_point2} คะแนน")

# หมายเหตุ: match statement ใช้ได้ใน Python 3.10+ เท่านั้น
# ถ้าใช้ Python เวอร์ชันเก่ากว่า ให้ใช้ if-elif แทน