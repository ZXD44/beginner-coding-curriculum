# Python AI-Vibe Coding

## การใช้ AI ในการเขียน Python

### 1. AI Code Generation
การใช้ AI สร้างโค้ด Python

```python
# ตัวอย่าง prompt สำหรับ AI:
# "สร้างฟังก์ชัน Python สำหรับคำนวณ Fibonacci sequence"

def fibonacci(n):
    """
    คำนวณ Fibonacci sequence
    
    Args:
        n (int): จำนวนตัวเลขที่ต้องการ
        
    Returns:
        list: รายการตัวเลข Fibonacci
        
    Raises:
        ValueError: เมื่อ n ไม่ใช่จำนวนเต็มบวก
    """
    if not isinstance(n, int) or n <= 0:
        raise ValueError("n must be a positive integer")
    
    if n == 1:
        return [0]
    elif n == 2:
        return [0, 1]
    
    fib_sequence = [0, 1]
    for i in range(2, n):
        fib_sequence.append(fib_sequence[i-1] + fib_sequence[i-2])
    
    return fib_sequence

# การใช้งาน
result = fibonacci(10)
print(f"Fibonacci sequence: {result}")
```

### 2. AI Code Review
การใช้ AI ตรวจสอบโค้ด

```python
# โค้ดก่อนปรับปรุง
def process_data(data):
    result = []
    for i in range(len(data)):
        if data[i] > 0:
            result.append(data[i] * 2)
    return result

# โค้ดหลัง AI review
def process_data(data):
    """
    ประมวลผลข้อมูลโดยคูณด้วย 2 สำหรับค่าที่เป็นบวก
    
    Args:
        data (list): รายการตัวเลข
        
    Returns:
        list: รายการตัวเลขที่ประมวลผลแล้ว
        
    Raises:
        TypeError: เมื่อ input ไม่ใช่ list
    """
    if not isinstance(data, list):
        raise TypeError("Input must be a list")
    
    # ใช้ list comprehension (Pythonic way)
    return [item * 2 for item in data if isinstance(item, (int, float)) and item > 0]
```

### 3. AI Debugging
การใช้ AI แก้ไขข้อผิดพลาด

```python
# ปัญหา: Function ไม่ handle edge cases
def divide_numbers(a, b):
    return a / b

# แก้ไขตาม AI suggestion
def divide_numbers(a, b):
    """
    หารตัวเลขสองตัว
    
    Args:
        a (float): ตัวตั้ง
        b (float): ตัวหาร
        
    Returns:
        float: ผลลัพธ์ของการหาร
        
    Raises:
        TypeError: เมื่อ input ไม่ใช่ตัวเลข
        ZeroDivisionError: เมื่อหารด้วยศูนย์
    """
    # Type checking
    if not isinstance(a, (int, float)) or not isinstance(b, (int, float)):
        raise TypeError("Both arguments must be numbers")
    
    # Zero division check
    if b == 0:
        raise ZeroDivisionError("Cannot divide by zero")
    
    return a / b

# การใช้งานที่ปลอดภัย
try:
    result = divide_numbers(10, 2)
    print(f"Result: {result}")
except (TypeError, ZeroDivisionError) as e:
    print(f"Error: {e}")
```

## Best Practices สำหรับ AI-Vibe Coding

### 1. Prompt Engineering
การเขียน prompt ที่ดี

