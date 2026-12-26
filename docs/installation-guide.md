# 🛠️ คู่มือการติดตั้งและเปิดใช้งาน

## สิ่งที่ต้องมี (เลือกอย่างใดอย่างหนึ่ง)

- **Python 3** (แนะนำ สำหรับเปิด Local Server)
- **Node.js** (สำหรับรันตัวอย่าง JavaScript และใช้ `npx http-server`)
- **Go** (สำหรับรันตัวอย่าง Golang)
- หรือเปิดไฟล์ `index.html` ผ่านเว็บเบราว์เซอร์โดยตรง

## ขั้นตอนการใช้งาน

1. **ดาวน์โหลดโปรเจกต์**
   ```bash
   git clone https://github.com/ZXD44/beginner-coding-curriculum.git
   cd beginner-coding-curriculum
   ```

2. **เปิดเว็บเซิร์ฟเวอร์**
   - **Windows:** ดับเบิลคลิก `start-server.bat`
   - **macOS / Linux:** รัน `chmod +x start-server.sh && ./start-server.sh`
   - **คำสั่งตรง:** `python -m http.server 8000` หรือ `npm run serve`

3. **เข้าใช้งาน**
   เปิดเบราว์เซอร์แล้วไปที่ `http://localhost:8000`

4. **ติดตั้ง Python packages เพิ่มเติม (เฉพาะผู้ที่ทำโปรเจกต์ Python ใน Ep 12)**
   ```bash
   pip install -r requirements.txt
   ```
