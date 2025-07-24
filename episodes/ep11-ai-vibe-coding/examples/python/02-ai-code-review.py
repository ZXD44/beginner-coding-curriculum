"""
ตัวอย่างการใช้ AI ตรวจสอบและปรับปรุงโค้ด Python

ไฟล์นี้แสดงตัวอย่างการใช้ AI ในการ:
1. ตรวจสอบโค้ดที่มีปัญหา
2. แนะนำการปรับปรุง
3. รีแฟคเตอร์โค้ด
4. ปรับปรุงประสิทธิภาพ
"""

import time
import json
import sqlite3
from typing import List, Dict, Optional, Any
from datetime import datetime
from pathlib import Path
import hashlib
import logging

# ===== ตัวอย่างที่ 1: โค้ดที่มีปัญหา Style และ Structure =====

"""
โค้ดต้นฉบับ (มีปัญหาหลายอย่าง)

Prompt สำหรับ AI:
"ช่วยตรวจสอบโค้ด Python นี้และแนะนำการปรับปรุง:

def calculate_grade(scores):
    total = 0
    for i in range(len(scores)):
        total = total + scores[i]
    avg = total / len(scores)
    if avg >= 80:
        grade = 'A'
    elif avg >= 70:
        grade = 'B'
    elif avg >= 60:
        grade = 'C'
    elif avg >= 50:
        grade = 'D'
    else:
        grade = 'F'
    return grade, avg
"
"""

# โค้ดต้นฉบับ (มีปัญหา)
def calculate_grade_old(scores):
    total = 0
    for i in range(len(scores)):  # ❌ ใช้ range(len()) แทน direct iteration
        total = total + scores[i]  # ❌ ใช้ total = total + แทน +=
    avg = total / len(scores)  # ❌ ไม่มี error handling สำหรับ division by zero
    
    # ❌ ใช้ if-elif chain ยาวๆ
    if avg >= 80:
        grade = 'A'
    elif avg >= 70:
        grade = 'B'
    elif avg >= 60:
        grade = 'C'
    elif avg >= 50:
        grade = 'D'
    else:
        grade = 'F'
    return grade, avg

"""
AI ชี้ปัญหา:
1. ไม่มี type hints
2. ไม่มี docstring
3. ไม่มี input validation
4. ใช้ range(len()) แทน direct iteration
5. ไม่มี error handling
6. ไม่มี constants สำหรับ grade boundaries
7. ไม่ได้ใช้ built-in functions ที่เหมาะสม
"""

# โค้ดหลังปรับปรุงตาม AI suggestions
GRADE_BOUNDARIES = {
    'A': 80,
    'B': 70,
    'C': 60,
    'D': 50,
    'F': 0
}

def calculate_grade(scores: List[float]) -> tuple[str, float]:
    """
    คำนวณเกรดจากคะแนนสอบ
    
    Args:
        scores (List[float]): รายการคะแนนสอบ
        
    Returns:
        tuple[str, float]: เกรดและคะแนนเฉลี่ย
        
    Raises:
        ValueError: เมื่อ input ไม่ถูกต้อง
        TypeError: เมื่อ scores ไม่ใช่ list หรือมีค่าที่ไม่ใช่ตัวเลข
    """
    # Input validation
    if not isinstance(scores, list):
        raise TypeError("scores ต้องเป็น list")
    
    if not scores:
        raise ValueError("scores ไม่สามารถว่างได้")
    
    # ตรวจสอบว่าทุกค่าเป็นตัวเลข
    numeric_scores = []
    for score in scores:
        try:
            numeric_score = float(score)
            if not 0 <= numeric_score <= 100:
                raise ValueError(f"คะแนนต้องอยู่ระหว่าง 0-100: {numeric_score}")
            numeric_scores.append(numeric_score)
        except (ValueError, TypeError) as e:
            raise TypeError(f"คะแนนต้องเป็นตัวเลข: {score}") from e
    
    # คำนวณค่าเฉลี่ย (ใช้ built-in function)
    average = sum(numeric_scores) / len(numeric_scores)
    
    # หาเกรด (ใช้วิธีที่มีประสิทธิภาพกว่า)
    for grade, min_score in GRADE_BOUNDARIES.items():
        if average >= min_score:
            return grade, round(average, 2)
    
    return 'F', round(average, 2)