```python
# Prompt ที่ดี:
# "สร้าง Python class สำหรับจัดการ student records ที่:
# - เก็บข้อมูล name, age, grades
# - คำนวณ GPA
# - เพิ่ม/ลบ grades
# - Export เป็น JSON
# - มี input validation"

import json
from typing import List, Dict, Any

class StudentRecord:
    """Class สำหรับจัดการข้อมูลนักเรียน"""
    
    def __init__(self, name: str, age: int):
        """
        สร้าง StudentRecord ใหม่
        
        Args:
            name (str): ชื่อนักเรียน
            age (int): อายุนักเรียน
            
        Raises:
            ValueError: เมื่อข้อมูลไม่ถูกต้อง
        """
        if not isinstance(name, str) or not name.strip():
            raise ValueError("Name must be a non-empty string")
        
        if not isinstance(age, int) or age <= 0:
            raise ValueError("Age must be a positive integer")
        
        self.name = name.strip()
        self.age = age
        self.grades: List[float] = []
    
    def add_grade(self, grade: float) -> None:
        """
        เพิ่มคะแนน
        
        Args:
            grade (float): คะแนน (0-100)
            
        Raises:
            ValueError: เมื่อคะแนนไม่อยู่ในช่วง 0-100
        """
        if not isinstance(grade, (int, float)):
            raise ValueError("Grade must be a number")
        
        if not 0 <= grade <= 100:
            raise ValueError("Grade must be between 0 and 100")
        
        self.grades.append(float(grade))
    
    def remove_grade(self, index: int) -> None:
        """
        ลบคะแนนตาม index
        
        Args:
            index (int): ตำแหน่งของคะแนนที่ต้องการลบ
            
        Raises:
            IndexError: เมื่อ index ไม่ถูกต้อง
        """
        if not isinstance(index, int):
            raise ValueError("Index must be an integer")
        
        try:
            self.grades.pop(index)
        except IndexError:
            raise IndexError("Grade index out of range")
    
    def calculate_gpa(self) -> float:
        """
        คำนวณ GPA
        
        Returns:
            float: GPA (0.0-4.0)
        """
        if not self.grades:
            return 0.0
        
        average = sum(self.grades) / len(self.grades)
        
        # แปลงเป็น GPA scale 4.0
        if average >= 90:
            return 4.0
        elif average >= 80:
            return 3.0 + (average - 80) / 10
        elif average >= 70:
            return 2.0 + (average - 70) / 10
        elif average >= 60:
            return 1.0 + (average - 60) / 10
        else:
            return 0.0
    
    def to_dict(self) -> Dict[str, Any]:
        """
        แปลงเป็น dictionary
        
        Returns:
            dict: ข้อมูลนักเรียนในรูปแบบ dict
        """
        return {
            'name': self.name,
            'age': self.age,
            'grades': self.grades,
            'gpa': round(self.calculate_gpa(), 2),
            'average': round(sum(self.grades) / len(self.grades), 2) if self.grades else 0
        }
    
    def to_json(self) -> str:
        """
        Export เป็น JSON string
        
        Returns:
            str: JSON representation
        """
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)
    
    def __str__(self) -> str:
        """String representation"""
        return f"StudentRecord(name='{self.name}', age={self.age}, GPA={self.calculate_gpa():.2f})"
    
    def __repr__(self) -> str:
        """Developer representation"""
        return f"StudentRecord('{self.name}', {self.age})"
```

### 2. Data Analysis with AI
การใช้ AI ในการวิเคราะห์ข้อมูล

