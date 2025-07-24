# โปรเจกต์ API Server ด้วย Flask

## ภาพรวมโปรเจกต์

โปรเจกต์นี้เป็นการสร้าง REST API Server ด้วย Flask ที่สามารถใช้งานได้จริง เหมาะสำหรับการเรียนรู้การพัฒนา backend และการสร้าง API ที่สามารถเชื่อมต่อกับ frontend หรือแอปพลิเคชันอื่นๆ ได้

## วัตถุประสงค์

- เรียนรู้การสร้าง REST API ด้วย Flask
- เข้าใจการจัดการ HTTP methods (GET, POST, PUT, DELETE)
- ฝึกการทำงานกับ JSON data
- เรียนรู้การจัดการ database ง่ายๆ ด้วย SQLite
- เข้าใจ API authentication พื้นฐาน
- ฝึกการ test API endpoints

## ฟีเจอร์หลัก

### 1. User Management API
- สร้าง, อ่าน, อัพเดท, ลบข้อมูลผู้ใช้
- Authentication ด้วย JWT tokens
- Password hashing เพื่อความปลอดภัย

### 2. Task Management API
- CRUD operations สำหรับ tasks
- กำหนด priority และ status
- Filter tasks ตาม status หรือ user

### 3. File Upload API
- อัพโหลดไฟล์ผ่าน API
- จัดการ file types และ size limits
- Download files ผ่าน API

### 4. Data Analytics API
- สถิติการใช้งาน API
- Report generation
- Export data เป็น CSV/JSON

## โครงสร้างโปรเจกต์

```
04-api-server/
├── app.py              # Main Flask application
├── config.py           # Configuration settings
├── models.py           # Database models
├── auth.py             # Authentication functions
├── routes/
│   ├── __init__.py
│   ├── users.py        # User-related endpoints
│   ├── tasks.py        # Task-related endpoints
│   ├── files.py        # File upload/download endpoints
│   └── analytics.py    # Analytics endpoints
├── utils/
│   ├── __init__.py
│   ├── database.py     # Database utilities
│   ├── validators.py   # Input validation
│   └── helpers.py      # Helper functions
├── tests/
│   ├── test_users.py
│   ├── test_tasks.py
│   ├── test_files.py
│   └── test_analytics.py
├── uploads/            # Directory for uploaded files
├── requirements.txt    # Python dependencies
└── README.md          # This file
```

## การติดตั้งและใช้งาน

### 1. ติดตั้ง Dependencies

```bash
pip install -r requirements.txt
```

### 2. ตั้งค่า Environment Variables

```bash
export FLASK_APP=app.py
export FLASK_ENV=development
export SECRET_KEY=your-secret-key-here
```

### 3. สร้าง Database

```bash
python -c "from app import create_tables; create_tables()"
```

### 4. รัน Server

```bash
python app.py
```

Server จะรันที่ `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - สมัครสมาชิก
- `POST /api/auth/login` - เข้าสู่ระบบ
- `POST /api/auth/logout` - ออกจากระบบ

### Users
- `GET /api/users` - ดูรายการผู้ใช้ทั้งหมด
- `GET /api/users/<id>` - ดูข้อมูลผู้ใช้
- `PUT /api/users/<id>` - อัพเดทข้อมูลผู้ใช้
- `DELETE /api/users/<id>` - ลบผู้ใช้

### Tasks
- `GET /api/tasks` - ดูรายการ tasks
- `POST /api/tasks` - สร้าง task ใหม่
- `GET /api/tasks/<id>` - ดูรายละเอียด task
- `PUT /api/tasks/<id>` - อัพเดท task
- `DELETE /api/tasks/<id>` - ลบ task

### Files
- `POST /api/files/upload` - อัพโหลดไฟล์
- `GET /api/files/<filename>` - ดาวน์โหลดไฟล์
- `GET /api/files` - ดูรายการไฟล์
- `DELETE /api/files/<filename>` - ลบไฟล์

### Analytics
- `GET /api/analytics/stats` - สถิติการใช้งาน
- `GET /api/analytics/report` - สร้าง report
- `GET /api/analytics/export` - Export ข้อมูล

## ตัวอย่างการใช้งาน

### 1. สมัครสมาชิก

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "john", "email": "john@example.com", "password": "password123"}'
```

### 2. เข้าสู่ระบบ

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "john", "password": "password123"}'
```

### 3. สร้าง Task

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"title": "Complete project", "description": "Finish the API server", "priority": "high"}'
```

### 4. อัพโหลดไฟล์

```bash
curl -X POST http://localhost:5000/api/files/upload \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "file=@example.txt"
```

## การทดสอบ

รันการทดสอบด้วยคำสั่ง:

```bash
python -m pytest tests/ -v
```

## ความปลอดภัย

- Password hashing ด้วย bcrypt
- JWT tokens สำหรับ authentication
- Input validation และ sanitization
- File upload security checks
- Rate limiting สำหรับ API endpoints

## การพัฒนาต่อ

- เพิ่ม database ที่ซับซ้อนกว่า (PostgreSQL, MySQL)
- เพิ่ม caching ด้วย Redis
- เพิ่ม API documentation ด้วย Swagger
- เพิ่ม logging และ monitoring
- Deploy บน cloud platforms

## เทคโนโลยีที่ใช้

- **Flask**: Web framework สำหรับ Python
- **SQLite**: Database สำหรับเก็บข้อมูล
- **JWT**: JSON Web Tokens สำหรับ authentication
- **bcrypt**: Password hashing
- **pytest**: Testing framework
- **Werkzeug**: File upload handling

## การเรียนรู้เพิ่มเติม

หลังจากทำโปรเจกต์นี้เสร็จ คุณจะสามารถ:
- สร้าง REST API ได้อย่างมั่นใจ
- เข้าใจการทำงานของ HTTP protocols
- จัดการ authentication และ authorization
- ทำงานกับ database ผ่าน Python
- เขียน tests สำหรับ API endpoints
- Deploy API server บน production

โปรเจกต์นี้เป็นพื้นฐานที่ดีสำหรับการพัฒนา backend applications และสามารถนำไปต่อยอดเป็น microservices หรือ complex web applications ได้