# ===== ตัวอย่างที่ 2: การรีแฟคเตอร์โค้ดซับซ้อน =====

"""
โค้ดต้นฉบับ (ซับซ้อนและอ่านยาก)

Prompt สำหรับ AI:
"ช่วยรีแฟคเตอร์โค้ดนี้ให้อ่านง่ายและมีประสิทธิภาพมากขึ้น"
"""

# โค้ดต้นฉบับ (ซับซ้อน)
def process_student_data_old(data):
    result = []
    for student in data:
        if student['age'] >= 18 and student['status'] == 'active':
            total_score = 0
            count = 0
            for subject in student['subjects']:
                if subject['score'] is not None:
                    total_score += subject['score']
                    count += 1
            
            if count > 0:
                avg_score = total_score / count
                grade = 'A' if avg_score >= 80 else 'B' if avg_score >= 70 else 'C' if avg_score >= 60 else 'D' if avg_score >= 50 else 'F'
                
                student_info = {
                    'id': student['id'],
                    'name': student['first_name'] + ' ' + student['last_name'],
                    'age': student['age'],
                    'average_score': avg_score,
                    'grade': grade,
                    'subjects_count': count,
                    'status': 'eligible'
                }
                result.append(student_info)
    
    return sorted(result, key=lambda x: x['average_score'], reverse=True)

"""
AI แนะนำการปรับปรุง:
1. แยกฟังก์ชันย่อยออกมา
2. ใช้ list comprehensions ที่เหมาะสม
3. เพิ่ม type hints และ docstrings
4. ใช้ dataclasses หรือ named tuples
5. ปรับปรุง error handling
"""

# Helper functions (แยกออกมาตาม AI suggestion)
def is_eligible_student(student: Dict[str, Any]) -> bool:
    """ตรวจสอบว่านักเรียนมีสิทธิ์หรือไม่"""
    return (
        isinstance(student.get('age'), int) and 
        student['age'] >= 18 and 
        student.get('status') == 'active'
    )

def calculate_average_score(subjects: List[Dict[str, Any]]) -> Optional[float]:
    """คำนวณคะแนนเฉลี่ยจากรายวิชา"""
    valid_scores = [
        subject['score'] 
        for subject in subjects 
        if subject.get('score') is not None and isinstance(subject['score'], (int, float))
    ]
    
    return sum(valid_scores) / len(valid_scores) if valid_scores else None

def determine_grade(average_score: float) -> str:
    """กำหนดเกรดจากคะแนนเฉลี่ย"""
    for grade, min_score in GRADE_BOUNDARIES.items():
        if average_score >= min_score:
            return grade
    return 'F'

def create_full_name(first_name: str, last_name: str) -> str:
    """สร้างชื่อเต็มจากชื่อและนามสกุล"""
    first = str(first_name).strip() if first_name else ""
    last = str(last_name).strip() if last_name else ""
    return f"{first} {last}".strip() or "Unknown"

