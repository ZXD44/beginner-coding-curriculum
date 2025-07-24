# ตัวอย่างการใช้งาน Advanced Data Structures ใน Python

print("=== Tuples (ทูเปิล) ===")

# การสร้าง Tuple
coordinates = (10, 20)
colors = ('red', 'green', 'blue')
mixed = ('hello', 42, True)

# Tuple ตัวเดียว (ต้องมี comma)
single = (42,)
# หรือ
single_alt = 42,

# Tuple ว่าง
empty_tuple = ()

print("Coordinates:", coordinates)
print("Colors:", colors)
print("Single tuple:", single)
print("Empty tuple:", empty_tuple)

# การใช้งาน Tuple
point = (10, 20, 30)

# เข้าถึงข้อมูล
print("X coordinate:", point[0])         # 10
print("Last coordinate:", point[-1])     # 30

# Slicing
print("First two:", point[:2])           # (10, 20)

# วนลูป
print("All coordinates:")
for i, coord in enumerate(point):
    print(f"  Axis {i}: {coord}")

# Unpacking
x, y, z = point
print(f"Unpacked: x={x}, y={y}, z={z}")

# Tuple เป็น key ใน dictionary
locations = {
    (0, 0): 'origin',
    (1, 1): 'northeast',
    (-1, -1): 'southwest'
}
print("Location at (0,0):", locations[(0, 0)])

# Named Tuples
from collections import namedtuple

# สร้าง named tuple class
Person = namedtuple('Person', ['name', 'age', 'city'])
Student = namedtuple('Student', 'name age grade subjects')

# สร้าง instances
person1 = Person('John', 25, 'Bangkok')
student1 = Student('Alice', 20, 'A', ['Math', 'Physics'])

print("Person:", person1)
print("Person name:", person1.name)      # เข้าถึงด้วยชื่อ
print("Person age:", person1[1])         # เข้าถึงด้วย index

print("Student:", student1)
print("Student subjects:", student1.subjects)

print("\n=== Sets (เซต) ===")

# การสร้าง Set
fruits = {'apple', 'banana', 'orange'}
numbers = {1, 2, 3, 4, 5}

# Set ว่าง (ต้องใช้ set())
empty_set = set()

# สร้างจาก list (จะลบข้อมูลซ้ำ)
list_numbers = [1, 2, 2, 3, 3, 4]
unique_numbers = set(list_numbers)
print("Unique numbers:", unique_numbers) # {1, 2, 3, 4}

# การใช้งาน Set
fruits = {'apple', 'banana', 'orange'}

# เพิ่มข้อมูล
fruits.add('mango')
print("After add:", fruits)

# ลบข้อมูล
fruits.remove('banana')  # Error ถ้าไม่มี
fruits.discard('grape')  # ไม่ Error ถ้าไม่มี
print("After remove:", fruits)

# ตรวจสอบสมาชิก
print("Has apple:", 'apple' in fruits)   # True
print("Has grape:", 'grape' in fruits)   # False

# Set operations
set1 = {1, 2, 3, 4}
set2 = {3, 4, 5, 6}

print("Set1:", set1)
print("Set2:", set2)
print("Union:", set1.union(set2))        # {1, 2, 3, 4, 5, 6}
print("Intersection:", set1.intersection(set2)) # {3, 4}
print("Difference:", set1.difference(set2))     # {1, 2}
print("Symmetric difference:", set1.symmetric_difference(set2)) # {1, 2, 5, 6}

# Set comprehension
squares = {x**2 for x in range(1, 6)}
print("Squares set:", squares)           # {1, 4, 9, 16, 25}

print("\n=== Collections Module ===")

# Counter - นับจำนวน
from collections import Counter

text = "hello world"
char_count = Counter(text)
print("Character count:", char_count)

words = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple']
word_count = Counter(words)
print("Word count:", word_count)
print("Most common:", word_count.most_common(2))

# deque - double-ended queue
from collections import deque

# สร้าง deque
dq = deque([1, 2, 3])
print("Initial deque:", dq)

# เพิ่มข้อมูลทั้งสองข้าง
dq.appendleft(0)    # เพิ่มซ้าย
dq.append(4)        # เพิ่มขวา
print("After append:", dq)

# ลบข้อมูลทั้งสองข้าง
left = dq.popleft()  # ลบซ้าย
right = dq.pop()     # ลบขวา
print(f"Removed: left={left}, right={right}")
print("After pop:", dq)

# rotate
dq.rotate(1)        # หมุนขวา 1 ตำแหน่ง
print("After rotate right:", dq)
dq.rotate(-2)       # หมุนซ้าย 2 ตำแหน่ง
print("After rotate left:", dq)

print("\n=== List ของ Dictionaries ===")

