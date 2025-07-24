# แบบฝึกหัดที่ 3: การเปรียบเทียบแบบต่อเนื่อง (Chained Comparison)

## โจทย์
สร้างโปรแกรมที่ใช้ chained comparison ของ Python เพื่อตรวจสอบช่วงค่าต่างๆ

## ความต้องการ
1. สร้างฟังก์ชัน `check_grade_range(score)` ที่ใช้ chained comparison:
   - 90 <= score <= 100: "A"
   - 80 <= score < 90: "B"
   - 70 <= score < 80: "C"
   - 60 <= score < 70: "D"
   - 0 <= score < 60: "F"
2. สร้างฟังก์ชัน `check_age_group(age)` ที่ใช้ chained comparison
3. ทดสอบกับข้อมูลหลายตัว

## ตัวอย่างผลลัพธ์
```
=== การตรวจสอบเกรด ===
คะแนน 95: เกรด A
คะแนน 85: เกรด B
คะแนน 75: เกรด C
คะแนน 65: เกรด D
คะแนน 45: เกรด F

=== การตรวจสอบกลุ่มอายุ ===
อายุ 5: เด็กเล็ก
อายุ 15: วัยรุ่น
อายุ 25: ผู้ใหญ่
อายุ 65: ผู้สูงอายุ
```

## เฉลย
```python
# แบบฝึกหัดที่ 3: การเปรียบเทียบแบบต่อเนื่อง

def check_grade_range(score):
    """ตรวจสอบเกรดโดยใช้ chained comparison"""
    if 90 <= score <= 100:
        return "A"
    elif 80 <= score < 90:
        return "B"
    elif 70 <= score < 80:
        return "C"
    elif 60 <= score < 70:
        return "D"
    elif 0 <= score < 60:
        return "F"
    else:
        return "คะแนนไม่ถูกต้อง"

def check_age_group(age):
    """ตรวจสอบกลุ่มอายุโดยใช้ chained comparison"""
    if 0 <= age <= 12:
        return "เด็กเล็ก"
    elif 13 <= age <= 19:
        return "วัยรุ่น"
    elif 20 <= age <= 59:
        return "ผู้ใหญ่"
    elif 60 <= age <= 120:
        return "ผู้สูงอายุ"
    else:
        return "อายุไม่ถูกต้อง"

def check_temperature_range(temp):
    """ตรวจสอบช่วงอุณหภูมิ"""
    if temp < 0:
        return "น้ำแข็ง"
    elif 0 <= temp < 100:
        return "น้ำเหลว"
    elif temp >= 100:
        return "ไอน้ำ"

# ทดสอบการตรวจสอบเกรด
print("=== การตรวจสอบเกรด ===")
test_scores = [95, 85, 75, 65, 45, 105, -10]

for score in test_scores:
    grade = check_grade_range(score)
    print(f"คะแนน {score}: เกรด {grade}")

# ทดสอบการตรวจสอบกลุ่มอายุ
print("\n=== การตรวจสอบกลุ่มอายุ ===")
test_ages = [5, 15, 25, 65, 150, -5]

for age in test_ages:
    group = check_age_group(age)
    print(f"อายุ {age}: {group}")

# ทดสอบการตรวจสอบอุณหภูมิ
print("\n=== การตรวจสอบอุณหภูมิ ===")
temperatures = [-10, 0, 25, 100, 150]

for temp in temperatures:
    state = check_temperature_range(temp)
    print(f"อุณหภูมิ {temp}°C: {state}")

# ตัวอย่างการใช้ chained comparison ในการตรวจสอบช่วงเวลา
print("\n=== การตรวจสอบช่วงเวลา ===")
def get_time_period(hour):
    """ตรวจสอบช่วงเวลาในวัน"""
    if 0 <= hour < 6:
        return "กลางคืน"
    elif 6 <= hour < 12:
        return "เช้า"
    elif 12 <= hour < 18:
        return "บ่าย"
    elif 18 <= hour < 24:
        return "เย็น"
    else:
        return "เวลาไม่ถูกต้อง"

test_hours = [3, 8, 14, 20, 25, -1]
for hour in test_hours:
    period = get_time_period(hour)
    print(f"เวลา {hour}:00 น. = {period}")

# ตัวอย่างการใช้ multiple chained comparisons
print("\n=== การตรวจสอบช่วงคะแนนที่ซับซ้อน ===")
def analyze_score(score):
    """วิเคราะห์คะแนนแบบละเอียด"""
    if 95 <= score <= 100:
        return "ดีเยี่ยมมาก"
    elif 90 <= score < 95:
        return "ดีเยี่ยม"
    elif 85 <= score < 90:
        return "ดีมาก"
    elif 80 <= score < 85:
        return "ดี"
    elif 70 <= score < 80:
        return "พอใช้"
    elif 60 <= score < 70:
        return "ต้องปรับปรุง"
    elif 0 <= score < 60:
        return "ต้องปรับปรุงมาก"
    else:
        return "คะแนนไม่ถูกต้อง"

detailed_scores = [98, 92, 87, 82, 75, 65, 45]
for score in detailed_scores:
    analysis = analyze_score(score)
    print(f"คะแนน {score}: {analysis}")
```

## คำใบ้
- Python ใช้ chained comparison ได้ เช่น `a <= x <= b`
- เทียบกับภาษาอื่นที่ต้องเขียน `a <= x and x <= b`
- ใช้ chained comparison ทำให้โค้ดอ่านง่ายและเข้าใจง่าย
- ลองเพิ่มการตรวจสอบช่วงอื่นๆ เช่น BMI, เงินเดือน