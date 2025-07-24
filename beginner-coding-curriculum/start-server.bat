@echo off
chcp 65001 >nul

echo ===================================================
echo    หลักสูตรการเรียนเขียนโค้ดพื้นฐานสำหรับมือใหม่
echo    จัดทำโดย ZirconX
echo ===================================================
echo.
echo กำลังเริ่มต้นเซิร์ฟเวอร์...
echo.

REM ตรวจสอบว่ามี Python หรือไม่
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo พบ Python แล้ว กำลังเริ่มเซิร์ฟเวอร์...
    echo.
    echo เปิดเบราว์เซอร์ของคุณและไปที่ http://localhost:8000
    echo.
    echo กด Ctrl+C เพื่อปิดเซิร์ฟเวอร์
    echo ===================================================
    python -m http.server 8000
) else (
    echo ไม่พบ Python กำลังตรวจสอบทางเลือกอื่น...
    
    REM ตรวจสอบว่ามี Node.js หรือไม่
    node --version >nul 2>&1
    if %errorlevel% equ 0 (
        echo พบ Node.js แล้ว กำลังเริ่มเซิร์ฟเวอร์...
        echo.
        echo เปิดเบราว์เซอร์ของคุณและไปที่ http://localhost:8000
        echo.
        echo กด Ctrl+C เพื่อปิดเซิร์ฟเวอร์
        echo ===================================================
        npx http-server -p 8000
    ) else (
        echo ไม่พบทั้ง Python และ Node.js
        echo.
        echo โปรดติดตั้ง Python หรือ Node.js เพื่อเริ่มเซิร์ฟเวอร์
        echo หรือเปิดไฟล์ index.html โดยตรงในเบราว์เซอร์ของคุณ
        echo.
        echo กด Enter เพื่อปิด...
        pause >nul
    )
)
