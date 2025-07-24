# Input และ Output พื้นฐาน
## การรับและแสดงข้อมูลในโปรแกรม

### Input และ Output คืออะไร?

**Input** คือข้อมูลที่โปรแกรมรับเข้ามาจากภายนอก เช่น:
- ข้อมูลที่ผู้ใช้พิมพ์
- ข้อมูลจากไฟล์
- ข้อมูลจากเซ็นเซอร์
- ข้อมูลจากอินเทอร์เน็ต

**Output** คือข้อมูลที่โปรแกรมส่งออกไปภายนอก เช่น:
- ข้อความที่แสดงบนหน้าจอ
- ข้อมูลที่บันทึกลงไฟล์
- เสียงที่เล่นออกมา
- ข้อมูลที่ส่งผ่านเครือข่าย

### โมเดล IPO (Input-Process-Output)

โปรแกรมส่วนใหญ่ทำงานตามโมเดล IPO:

```text
📥 INPUT → 🔄 PROCESS → 📤 OUTPUT
```
#### ตัวอย่าง: เครื่องคิดเลข
```text
📥 INPUT: ตัวเลข 5 และ 3, เครื่องหมาย +
🔄 PROCESS: คำนวณ 5 + 3 = 8
📤 OUTPUT: แสดงผลลัพธ์ 8
```
#### ตัวอย่าง: ระบบเกรด
```text
📥 INPUT: คะแนนสอบ 85
🔄 PROCESS: ตรวจสอบเงื่อนไข (85 >= 80 = เกรด A)
📤 OUTPUT: แสดงเกรด A
```
### ประเภทของ Input

#### 1. User Input (ข้อมูลจากผู้ใช้)
- **Keyboard Input**: การพิมพ์ข้อความ
- **Mouse Input**: การคลิกและลาก
- **Touch Input**: การสัมผัสหน้าจอ
- **Voice Input**: การพูด

#### 2. File Input (ข้อมูลจากไฟล์)
- อ่านข้อมูลจากไฟล์ข้อความ
- โหลดรูปภาพ
- อ่านไฟล์ Excel/CSV
- โหลดไฟล์เสียง/วิดีโอ

#### 3. Network Input (ข้อมูลจากเครือข่าย)
- ข้อมูลจาก API
- ข้อมูลจากเว็บไซต์
- ข้อมูลจากฐานข้อมูล
- ข้อมูลจากอุปกรณ์ IoT

#### 4. System Input (ข้อมูลจากระบบ)
- วันที่และเวลาปัจจุบัน
- ข้อมูลระบบปฏิบัติการ
- ข้อมูลฮาร์ดแวร์
- ตัวแปรสภาพแวดล้อม

### ประเภทของ Output

#### 1. Screen Output (แสดงบนหน้าจอ)
- ข้อความ (Text)
- รูปภาพ (Images)
- กราฟิก (Graphics)
- วิดีโอ (Video)

#### 2. File Output (บันทึกลงไฟล์)
- ไฟล์ข้อความ
- ไฟล์ Excel/CSV
- ไฟล์รูปภาพ
- ไฟล์เสียง

#### 3. Network Output (ส่งผ่านเครือข่าย)
- ส่งข้อมูลไป API
- อัพโหลดไฟล์
- ส่งอีเมล
- อัพเดทฐานข้อมูล

#### 4. Hardware Output (ควบคุมฮาร์ดแวร์)
- เปิด/ปิดไฟ LED
- ควบคุมมอเตอร์
- เล่นเสียง
- พิมพ์เอกสาร

### Input/Output ในแต่ละภาษา

#### JavaScript

**Input จาก User:**
```javascript
// ใช้ prompt() ในเบราว์เซอร์
let name = prompt("ใส่ชื่อของคุณ:");

// ใช้ readline ใน Node.js
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('ใส่ชื่อของคุณ: ', (name) => {
    console.log(`สวัสดี ${name}!`);
    rl.close();
});
```
**Output:**
```javascript
// แสดงในคอนโซล
console.log("สวัสดีโลก!");

// แสดงใน HTML
document.getElementById("output").innerHTML = "สวัสดีโลก!";

// แสดง Alert
alert("สวัสดีโลก!");
```
#### Python

