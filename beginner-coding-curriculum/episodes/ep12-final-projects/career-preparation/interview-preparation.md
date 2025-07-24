# คู่มือเตรียมตัวสัมภาษณ์งาน Developer

## ภาพรวม

การสัมภาษณ์งาน developer ไม่ใช่แค่การทดสอบทักษะเทคนิค แต่เป็นการประเมินความสามารถในการแก้ปัญหา การสื่อสาร และการทำงานเป็นทีม การเตรียมตัวอย่างเป็นระบบจะช่วยเพิ่มโอกาสความสำเร็จอย่างมาก

## ประเภทของการสัมภาษณ์

### 1. Phone/Video Screening (30-45 นาที)

#### สิ่งที่ HR/Recruiter จะถาม
```
คำถามทั่วไป:
- แนะนำตัวสั้นๆ
- ทำไมสนใจตำแหน่งนี้?
- ทำไมต้องการเปลี่ยนงาน?
- เงินเดือนที่คาดหวัง?
- วันที่สามารถเริ่มงานได้?

คำถามเทคนิคพื้นฐาน:
- ภาษาโปรแกรมมิ่งที่ถนัด?
- ประสบการณ์ทำโปรเจกต์?
- เครื่องมือที่ใช้ในการพัฒนา?
```

#### การเตรียมตัว
```
✅ เตรียมคำตอบสำหรับคำถามพื้นฐาน
✅ ศึกษาข้อมูลบริษัทและตำแหน่งงาน
✅ เตรียม elevator pitch (30 วินาที)
✅ ทดสอบอุปกรณ์ video call
✅ เตรียมคำถามสำหรับสอบถามกลับ
```

### 2. Technical Interview (1-2 ชั่วโมง)

#### Coding Challenge
```javascript
// ตัวอย่างโจทย์ที่พบบ่อย

// 1. Array/String Manipulation
function reverseString(str) {
  // แก้ไขที่นี่
  return str.split('').reverse().join('');
}

// 2. Algorithm Problems
function findTwoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}

// 3. Data Structure Problems
class Stack {
  constructor() {
    this.items = [];
  }
  
  push(item) {
    this.items.push(item);
  }
  
  pop() {
    return this.items.pop();
  }
  
  peek() {
    return this.items[this.items.length - 1];
  }
  
  isEmpty() {
    return this.items.length === 0;
  }
}
```

#### System Design (สำหรับ Senior positions)
```
โจทย์ที่พบบ่อย:
- ออกแบบ URL Shortener (เช่น bit.ly)
- ออกแบบ Chat Application
- ออกแบบ Social Media Feed
- ออกแบบ E-commerce System

แนวทางการตอบ:
1. ทำความเข้าใจ requirements
2. ประมาณ scale และ constraints
3. ออกแบบ high-level architecture
4. ออกแบบ database schema
5. พิจารณา scalability และ performance
6. หารือเรื่อง trade-offs
```

### 3. Behavioral Interview (45-60 นาที)

#### STAR Method
```
Situation: อธิบายสถานการณ์
Task: งานที่ต้องทำ
Action: การกระทำที่ทำ
Result: ผลลัพธ์ที่ได้

ตัวอย่าง:
คำถาม: "เล่าเรื่องที่คุณต้องเรียนรู้เทคโนโลยีใหม่ในเวลาจำกัด"

Situation: "ในโปรเจกต์ Weather Dashboard ทีมต้องการใช้ Chart.js แต่ผมไม่เคยใช้มาก่อน"

Task: "ผมต้องเรียนรู้ Chart.js และสร้างกราฟแสดงแนวโน้มสภาพอากาศภายใน 3 วัน"

Action: "ผมศึกษา documentation, ดู tutorial videos, และทำ small prototype ก่อน จากนั้นค่อยๆ integrate เข้าโปรเจกต์จริง"

Result: "ผลลัพธ์คือสามารถสร้างกราฟที่ responsive และ interactive ได้ตามเวลา และทีมประทับใจในผลงาน"
```

#### คำถาม Behavioral ที่พบบ่อย
```
Leadership & Teamwork:
- เล่าเรื่องที่คุณต้องทำงานกับคนที่ยากลำบาก
- เวลาที่คุณต้องโน้มน้าวคนอื่นให้เห็นด้วยกับไอเดียคุณ
- เล่าเรื่องที่คุณช่วยเหลือเพื่อนร่วมทีม

Problem Solving:
- เล่าเรื่องปัญหาที่ซับซ้อนที่คุณแก้ไขได้
- เวลาที่คุณต้องตัดสินใจด้วยข้อมูลไม่เพียงพอ
- เล่าเรื่องที่คุณทำผิดพลาดและเรียนรู้จากมัน

Growth & Learning:
- เล่าเรื่องที่คุณต้องเรียนรู้สิ่งใหม่อย่างรวดเร็ว
- เป้าหมายในการพัฒนาตัวเองในอนาคต
- เล่าเรื่องที่คุณได้รับ feedback และปรับปรุงตัวเอง
```

