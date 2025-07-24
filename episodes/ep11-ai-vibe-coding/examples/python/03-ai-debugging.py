"""
ตัวอย่างการใช้ AI ช่วยแก้ไขข้อผิดพลาดใน Python

ไฟล์นี้แสดงตัวอย่างการใช้ AI ในการ:
1. หาและแก้ไข bugs ทั่วไป
2. แก้ไข runtime errors
3. ปรับปรุงโค้ดที่ทำงานไม่ถูกต้อง
4. จัดการกับ exceptions
"""

import sys
import traceback
import json
import requests
import asyncio
import aiohttp
from typing import List, Dict, Any, Optional
from datetime import datetime
import logging
from pathlib import Path

# ตั้งค่า logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ===== ตัวอย่างที่ 1: Syntax และ Indentation Errors =====

"""
ปัญหา: โค้ดมี syntax error

Prompt สำหรับ AI:
"โค้ดนี้มี syntax error ช่วยหาและแก้ไข:

def calculate_factorial(n):
if n < 0:
    return None
elif n == 0:
return 1
else:
    return n * calculate_factorial(n - 1)

result = calculate_factorial(5
print(result)
"
"""

# โค้ดที่มีปัญหา (จะไม่รันได้)
"""
def calculate_factorial(n):
if n < 0:  # ❌ ไม่มี indentation
    return None
elif n == 0:
return 1  # ❌ ไม่มี indentation
else:
    return n * calculate_factorial(n - 1)

result = calculate_factorial(5  # ❌ ขาด )
print(result)
"""

# โค้ดหลังแก้ไข (ตาม AI suggestion)
def calculate_factorial(n: int) -> Optional[int]:
    """
    คำนวณ factorial ของตัวเลข
    
    Args:
        n (int): ตัวเลขที่ต้องการคำนวณ factorial
        
    Returns:
        int หรือ None: ผลลัพธ์ factorial หรือ None ถ้า n < 0
    """
    if n < 0:  # ✅ มี indentation ถูกต้อง
        return None
    elif n == 0:
        return 1  # ✅ มี indentation ถูกต้อง
    else:
        return n * calculate_factorial(n - 1)

# ===== ตัวอย่างที่ 2: Logic Errors =====

"""
ปัญหา: ฟังก์ชันคำนวณผิด

Prompt สำหรับ AI:
"ฟังก์ชันนี้ควรหาจำนวนเฉพาะ แต่ผลลัพธ์ไม่ถูกต้อง:

def is_prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

print(is_prime(25))  # ได้ False (ถูก)
print(is_prime(17))  # ได้ False (ผิด - ควรได้ True)
"
"""

# โค้ดที่มีปัญหา
def is_prime_buggy(n):
    if n < 2:
        return False
    for i in range(2, n):  # ❌ ไม่มีประสิทธิภาพ และอาจมีปัญหา
        if n % i == 0:
            return False
    return True

"""
AI ชี้ให้เห็นปัญหา:
1. อัลกอริทึมถูกต้อง แต่ไม่มีประสิทธิภาพ
2. ควรตรวจสอบแค่ถึง sqrt(n)
3. ควรจัดการกรณีพิเศษ (2, 3)
4. ควรเพิ่ม input validation
"""

# โค้ดหลังแก้ไข
import math

def is_prime(n: int) -> bool:
    """
    ตรวจสอบว่าตัวเลขเป็นจำนวนเฉพาะหรือไม่
    
    Args:
        n (int): ตัวเลขที่ต้องการตรวจสอบ
        
    Returns:
        bool: True ถ้าเป็นจำนวนเฉพาะ
        
    Raises:
        TypeError: เมื่อ n ไม่ใช่ integer
    """
    if not isinstance(n, int):
        raise TypeError("n ต้องเป็น integer")
    
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    
    # ตรวจสอบเฉพาะตัวเลขคี่ จนถึง sqrt(n)
    for i in range(3, int(math.sqrt(n)) + 1, 2):
        if n % i == 0:
            return False
    
    return True

# ===== ตัวอย่างที่ 3: Runtime Errors =====

"""
ปัญหา: KeyError และ IndexError

Prompt สำหรับ AI:
"โค้ดนี้เกิด error: 'KeyError: age' และ 'IndexError: list index out of range'

def process_users(users):
    results = []
    for user in users:
        full_name = user['first_name'] + ' ' + user['last_name']
        age_group = 'adult' if user['age'] >= 18 else 'minor'
        latest_score = user['scores'][-1]
        
        results.append({
            'name': full_name,
            'age_group': age_group,
            'latest_score': latest_score
        })
    return results

data = [
    {'first_name': 'John', 'last_name': 'Doe', 'scores': [85, 90, 88]},
    {'first_name': 'Jane', 'age': 25, 'scores': []},
    {'name': 'Bob', 'age': 30, 'scores': [75, 80]}
]
"
"""