**Input จาก User:**
```python
# รับข้อความ
name = input("ใส่ชื่อของคุณ: ")

# รับตัวเลข
age = int(input("ใส่อายุของคุณ: "))
score = float(input("ใส่คะแนนของคุณ: "))
```
**Output:**
```python
# แสดงข้อความ
print("สวัสดีโลก!")

# แสดงตัวแปร
print(f"สวัสดี {name}!")

# แสดงหลายค่า
print("ชื่อ:", name, "อายุ:", age)
```
#### Golang

**Input จาก User:**
```go
package main

import (
    "fmt"
    "bufio"
    "os"
    "strconv"
    "strings"
)

func main() {
    reader := bufio.NewReader(os.Stdin)
    
    // รับข้อความ
    fmt.Print("ใส่ชื่อของคุณ: ")
    name, _ := reader.ReadString('\n')
    name = strings.TrimSpace(name)
    
    // รับตัวเลข
    fmt.Print("ใส่อายุของคุณ: ")
    ageStr, _ := reader.ReadString('\n')
    age, _ := strconv.Atoi(strings.TrimSpace(ageStr))
}
```
**Output:**
```go
// แสดงข้อความ
fmt.Println("สวัสดีโลก!")

// แสดงตัวแปร
fmt.Printf("สวัสดี %s!\n", name)

// แสดงหลายค่า
fmt.Printf("ชื่อ: %s, อายุ: %d\n", name, age)
```
### การตรวจสอบและจัดการ Input

#### 1. Input Validation (การตรวจสอบข้อมูล)

**JavaScript:**
```javascript
function getValidAge() {
    let age;
    do {
        age = parseInt(prompt("ใส่อายุ (1-120):"));
        if (isNaN(age) || age < 1 || age > 120) {
            alert("กรุณาใส่อายุที่ถูกต้อง!");
        }
    } while (isNaN(age) || age < 1 || age > 120);
    
    return age;
}
```
**Python:**
```python
def get_valid_age():
    while True:
        try:
            age = int(input("ใส่อายุ (1-120): "))
            if 1 <= age <= 120:
                return age
            else:
                print("อายุต้องอยู่ระหว่าง 1-120!")
        except ValueError:
            print("กรุณาใส่ตัวเลข!")
```
**Golang:**
```go
func getValidAge() int {
    reader := bufio.NewReader(os.Stdin)
    
    for {
        fmt.Print("ใส่อายุ (1-120): ")
        input, _ := reader.ReadString('\n')
        age, err := strconv.Atoi(strings.TrimSpace(input))
        
        if err != nil {
            fmt.Println("กรุณาใส่ตัวเลข!")
            continue
        }
        
        if age >= 1 && age <= 120 {
            return age
        }
        
        fmt.Println("อายุต้องอยู่ระหว่าง 1-120!")
    }
}
```
#### 2. Error Handling (การจัดการข้อผิดพลาด)

**Python:**
```python
try:
    number = int(input("ใส่ตัวเลข: "))
    result = 100 / number
    print(f"ผลลัพธ์: {result}")
except ValueError:
    print("ข้อมูลที่ใส่ไม่ใช่ตัวเลข!")
except ZeroDivisionError:
    print("ไม่สามารถหารด้วยศูนย์ได้!")
```
### การทำงานกับไฟล์

#### อ่านไฟล์

**JavaScript (Node.js):**
```javascript
const fs = require('fs');

// อ่านไฟล์แบบ synchronous
try {
    const data = fs.readFileSync('data.txt', 'utf8');
    console.log(data);
} catch (err) {
    console.error('ไม่สามารถอ่านไฟล์ได้:', err);
}

// อ่านไฟล์แบบ asynchronous
fs.readFile('data.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('ไม่สามารถอ่านไฟล์ได้:', err);
        return;
    }
    console.log(data);
});
```
**Python:**
```python
# อ่านไฟล์
try:
    with open('data.txt', 'r', encoding='utf-8') as file:
        content = file.read()
        print(content)
except FileNotFoundError:
    print("ไม่พบไฟล์!")
except IOError:
    print("ไม่สามารถอ่านไฟล์ได้!")
```
**Golang:**
```go
import (
    "io/ioutil"
    "fmt"
)

// อ่านไฟล์
data, err := ioutil.ReadFile("data.txt")
if err != nil {
    fmt.Println("ไม่สามารถอ่านไฟล์ได้:", err)
    return
}

fmt.Println(string(data))
```
#### เขียนไฟล์

