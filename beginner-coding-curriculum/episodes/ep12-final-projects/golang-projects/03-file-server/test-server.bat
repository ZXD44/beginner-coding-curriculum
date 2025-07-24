@echo off
echo 🧪 Testing File Server...

REM Check if Go is installed
go version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Go is not installed. Please install Go first.
    pause
    exit /b 1
)

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy .env.example .env
)

REM Download dependencies
echo 📦 Downloading dependencies...
go mod tidy

REM Build the project
echo 🔨 Building project...
go build -o file-server.exe

if %errorlevel% equ 0 (
    echo ✅ Build successful!
    echo.
    echo 🚀 To run the server:
    echo    file-server.exe
    echo.
    echo 🌐 Then open: http://localhost:8080
    echo 👤 Login with: admin / admin123
    echo.
    echo 📁 Files will be stored in: ./uploads/
) else (
    echo ❌ Build failed!
    pause
    exit /b 1
)

pause