```python
import pandas as pd
import numpy as np
from typing import Optional, Tuple

# Prompt: "สร้างฟังก์ชัน Python สำหรับวิเคราะห์ข้อมูลขาย"

class SalesAnalyzer:
    """Class สำหรับวิเคราะห์ข้อมูลการขาย"""
    
    def __init__(self, data: pd.DataFrame):
        """
        สร้าง SalesAnalyzer
        
        Args:
            data (pd.DataFrame): ข้อมูลการขาย
        """
        required_columns = ['date', 'product', 'quantity', 'price']
        
        if not isinstance(data, pd.DataFrame):
            raise TypeError("Data must be a pandas DataFrame")
        
        missing_columns = [col for col in required_columns if col not in data.columns]
        if missing_columns:
            raise ValueError(f"Missing required columns: {missing_columns}")
        
        self.data = data.copy()
        self.data['total'] = self.data['quantity'] * self.data['price']
        self.data['date'] = pd.to_datetime(self.data['date'])
    
    def get_summary_stats(self) -> Dict[str, float]:
        """
        คำนวณสถิติสรุป
        
        Returns:
            dict: สถิติสรุปของข้อมูลการขาย
        """
        return {
            'total_revenue': self.data['total'].sum(),
            'average_order_value': self.data['total'].mean(),
            'total_orders': len(self.data),
            'unique_products': self.data['product'].nunique(),
            'max_order_value': self.data['total'].max(),
            'min_order_value': self.data['total'].min()
        }
    
    def get_top_products(self, n: int = 5) -> pd.DataFrame:
        """
        หาสินค้าขายดี
        
        Args:
            n (int): จำนวนสินค้าที่ต้องการ
            
        Returns:
            pd.DataFrame: สินค้าขายดี top n
        """
        return (self.data.groupby('product')
                .agg({
                    'quantity': 'sum',
                    'total': 'sum'
                })
                .sort_values('total', ascending=False)
                .head(n))
    
    def get_monthly_trend(self) -> pd.DataFrame:
        """
        วิเคราะห์แนวโน้มรายเดือน
        
        Returns:
            pd.DataFrame: ข้อมูลแนวโน้มรายเดือน
        """
        monthly_data = (self.data.groupby(self.data['date'].dt.to_period('M'))
                       .agg({
                           'total': ['sum', 'mean', 'count'],
                           'quantity': 'sum'
                       }))
        
        monthly_data.columns = ['total_revenue', 'avg_order_value', 'order_count', 'total_quantity']
        return monthly_data
    
    def detect_anomalies(self, threshold: float = 2.0) -> pd.DataFrame:
        """
        หาค่าผิดปกติในข้อมูล
        
        Args:
            threshold (float): เกณฑ์การตัดสิน (standard deviations)
            
        Returns:
            pd.DataFrame: รายการค่าผิดปกติ
        """
        mean_total = self.data['total'].mean()
        std_total = self.data['total'].std()
        
        anomalies = self.data[
            np.abs(self.data['total'] - mean_total) > threshold * std_total
        ]
        
        return anomalies.sort_values('total', ascending=False)
```

### 3. Web Scraping with AI
การใช้ AI ในการ web scraping