**JavaScript (Node.js):**
```javascript
const fs = require('fs');

const data = "สวัสดีโลก!";

// เขียนไฟล์
fs.writeFile('output.txt', data, 'utf8', (err) => {
    if (err) {
        console.error('ไม่สามารถเขียนไฟล์ได้:', err);
        return;
    }
    console.log('เขียนไฟล์สำเร็จ!');
});
```
**Python:**
```python
# เขียนไฟล์
try:
    with open('output.txt', 'w', encoding='utf-8') as file:
        file.write("สวัสดีโลก!")
    print("เขียนไฟล์สำเร็จ!")
except IOError:
    print("ไม่สามารถเขียนไฟล์ได้!")
```
**Golang:**
```go
import "io/ioutil"

data := []byte("สวัสดีโลก!")
err := ioutil.WriteFile("output.txt", data, 0644)
if err != nil {
    fmt.Println("ไม่สามารถเขียนไฟล์ได้:", err)
    return
}
fmt.Println("เขียนไฟล์สำเร็จ!")
```
### การจัดรูปแบบ Output

#### 1. การจัดรูปแบบข้อความ

**JavaScript:**
```javascript
let name = "สมชาย";
let age = 25;
let score = 85.5;

// Template literals
console.log(`ชื่อ: ${name}, อายุ: ${age}, คะแนน: ${score.toFixed(1)}`);

// String concatenation
console.log("ชื่อ: " + name + ", อายุ: " + age);
```
**Python:**
```python
name = "สมชาย"
age = 25
score = 85.5

# f-string (แนะนำ)
print(f"ชื่อ: {name}, อายุ: {age}, คะแนน: {score:.1f}")

# format method
print("ชื่อ: {}, อายุ: {}, คะแนน: {:.1f}".format(name, age, score))

# % formatting
print("ชื่อ: %s, อายุ: %d, คะแนน: %.1f" % (name, age, score))
```
**Golang:**
```go
name := "สมชาย"
age := 25
score := 85.5

// Printf
fmt.Printf("ชื่อ: %s, อายุ: %d, คะแนน: %.1f\n", name, age, score)

// Sprintf (สร้าง string)
result := fmt.Sprintf("ชื่อ: %s, อายุ: %d", name, age)
fmt.Println(result)
```
#### 2. การจัดรูปแบบตาราง

**Python:**
```python
# ใช้ tabulate library
from tabulate import tabulate

data = [
    ["สมชาย", 25, 85.5],
    ["สมหญิง", 23, 92.0],
    ["สมศักดิ์", 27, 78.5]
]

headers = ["ชื่อ", "อายุ", "คะแนน"]

print(tabulate(data, headers=headers, tablefmt="grid"))
```
### Interactive Programs (โปรแกรมโต้ตอบ)

#### ตัวอย่าง: เครื่องคิดเลขง่ายๆ

**JavaScript:**
```javascript
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function calculator() {
    rl.question('ใส่ตัวเลขแรก: ', (num1) => {
        rl.question('ใส่เครื่องหมาย (+, -, *, /): ', (operator) => {
            rl.question('ใส่ตัวเลขที่สอง: ', (num2) => {
                const a = parseFloat(num1);
                const b = parseFloat(num2);
                let result;
                
                switch(operator) {
                    case '+': result = a + b; break;
                    case '-': result = a - b; break;
                    case '*': result = a * b; break;
                    case '/': result = b !== 0 ? a / b : 'ไม่สามารถหารด้วยศูนย์ได้'; break;
                    default: result = 'เครื่องหมายไม่ถูกต้อง';
                }
                
                console.log(`ผลลัพธ์: ${result}`);
                rl.close();
            });
        });
    });
}

calculator();
```
**Python:**
```python
def calculator():
    try:
        num1 = float(input("ใส่ตัวเลขแรก: "))
        operator = input("ใส่เครื่องหมาย (+, -, *, /): ")
        num2 = float(input("ใส่ตัวเลขที่สอง: "))
        
        if operator == '+':
            result = num1 + num2
        elif operator == '-':
            result = num1 - num2
        elif operator == '*':
            result = num1 * num2
        elif operator == '/':
            if num2 != 0:
                result = num1 / num2
            else:
                result = "ไม่สามารถหารด้วยศูนย์ได้"
        else:
            result = "เครื่องหมายไม่ถูกต้อง"
        
        print(f"ผลลัพธ์: {result}")
        
    except ValueError:
        print("กรุณาใส่ตัวเลขที่ถูกต้อง!")

calculator()
```
### Best Practices สำหรับ Input/Output