# โค้ดที่มีปัญหา
def process_users_buggy(users):
    results = []
    for user in users:
        full_name = user['first_name'] + ' ' + user['last_name']  # ❌ KeyError ถ้าไม่มี key
        age_group = 'adult' if user['age'] >= 18 else 'minor'  # ❌ KeyError ถ้าไม่มี 'age'
        latest_score = user['scores'][-1]  # ❌ IndexError ถ้า list ว่าง
        
        results.append({
            'name': full_name,
            'age_group': age_group,
            'latest_score': latest_score
        })
    return results

"""
AI แนะนำการแก้ไข:
1. ใช้ .get() method แทน direct key access
2. ตรวจสอบ list ว่างก่อนเข้าถึง index
3. เพิ่ม error handling
4. ใช้ default values
5. เพิ่ม input validation
"""

# โค้ดหลังแก้ไข
def process_users(users: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    ประมวลผลข้อมูลผู้ใช้
    
    Args:
        users (List[Dict]): รายการข้อมูลผู้ใช้
        
    Returns:
        List[Dict]: ข้อมูลผู้ใช้ที่ประมวลผลแล้ว
    """
    if not isinstance(users, list):
        raise TypeError("users ต้องเป็น list")
    
    results = []
    
    for i, user in enumerate(users):
        try:
            if not isinstance(user, dict):
                logger.warning(f"User at index {i} is not a dictionary, skipping")
                continue
            
            # จัดการชื่อ - ใช้หลายวิธี
            if 'name' in user:
                full_name = str(user['name'])
            else:
                first_name = user.get('first_name', '')
                last_name = user.get('last_name', '')
                if not first_name and not last_name:
                    full_name = f"User_{i}"
                else:
                    full_name = f"{first_name} {last_name}".strip()
            
            # จัดการอายุ
            age = user.get('age')
            if age is None:
                age_group = 'unknown'
            else:
                try:
                    age_num = int(age)
                    age_group = 'adult' if age_num >= 18 else 'minor'
                except (ValueError, TypeError):
                    age_group = 'unknown'
            
            # จัดการคะแนน
            scores = user.get('scores', [])
            if not isinstance(scores, list):
                latest_score = None
            elif len(scores) == 0:
                latest_score = None
            else:
                try:
                    latest_score = float(scores[-1])
                except (ValueError, TypeError):
                    latest_score = None
            
            results.append({
                'name': full_name,
                'age_group': age_group,
                'latest_score': latest_score,
                'has_scores': len(scores) > 0 if isinstance(scores, list) else False
            })
            
        except Exception as e:
            logger.error(f"Error processing user at index {i}: {e}")
            # เพิ่มข้อมูลที่มีปัญหาแต่ไม่หยุดการทำงาน
            results.append({
                'name': f"Error_User_{i}",
                'age_group': 'unknown',
                'latest_score': None,
                'has_scores': False,
                'error': str(e)
            })
    
    return results

# ===== ตัวอย่างที่ 4: Async/Await Errors =====

"""
ปัญหา: Async function ไม่ทำงาน

Prompt สำหรับ AI:
"โค้ดนี้ไม่ทำงาน มี error เกี่ยวกับ async/await:

async def fetch_data(url):
    response = requests.get(url)
    return response.json()

async def fetch_multiple_urls(urls):
    results = []
    for url in urls:
        data = fetch_data(url)
        results.append(data)
    return results

urls = ['https://api.github.com/users/octocat']
data = fetch_multiple_urls(urls)
print(data)
"
"""

# โค้ดที่มีปัญหา
async def fetch_data_buggy(url):
    # ❌ ใช้ requests (sync) ใน async function
    response = requests.get(url)
    return response.json()

async def fetch_multiple_urls_buggy(urls):
    results = []
    for url in urls:
        # ❌ ไม่ใช้ await
        data = fetch_data_buggy(url)
        results.append(data)
    return results

"""
AI ชี้ปัญหา:
1. ใช้ requests (synchronous) ใน async function
2. ไม่ใช้ await เมื่อเรียก async function
3. ไม่ใช้ asyncio.run() เพื่อรัน async function
4. ควรใช้ aiohttp แทน requests
5. ควรใช้ asyncio.gather() สำหรับ concurrent requests
"""

# โค้ดหลังแก้ไข
async def fetch_data(session: aiohttp.ClientSession, url: str, timeout: int = 10) -> Optional[Dict[str, Any]]:
    """
    ดึงข้อมูลจาก URL แบบ asynchronous
    
    Args:
        session: aiohttp ClientSession
        url: URL ที่ต้องการดึงข้อมูล
        timeout: timeout ในการ request
        
    Returns:
        Dict หรือ None: ข้อมูล JSON หรือ None ถ้าเกิดข้อผิดพลาด
    """
    try:
        async with session.get(url, timeout=aiohttp.ClientTimeout(total=timeout)) as response:
            if response.status == 200:
                content_type = response.headers.get('content-type', '')
                if 'application/json' in content_type:
                    return await response.json()
                else:
                    logger.warning(f"Non-JSON response from {url}: {content_type}")
                    return {"error": "Non-JSON response", "content": await response.text()}
            else:
                logger.error(f"HTTP {response.status} from {url}")
                return {"error": f"HTTP {response.status}", "url": url}
                
    except asyncio.TimeoutError:
        logger.error(f"Timeout fetching {url}")
        return {"error": "Timeout", "url": url}
    except aiohttp.ClientError as e:
        logger.error(f"Client error fetching {url}: {e}")
        return {"error": str(e), "url": url}
    except Exception as e:
        logger.error(f"Unexpected error fetching {url}: {e}")
        return {"error": str(e), "url": url}

async def fetch_multiple_urls(urls: List[str], max_concurrent: int = 5) -> List[Dict[str, Any]]:
    """
    ดึงข้อมูลจากหลาย URLs แบบ concurrent
    
    Args:
        urls: รายการ URLs
        max_concurrent: จำนวน concurrent requests สูงสุด
        
    Returns:
        List[Dict]: ผลลัพธ์จากทุก URLs
    """
    if not isinstance(urls, list):
        raise TypeError("urls ต้องเป็น list")
    
    if not urls:
        return []
    
    # สร้าง semaphore เพื่อจำกัด concurrent requests
    semaphore = asyncio.Semaphore(max_concurrent)
    
    async def fetch_with_semaphore(session, url):
        async with semaphore:
            return await fetch_data(session, url)
    
    # ใช้ aiohttp session
    connector = aiohttp.TCPConnector(limit=max_concurrent)
    async with aiohttp.ClientSession(connector=connector) as session:
        # ใช้ asyncio.gather สำหรับ concurrent execution
        tasks = [fetch_with_semaphore(session, url) for url in urls]
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        # จัดการ exceptions
        processed_results = []
        for i, result in enumerate(results):
            if isinstance(result, Exception):
                logger.error(f"Exception for URL {urls[i]}: {result}")
                processed_results.append({
                    "error": str(result),
                    "url": urls[i],
                    "exception_type": type(result).__name__
                })
            else:
                processed_results.append(result)
        
        return processed_results

# ===== ตัวอย่างที่ 5: File I/O Errors =====

"""
ปัญหา: File handling ไม่ถูกต้อง

Prompt สำหรับ AI:
"โค้ดนี้มีปัญหาเรื่อง file handling:

def save_data(data, filename):
    file = open(filename, 'w')
    json.dump(data, file)
    file.close()

def load_data(filename):
    file = open(filename, 'r')
    data = json.load(file)
    file.close()
    return data
"
"""

# โค้ดที่มีปัญหา
def save_data_buggy(data, filename):
    # ❌ ไม่ใช้ context manager
    # ❌ ไม่มี error handling
    # ❌ ไม่ระบุ encoding
    file = open(filename, 'w')
    json.dump(data, file)
    file.close()

def load_data_buggy(filename):
    # ❌ ไม่ใช้ context manager
    # ❌ ไม่มี error handling
    file = open(filename, 'r')
    data = json.load(file)
    file.close()
    return data

"""
AI แนะนำการแก้ไข:
1. ใช้ context managers (with statement)
2. เพิ่ม error handling
3. ระบุ encoding อย่างชัดเจน
4. ตรวจสอบไฟล์ก่อนอ่าน
5. เพิ่ม input validation
6. ใช้ pathlib แทน string paths
"""

# โค้ดหลังแก้ไข
def save_data(data: Any, filename: str, encoding: str = 'utf-8', indent: int = 2) -> bool:
    """
    บันทึกข้อมูลลงไฟล์ JSON
    
    Args:
        data: ข้อมูลที่ต้องการบันทึก
        filename: ชื่อไฟล์
        encoding: encoding ของไฟล์
        indent: การจัดรูปแบบ JSON
        
    Returns:
        bool: True ถ้าบันทึกสำเร็จ
        
    Raises:
        TypeError: เมื่อข้อมูลไม่สามารถ serialize เป็น JSON ได้
        IOError: เมื่อไม่สามารถเขียนไฟล์ได้
    """
    if not isinstance(filename, (str, Path)):
        raise TypeError("filename ต้องเป็น string หรือ Path")
    
    file_path = Path(filename)
    
    try:
        # สร้างโฟลเดอร์ถ้ายังไม่มี
        file_path.parent.mkdir(parents=True, exist_ok=True)
        
        # ทดสอบ JSON serialization ก่อน
        json_str = json.dumps(data, ensure_ascii=False, indent=indent)
        
        # เขียนไฟล์
        with open(file_path, 'w', encoding=encoding) as file:
            file.write(json_str)
        
        logger.info(f"Data saved to {file_path}")
        return True
        
    except (TypeError, ValueError) as e:
        logger.error(f"JSON serialization error: {e}")
        raise TypeError(f"ข้อมูลไม่สามารถแปลงเป็น JSON ได้: {e}")
    except IOError as e:
        logger.error(f"File I/O error: {e}")
        raise IOError(f"ไม่สามารถเขียนไฟล์ {filename} ได้: {e}")
    except Exception as e:
        logger.error(f"Unexpected error saving data: {e}")
        raise

def load_data(filename: str, encoding: str = 'utf-8', default: Any = None) -> Any:
    """
    โหลดข้อมูลจากไฟล์ JSON
    
    Args:
        filename: ชื่อไฟล์
        encoding: encoding ของไฟล์
        default: ค่า default ถ้าไฟล์ไม่มี
        
    Returns:
        Any: ข้อมูลจากไฟล์ หรือ default value
        
    Raises:
        FileNotFoundError: เมื่อไม่พบไฟล์ (ถ้าไม่ได้ระบุ default)
        json.JSONDecodeError: เมื่อไฟล์ไม่ใช่ JSON ที่ถูกต้อง
        IOError: เมื่อไม่สามารถอ่านไฟล์ได้
    """
    if not isinstance(filename, (str, Path)):
        raise TypeError("filename ต้องเป็น string หรือ Path")
    
    file_path = Path(filename)
    
    # ตรวจสอบไฟล์
    if not file_path.exists():
        if default is not None:
            logger.info(f"File {file_path} not found, returning default value")
            return default
        else:
            raise FileNotFoundError(f"ไม่พบไฟล์ {filename}")
    
    if not file_path.is_file():
        raise IOError(f"{filename} ไม่ใช่ไฟล์")
    
    try:
        with open(file_path, 'r', encoding=encoding) as file:
            data = json.load(file)
        
        logger.info(f"Data loaded from {file_path}")
        return data
        
    except json.JSONDecodeError as e:
        logger.error(f"JSON decode error in {filename}: {e}")
        raise json.JSONDecodeError(f"ไฟล์ {filename} ไม่ใช่ JSON ที่ถูกต้อง: {e.msg}", e.doc, e.pos)
    except IOError as e:
        logger.error(f"File I/O error reading {filename}: {e}")
        raise IOError(f"ไม่สามารถอ่านไฟล์ {filename} ได้: {e}")
    except Exception as e:
        logger.error(f"Unexpected error loading data from {filename}: {e}")
        raise

# ===== การทดสอบและ Debugging Tools =====

def debug_function_calls(func):
    """Decorator สำหรับ debug function calls"""
    def wrapper(*args, **kwargs):
        logger.info(f"Calling {func.__name__} with args={args}, kwargs={kwargs}")
        try:
            result = func(*args, **kwargs)
            logger.info(f"{func.__name__} returned: {type(result).__name__}")
            return result
        except Exception as e:
            logger.error(f"{func.__name__} raised {type(e).__name__}: {e}")
            logger.error(f"Traceback: {traceback.format_exc()}")
            raise
    return wrapper

@debug_function_calls
def test_all_functions():
    """ทดสอบฟังก์ชันทั้งหมด"""
    
    print("=== ทดสอบการแก้ไข Bugs ===\n")
    
    # ทดสอบ factorial
    print("1. ทดสอบ factorial:")
    try:
        result = calculate_factorial(5)
        print(f"5! = {result}")
        
        result = calculate_factorial(-1)
        print(f"(-1)! = {result}")
    except Exception as e:
        print(f"Error: {e}")
    
    print()
    
    # ทดสอบ is_prime
    print("2. ทดสอบ is_prime:")
    test_numbers = [2, 3, 4, 17, 25, 29]
    for num in test_numbers:
        try:
            result = is_prime(num)
            print(f"{num} is prime: {result}")
        except Exception as e:
            print(f"Error testing {num}: {e}")
    
    print()
    
    # ทดสอบ process_users
    print("3. ทดสอบ process_users:")
    test_users = [
        {'first_name': 'John', 'last_name': 'Doe', 'age': 25, 'scores': [85, 90, 88]},
        {'first_name': 'Jane', 'scores': []},  # ไม่มี age
        {'name': 'Bob', 'age': 30, 'scores': [75, 80]},  # ใช้ name แทน first_name/last_name
        {'first_name': 'Alice', 'age': '17', 'scores': ['invalid', 95]},  # age เป็น string, score ไม่ถูกต้อง
    ]
    
    try:
        results = process_users(test_users)
        for result in results:
            print(f"  {result}")
    except Exception as e:
        print(f"Error: {e}")
    
    print()
    
    # ทดสอบ file operations
    print("4. ทดสอบ file operations:")
    test_data = {"message": "Hello, World!", "numbers": [1, 2, 3], "timestamp": datetime.now().isoformat()}
    test_filename = "test_data.json"
    
    try:
        # บันทึกข้อมูล
        success = save_data(test_data, test_filename)
        print(f"Save successful: {success}")
        
        # โหลดข้อมูล
        loaded_data = load_data(test_filename)
        print(f"Loaded data: {loaded_data}")
        
        # ลบไฟล์ทดสอบ
        Path(test_filename).unlink(missing_ok=True)
        
        # ทดสอบโหลดไฟล์ที่ไม่มี
        missing_data = load_data("nonexistent.json", default={"default": True})
        print(f"Default data: {missing_data}")
        
    except Exception as e:
        print(f"File operation error: {e}")

async def test_async_functions():
    """ทดสอบ async functions"""
    print("5. ทดสอบ async functions:")
    
    test_urls = [
        "https://httpbin.org/json",
        "https://httpbin.org/uuid",
        "https://httpbin.org/delay/1"
    ]
    
    try:
        results = await fetch_multiple_urls(test_urls, max_concurrent=2)
        for i, result in enumerate(results):
            print(f"  URL {i+1}: {result.get('error', 'Success')}")
    except Exception as e:
        print(f"Async test error: {e}")

def main():
    """ฟังก์ชันหลัก"""
    # ทดสอบ sync functions
    test_all_functions()
    
    print()
    
    # ทดสอบ async functions
    try:
        asyncio.run(test_async_functions())
    except Exception as e:
        print(f"Async test failed: {e}")

if __name__ == "__main__":
    main()

"""
เทคนิคการ Debug ที่ AI แนะนำ:

1. **Logging แทน print()**
   - ใช้ logging module
   - กำหนด log levels ที่เหมาะสม
   - เก็บ log ลงไฟล์สำหรับการวิเคราะห์

2. **Exception Handling Patterns**
   - ใช้ try-except blocks ที่เฉพาะเจาะจง
   - Log exceptions พร้อม traceback
   - Re-raise exceptions เมื่อจำเป็น
   - ใช้ custom exceptions

3. **Debugging Tools**
   - pdb debugger
   - IDE debuggers
   - Decorators สำหรับ function tracing
   - Context managers สำหรับ resource management

4. **Testing Strategies**
   - Unit tests ด้วย pytest
   - Integration tests
   - Error case testing
   - Mock objects สำหรับ external dependencies

5. **Code Quality Tools**
   - pylint สำหรับ static analysis
   - black สำหรับ code formatting
   - mypy สำหรับ type checking
   - bandit สำหรับ security analysis

สรุปบทเรียนจากการใช้ AI แก้ไข Bugs:

1. AI ช่วยระบุปัญหาได้อย่างรวดเร็วและแม่นยำ
2. แนะนำวิธีแก้ไขที่หลากหลายและมีประสิทธิภาพ
3. ให้คำอธิบายสาเหตุของปัญหาอย่างละเอียด
4. แนะนำ best practices ในการป้องกันปัญหา
5. ช่วยปรับปรุงโค้ดให้แข็งแกร่งและปลอดภัยขึ้น

ข้อควรระวัง:
- ต้องเข้าใจสาเหตุของปัญหาก่อนแก้ไข
- ทดสอบโค้ดหลังแก้ไขอย่างละเอียด
- AI อาจแนะนำวิธีที่ซับซ้อนเกินความจำเป็น
- บางครั้งต้องใช้ความรู้เฉพาะด้านเพิ่มเติม
- ควรเรียนรู้จากข้อผิดพลาดเพื่อป้องกันในอนาคต
"""