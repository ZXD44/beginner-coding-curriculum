# Web Scraper - โปรแกรมดึงข้อมูลจากเว็บ

## ภาพรวมโปรเจกต์

โปรแกรมสำหรับดึงข้อมูลจากเว็บไซต์ต่างๆ อย่างอัตโนมัติ พร้อมบันทึกและวิเคราะห์ข้อมูลที่ได้ สามารถใช้งานจริงสำหรับติดตามราคาสินค้า ข่าวสาร หรือข้อมูลตลาด

## ฟีเจอร์หลัก

- 🌐 ดึงข้อมูลจากหลายเว็บไซต์
- 📊 ดึงข้อมูลราคาสินค้า
- 📰 ดึงข่าวสารและบทความ
- 🏢 ดึงข้อมูลงาน
- 💾 บันทึกข้อมูลเป็น CSV/JSON
- ⏰ Schedule การดึงข้อมูลอัตโนมัติ
- 📧 แจ้งเตือนเมื่อมีการเปลี่ยนแปลง
- 🛡️ จัดการ rate limiting และ robots.txt

## การติดตั้งและใช้งาน

### ความต้องการของระบบ
```bash
pip install requests beautifulsoup4 lxml pandas schedule
```

### วิธีใช้งาน

1. **รันโปรแกรม**:
```bash
python web_scraper.py
```

2. **เลือกประเภทการดึงข้อมูล**:
   - Price Monitoring (ติดตามราคา)
   - News Scraping (ดึงข่าว)
   - Job Listings (ข้อมูลงาน)
   - Custom Scraping (กำหนดเอง)

## โครงสร้างโปรเจกต์

```
03-web-scraper/
├── web_scraper.py             # โปรแกรมหลัก
├── scrapers/
│   ├── __init__.py
│   ├── price_monitor.py       # ติดตามราคาสินค้า
│   ├── news_scraper.py        # ดึงข่าวสาร
│   ├── job_scraper.py         # ดึงข้อมูลงาน
│   └── base_scraper.py        # Base class
├── data/                      # โฟลเดอร์เก็บข้อมูล
├── config/
│   ├── settings.py            # การตั้งค่า
│   └── sites.json             # รายการเว็บไซต์
├── utils/
│   ├── __init__.py
│   ├── parser.py              # HTML parser
│   ├── storage.py             # จัดเก็บข้อมูล
│   └── notifier.py            # แจ้งเตือน
└── README.md
```

## ตัวอย่างการใช้งาน

### 1. ติดตามราคาสินค้า
```python
# ติดตามราคา iPhone จาก e-commerce
scraper = PriceMonitor()
scraper.add_product("iPhone 15", "https://example.com/iphone-15")
scraper.start_monitoring()
```

### 2. ดึงข่าวสาร
```python
# ดึงข่าวเทคโนโลยี
news_scraper = NewsScraper()
articles = news_scraper.get_tech_news()
```

### 3. ข้อมูลงาน
```python
# ดึงตำแหน่งงาน Developer
job_scraper = JobScraper()
jobs = job_scraper.search_jobs("Python Developer", "Bangkok")
```

## TODO List สำหรับการพัฒนา

### Phase 1: Basic Web Scraping
- [ ] สร้าง base scraper class
- [ ] เพิ่มฟังก์ชันส่ง HTTP requests
- [ ] เพิ่มการ parse HTML ด้วย BeautifulSoup
- [ ] จัดการ headers และ user agents

### Phase 2: Price Monitoring
- [ ] สร้างระบบติดตามราคาสินค้า
- [ ] เพิ่มการตรวจสอบการเปลี่ยนแปลงราคา
- [ ] บันทึกประวัติราคา
- [ ] สร้างกราฟแสดงแนวโน้มราคา

### Phase 3: News Scraping
- [ ] ดึงข่าวจากหลายแหล่ง
- [ ] จำแนกหมวดหมู่ข่าว
- [ ] ตรวจสอบข่าวซ้ำ
- [ ] สร้างสรุปข่าว

### Phase 4: Job Listings
- [ ] ดึงข้อมูลงานจาก job boards
- [ ] กรองตามเงื่อนไข (เงินเดือน, สถานที่)
- [ ] วิเคราะห์แนวโน้มตลาดงาน
- [ ] แจ้งเตือนงานใหม่

### Phase 5: Advanced Features
- [ ] เพิ่มการจัดการ JavaScript (Selenium)
- [ ] ระบบ proxy rotation
- [ ] การจัดการ CAPTCHA
- [ ] Database integration

