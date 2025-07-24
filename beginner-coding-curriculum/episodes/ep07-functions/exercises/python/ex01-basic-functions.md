# แบบฝึกหัดที่ 1: ฟังก์ชันพื้นฐาน

## โจทย์ที่ 1: สร้างฟังก์ชันทักทาย

สร้างฟังก์ชันชื่อ `greet_user` ที่รับชื่อผู้ใช้เป็น parameter และแสดงข้อความทักทาย

**ตัวอย่างการใช้งาน:**
```python
greet_user("สมชาย")
# แสดงผล: สวัสดี สมชาย! ยินดีต้อนรับ
```

**คำใบ้:**
- ใช้ `def` keyword
- ใช้ `print()` ในการแสดงผล
- ใช้ f-string สำหรับแทรกตัวแปร

<details>
<summary>เฉลย</summary>

```python
def greet_user(name):
    """ทักทายผู้ใช้"""
    print(f"สวัสดี {name}! ยินดีต้อนรับ")
```
</details>

---

## โจทย์ที่ 2: ฟังก์ชันคำนวณ

สร้างฟังก์ชันชื่อ `calculate_sum` ที่รับตัวเลข 2 ตัว และส่งกลับผลรวม

**ตัวอย่างการใช้งาน:**
```python
result = calculate_sum(5, 3)
print(result)  # 8
```

**คำใบ้:**
- ใช้ `return` เพื่อส่งค่ากลับ
- รับ parameters 2 ตัว

<details>
<summary>เฉลย</summary>

```python
def calculate_sum(a, b):
    """คำนวณผลรวมของตัวเลข 2 ตัว"""
    return a + b
```
</details>

---

## โจทย์ที่ 3: ฟังก์ชันตรวจสอบ

สร้างฟังก์ชันชื่อ `is_adult` ที่รับอายุเป็น parameter และส่งกลับ `True` ถ้าอายุ >= 18 และ `False` ถ้าไม่ใช่

**ตัวอย่างการใช้งาน:**
```python
print(is_adult(20))  # True
print(is_adult(15))  # False
```

**คำใบ้:**
- ใช้ comparison operator
- ส่งกลับค่า boolean

<details>
<summary>เฉลย</summary>

```python
def is_adult(age):
    """ตรวจสอบว่าเป็นผู้ใหญ่หรือไม่"""
    return age >= 18
```
</details>

---

## โจทย์ที่ 4: ฟังก์ชันที่มี Default Parameter

สร้างฟังก์ชันชื่อ `introduce` ที่รับชื่อและอายุ โดยถ้าไม่ระบุอายุให้ใช้ค่า default เป็น 25

**ตัวอย่างการใช้งาน:**
```python
introduce("สมชาย", 30)
# แสดงผล: ฉันชื่อ สมชาย อายุ 30 ปี

introduce("สมหญิง")
# แสดงผล: ฉันชื่อ สมหญิง อายุ 25 ปี
```

**คำใบ้:**
- ใช้ default parameter syntax
- ใช้ f-string

<details>
<summary>เฉลย</summary>

```python
def introduce(name, age=25):
    """แนะนำตัว"""
    print(f"ฉันชื่อ {name} อายุ {age} ปี")
```
</details>

---

## โจทย์ที่ 5: ฟังก์ชันคำนวณพื้นที่

สร้างฟังก์ชันชื่อ `calculate_rectangle_area` ที่รับความกว้างและความสูง แล้วส่งกลับพื้นที่

**ตัวอย่างการใช้งาน:**
```python
area = calculate_rectangle_area(5, 3)
print(f"พื้นที่ = {area} ตารางหน่วย")  # พื้นที่ = 15 ตารางหน่วย
```

**คำใบ้:**
- พื้นที่สี่เหลี่ยม = กว้าง × สูง

<details>
<summary>เฉลย</summary>

```python
def calculate_rectangle_area(width, height):
    """คำนวณพื้นที่สี่เหลี่ยมผืนผ้า"""
    return width * height
```
</details>

---

## โจทย์ที่ 6: ฟังก์ชันหาค่าสูงสุด

สร้างฟังก์ชันชื่อ `find_max` ที่รับตัวเลข 3 ตัว และส่งกลับตัวเลขที่มีค่าสูงสุด

**ตัวอย่างการใช้งาน:**
```python
print(find_max(10, 5, 8))  # 10
print(find_max(3, 15, 7))  # 15
```

**คำใบ้:**
- ใช้ `max()` function หรือ if-else
- เปรียบเทียบค่าทั้ง 3 ตัว

<details>
<summary>เฉลย</summary>