```python
import requests
from bs4 import BeautifulSoup
import time
from typing import List, Dict
import logging

# Prompt: "สร้าง Python class สำหรับ web scraping ข้อมูลข่าว"

class NewsScraper:
    """Class สำหรับ scraping ข้อมูลข่าว"""
    
    def __init__(self, base_url: str, delay: float = 1.0):
        """
        สร้าง NewsScraper
        
        Args:
            base_url (str): URL หลักของเว็บไซต์
            delay (float): เวลาหน่วงระหว่างการ request (วินาที)
        """
        self.base_url = base_url
        self.delay = delay
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
        
        # Setup logging
        logging.basicConfig(level=logging.INFO)
        self.logger = logging.getLogger(__name__)
    
    def scrape_article_links(self, page_url: str) -> List[str]:
        """
        ดึง links ของบทความจากหน้าหลัก
        
        Args:
            page_url (str): URL ของหน้าที่ต้องการ scrape
            
        Returns:
            list: รายการ URLs ของบทความ
        """
        try:
            response = self.session.get(page_url, timeout=10)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # หา article links (ปรับ selector ตามเว็บไซต์)
            article_links = []
            for link in soup.find_all('a', href=True):
                href = link['href']
                if self._is_article_link(href):
                    full_url = self._make_absolute_url(href)
                    article_links.append(full_url)
            
            self.logger.info(f"Found {len(article_links)} article links")
            return list(set(article_links))  # Remove duplicates
            
        except requests.RequestException as e:
            self.logger.error(f"Error scraping {page_url}: {e}")
            return []
    
    def scrape_article_content(self, article_url: str) -> Dict[str, str]:
        """
        ดึงเนื้อหาของบทความ
        
        Args:
            article_url (str): URL ของบทความ
            
        Returns:
            dict: ข้อมูลบทความ (title, content, date, etc.)
        """
        try:
            time.sleep(self.delay)  # Rate limiting
            
            response = self.session.get(article_url, timeout=10)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Extract article data (ปรับ selectors ตามเว็บไซต์)
            article_data = {
                'url': article_url,
                'title': self._extract_title(soup),
                'content': self._extract_content(soup),
                'date': self._extract_date(soup),
                'author': self._extract_author(soup),
                'tags': self._extract_tags(soup)
            }
            
            return article_data
            
        except requests.RequestException as e:
            self.logger.error(f"Error scraping article {article_url}: {e}")
            return {'url': article_url, 'error': str(e)}
    
    def _is_article_link(self, href: str) -> bool:
        """ตรวจสอบว่า link เป็นบทความหรือไม่"""
        article_patterns = ['/article/', '/news/', '/post/']
        return any(pattern in href for pattern in article_patterns)
    
    def _make_absolute_url(self, href: str) -> str:
        """แปลง relative URL เป็น absolute URL"""
        if href.startswith('http'):
            return href
        elif href.startswith('/'):
            return self.base_url.rstrip('/') + href
        else:
            return f"{self.base_url.rstrip('/')}/{href}"
    
    def _extract_title(self, soup: BeautifulSoup) -> str:
        """ดึง title ของบทความ"""
        title_selectors = ['h1', '.article-title', '.post-title', 'title']
        
        for selector in title_selectors:
            element = soup.select_one(selector)
            if element:
                return element.get_text().strip()
        
        return "No title found"
    
    def _extract_content(self, soup: BeautifulSoup) -> str:
        """ดึงเนื้อหาของบทความ"""
        content_selectors = ['.article-content', '.post-content', '.content', 'article']
        
        for selector in content_selectors:
            element = soup.select_one(selector)
            if element:
                # ลบ scripts และ styles
                for script in element(["script", "style"]):
                    script.decompose()
                return element.get_text().strip()
        
        return "No content found"
    
    def _extract_date(self, soup: BeautifulSoup) -> str:
        """ดึงวันที่ของบทความ"""
        date_selectors = ['.article-date', '.post-date', 'time', '.date']
        
        for selector in date_selectors:
            element = soup.select_one(selector)
            if element:
                return element.get_text().strip()
        
        return "No date found"
    
    def _extract_author(self, soup: BeautifulSoup) -> str:
        """ดึงชื่อผู้เขียน"""
        author_selectors = ['.author', '.by-author', '.writer']
        
        for selector in author_selectors:
            element = soup.select_one(selector)
            if element:
                return element.get_text().strip()
        
        return "No author found"
    
    def _extract_tags(self, soup: BeautifulSoup) -> List[str]:
        """ดึง tags ของบทความ"""
        tag_selectors = ['.tags a', '.categories a', '.tag']
        
        tags = []
        for selector in tag_selectors:
            elements = soup.select(selector)
            tags.extend([elem.get_text().strip() for elem in elements])
        
        return list(set(tags))  # Remove duplicates
```

## เครื่องมือ AI สำหรับ Python

### 1. GitHub Copilot
```python
# Copilot ช่วยเขียนโค้ดจาก comments
# Type: "# Function to calculate compound interest"
# Copilot จะแนะนำ:

def calculate_compound_interest(principal, rate, time, compound_frequency=1):
    """
    Calculate compound interest
    
    Args:
        principal (float): Initial amount
        rate (float): Annual interest rate (as decimal)
        time (float): Time in years
        compound_frequency (int): Number of times interest is compounded per year
    
    Returns:
        float: Final amount after compound interest
    """
    amount = principal * (1 + rate / compound_frequency) ** (compound_frequency * time)
    return round(amount, 2)
```

### 2. ChatGPT/Claude Integration
```python
import openai
from typing import Optional

class AICodeHelper:
    """Helper class สำหรับใช้ AI ในการเขียนโค้ด"""
    
    def __init__(self, api_key: str):
        self.client = openai.OpenAI(api_key=api_key)
    
    def get_code_suggestion(self, prompt: str, language: str = "python") -> Optional[str]:
        """
        ขอคำแนะนำโค้ดจาก AI
        
        Args:
            prompt (str): คำอธิบายสิ่งที่ต้องการ
            language (str): ภาษาโปรแกรมมิ่ง
            
        Returns:
            str: โค้ดที่ AI แนะนำ
        """
        try:
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": f"You are a helpful {language} programming assistant."},
                    {"role": "user", "content": f"Write {language} code for: {prompt}"}
                ],
                max_tokens=1000,
                temperature=0.3
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            print(f"Error getting AI suggestion: {e}")
            return None
    
    def review_code(self, code: str) -> Optional[str]:
        """
        ขอให้ AI review โค้ด
        
        Args:
            code (str): โค้ดที่ต้องการ review
            
        Returns:
            str: คำแนะนำจาก AI
        """
        try:
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are a code reviewer. Provide constructive feedback."},
                    {"role": "user", "content": f"Please review this Python code and suggest improvements:\n\n{code}"}
                ],
                max_tokens=1000,
                temperature=0.3
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            print(f"Error getting code review: {e}")
            return None
```

