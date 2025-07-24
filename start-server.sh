#!/bin/bash

echo "==================================================="
echo "   หลักสูตรการเรียนเขียนโค้ดพื้นฐานสำหรับมือใหม่"
echo "   จัดทำโดย ZirconX"
echo "==================================================="
echo ""
echo "กำลังเริ่มต้นเซิร์ฟเวอร์..."
echo ""

# ตรวจสอบว่ามี Python หรือไม่
if command -v python3 &> /dev/null; then
    echo "พบ Python แล้ว กำลังเริ่มเซิร์ฟเวอร์..."
    echo ""
    echo "เปิดเบราว์เซอร์ของคุณและไปที่ http://localhost:8000"
    echo ""
    echo "กด Ctrl+C เพื่อปิดเซิร์ฟเวอร์"
    echo "==================================================="
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "พบ Python แล้ว กำลังเริ่มเซิร์ฟเวอร์..."
    echo ""
    echo "เปิดเบราว์เซอร์ของคุณและไปที่ http://localhost:8000"
    echo ""
    echo "กด Ctrl+C เพื่อปิดเซิร์ฟเวอร์"
    echo "==================================================="
    python -m http.server 8000
else
    # ตรวจสอบว่ามี Node.js หรือไม่
    if command -v node &> /dev/null; then
        echo "พบ Node.js แล้ว กำลังเริ่มเซิร์ฟเวอร์..."
        echo ""
        echo "เปิดเบราว์เซอร์ของคุณและไปที่ http://localhost:8000"
        echo ""
        echo "กด Ctrl+C เพื่อปิดเซิร์ฟเวอร์"
        echo "==================================================="
        npx http-server -p 8000
    else
        echo "ไม่พบทั้ง Python และ Node.js"
        echo ""
        echo "โปรดติดตั้ง Python หรือ Node.js เพื่อเริ่มเซิร์ฟเวอร์"
        echo "หรือเปิดไฟล์ index.html โดยตรงในเบราว์เซอร์ของคุณ"
        echo ""
        read -p "กด Enter เพื่อปิด..."
    fi
fi