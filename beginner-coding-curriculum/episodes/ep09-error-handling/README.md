# Episode 9: Error Handling and Debugging

## ภาพรวม

ในการเขียนโปรแกรม ข้อผิดพลาด (Errors) เป็นสิ่งที่หลีกเลี่ยงไม่ได้ Episode นี้จะสอนวิธีการจัดการข้อผิดพลาดอย่างเหมาะสม และเทคนิคการ debug โค้ดให้มีประสิทธิภาพ

## วัตถุประสงค์

เมื่อจบ Episode นี้แล้ว ผู้เรียนจะสามารถ:

1. เข้าใจประเภทของข้อผิดพลาดต่างๆ ในการเขียนโปรแกรม
2. ใช้ try/catch statements ในการจัดการข้อผิดพลาด
3. เขียนโค้ดที่มีการจัดการข้อผิดพลาดที่เหมาะสม
4. ใช้เทคนิคการ debug โค้ดอย่างมีประสิทธิภาพ
5. ระบุและแก้ไขข้อผิดพลาดที่พบบ่อย
6. เขียนโค้ดที่ robust และ maintainable

## เนื้อหาในตอนนี้

### ทฤษฎี
- [JavaScript Error Handling](theory/javascript.md)
- [Python Error Handling](theory/python.md)
- [Golang Error Handling](theory/golang.md)

### ตัวอย่างโค้ด
- [JavaScript Examples](examples/javascript/)
- [Python Examples](examples/python/)
- [Golang Examples](examples/golang/)

### โจทย์ฝึกหัด
- [JavaScript Exercises](exercises/javascript/)
- [Python Exercises](exercises/python/)
- [Golang Exercises](exercises/golang/)

## ประเภทของข้อผิดพลาด

### 1. Syntax Errors
ข้อผิดพลาดในการเขียน syntax ของภาษา

### 2. Runtime Errors
ข้อผิดพลาดที่เกิดขึ้นขณะรันโปรแกรม

### 3. Logic Errors
ข้อผิดพลาดในตรรกะของโปรแกรม

## เทคนิคการ Debug

### 1. Console Logging
การใช้ console.log, print, fmt.Println เพื่อตรวจสอบค่าตัวแปร

### 2. Debugger Tools
การใช้เครื่องมือ debugger ใน IDE

### 3. Error Messages
การอ่านและเข้าใจข้อความ error

### 4. Step-by-Step Testing
การทดสอบโค้ดทีละส่วน

## แนวทางการเรียน

1. อ่านทฤษฎีของภาษาที่สนใจ
2. ศึกษาตัวอย่างโค้ดและทำความเข้าใจ
3. ฝึกทำโจทย์ฝึกหัด
4. ลองสร้างข้อผิดพลาดและแก้ไข
5. ฝึกใช้เครื่องมือ debug

## เวลาที่แนะนำ

- ทฤษฎี: 1.5 ชั่วโมง
- ตัวอย่างโค้ด: 1 ชั่วโมง
- โจทย์ฝึกหัด: 2 ชั่วโมง
- รวม: 4.5 ชั่วโมง

## Prerequisites

ควรเรียน Episodes ต่อไปนี้ก่อน:
- Episode 1-8 (พื้นฐานทั้งหมด)

## Next Episode

หลังจากจบ Episode นี้แล้ว ให้ไปที่:
- [Episode 10: File Operations and I/O](../ep10-file-operations/)