# ข้อมูลนักเรียน
students = [
    {
        'id': 1,
        'name': 'Alice Johnson',
        'age': 20,
        'grade': 'A',
        'subjects': ['Math', 'Physics', 'Chemistry'],
        'scores': {'math': 95, 'physics': 88, 'chemistry': 92}
    },
    {
        'id': 2,
        'name': 'Bob Smith',
        'age': 19,
        'grade': 'B',
        'subjects': ['Math', 'Biology', 'English'],
        'scores': {'math': 82, 'biology': 90, 'english': 85}
    },
    {
        'id': 3,
        'name': 'Charlie Brown',
        'age': 21,
        'grade': 'A',
        'subjects': ['Physics', 'Chemistry', 'Math'],
        'scores': {'physics': 94, 'chemistry': 89, 'math': 91}
    }
]

print("Students data:")
for student in students:
    print(f"  {student['name']} (ID: {student['id']})")
    print(f"    Age: {student['age']}, Grade: {student['grade']}")
    print(f"    Subjects: {', '.join(student['subjects'])}")
    
    # คำนวณคะแนนเฉลี่ย
    avg_score = sum(student['scores'].values()) / len(student['scores'])
    print(f"    Average score: {avg_score:.2f}")
    print()

# การกรองและค้นหาข้อมูล
print("=== การกรองและค้นหาข้อมูล ===")

# หานักเรียนเกรด A
grade_a_students = [s for s in students if s['grade'] == 'A']
print("Grade A students:", [s['name'] for s in grade_a_students])

# หานักเรียนที่เรียน Math
math_students = [s for s in students if 'Math' in s['subjects']]
print("Math students:", [s['name'] for s in math_students])

# หานักเรียนที่อายุมากกว่า 19
older_students = [s for s in students if s['age'] > 19]
print("Students older than 19:", [(s['name'], s['age']) for s in older_students])

# หานักเรียนที่ได้คะแนน Math มากกว่า 85
high_math_students = [s for s in students if s['scores'].get('math', 0) > 85]
print("High math scorers:", [s['name'] for s in high_math_students])

# เรียงลำดับตามคะแนนเฉลี่ย
def calculate_average(student):
    return sum(student['scores'].values()) / len(student['scores'])

sorted_students = sorted(students, key=calculate_average, reverse=True)
print("Students sorted by average score:")
for student in sorted_students:
    avg = calculate_average(student)
    print(f"  {student['name']}: {avg:.2f}")

print("\n=== Dictionary ที่มี Lists ===")

# ข้อมูลห้องเรียน
classroom = {
    'teacher': 'Ms. Anderson',
    'subject': 'Computer Science',
    'room': 'CS-101',
    'schedule': {
        'days': ['Monday', 'Wednesday', 'Friday'],
        'time': '09:00-10:30',
        'semester': 'Fall 2024'
    },
    'students': ['Alice', 'Bob', 'Charlie', 'Diana'],
    'assignments': [
        {
            'title': 'Programming Basics',
            'due_date': '2024-02-15',
            'max_score': 100,
            'submissions': [
                {'student': 'Alice', 'score': 95, 'submitted': True},
                {'student': 'Bob', 'score': 88, 'submitted': True},
                {'student': 'Charlie', 'score': 0, 'submitted': False}
            ]
        },
        {
            'title': 'Data Structures',
            'due_date': '2024-02-28',
            'max_score': 100,
            'submissions': [
                {'student': 'Alice', 'score': 92, 'submitted': True},
                {'student': 'Bob', 'score': 85, 'submitted': True},
                {'student': 'Charlie', 'score': 90, 'submitted': True}
            ]
        }
    ]
}

print("Classroom info:")
print(f"Teacher: {classroom['teacher']}")
print(f"Subject: {classroom['subject']}")
print(f"Schedule: {', '.join(classroom['schedule']['days'])} at {classroom['schedule']['time']}")
print(f"Students: {', '.join(classroom['students'])}")

# วิเคราะห์ข้อมูลการส่งงาน
print("\n=== การวิเคราะห์ข้อมูลการส่งงาน ===")

for i, assignment in enumerate(classroom['assignments']):
    print(f"\nAssignment {i+1}: {assignment['title']}")
    print(f"Due date: {assignment['due_date']}")
    
    # คำนวณสถิติ
    submitted = [sub for sub in assignment['submissions'] if sub['submitted']]
    submitted_count = len(submitted)
    total_submissions = len(assignment['submissions'])
    
    if submitted_count > 0:
        total_score = sum(sub['score'] for sub in submitted)
        average_score = total_score / submitted_count
    else:
        average_score = 0
    
    print(f"Submitted: {submitted_count}/{total_submissions}")
    print(f"Average score: {average_score:.2f}")
    
    # รายละเอียดการส่งงาน
    for submission in assignment['submissions']:
        status = f"Score: {submission['score']}" if submission['submitted'] else "Not submitted"
        print(f"  {submission['student']}: {status}")

print("\n=== การจัดการข้อมูลซับซ้อน ===")