## การเตรียมตัวด้านเทคนิค

### 1. Data Structures & Algorithms

#### ความรู้พื้นฐานที่ต้องมี
```python
# Arrays และ Strings
def reverse_words(s):
    """Reverse words in a string"""
    return ' '.join(s.split()[::-1])

# Linked Lists
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_linked_list(head):
    """Reverse a linked list"""
    prev = None
    current = head
    
    while current:
        next_temp = current.next
        current.next = prev
        prev = current
        current = next_temp
    
    return prev

# Trees
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def inorder_traversal(root):
    """Inorder tree traversal"""
    if not root:
        return []
    
    return (inorder_traversal(root.left) + 
            [root.val] + 
            inorder_traversal(root.right))

# Hash Tables
def two_sum(nums, target):
    """Find two numbers that add up to target"""
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []
```

#### แหล่งฝึกฝน
```
Beginner Level:
- HackerRank
- Codewars
- freeCodeCamp

Intermediate Level:
- LeetCode Easy/Medium
- CodeSignal
- Pramp (mock interviews)

Advanced Level:
- LeetCode Hard
- Codeforces
- TopCoder
```

### 2. Language-Specific Questions

#### JavaScript
```javascript
// Closures
function createCounter() {
  let count = 0;
  return function() {
    return ++count;
  };
}

// Promises และ Async/Await
async function fetchUserData(userId) {
  try {
    const response = await fetch(`/api/users/${userId}`);
    if (!response.ok) {
      throw new Error('User not found');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
}

// Event Loop
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// Output: 1, 4, 3, 2

// Prototypes
function Person(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  return `Hello, I'm ${this.name}`;
};
```

#### Python
```python
# List Comprehensions
squares = [x**2 for x in range(10) if x % 2 == 0]

# Decorators
def timer(func):
    import time
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end - start:.2f} seconds")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)
    return "Done"

# Generators
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

# Context Managers
class FileManager:
    def __init__(self, filename, mode):
        self.filename = filename
        self.mode = mode
        self.file = None
    
    def __enter__(self):
        self.file = open(self.filename, self.mode)
        return self.file
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        if self.file:
            self.file.close()
```

#### Golang
```go
// Goroutines และ Channels
func worker(id int, jobs <-chan int, results chan<- int) {
    for j := range jobs {
        fmt.Printf("Worker %d processing job %d\n", id, j)
        time.Sleep(time.Second)
        results <- j * 2
    }
}

func main() {
    jobs := make(chan int, 100)
    results := make(chan int, 100)
    
    // Start workers
    for w := 1; w <= 3; w++ {
        go worker(w, jobs, results)
    }
    
    // Send jobs
    for j := 1; j <= 5; j++ {
        jobs <- j
    }
    close(jobs)
    
    // Collect results
    for a := 1; a <= 5; a++ {
        <-results
    }
}

// Interfaces
type Shape interface {
    Area() float64
    Perimeter() float64
}

type Rectangle struct {
    Width, Height float64
}

func (r Rectangle) Area() float64 {
    return r.Width * r.Height
}

func (r Rectangle) Perimeter() float64 {
    return 2 * (r.Width + r.Height)
}

// Error Handling
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, fmt.Errorf("cannot divide by zero")
    }
    return a / b, nil
}
```

### 3. System Design Basics

#### Scalability Concepts
```
Load Balancing:
- Round Robin
- Least Connections
- IP Hash

Caching:
- Browser Cache
- CDN
- Application Cache (Redis, Memcached)
- Database Cache

Database:
- SQL vs NoSQL
- Indexing
- Replication
- Sharding

Microservices:
- Service Communication
- API Gateway
- Service Discovery
- Circuit Breaker Pattern
```

#### ตัวอย่าง System Design
```
URL Shortener Design:

1. Requirements:
   - Shorten long URLs
   - Redirect to original URL
   - Custom aliases (optional)
   - Analytics (click tracking)
   - Scale: 100M URLs/day

2. Capacity Estimation:
   - Write: 100M/day = 1,160 writes/second
   - Read: 100:1 ratio = 116,000 reads/second
   - Storage: 100M * 365 * 5 years * 500 bytes = ~91TB

3. System Design:
   - Load Balancer
   - Application Servers
   - Database (URL mappings)
   - Cache (Redis for hot URLs)
   - Analytics Database