## ข้อควรระวังเมื่อใช้ AI

### 1. Security และ Privacy
```python
# ❌ อันตราย - ส่งข้อมูลสำคัญให้ AI
def process_user_data(user_data):
    # ไม่ควรส่งข้อมูลส่วนตัวให้ AI
    ai_suggestion = get_ai_help(f"Process this data: {user_data}")
    return ai_suggestion

# ✅ ปลอดภัย - ใช้ข้อมูลตัวอย่าง
def process_user_data(user_data):
    # ใช้ข้อมูลตัวอย่างแทน
    sample_data = {"name": "John", "age": 30}
    ai_suggestion = get_ai_help(f"Process this type of data: {sample_data}")
    
    # นำ logic ที่ได้มาใช้กับข้อมูลจริง
    return apply_ai_logic(user_data, ai_suggestion)
```

### 2. Error Handling
```python
# AI อาจไม่คิด edge cases ครบ
def ai_suggested_function(data):
    # ต้องเพิ่ม error handling เอง
    if not data:
        raise ValueError("Data cannot be empty")
    
    if not isinstance(data, list):
        raise TypeError("Data must be a list")
    
    # AI suggested logic here
    result = []
    for item in data:
        if isinstance(item, (int, float)):
            result.append(item * 2)
    
    return result
```

### 3. Testing AI-Generated Code
```python
import unittest

class TestAIGeneratedCode(unittest.TestCase):
    """ทดสอบโค้ดที่ AI สร้าง"""
    
    def test_fibonacci_function(self):
        """ทดสอบฟังก์ชัน fibonacci"""
        # Test normal cases
        self.assertEqual(fibonacci(1), [0])
        self.assertEqual(fibonacci(2), [0, 1])
        self.assertEqual(fibonacci(5), [0, 1, 1, 2, 3])
        
        # Test edge cases
        with self.assertRaises(ValueError):
            fibonacci(0)
        
        with self.assertRaises(ValueError):
            fibonacci(-1)
        
        with self.assertRaises(ValueError):
            fibonacci("5")
    
    def test_student_record(self):
        """ทดสอบ StudentRecord class"""
        student = StudentRecord("John Doe", 20)
        
        # Test adding grades
        student.add_grade(85.5)
        student.add_grade(92.0)
        self.assertEqual(len(student.grades), 2)
        
        # Test GPA calculation
        gpa = student.calculate_gpa()
        self.assertGreater(gpa, 3.0)
        self.assertLessEqual(gpa, 4.0)
        
        # Test invalid inputs
        with self.assertRaises(ValueError):
            student.add_grade(150)  # Grade > 100
        
        with self.assertRaises(ValueError):
            student.add_grade(-10)  # Negative grade

if __name__ == '__main__':
    unittest.main()
```

## สรุป

AI-Vibe Coding ใน Python ช่วยให้:

1. **เขียนโค้ดเร็วขึ้น** - AI ช่วยสร้างโครงสร้างพื้นฐาน
2. **ลดข้อผิดพลาด** - AI ช่วยตรวจสอบ syntax และ logic
3. **เรียนรู้ best practices** - AI แนะนำวิธีเขียนที่ดี
4. **แก้ไข bugs** - AI ช่วยหาและแก้ไขปัญหา

**ข้อควรระวัง:**
- ทดสอบโค้ดก่อนใช้งานจริง
- เข้าใจโค้ดที่ AI สร้าง
- ระวังเรื่องความปลอดภัย
- เพิ่ม error handling เอง
- ใช้ AI เป็นเครื่องมือ ไม่ใช่ทดแทนความคิด