### Phase 6: Automation & Monitoring
- [ ] Schedule การทำงานอัตโนมัติ
- [ ] ระบบแจ้งเตือน (Email, LINE)
- [ ] Dashboard สำหรับติดตามผล
- [ ] API สำหรับเข้าถึงข้อมูล

## คำแนะนำการพัฒนา

### 1. เริ่มต้นด้วย Basic Scraping
```python
import requests
from bs4 import BeautifulSoup
import time

class BaseScraper:
    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
    
    def get_page(self, url):
        """ดึงหน้าเว็บ"""
        try:
            response = self.session.get(url)
            response.raise_for_status()
            return response.text
        except Exception as e:
            print(f"Error fetching {url}: {e}")
            return None
    
    def parse_html(self, html):
        """แปลง HTML เป็น BeautifulSoup object"""
        return BeautifulSoup(html, 'html.parser')
```

### 2. การจัดการ Rate Limiting
```python
import time
from functools import wraps

def rate_limit(delay=1):
    """Decorator สำหรับจำกัดอัตราการส่ง request"""
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            time.sleep(delay)
            return func(*args, **kwargs)
        return wrapper
    return decorator

@rate_limit(delay=2)
def scrape_page(url):
    # ดึงข้อมูลจากหน้าเว็บ
    pass
```

### 3. การบันทึกข้อมูล
```python
import pandas as pd
import json
from datetime import datetime

def save_to_csv(data, filename):
    """บันทึกข้อมูลเป็น CSV"""
    df = pd.DataFrame(data)
    df.to_csv(f'data/{filename}', index=False)

def save_to_json(data, filename):
    """บันทึกข้อมูลเป็น JSON"""
    with open(f'data/{filename}', 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
```

## ตัวอย่างเว็บไซต์สำหรับทดสอบ

### 1. ข้อมูลสาธารณะ (ปลอดภัย)
- **Quotes to Scrape**: http://quotes.toscrape.com/
- **Books to Scrape**: http://books.toscrape.com/
- **Scrape This Site**: https://scrapethissite.com/

### 2. API ทดแจน
- **JSONPlaceholder**: https://jsonplaceholder.typicode.com/
- **HTTPBin**: https://httpbin.org/

## การทดสอบ

### สร้างเว็บไซต์ทดสอบ
```python
from flask import Flask, render_template_string

app = Flask(__name__)

@app.route('/')
def test_page():
    html = """
    <html>
    <body>
        <h1>Test Scraping Page</h1>
        <div class="product">
            <h2>Product 1</h2>
            <span class="price">$99.99</span>
        </div>
    </body>
    </html>
    """
    return render_template_string(html)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
```

## จริยธรรมในการ Web Scraping

### ข้อควรปฏิบัติ
- ✅ ตรวจสอบ robots.txt ก่อนใช้งาน
- ✅ ใช้ delay ระหว่างการส่ง request
- ✅ ไม่ส่ง request มากเกินไป
- ✅ เคารพ terms of service
- ✅ ใช้ข้อมูลอย่างถูกต้องตามกฎหมาย

### ข้อห้าม
- ❌ ไม่ส่ง request ติดต่อกันเร็วเกินไป
- ❌ ไม่ดึงข้อมูลส่วนตัวโดยไม่ได้รับอนุญาต
- ❌ ไม่ละเมิดลิขสิทธิ์
- ❌ ไม่ทำให้เซิร์ฟเวอร์ล่ม

## การขยายฟีเจอร์

### ฟีเจอร์เพิ่มเติมที่สามารถพัฒนาได้
- 🤖 AI สำหรับวิเคราะห์เนื้อหา
- 📊 Real-time dashboard
- 🔄 Auto-retry mechanism
- 🌐 Multi-language support
- ☁️ Cloud deployment
- 📱 Mobile notifications
- 🔍 Advanced search filters
- 📈 Trend analysis

## การใช้งานจริง

โปรแกรมนี้สามารถนำไปใช้:
- ติดตามราคาสินค้าออนไลน์
- รวบรวมข่าวสารจากหลายแหล่ง
- ติดตามตำแหน่งงานใหม่
- วิเคราะห์แนวโน้มตลาด
- ติดตามคู่แข่งทางธุรกิจ
- รวบรวมข้อมูลวิจัย

## เทคนิคที่ได้เรียนรู้

- HTTP requests และ response handling
- HTML parsing ด้วย BeautifulSoup
- Regular expressions
- Data extraction techniques
- Error handling และ retry logic
- Rate limiting และ ethical scraping
- Data storage และ management
- Automation และ scheduling