4. Database Schema:
   URL Table:
   - short_url (PK)
   - long_url
   - user_id
   - created_at
   - expires_at

5. Algorithm:
   - Base62 encoding
   - Counter-based approach
   - Hash-based approach
```

## การเตรียมตัวด้านโปรเจกต์

### 1. การนำเสนอโปรเจกต์

#### โครงสร้างการนำเสนอ
```
1. Overview (2 นาที)
   - ปัญหาที่แก้ไข
   - Solution overview
   - Tech stack

2. Demo (3-5 นาที)
   - Live demo หรือ video
   - Key features
   - User experience

3. Technical Deep Dive (5-7 นาที)
   - Architecture
   - Interesting challenges
   - Solutions implemented

4. Lessons Learned (2 นาที)
   - What went well
   - What could be improved
   - Next steps
```

#### การเตรียม Demo
```
✅ ทดสอบ demo ล่วงหน้า
✅ เตรียม backup plan (video/screenshots)
✅ เน้นฟีเจอร์ที่เกี่ยวข้องกับตำแหน่งงาน
✅ เตรียมคำตอบสำหรับคำถามที่อาจถูกถาม
✅ แสดงโค้ดที่สำคัญ (ถ้าเหมาะสม)
```

### 2. คำถามเกี่ยวกับโปรเจกต์

#### คำถามที่พบบ่อย
```
Technical Questions:
- ทำไมเลือกใช้เทคโนโลยีนี้?
- ปัญหาที่ยากที่สุดที่เจอคืออะไร?
- ถ้าให้ทำใหม่จะเปลี่ยนอะไรบ้าง?
- จะ scale โปรเจกต์นี้ยังไง?
- Security considerations มีอะไรบ้าง?

Process Questions:
- ใช้เวลาทำนานแค่ไหน?
- ทำงานคนเดียวหรือเป็นทีม?
- วิธีการ test โปรเจกต์?
- การจัดการ version control?
- การ deploy และ maintenance?
```

#### การเตรียมคำตอบ
```javascript
// ตัวอย่างการอธิบาย technical decision
"ผมเลือกใช้ React แทน vanilla JavaScript เพราะ:

1. Component-based architecture ทำให้โค้ดจัดการง่าย
2. State management ที่มีประสิทธิภาพ
3. Large ecosystem และ community support
4. ประสบการณ์ที่ดีในการใช้งาน

แต่ trade-off คือ bundle size ที่ใหญ่กว่า และ learning curve สำหรับทีม"
```

## Mock Interview Practice

### 1. การฝึกฝน

#### แหล่งฝึก Mock Interview
```
Free Resources:
- Pramp (peer-to-peer mock interviews)
- InterviewBit
- YouTube mock interview videos
- Practice with friends/colleagues

Paid Resources:
- Interviewing.io
- Gainlo
- Interview Kickstart
- Hired
```

#### การเตรียมตัวสำหรับ Mock Interview
```
Before:
✅ ศึกษาข้อมูลบริษัทและตำแหน่ง
✅ เตรียม environment (quiet space, good internet)
✅ ทดสอบ camera และ microphone
✅ เตรียมกระดาษและปากกา
✅ เตรียมคำถามสำหรับสอบถามกลับ

During:
✅ Think out loud
✅ Ask clarifying questions
✅ Start with simple solution, then optimize
✅ Test your solution
✅ Communicate clearly

After:
✅ Ask for feedback
✅ Take notes on areas to improve
✅ Practice weak areas
✅ Schedule follow-up sessions
```

### 2. การจัดการความเครียด

#### เทคนิคลดความเครียด
```
Before Interview:
- เตรียมตัวอย่างเพียงพอ
- ออกกำลังกายเบาๆ
- นอนหลับพอเพียง
- มาถึงก่อนเวลา 10-15 นาที

During Interview:
- หายใจลึกๆ เมื่อรู้สึกเครียด
- ใช้เวลาคิดก่อนตอบ
- ถ้าไม่รู้ให้บอกตรงๆ และแสดงวิธีการหาคำตอบ
- มองการสัมภาษณ์เป็นการสนทนา ไม่ใช่การสอบ
```

## คำถามสำหรับสอบถามกลับ

### 1. เกี่ยวกับทีมและบริษัท

```
Team Questions:
- ทีมมีขนาดเท่าไหร่? โครงสร้างเป็นอย่างไร?
- วัฒนธรรมการทำงานของทีมเป็นอย่างไร?
- การ collaborate กับทีมอื่นเป็นอย่างไร?
- มี mentorship program ไหม?