# โค้ดหลังรีแฟคเตอร์
def process_student_data(students: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    ประมวลผลข้อมูลนักเรียนที่มีสิทธิ์
    
    Args:
        students (List[Dict]): รายการข้อมูลนักเรียน
        
    Returns:
        List[Dict]: รายการนักเรียนที่ประมวลผลแล้ว เรียงตามคะแนนเฉลี่ย
        
    Raises:
        TypeError: เมื่อ input ไม่ใช่ list
        ValueError: เมื่อข้อมูลนักเรียนไม่ถูกต้อง
    """
    if not isinstance(students, list):
        raise TypeError("students ต้องเป็น list")
    
    processed_students = []
    
    for student in students:
        try:
            # ตรวจสอบสิทธิ์
            if not is_eligible_student(student):
                continue
            
            # คำนวณคะแนนเฉลี่ย
            subjects = student.get('subjects', [])
            if not isinstance(subjects, list):
                continue
                
            average_score = calculate_average_score(subjects)
            if average_score is None:
                continue
            
            # สร้างข้อมูลนักเรียน
            student_info = {
                'id': student.get('id'),
                'name': create_full_name(
                    student.get('first_name'), 
                    student.get('last_name')
                ),
                'age': student['age'],
                'average_score': round(average_score, 2),
                'grade': determine_grade(average_score),
                'subjects_count': len([s for s in subjects if s.get('score') is not None]),
                'status': 'eligible'
            }
            
            processed_students.append(student_info)
            
        except (KeyError, TypeError, ValueError) as e:
            logging.warning(f"ข้ามนักเรียน ID {student.get('id', 'Unknown')}: {e}")
            continue
    
    # เรียงตามคะแนนเฉลี่ย (สูงไปต่ำ)
    return sorted(processed_students, key=lambda x: x['average_score'], reverse=True)

# ===== ตัวอย่างที่ 3: การปรับปรุง Performance =====

"""
โค้ดที่มีปัญหา Performance

Prompt สำหรับ AI:
"โค้ดนี้ทำงานช้ามาก ช่วยปรับปรุงประสิทธิภาพ:

def find_common_elements(list1, list2):
    common = []
    for item1 in list1:
        for item2 in list2:
            if item1 == item2 and item1 not in common:
                common.append(item1)
    return common
"
"""

# โค้ดต้นฉบับ (O(n²m) - ช้า)
def find_common_elements_old(list1, list2):
    common = []
    for item1 in list1:  # O(n)
        for item2 in list2:  # O(m)
            if item1 == item2 and item1 not in common:  # O(k) สำหรับ 'not in'
                common.append(item1)
    return common

"""
AI แนะนำการปรับปรุง:
1. ใช้ set operations แทน nested loops
2. ลด time complexity จาก O(n²m) เป็น O(n+m)
3. ใช้ built-in functions ที่มีประสิทธิภาพ
4. เพิ่ม type hints และ error handling
"""

# โค้ดหลังปรับปรุง (O(n+m) - เร็ว)
def find_common_elements(list1: List[Any], list2: List[Any]) -> List[Any]:
    """
    หาสมาชิกที่เหมือนกันในสอง lists
    
    Args:
        list1, list2: Lists ที่ต้องการเปรียบเทียบ
        
    Returns:
        List: สมาชิกที่เหมือนกัน (ไม่ซ้ำ)
    """
    if not isinstance(list1, list) or not isinstance(list2, list):
        raise TypeError("Both arguments must be lists")
    
    # ใช้ set intersection (O(n+m))
    set1 = set(list1)
    set2 = set(list2)
    common_set = set1 & set2
    
    # คืนค่าเป็น list โดยรักษาลำดับจาก list1
    return [item for item in list1 if item in common_set and item not in locals().get('seen', set()) and not locals().setdefault('seen', set()).add(item)]

# Alternative approach ที่ AI แนะนำ (ถ้าต้องการรักษาลำดับ)
def find_common_elements_ordered(list1: List[Any], list2: List[Any]) -> List[Any]:
    """
    หาสมาชิกที่เหมือนกันโดยรักษาลำดับจาก list แรก
    """
    if not isinstance(list1, list) or not isinstance(list2, list):
        raise TypeError("Both arguments must be lists")
    
    set2 = set(list2)  # O(m)
    seen = set()
    result = []
    
    for item in list1:  # O(n)
        if item in set2 and item not in seen:  # O(1) + O(1)
            result.append(item)
            seen.add(item)
    
    return result

# ===== ตัวอย่างที่ 4: การปรับปรุง Database Operations =====

"""
โค้ดที่มีปัญหา SQL Injection และ Performance

Prompt สำหรับ AI:
"ปรับปรุงโค้ดนี้ให้ปลอดภัยและมีประสิทธิภาพมากขึ้น"
"""

# โค้ดต้นฉบับ (มีปัญหา)
class DatabaseManagerOld:
    def __init__(self, db_path):
        self.db_path = db_path
    
    def get_user(self, user_id):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        # ❌ SQL Injection vulnerability
        query = f"SELECT * FROM users WHERE id = {user_id}"
        cursor.execute(query)
        result = cursor.fetchone()
        conn.close()
        return result
    
    def search_users(self, name):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        # ❌ SQL Injection vulnerability
        query = f"SELECT * FROM users WHERE name LIKE '%{name}%'"
        cursor.execute(query)
        results = cursor.fetchall()
        conn.close()
        return results

"""
AI แนะนำการปรับปรุง:
1. ใช้ parameterized queries
2. ใช้ context managers
3. เพิ่ม connection pooling
4. เพิ่ม error handling
5. ใช้ logging แทน print
6. เพิ่ม type hints
"""

# โค้ดหลังปรับปรุง
class DatabaseManager:
    """
    คลาสสำหรับจัดการฐานข้อมูล SQLite อย่างปลอดภัย
    """
    
    def __init__(self, db_path: str):
        """
        สร้าง DatabaseManager instance
        
        Args:
            db_path (str): path ของไฟล์ฐานข้อมูล
        """
        self.db_path = Path(db_path)
        self.logger = logging.getLogger(__name__)
        self._init_database()
    
    def _init_database(self) -> None:
        """สร้างตารางพื้นฐานถ้ายังไม่มี"""
        try:
            with self._get_connection() as conn:
                cursor = conn.cursor()
                cursor.execute('''
                    CREATE TABLE IF NOT EXISTS users (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        name TEXT NOT NULL,
                        email TEXT UNIQUE,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    )
                ''')
                conn.commit()
        except sqlite3.Error as e:
            self.logger.error(f"Database initialization failed: {e}")
            raise
    
    def _get_connection(self) -> sqlite3.Connection:
        """
        สร้าง database connection พร้อม configuration
        
        Returns:
            sqlite3.Connection: database connection
        """
        conn = sqlite3.connect(
            self.db_path,
            timeout=30.0,
            check_same_thread=False
        )
        conn.row_factory = sqlite3.Row  # ให้ผลลัพธ์เป็น dict-like
        return conn
    
    def get_user(self, user_id: int) -> Optional[Dict[str, Any]]:
        """
        ดึงข้อมูลผู้ใช้ตาม ID
        
        Args:
            user_id (int): ID ของผู้ใช้
            
        Returns:
            Dict หรือ None: ข้อมูลผู้ใช้หรือ None ถ้าไม่พบ
        """
        if not isinstance(user_id, int) or user_id <= 0:
            raise ValueError("user_id ต้องเป็นจำนวนเต็มบวก")
        
        try:
            with self._get_connection() as conn:
                cursor = conn.cursor()
                # ✅ ใช้ parameterized query
                cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))
                row = cursor.fetchone()
                return dict(row) if row else None
                
        except sqlite3.Error as e:
            self.logger.error(f"Error getting user {user_id}: {e}")
            raise
    
    def search_users(self, name: str, limit: int = 100) -> List[Dict[str, Any]]:
        """
        ค้นหาผู้ใช้ตามชื่อ
        
        Args:
            name (str): ชื่อที่ต้องการค้นหา
            limit (int): จำนวนผลลัพธ์สูงสุด
            
        Returns:
            List[Dict]: รายการผู้ใช้ที่พบ
        """
        if not isinstance(name, str) or not name.strip():
            raise ValueError("name ต้องเป็น string ที่ไม่ว่าง")
        
        if not isinstance(limit, int) or limit <= 0:
            limit = 100
        
        try:
            with self._get_connection() as conn:
                cursor = conn.cursor()
                # ✅ ใช้ parameterized query
                cursor.execute(
                    "SELECT * FROM users WHERE name LIKE ? ORDER BY name LIMIT ?",
                    (f"%{name.strip()}%", limit)
                )
                rows = cursor.fetchall()
                return [dict(row) for row in rows]
                
        except sqlite3.Error as e:
            self.logger.error(f"Error searching users with name '{name}': {e}")
            raise
    
    def create_user(self, name: str, email: str) -> int:
        """
        สร้างผู้ใช้ใหม่
        
        Args:
            name (str): ชื่อผู้ใช้
            email (str): อีเมลผู้ใช้
            
        Returns:
            int: ID ของผู้ใช้ที่สร้างใหม่
        """
        if not isinstance(name, str) or not name.strip():
            raise ValueError("name ต้องเป็น string ที่ไม่ว่าง")
        
        if not isinstance(email, str) or '@' not in email:
            raise ValueError("email ต้องเป็น email address ที่ถูกต้อง")
        
        try:
            with self._get_connection() as conn:
                cursor = conn.cursor()
                cursor.execute(
                    "INSERT INTO users (name, email) VALUES (?, ?)",
                    (name.strip(), email.strip().lower())
                )
                conn.commit()
                return cursor.lastrowid
                
        except sqlite3.IntegrityError as e:
            if "UNIQUE constraint failed" in str(e):
                raise ValueError(f"Email {email} มีอยู่ในระบบแล้ว")
            raise
        except sqlite3.Error as e:
            self.logger.error(f"Error creating user: {e}")
            raise

# ===== การทดสอบและเปรียบเทียบประสิทธิภาพ =====

def performance_test():
    """ทดสอบประสิทธิภาพของโค้ดที่ปรับปรุงแล้ว"""
    
    print("=== ทดสอบประสิทธิภาพ ===\n")
    
    # ทดสอบ calculate_grade
    test_scores = [85.5, 92.0, 78.5, 88.0, 95.5]
    
    start_time = time.time()
    grade, avg = calculate_grade(test_scores)
    end_time = time.time()
    
    print(f"Calculate Grade: {grade}, Average: {avg}")
    print(f"Time: {(end_time - start_time) * 1000:.2f}ms\n")
    
    # ทดสอบ find_common_elements
    list1 = list(range(1000))
    list2 = list(range(500, 1500))
    
    # ทดสอบวิธีเก่า
    start_time = time.time()
    common_old = find_common_elements_old(list1[:100], list2[:100])  # ใช้ข้อมูลน้อยเพื่อไม่ให้ช้าเกินไป
    end_time = time.time()
    old_time = end_time - start_time
    
    # ทดสอบวิธีใหม่
    start_time = time.time()
    common_new = find_common_elements_ordered(list1, list2)
    end_time = time.time()
    new_time = end_time - start_time
    
    print(f"Common elements found: {len(common_new)}")
    print(f"Old method time: {old_time * 1000:.2f}ms")
    print(f"New method time: {new_time * 1000:.2f}ms")
    print(f"Speed improvement: {old_time / new_time:.1f}x faster\n")
    
    # ทดสอบ process_student_data
    sample_students = [
        {
            'id': 1,
            'first_name': 'สมชาย',
            'last_name': 'ใจดี',
            'age': 20,
            'status': 'active',
            'subjects': [
                {'name': 'Math', 'score': 85},
                {'name': 'Science', 'score': 90},
                {'name': 'English', 'score': 78}
            ]
        },
        {
            'id': 2,
            'first_name': 'สมหญิง',
            'last_name': 'รักดี',
            'age': 17,  # ไม่มีสิทธิ์
            'status': 'active',
            'subjects': [
                {'name': 'Math', 'score': 95},
                {'name': 'Science', 'score': 88}
            ]
        },
        {
            'id': 3,
            'first_name': 'สมศักดิ์',
            'last_name': 'มีดี',
            'age': 22,
            'status': 'active',
            'subjects': [
                {'name': 'Math', 'score': 92},
                {'name': 'Science', 'score': 85},
                {'name': 'English', 'score': 88},
                {'name': 'History', 'score': 90}
            ]
        }
    ]
    
    processed = process_student_data(sample_students)
    print(f"Processed students: {len(processed)}")
    for student in processed:
        print(f"  {student['name']}: Grade {student['grade']} (Avg: {student['average_score']})")

if __name__ == "__main__":
    # ตั้งค่า logging
    logging.basicConfig(level=logging.INFO)
    
    # รันการทดสอบ
    performance_test()

"""
สรุปบทเรียนจากการใช้ AI ตรวจสอบโค้ด Python:

1. AI ช่วยชี้ปัญหา PEP 8 และ Python best practices
2. แนะนำการใช้ built-in functions ที่มีประสิทธิภาพ
3. ช่วยปรับปรุง error handling และ input validation
4. แนะนำการใช้ type hints และ docstrings
5. ช่วยระบุ security vulnerabilities (เช่น SQL injection)
6. แนะนำการปรับปรุงประสิทธิภาพ (time/space complexity)
7. ช่วยรีแฟคเตอร์โค้ดให้อ่านง่ายขึ้น

ข้อควรระวัง:
- ต้องเข้าใจคำแนะนำของ AI ก่อนนำไปใช้
- ทดสอบโค้ดหลังปรับปรุงเสมอ
- AI อาจแนะนำวิธีที่ซับซ้อนเกินความจำเป็น
- บางครั้งต้องใช้ความรู้เฉพาะด้านเพิ่มเติม
- ควรตรวจสอบ performance จริงด้วยการทดสอบ
"""