#### 1. ให้คำแนะนำที่ชัดเจน
```python
# ดี
age = int(input("ใส่อายุของคุณ (ตัวเลข 1-120): "))

# ไม่ดี
age = int(input("อายุ: "))
```
#### 2. ตรวจสอบข้อมูลก่อนใช้งาน
```python
def get_positive_number(prompt):
    while True:
        try:
            number = float(input(prompt))
            if number > 0:
                return number
            else:
                print("กรุณาใส่ตัวเลขที่มากกว่า 0!")
        except ValueError:
            print("กรุณาใส่ตัวเลข!")
```
#### 3. จัดรูปแบบ Output ให้อ่านง่าย
```python
# ดี
print("=" * 40)
print(f"ชื่อ: {name}")
print(f"อายุ: {age} ปี")
print(f"คะแนน: {score:.2f}")
print("=" * 40)

# ไม่ดี
print(name, age, score)
```
#### 4. จัดการ Error อย่างเหมาะสม
```python
try:
    with open('data.txt', 'r') as file:
        data = file.read()
except FileNotFoundError:
    print("ไม่พบไฟล์ data.txt")
    print("กรุณาตรวจสอบชื่อไฟล์และลองใหม่")
except PermissionError:
    print("ไม่มีสิทธิ์อ่านไฟล์")
except Exception as e:
    print(f"เกิดข้อผิดพลาด: {e}")
```
### แบบฝึกหัด Input/Output

#### แบบฝึกหัดที่ 1: โปรแกรมแนะนำตัว
สร้างโปรแกรมที่:
1. รับชื่อ, อายุ, และงานอดิเรกจากผู้ใช้
2. แสดงข้อมูลในรูปแบบที่สวยงาม

#### แบบฝึกหัดที่ 2: เครื่องคิดเลข BMI
สร้างโปรแกรมที่:
1. รับน้ำหนัก (กิโลกรัม) และส่วนสูง (เมตร)
2. คำนวณ BMI = น้ำหนัก / (ส่วนสูง²)
3. แสดงผล BMI และระดับ (ผอม, ปกติ, อ้วน)

#### แบบฝึกหัดที่ 3: ระบบจัดการรายชื่อ
สร้างโปรแกรมที่:
1. เพิ่มชื่อลงในรายการ
2. แสดงรายชื่อทั้งหมด
3. ค้นหาชื่อในรายการ
4. ลบชื่อออกจากรายการ

### สรุป

Input และ Output เป็นหัวใจสำคัญของโปรแกรม:

✅ **Input** คือการรับข้อมูลเข้าสู่โปรแกรม  
✅ **Output** คือการส่งข้อมูลออกจากโปรแกรม  
✅ **IPO Model** คือรูปแบบการทำงานพื้นฐาน  
✅ **Validation** ช่วยให้ข้อมูลถูกต้อง  
✅ **Error Handling** ป้องกันโปรแกรมหยุดทำงาน  

การเรียนรู้ Input/Output จะทำให้คุณ:
- สร้างโปรแกรมที่โต้ตอบกับผู้ใช้ได้
- จัดการข้อมูลได้อย่างมีประสิทธิภาพ
- สร้างประสบการณ์ผู้ใช้ที่ดี
- เตรียมพร้อมสำหรับการเรียนรู้ขั้นสูง

**ขั้นตอนต่อไป**: ไปดูตัวอย่างโค้ดในแต่ละภาษาเพื่อฝึกฝนการใช้งานจริง!

---

💡 **เคล็ดลับ**: Input/Output ที่ดีต้องคำนึงถึงผู้ใช้เป็นหลัก ให้คำแนะนำที่ชัดเจน ตรวจสอบข้อมูล และแสดงผลที่อ่านง่าย