```python
# วิธีที่ 1: ใช้ max()
def find_max(a, b, c):
    """หาค่าสูงสุดจากตัวเลข 3 ตัว"""
    return max(a, b, c)

# วิธีที่ 2: ใช้ if-else
def find_max(a, b, c):
    """หาค่าสูงสุดจากตัวเลข 3 ตัว"""
    if a >= b and a >= c:
        return a
    elif b >= a and b >= c:
        return b
    else:
        return c
```
</details>

---

## โจทย์ที่ 7: ฟังก์ชันแปลงอุณหภูมิ

สร้างฟังก์ชันชื่อ `celsius_to_fahrenheit` ที่รับอุณหภูมิในหน่วยเซลเซียส และส่งกลับอุณหภูมิในหน่วยฟาเรนไฮต์

**สูตร:** F = (C × 9/5) + 32

**ตัวอย่างการใช้งาน:**
```python
print(celsius_to_fahrenheit(0))    # 32.0
print(celsius_to_fahrenheit(100))  # 212.0
```

<details>
<summary>เฉลย</summary>

```python
def celsius_to_fahrenheit(celsius):
    """แปลงอุณหภูมิจากเซลเซียสเป็นฟาเรนไฮต์"""
    return (celsius * 9/5) + 32
```
</details>

---

## โจทย์ที่ 8: ฟังก์ชันตรวจสอบเลขคู่คี่

สร้างฟังก์ชันชื่อ `get_number_type` ที่รับตัวเลข และส่งกลับข้อความว่า "เลขคู่" หรือ "เลขคี่"

**ตัวอย่างการใช้งาน:**
```python
print(get_number_type(4))  # "เลขคู่"
print(get_number_type(7))  # "เลขคี่"
```

**คำใบ้:**
- ใช้ modulo operator (%)
- เลขคู่คือเลขที่หารด้วย 2 ลงตัว

<details>
<summary>เฉลย</summary>

```python
def get_number_type(number):
    """ตรวจสอบว่าเป็นเลขคู่หรือเลขคี่"""
    if number % 2 == 0:
        return "เลขคู่"
    else:
        return "เลขคี่"

# หรือแบบสั้น
def get_number_type(number):
    """ตรวจสอบว่าเป็นเลขคู่หรือเลขคี่"""
    return "เลขคู่" if number % 2 == 0 else "เลขคี่"
```
</details>

---

## โจทย์ที่ 9: ฟังก์ชันคำนวณดอกเบี้ย

สร้างฟังก์ชันชื่อ `calculate_simple_interest` ที่รับเงินต้น อัตราดอกเบี้ย และเวลา แล้วส่งกลับดอกเบี้ยที่ได้

**สูตร:** ดอกเบี้ย = (เงินต้น × อัตรา × เวลา) / 100

**ตัวอย่างการใช้งาน:**
```python
interest = calculate_simple_interest(10000, 5, 2)
print(f"ดอกเบี้ย = {interest} บาท")  # ดอกเบี้ย = 1000.0 บาท
```

<details>
<summary>เฉลย</summary>

```python
def calculate_simple_interest(principal, rate, time):
    """คำนวณดอกเบี้ยง่าย"""
    return (principal * rate * time) / 100
```
</details>

---

## โจทย์ที่ 10: ฟังก์ชันสร้างข้อความ

สร้างฟังก์ชันชื่อ `create_message` ที่รับชื่อ อายุ และเมือง แล้วส่งกลับข้อความแนะนำตัวแบบสมบูรณ์

**ตัวอย่างการใช้งาน:**
```python
message = create_message("สมชาย", 25, "กรุงเทพ")
print(message)
# "สวัสดี ฉันชื่อ สมชาย อายุ 25 ปี อาศัยอยู่ที่ กรุงเทพ"
```

**คำใบ้:**
- ใช้ f-string
- ส่งกลับ string

<details>
<summary>เฉลย</summary>

```python
def create_message(name, age, city):
    """สร้างข้อความแนะนำตัว"""
    return f"สวัสดี ฉันชื่อ {name} อายุ {age} ปี อาศัยอยู่ที่ {city}"
```
</details>

---

## โจทย์พิเศษ: ฟังก์ชันที่ใช้ *args

สร้างฟังก์ชันชื่อ `calculate_average` ที่รับตัวเลขจำนวนไม่จำกัด และส่งกลับค่าเฉลี่ย

**ตัวอย่างการใช้งาน:**
```python
print(calculate_average(10, 20, 30))        # 20.0
print(calculate_average(5, 10, 15, 20, 25)) # 15.0
```

**คำใบ้:**
- ใช้ `*args` เพื่อรับ arguments จำนวนไม่จำกัด
- ค่าเฉลี่ย = ผลรวม ÷ จำนวน

<details>
<summary>เฉลย</summary>

```python
def calculate_average(*args):
    """คำนวณค่าเฉลี่ยของตัวเลขที่ส่งมา"""
    if len(args) == 0:
        return 0
    return sum(args) / len(args)
```
</details>