# Data Analyzer - เครื่องมือวิเคราะห์ข้อมูล CSV

## ภาพรวมโปรเจกต์

เครื่องมือวิเคราะห์ข้อมูล CSV ที่สามารถอ่าน วิเคราะห์ และสร้างรายงานจากไฟล์ CSV ได้อย่างง่ายดาย พร้อมกราฟและสถิติที่เข้าใจง่าย

## ฟีเจอร์หลัก

- 📊 วิเคราะห์ข้อมูลพื้นฐาน (mean, median, mode, std)
- 📈 สร้างกราฟและแผนภูมิ
- 🔍 ค้นหาและกรองข้อมูล
- 📋 สร้างรายงานสรุป
- 💾 ส่งออกผลลัพธ์เป็น HTML/PDF
- 🧹 ทำความสะอาดข้อมูล
- 📊 วิเคราะห์ correlation
- 🎯 ตรวจหา outliers

## การติดตั้งและใช้งาน

### ความต้องการของระบบ
```bash
pip install pandas matplotlib seaborn numpy scipy
```

### วิธีใช้งาน

1. **รันโปรแกรม**:
```bash
python data_analyzer.py
```

2. **เลือกไฟล์ CSV ที่ต้องการวิเคราะห์**
3. **เลือกประเภทการวิเคราะห์**:
   - Basic Statistics
   - Data Visualization
   - Data Cleaning
   - Advanced Analysis

## โครงสร้างโปรเจกต์

```
02-data-analyzer/
├── data_analyzer.py           # โปรแกรมหลัก
├── analyzer/
│   ├── __init__.py
│   ├── basic_stats.py         # สถิติพื้นฐาน
│   ├── visualizer.py          # สร้างกราฟ
│   ├── cleaner.py             # ทำความสะอาดข้อมูล
│   └── advanced.py            # การวิเคราะห์ขั้นสูง
├── sample_data/               # ข้อมูลตัวอย่าง
│   ├── sales_data.csv
│   ├── student_grades.csv
│   └── weather_data.csv
├── reports/                   # โฟลเดอร์เก็บรายงาน
└── README.md
```

## ตัวอย่างการใช้งาน

### ข้อมูลยอดขาย (Sales Data)
```csv
Date,Product,Category,Sales,Quantity
2024-01-01,Laptop,Electronics,50000,10
2024-01-02,Phone,Electronics,30000,15
2024-01-03,Book,Education,500,50
```

### ผลลัพธ์การวิเคราะห์
- **ยอดขายเฉลี่ย**: 26,833 บาท
- **สินค้าขายดีที่สุด**: Laptop
- **หมวดหมู่ขายดีที่สุด**: Electronics
- **แนวโน้ม**: เพิ่มขึ้น 15% เทียบเดือนก่อน

## TODO List สำหรับการพัฒนา

### Phase 1: Core Functionality
- [ ] สร้างฟังก์ชันอ่านไฟล์ CSV
- [ ] คำนวณสถิติพื้นฐาน (mean, median, mode)
- [ ] แสดงข้อมูลในรูปแบบตาราง
- [ ] สร้างกราฟพื้นฐาน (bar chart, line chart)

### Phase 2: Data Cleaning
- [ ] ตรวจหาข้อมูลที่หายไป (missing values)
- [ ] ทำความสะอาดข้อมูล
- [ ] ตรวจหา outliers
- [ ] แปลงประเภทข้อมูล

### Phase 3: Advanced Analysis
- [ ] วิเคราะห์ correlation
- [ ] สร้าง heatmap
- [ ] การวิเคราะห์แนวโน้ม (trend analysis)
- [ ] การจัดกลุ่มข้อมูล (grouping)

### Phase 4: Visualization & Reports
- [ ] สร้างกราฟขั้นสูง (scatter plot, histogram)
- [ ] ปรับแต่งสีและธีมกราฟ
- [ ] สร้างรายงาน HTML
- [ ] ส่งออกเป็น PDF