Company Questions:
- เป้าหมายของบริษัทในปีหน้าคืออะไร?
- ความท้าทายที่ใหญ่ที่สุดของบริษัทคืออะไร?
- การเติบโตของบริษัทเป็นอย่างไร?
- วัฒนธรรมองค์กรเป็นอย่างไร?
```

### 2. เกี่ยวกับงานและการพัฒนา

```
Role Questions:
- ความคาดหวังในช่วง 3-6 เดือนแรกคืออะไร?
- ความท้าทายที่ใหญ่ที่สุดของตำแหน่งนี้คืออะไร?
- โอกาสในการเรียนรู้เทคโนโลยีใหม่มีแค่ไหน?
- การประเมินผลงานเป็นอย่างไร?

Growth Questions:
- เส้นทางการเติบโตในตำแหน่งนี้เป็นอย่างไร?
- มีโอกาสในการ lead project ไหม?
- บริษัทสนับสนุนการเรียนรู้และพัฒนาอย่างไร?
- มี conference หรือ training budget ไหม?
```

## การติดตามหลังสัมภาษณ์

### 1. Thank You Email

#### Template
```
Subject: Thank you for the interview - [Your Name]

Dear [Interviewer's Name],

Thank you for taking the time to interview me for the [Position] role at [Company] today. I enjoyed our conversation about [specific topic discussed] and learning more about [specific project/challenge mentioned].

Our discussion reinforced my enthusiasm for this opportunity, particularly [mention something specific that excited you about the role/company].

I wanted to follow up on [any question you couldn't fully answer or additional information you promised to provide]. [Provide the information or clarification here].

I'm very interested in moving forward with the process and would welcome the opportunity to contribute to [specific team/project mentioned].

Thank you again for your time and consideration. I look forward to hearing about the next steps.

Best regards,
[Your Name]
[Your Phone Number]
[Your Email]
```

### 2. การเรียนรู้จากการสัมภาษณ์

#### Self-Reflection Questions
```
What went well:
- คำถามไหนที่ตอบได้ดี?
- ส่วนไหนที่รู้สึกมั่นใจ?
- Interviewer ดูสนใจตรงไหน?

Areas for improvement:
- คำถามไหนที่ตอบไม่ได้หรือตอบไม่ดี?
- ทักษะไหนที่ต้องพัฒนาเพิ่ม?
- การเตรียมตัวส่วนไหนที่ยังขาด?

Action items:
- ทักษะที่ต้องฝึกเพิ่ม
- ความรู้ที่ต้องศึกษาเพิ่ม
- การเตรียมตัวที่ต้องปรับปรุง
```

## Interview Checklist

### วันก่อนสัมภาษณ์
```
□ ศึกษาข้อมูลบริษัทและตำแหน่งงาน
□ ทบทวนโปรเจกต์และเตรียม demo
□ เตรียมคำตอบสำหรับคำถาม behavioral
□ เตรียมคำถามสำหรับสอบถามกลับ
□ ทดสอบ technology (video call, screen sharing)
□ เตรียมเสื้อผ้าและสถานที่สัมภาษณ์
□ นอนหลับพอเพียง
```

### วันสัมภาษณ์
```
□ ตื่นเช้าและทานอาหารเช้า
□ แต่งตัวเหมาะสม
□ มาถึงก่อนเวลา 10-15 นาที
□ เตรียมกระดาษและปากกา
□ ปิดโทรศัพท์หรือตั้งเป็น silent mode
□ เตรียมน้ำดื่ม
□ ทำใจให้สบายและมั่นใจ
```

### หลังสัมภาษณ์
```
□ ส่ง thank you email ภายใน 24 ชั่วโมง
□ บันทึกประสบการณ์และ feedback
□ ติดตามผลตามเวลาที่กำหนด
□ เตรียมตัวสำหรับรอบถัดไป (ถ้ามี)
□ เรียนรู้และปรับปรุงจากประสบการณ์
```

## สรุป

การเตรียมตัวสัมภาษณ์งาน developer ที่ดีต้องครอบคลุม:

1. **ทักษะเทคนิค** - Algorithm, Data Structure, Language-specific knowledge
2. **โปรเจกต์** - สามารถอธิบายและ demo ได้ดี
3. **Soft Skills** - การสื่อสาร การแก้ปัญหา การทำงานเป็นทีม
4. **ความรู้เกี่ยวกับบริษัท** - แสดงความสนใจและความเข้าใจ
5. **การจัดการความเครียด** - มั่นใจและแสดงตัวตนที่แท้จริง

จำไว้ว่าการสัมภาษณ์เป็น **two-way conversation** คุณกำลังประเมินบริษัทเช่นเดียวกับที่พวกเขาประเมินคุณ เป้าหมายคือหา **mutual fit** ที่ดีที่สุดสำหรับทั้งสองฝ่าย! 🎯