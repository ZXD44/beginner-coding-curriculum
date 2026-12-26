# 🔧 การแก้ปัญหาเบื้องต้น

## เปิด `start-server.bat` / `start-server.sh` ไม่ได้

- ตรวจสอบว่าติดตั้ง Python (`python --version`) หรือ Node.js (`node --version`) แล้วหรือยัง
- หาก Port 8000 ถูกใช้งานอยู่ ให้เปลี่ยนเป็นพอร์ตอื่น เช่น:
  ```bash
  python -m http.server 8080
  ```
- หรือเปิดไฟล์ `index.html` ในเบราว์เซอร์โดยตรง

## ความคืบหน้าไม่อัปเดต

- ตรวจสอบว่าไม่ได้เปิดเว็บในโหมด Private/Incognito ที่ล้าง `localStorage` เมื่อปิดแท็บ
- ลองรีเฟรชหน้าหลัก (`index.html`) เพื่อโหลดค่าล่าสุดจาก `localStorage`

## รันโค้ด Python / Golang ในเครื่องไม่ผ่าน

- ดูขั้นตอนการติดตั้งเครื่องมือแต่ละระบบปฏิบัติการใน [Episode 2](../episodes/ep02-setup-environment/README.md)
- ตรวจสอบข้อผิดพลาดที่พบบ่อยใน [Common Errors](../resources/common-errors.md)