### Phase 5: User Interface
- [ ] สร้าง command-line interface
- [ ] เพิ่มเมนูแบบ interactive
- [ ] แสดง progress bar
- [ ] การตั้งค่าแบบ custom

## คำแนะนำการพัฒนา

### 1. เริ่มต้นด้วยการอ่านข้อมูล
```python
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

def load_csv(file_path):
    """โหลดไฟล์ CSV"""
    try:
        df = pd.read_csv(file_path)
        return df
    except Exception as e:
        print(f"Error loading file: {e}")
        return None

def basic_info(df):
    """แสดงข้อมูลพื้นฐาน"""
    print("Dataset Info:")
    print(f"Rows: {len(df)}")
    print(f"Columns: {len(df.columns)}")
    print(f"Column names: {list(df.columns)}")
```

### 2. สถิติพื้นฐาน
```python
def calculate_statistics(df, column):
    """คำนวณสถิติพื้นฐาน"""
    if df[column].dtype in ['int64', 'float64']:
        stats = {
            'mean': df[column].mean(),
            'median': df[column].median(),
            'std': df[column].std(),
            'min': df[column].min(),
            'max': df[column].max()
        }
        return stats
    return None
```

### 3. การสร้างกราฟ
```python
def create_bar_chart(df, x_column, y_column):
    """สร้าง bar chart"""
    plt.figure(figsize=(10, 6))
    plt.bar(df[x_column], df[y_column])
    plt.xlabel(x_column)
    plt.ylabel(y_column)
    plt.title(f'{y_column} by {x_column}')
    plt.xticks(rotation=45)
    plt.tight_layout()
    plt.show()
```

## ข้อมูลตัวอย่าง

### 1. Sales Data (ข้อมูลยอดขาย)
- วันที่, สินค้า, หมวดหมู่, ยอดขาย, จำนวน
- เหมาะสำหรับวิเคราะห์แนวโน้มการขาย

### 2. Student Grades (เกรดนักเรียน)
- ชื่อ, วิชา, คะแนน, เกรด
- เหมาะสำหรับวิเคราะห์ผลการเรียน

### 3. Weather Data (ข้อมูลสภาพอากาศ)
- วันที่, อุณหภูมิ, ความชื้น, ฝน
- เหมาะสำหรับวิเคราะห์แนวโน้มสภาพอากาศ

## การทดสอบ

### สร้างข้อมูลทดสอบ
```python
import pandas as pd
import numpy as np
from datetime import datetime, timedelta

def create_sample_data():
    """สร้างข้อมูลตัวอย่าง"""
    # Sales data
    dates = [datetime.now() - timedelta(days=x) for x in range(30)]
    products = ['Laptop', 'Phone', 'Tablet', 'Watch']
    
    data = []
    for date in dates:
        for product in products:
            sales = np.random.randint(1000, 50000)
            quantity = np.random.randint(1, 100)
            data.append([date.strftime('%Y-%m-%d'), product, sales, quantity])
    
    df = pd.DataFrame(data, columns=['Date', 'Product', 'Sales', 'Quantity'])
    df.to_csv('sample_data/sales_data.csv', index=False)
```

## การขยายฟีเจอร์

### ฟีเจอร์เพิ่มเติมที่สามารถพัฒนาได้
- 🤖 Machine Learning predictions
- 📊 Dashboard แบบ interactive
- 🌐 Web interface
- 📱 Mobile app
- ☁️ Cloud integration
- 🔄 Real-time data analysis
- 📧 Email reports
- 🔔 Alert system

## การใช้งานจริง

เครื่องมือนี้สามารถนำไปใช้วิเคราะห์:
- ข้อมูลยอดขาย
- ข้อมูลลูกค้า
- ข้อมูลการเงิน
- ข้อมูลการผลิต
- ข้อมูลการตลาด
- ข้อมูลการศึกษา

## เทคนิคที่ได้เรียนรู้

- Data manipulation with Pandas
- Statistical analysis
- Data visualization
- Data cleaning techniques
- Report generation
- File I/O operations
- Error handling
- User interface design