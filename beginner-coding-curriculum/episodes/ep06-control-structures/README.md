# Episode 6: Control Structures (โครงสร้างการควบคุม)

## ภาพรวม (Overview)

ในตอนนี้เราจะเรียนรู้เกี่ยวกับ Control Structures หรือโครงสร้างการควบคุม ซึ่งเป็นหัวใจสำคัญของการเขียนโปรแกรม Control Structures ช่วยให้เราสามารถควบคุมการทำงานของโปรแกรมได้ เช่น การตัดสินใจ การทำงานซ้ำ และการกระโดดไปยังส่วนต่างๆ ของโค้ด

## วัตถุประสงค์ (Objectives)

เมื่อจบ Episode นี้แล้ว คุณจะสามารถ:

1. **เข้าใจและใช้งาน if/else statements** - สำหรับการตัดสินใจในโปรแกรม
2. **เข้าใจและใช้งาน loops** - สำหรับการทำงานซ้ำ (for loop, while loop)
3. **เข้าใจ nested structures** - การใช้ control structures ซ้อนกัน
4. **เขียนโค้ดที่มีเงื่อนไขซับซ้อน** - การรวม conditions หลายๆ อัน
5. **ใช้ break และ continue** - สำหรับควบคุม loop อย่างละเอียด

## เนื้อหาในตอนนี้ (Content)

### 1. Conditional Statements (คำสั่งเงื่อนไข)
- if statement
- if-else statement  
- else if / elif statement
- switch/case statement (สำหรับภาษาที่รองรับ)
- Ternary operator

### 2. Loops (การวนซ้ำ)
- for loop
- while loop
- do-while loop (สำหรับภาษาที่รองรับ)
- Nested loops

### 3. Loop Control (การควบคุม Loop)
- break statement
- continue statement
- Loop labels (สำหรับภาษาที่รองรับ)

### 4. Practical Applications (การใช้งานจริง)
- Input validation
- Menu systems
- Data processing
- Pattern printing

## ภาษาที่ครอบคลุม (Languages Covered)

- **JavaScript** - ES6+ syntax และ modern practices
- **Python** - Pythonic way และ best practices
- **Golang** - Go idioms และ efficient patterns

## ระยะเวลาโดยประมาณ (Estimated Time)

- **การอ่านทฤษฎี**: 45 นาที
- **ศึกษาตัวอย่าง**: 60 นาที
- **ทำโจทย์ฝึกหัด**: 90 นาที
- **รวม**: 3 ชั่วโมง 15 นาที

## ความรู้พื้นฐานที่ต้องมี (Prerequisites)

- Episode 4: Variables and Data Types
- Episode 5: Operators and Expressions
- ความเข้าใจเรื่อง boolean values และ comparison operators

## โครงสร้างไฟล์ (File Structure)

```javascript
ep06-control-structures/
├── README.md (ไฟล์นี้)
├── theory/
│   ├── javascript.md
│   ├── python.md
│   └── golang.md
├── examples/
│   ├── javascript/
│   ├── python/
│   └── golang/
└── exercises/
    ├── javascript/
    ├── python/
    └── golang/
```
## การเรียนรู้แบบขั้นตอน (Step-by-Step Learning)

1. **เริ่มต้น**: อ่านทฤษฎีของภาษาที่คุณเลือก
2. **ศึกษาตัวอย่าง**: ดูตัวอย่างโค้ดและทำความเข้าใจ
3. **ฝึกฝน**: ทำโจทย์ฝึกหัดตามลำดับ
4. **ทบทวน**: กลับไปดูทฤษฎีและตัวอย่างอีกครั้ง
5. **ประยุกต์**: ลองสร้างโปรแกรมเล็กๆ ด้วยตัวเอง

## เคล็ดลับการเรียนรู้ (Learning Tips)

- **เริ่มจากง่ายไปยาก**: เริ่มจาก if-else ธรรมดาก่อนไปซับซ้อน
- **ฝึกเขียนมาก**: Control structures ต้องฝึกเขียนจริงถึงจะชำนาญ
- **ใช้ debugger**: ลองใช้ debugger เพื่อดูการทำงานทีละขั้นตอน
- **เขียน comments**: เขียน comment อธิบายเงื่อนไขที่ซับซ้อน
- **ทดสอบหลายกรณี**: ทดสอบโค้ดกับข้อมูลหลายแบบ

## ข้อผิดพลาดที่พบบ่อย (Common Mistakes)

- ลืมใส่ curly braces `{}` ใน if statements
- ใช้ `=` แทน `==` ในการเปรียบเทียบ
- Infinite loops เพราะลืมอัพเดทตัวแปรใน while loop
- Off-by-one errors ใน for loops
- ลืมใส่ break ใน switch statements

## แหล่งข้อมูลเพิ่มเติม (Additional Resources)

- [MDN Web Docs - Control Flow](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling)
- [Python Official Tutorial - Control Flow](https://docs.python.org/3/tutorial/controlflow.html)
- [Go by Example - Control Structures](https://gobyexample.com/)

---

**หมายเหตุ**: Episode นี้เป็นพื้นฐานสำคัญมาก เพราะ Control Structures ใช้ในโปรแกรมเกือบทุกตัว ใช้เวลาเรียนให้เข้าใจดีก่อนไปต่อ Episode ถัดไป