# ระบบจัดการห้องสมุด
library = {
    'name': 'Central Library',
    'books': [
        {
            'id': 1,
            'title': 'Python Programming',
            'author': 'John Smith',
            'category': 'Programming',
            'available': True,
            'borrowers': []
        },
        {
            'id': 2,
            'title': 'Data Science Handbook',
            'author': 'Jane Doe',
            'category': 'Data Science',
            'available': False,
            'borrowers': [
                {'name': 'Alice', 'date': '2024-01-15', 'due': '2024-02-15'}
            ]
        },
        {
            'id': 3,
            'title': 'Web Development Guide',
            'author': 'Bob Johnson',
            'category': 'Web Development',
            'available': True,
            'borrowers': []
        }
    ],
    'members': [
        {
            'id': 1,
            'name': 'Alice Johnson',
            'email': 'alice@email.com',
            'borrowed_books': [2],
            'membership_date': '2023-01-01'
        },
        {
            'id': 2,
            'name': 'Bob Smith',
            'email': 'bob@email.com',
            'borrowed_books': [],
            'membership_date': '2023-06-15'
        }
    ]
}

# ฟังก์ชันช่วยในการจัดการห้องสมุด
def find_book_by_id(library, book_id):
    """หาหนังสือตาม ID"""
    for book in library['books']:
        if book['id'] == book_id:
            return book
    return None

def find_member_by_name(library, name):
    """หาสมาชิกตามชื่อ"""
    for member in library['members']:
        if member['name'] == name:
            return member
    return None

def get_available_books(library):
    """หาหนังสือที่ว่าง"""
    return [book for book in library['books'] if book['available']]

def get_books_by_category(library, category):
    """หาหนังสือตามหมวดหมู่"""
    return [book for book in library['books'] if book['category'] == category]

def get_overdue_books(library):
    """หาหนังสือที่เกินกำหนด (สมมติวันนี้คือ 2024-02-20)"""
    from datetime import datetime
    today = datetime(2024, 2, 20)
    overdue = []
    
    for book in library['books']:
        if not book['available']:
            for borrower in book['borrowers']:
                due_date = datetime.strptime(borrower['due'], '%Y-%m-%d')
                if due_date < today:
                    overdue.append({
                        'book': book['title'],
                        'borrower': borrower['name'],
                        'due_date': borrower['due']
                    })
    
    return overdue

# ใช้งานฟังก์ชัน
print("Library Management System:")
print(f"Library: {library['name']}")

available_books = get_available_books(library)
print(f"\nAvailable books ({len(available_books)}):")
for book in available_books:
    print(f"  - {book['title']} by {book['author']} ({book['category']})")

programming_books = get_books_by_category(library, 'Programming')
print(f"\nProgramming books ({len(programming_books)}):")
for book in programming_books:
    status = "Available" if book['available'] else "Borrowed"
    print(f"  - {book['title']} by {book['author']} ({status})")

overdue_books = get_overdue_books(library)
if overdue_books:
    print(f"\nOverdue books ({len(overdue_books)}):")
    for item in overdue_books:
        print(f"  - {item['book']} (borrowed by {item['borrower']}, due: {item['due_date']})")
else:
    print("\nNo overdue books")

# สถิติห้องสมุด
total_books = len(library['books'])
available_count = len(available_books)
borrowed_count = total_books - available_count

print(f"\nLibrary Statistics:")
print(f"  Total books: {total_books}")
print(f"  Available: {available_count}")
print(f"  Borrowed: {borrowed_count}")
print(f"  Utilization rate: {(borrowed_count/total_books)*100:.1f}%")

# หมวดหมู่หนังสือ
categories = {}
for book in library['books']:
    category = book['category']
    if category not in categories:
        categories[category] = 0
    categories[category] += 1

print(f"\nBooks by category:")
for category, count in categories.items():
    print(f"  {category}: {count} books")

print("\n=== การใช้งาน Advanced Techniques ===")

# การใช้ zip กับ multiple lists
names = ['Alice', 'Bob', 'Charlie']
ages = [20, 19, 21]
grades = ['A', 'B', 'A']

# รวมข้อมูลด้วย zip
students_info = list(zip(names, ages, grades))
print("Students info (zip):", students_info)

# สร้าง dictionary จาก zip
students_dict = {name: {'age': age, 'grade': grade} 
                for name, age, grade in zip(names, ages, grades)}
print("Students dict:", students_dict)

# การใช้ enumerate กับ complex data
data = [
    {'name': 'Product A', 'price': 100},
    {'name': 'Product B', 'price': 200},
    {'name': 'Product C', 'price': 150}
]

print("Enumerated products:")
for index, product in enumerate(data, 1):
    print(f"  {index}. {product['name']}: ${product['price']}")

# การใช้ any() และ all()
scores = [85, 92, 78, 96, 88]

print(f"Any score > 90: {any(score > 90 for score in scores)}")
print(f"All scores > 70: {all(score > 70 for score in scores)}")
print(f"All scores > 80: {all(score > 80 for score in scores)}")

# การใช้ filter() และ map()
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# filter - กรองเลขคู่
even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
print("Even numbers:", even_numbers)

# map - ยกกำลัง 2
squared = list(map(lambda x: x**2, numbers))
print("Squared numbers:", squared)

# การรวม filter และ map
even_squared = list(map(lambda x: x**2, filter(lambda x: x % 2 == 0, numbers)))
print("Even numbers squared:", even_squared)