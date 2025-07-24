"""
ตัวอย่างการใช้ AI สร้างโค้ด Python

ในไฟล์นี้จะแสดงตัวอย่างการใช้ AI tools ต่างๆ 
ในการสร้างโค้ด Python ที่ใช้งานได้จริง
"""

import json
import csv
import os
import re
from datetime import datetime, timedelta
from typing import List, Dict, Optional, Union
import requests
from pathlib import Path

# ===== ตัวอย่างที่ 1: การใช้ AI สร้างฟังก์ชันพื้นฐาน =====

"""
Prompt ที่ใช้กับ AI:
"สร้างฟังก์ชัน Python ที่อ่านไฟล์ CSV และคืนค่าเป็น dictionary 
พร้อมสถิติพื้นฐาน (count, mean, median) สำหรับคอลัมน์ตัวเลข"
"""

def analyze_csv_data(file_path: str) -> Dict:
    """
    อ่านไฟล์ CSV และวิเคราะห์ข้อมูลพื้นฐาน
    
    Args:
        file_path (str): path ของไฟล์ CSV
        
    Returns:
        Dict: ข้อมูลสถิติและข้อมูลดิบ
        
    Raises:
        FileNotFoundError: เมื่อไม่พบไฟล์
        ValueError: เมื่อไฟล์ไม่ใช่ CSV ที่ถูกต้อง
    """
    
    # ตรวจสอบไฟล์
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"ไม่พบไฟล์: {file_path}")
    
    if not file_path.lower().endswith('.csv'):
        raise ValueError("ไฟล์ต้องเป็นนามสกุล .csv")
    
    try:
        # อ่านข้อมูล CSV
        data = []
        with open(file_path, 'r', encoding='utf-8') as file:
            csv_reader = csv.DictReader(file)
            headers = csv_reader.fieldnames
            
            for row in csv_reader:
                data.append(row)
        
        if not data:
            return {"error": "ไฟล์ CSV ว่างเปล่า"}
        
        # วิเคราะห์ข้อมูล
        result = {
            "file_info": {
                "path": file_path,
                "rows": len(data),
                "columns": len(headers),
                "headers": headers
            },
            "data": data[:5],  # แสดงแค่ 5 แถวแรก
            "statistics": {}
        }
        
        # คำนวณสถิติสำหรับคอลัมน์ตัวเลข
        for column in headers:
            numeric_values = []
            
            for row in data:
                try:
                    value = float(row[column])
                    numeric_values.append(value)
                except (ValueError, TypeError):
                    continue
            
            if numeric_values:
                # คำนวณสถิติ
                numeric_values.sort()
                count = len(numeric_values)
                mean = sum(numeric_values) / count
                
                # หา median
                if count % 2 == 0:
                    median = (numeric_values[count//2 - 1] + numeric_values[count//2]) / 2
                else:
                    median = numeric_values[count//2]
                
                result["statistics"][column] = {
                    "count": count,
                    "mean": round(mean, 2),
                    "median": median,
                    "min": min(numeric_values),
                    "max": max(numeric_values),
                    "sum": sum(numeric_values)
                }
        
        return result
        
    except Exception as e:
        return {"error": f"เกิดข้อผิดพลาดในการอ่านไฟล์: {str(e)}"}

# ===== ตัวอย่างที่ 2: การใช้ AI สร้าง Class =====

"""
Prompt ที่ใช้กับ AI:
"สร้าง Python class สำหรับจัดการ Todo List 
ที่สามารถเพิ่ม ลบ แก้ไข และบันทึกลงไฟล์ JSON ได้"
"""

class TodoManager:
    """
    คลาสสำหรับจัดการ Todo List
    """
    
    def __init__(self, file_path: str = "todos.json"):
        """
        สร้าง TodoManager instance
        
        Args:
            file_path (str): path ของไฟล์ JSON สำหรับบันทึกข้อมูล
        """
        self.file_path = file_path
        self.todos = []
        self.load_todos()
    
    def load_todos(self) -> None:
        """โหลดข้อมูล todos จากไฟล์"""
        try:
            if os.path.exists(self.file_path):
                with open(self.file_path, 'r', encoding='utf-8') as file:
                    self.todos = json.load(file)
            else:
                self.todos = []
        except (json.JSONDecodeError, IOError) as e:
            print(f"ไม่สามารถโหลดข้อมูลได้: {e}")
            self.todos = []
    
    def save_todos(self) -> bool:
        """
        บันทึกข้อมูล todos ลงไฟล์
        
        Returns:
            bool: True ถ้าบันทึกสำเร็จ
        """
        try:
            with open(self.file_path, 'w', encoding='utf-8') as file:
                json.dump(self.todos, file, ensure_ascii=False, indent=2)
            return True
        except IOError as e:
            print(f"ไม่สามารถบันทึกข้อมูลได้: {e}")
            return False
    
    def add_todo(self, title: str, description: str = "", priority: str = "medium") -> int:
        """
        เพิ่ม todo ใหม่
        
        Args:
            title (str): หัวข้อ todo
            description (str): รายละเอียด
            priority (str): ระดับความสำคัญ (low, medium, high)
            
        Returns:
            int: ID ของ todo ที่เพิ่ม
        """
        if not title.strip():
            raise ValueError("หัวข้อ todo ไม่สามารถว่างได้")
        
        if priority not in ["low", "medium", "high"]:
            priority = "medium"
        
        # สร้าง ID ใหม่
        todo_id = max([todo.get("id", 0) for todo in self.todos], default=0) + 1
        
        new_todo = {
            "id": todo_id,
            "title": title.strip(),
            "description": description.strip(),
            "priority": priority,
            "completed": False,
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat()
        }
        
        self.todos.append(new_todo)
        self.save_todos()
        return todo_id
    
    def get_todos(self, completed: Optional[bool] = None, priority: Optional[str] = None) -> List[Dict]:
        """
        ดึงรายการ todos ตามเงื่อนไข
        
        Args:
            completed (bool, optional): กรองตามสถานะเสร็จสิ้น
            priority (str, optional): กรองตามระดับความสำคัญ
            
        Returns:
            List[Dict]: รายการ todos ที่ตรงเงื่อนไข
        """
        filtered_todos = self.todos.copy()
        
        if completed is not None:
            filtered_todos = [todo for todo in filtered_todos if todo["completed"] == completed]
        
        if priority is not None:
            filtered_todos = [todo for todo in filtered_todos if todo["priority"] == priority]
        
        # เรียงตามความสำคัญและวันที่สร้าง
        priority_order = {"high": 3, "medium": 2, "low": 1}
        filtered_todos.sort(key=lambda x: (priority_order.get(x["priority"], 2), x["created_at"]), reverse=True)
        
        return filtered_todos
    
    def update_todo(self, todo_id: int, **kwargs) -> bool:
        """
        อัพเดท todo
        
        Args:
            todo_id (int): ID ของ todo
            **kwargs: ข้อมูลที่ต้องการอัพเดท
            
        Returns:
            bool: True ถ้าอัพเดทสำเร็จ
        """
        todo = self.find_todo_by_id(todo_id)
        if not todo:
            return False
        
        # อัพเดทข้อมูลที่อนุญาต
        allowed_fields = ["title", "description", "priority", "completed"]
        updated = False
        
        for field, value in kwargs.items():
            if field in allowed_fields and field in todo:
                if field == "priority" and value not in ["low", "medium", "high"]:
                    continue
                todo[field] = value
                updated = True
        
        if updated:
            todo["updated_at"] = datetime.now().isoformat()
            self.save_todos()
        
        return updated
    
    def delete_todo(self, todo_id: int) -> bool:
        """
        ลบ todo
        
        Args:
            todo_id (int): ID ของ todo ที่ต้องการลบ
            
        Returns:
            bool: True ถ้าลบสำเร็จ
        """
        original_length = len(self.todos)
        self.todos = [todo for todo in self.todos if todo["id"] != todo_id]
        
        if len(self.todos) < original_length:
            self.save_todos()
            return True
        return False
    
    def find_todo_by_id(self, todo_id: int) -> Optional[Dict]:
        """
        หา todo ตาม ID
        
        Args:
            todo_id (int): ID ของ todo
            
        Returns:
            Dict หรือ None: ข้อมูล todo หรือ None ถ้าไม่พบ
        """
        for todo in self.todos:
            if todo["id"] == todo_id:
                return todo
        return None
    
    def get_statistics(self) -> Dict:
        """
        ดึงสถิติของ todos
        
        Returns:
            Dict: สถิติต่างๆ
        """
        total = len(self.todos)
        completed = len([todo for todo in self.todos if todo["completed"]])
        pending = total - completed
        
        priority_count = {"high": 0, "medium": 0, "low": 0}
        for todo in self.todos:
            priority_count[todo["priority"]] += 1
        
        return {
            "total": total,
            "completed": completed,
            "pending": pending,
            "completion_rate": round((completed / total * 100) if total > 0 else 0, 1),
            "priority_breakdown": priority_count
        }

# ===== ตัวอย่างที่ 3: การใช้ AI สร้าง Web Scraper =====

"""
Prompt ที่ใช้กับ AI:
"สร้างฟังก์ชัน Python ที่ดึงข้อมูลข่าวจากเว็บไซต์ 
พร้อม error handling และ rate limiting"
"""

class WebScraper:
    """
    คลาสสำหรับดึงข้อมูลจากเว็บไซต์
    """
    
    def __init__(self, delay: float = 1.0):
        """
        สร้าง WebScraper instance
        
        Args:
            delay (float): ระยะเวลาหน่วงระหว่างการ request (วินาที)
        """
        self.delay = delay
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
    
    def fetch_url(self, url: str, timeout: int = 10) -> Optional[str]:
        """
        ดึงข้อมูลจาก URL
        
        Args:
            url (str): URL ที่ต้องการดึงข้อมูล
            timeout (int): timeout ในการ request
            
        Returns:
            str หรือ None: HTML content หรือ None ถ้าเกิดข้อผิดพลาด
        """
        try:
            response = self.session.get(url, timeout=timeout)
            response.raise_for_status()  # Raise exception สำหรับ HTTP errors
            
            # ตรวจสอบ content type
            content_type = response.headers.get('content-type', '')
            if 'text/html' not in content_type:
                print(f"Warning: Content type is not HTML: {content_type}")
            
            return response.text
            
        except requests.exceptions.RequestException as e:
            print(f"Error fetching {url}: {e}")
            return None
    
    def extract_links(self, html_content: str, base_url: str = "") -> List[str]:
        """
        ดึง links จาก HTML content
        
        Args:
            html_content (str): HTML content
            base_url (str): Base URL สำหรับ relative links
            
        Returns:
            List[str]: รายการ URLs
        """
        if not html_content:
            return []
        
        # ใช้ regex หา links (วิธีง่ายๆ - ในการใช้งานจริงควรใช้ BeautifulSoup)
        link_pattern = r'<a[^>]+href=["\']([^"\']+)["\'][^>]*>'
        links = re.findall(link_pattern, html_content, re.IGNORECASE)
        
        # ปรับ relative URLs
        processed_links = []
        for link in links:
            if link.startswith('http'):
                processed_links.append(link)
            elif link.startswith('/') and base_url:
                processed_links.append(base_url.rstrip('/') + link)
            elif base_url and not link.startswith('#'):
                processed_links.append(base_url.rstrip('/') + '/' + link.lstrip('/'))
        
        return list(set(processed_links))  # ลบ duplicates
    
    def scrape_multiple_urls(self, urls: List[str]) -> Dict[str, Dict]:
        """
        ดึงข้อมูลจากหลาย URLs
        
        Args:
            urls (List[str]): รายการ URLs
            
        Returns:
            Dict: ผลลัพธ์การดึงข้อมูล
        """
        results = {}
        
        for i, url in enumerate(urls):
            print(f"Processing {i+1}/{len(urls)}: {url}")
            
            start_time = datetime.now()
            content = self.fetch_url(url)
            end_time = datetime.now()
            
            results[url] = {
                "success": content is not None,
                "content_length": len(content) if content else 0,
                "fetch_time": (end_time - start_time).total_seconds(),
                "timestamp": datetime.now().isoformat()
            }
            
            if content:
                # ดึง title จาก HTML
                title_match = re.search(r'<title[^>]*>([^<]+)</title>', content, re.IGNORECASE)
                results[url]["title"] = title_match.group(1).strip() if title_match else "No title"
                
                # นับจำนวน links
                links = self.extract_links(content, url)
                results[url]["links_count"] = len(links)
                results[url]["sample_links"] = links[:5]  # แสดงแค่ 5 links แรก
            
            # หน่วงเวลาระหว่าง requests
            if i < len(urls) - 1:  # ไม่หน่วงหลัง request สุดท้าย
                time.sleep(self.delay)
        
        return results

# ===== การทดสอบและตัวอย่างการใช้งาน =====

def main():
    """ฟังก์ชันหลักสำหรับทดสอบ"""
    
    print("=== ทดสอบการใช้ AI สร้างโค้ด Python ===\n")
    
    # ทดสอบ TodoManager
    print("1. ทดสอบ TodoManager:")
    todo_manager = TodoManager("test_todos.json")
    
    # เพิ่ม todos
    id1 = todo_manager.add_todo("เรียน Python", "เรียนการใช้ AI กับ Python", "high")
    id2 = todo_manager.add_todo("ทำโปรเจกต์", "สร้างแอป Todo List", "medium")
    id3 = todo_manager.add_todo("อ่านหนังสือ", "อ่านหนังสือเกี่ยวกับ AI", "low")
    
    print(f"เพิ่ม todo สำเร็จ: {id1}, {id2}, {id3}")
    
    # แสดง todos
    todos = todo_manager.get_todos()
    print(f"จำนวน todos ทั้งหมด: {len(todos)}")
    
    # อัพเดท todo
    todo_manager.update_todo(id1, completed=True)
    print(f"อัพเดท todo {id1} เป็นเสร็จสิ้นแล้ว")
    
    # แสดงสถิติ
    stats = todo_manager.get_statistics()
    print(f"สถิติ: {stats}")
    
    print("\n" + "="*50 + "\n")
    
    # ทดสอบ CSV Analyzer (สร้างไฟล์ทดสอบ)
    print("2. ทดสอบ CSV Analyzer:")
    
    # สร้างไฟล์ CSV ทดสอบ
    test_csv_path = "test_data.csv"
    test_data = [
        ["name", "age", "salary", "department"],
        ["สมชาย", "25", "30000", "IT"],
        ["สมหญิง", "30", "35000", "HR"],
        ["สมศักดิ์", "28", "32000", "Finance"],
        ["สมใจ", "35", "40000", "IT"]
    ]
    
    with open(test_csv_path, 'w', newline='', encoding='utf-8') as file:
        writer = csv.writer(file)
        writer.writerows(test_data)
    
    # วิเคราะห์ข้อมูล
    result = analyze_csv_data(test_csv_path)
    print(f"ข้อมูลไฟล์: {result['file_info']}")
    print(f"สถิติ: {result['statistics']}")
    
    # ลบไฟล์ทดสอบ
    os.remove(test_csv_path)
    os.remove("test_todos.json")
    
    print("\n" + "="*50 + "\n")
    
    # ทดสอบ WebScraper (ตัวอย่างง่ายๆ)
    print("3. ทดสอบ WebScraper:")
    scraper = WebScraper(delay=0.5)
    
    # ทดสอบกับ URLs ที่ปลอดภัย
    test_urls = [
        "https://httpbin.org/html",
        "https://httpbin.org/json"
    ]
    
    try:
        results = scraper.scrape_multiple_urls(test_urls)
        for url, result in results.items():
            print(f"URL: {url}")
            print(f"  Success: {result['success']}")
            print(f"  Content Length: {result['content_length']}")
            print(f"  Fetch Time: {result['fetch_time']:.2f}s")
            if 'title' in result:
                print(f"  Title: {result['title']}")
    except Exception as e:
        print(f"Error in web scraping test: {e}")

if __name__ == "__main__":
    main()

"""
บทเรียนที่ได้จากการใช้ AI สร้างโค้ด Python:

1. AI สามารถสร้างโครงสร้างโค้ดที่ดีได้อย่างรวดเร็ว
2. ต้องเพิ่ม error handling และ input validation เสมอ
3. AI ช่วยแนะนำ Python best practices
4. การใช้ type hints ทำให้โค้ดชัดเจนขึ้น
5. AI ช่วยสร้าง docstrings ที่มีคุณภาพ
6. ต้องทดสอบและปรับปรุงโค้ดจาก AI เสมอ

ข้อควรระวัง:
- โค้ดจาก AI อาจไม่ครอบคลุม edge cases ทั้งหมด
- ต้องตรวจสอบ security implications
- อาจต้องปรับปรุงประสิทธิภาพเพิ่มเติม
- ควรเข้าใจโค้ดก่อนนำไปใช้งานจริง
"""