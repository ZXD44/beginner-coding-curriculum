# REST API Server - เซิร์ฟเวอร์ API ด้วย Gin Framework

## 📖 ภาพรวมโปรเจกต์

สร้าง REST API server ที่สมบูรณ์ด้วย Gin framework สำหรับจัดการข้อมูล "Task Management System" ที่มีฟีเจอร์ CRUD operations, middleware, authentication และ database integration

## 🎯 ฟีเจอร์หลัก

- **CRUD Operations**: สร้าง, อ่าน, อัพเดท, ลบ tasks
- **User Authentication**: JWT token authentication
- **Middleware**: Logging, CORS, Rate limiting
- **Database**: SQLite สำหรับเก็บข้อมูล
- **Validation**: Input validation และ error handling
- **Documentation**: API documentation พร้อม examples

## 🚀 API Endpoints

### Authentication
```
POST   /api/auth/register    # สมัครสมาชิก
POST   /api/auth/login       # เข้าสู่ระบบ
POST   /api/auth/refresh     # Refresh token
```

### Tasks Management
```
GET    /api/tasks           # ดูรายการ tasks ทั้งหมด
GET    /api/tasks/:id       # ดู task ตาม ID
POST   /api/tasks           # สร้าง task ใหม่
PUT    /api/tasks/:id       # อัพเดท task
DELETE /api/tasks/:id       # ลบ task
```

### User Profile
```
GET    /api/profile         # ดูข้อมูลโปรไฟล์
PUT    /api/profile         # อัพเดทโปรไฟล์
```

### Health Check
```
GET    /health              # ตรวจสอบสถานะเซิร์ฟเวอร์
GET    /api/stats           # สถิติการใช้งาน
```

## 📁 โครงสร้างโปรเจกต์

```
02-rest-api/
├── main.go                 # Entry point
├── config/                 # Configuration
│   └── config.go
├── controllers/            # HTTP handlers
│   ├── auth.go
│   ├── tasks.go
│   └── users.go
├── middleware/             # Middleware functions
│   ├── auth.go
│   ├── cors.go
│   ├── logger.go
│   └── ratelimit.go
├── models/                 # Data models
│   ├── user.go
│   ├── task.go
│   └── response.go
├── database/               # Database operations
│   ├── connection.go
│   ├── migrations.go
│   └── seeds.go
├── routes/                 # Route definitions
│   └── routes.go
├── utils/                  # Utility functions
│   ├── jwt.go
│   ├── password.go
│   └── validator.go
├── docs/                   # API documentation
│   └── api.md
├── go.mod                  # Go module
├── go.sum                  # Dependencies
├── .env.example            # Environment variables example
└── README.md               # Documentation
```

## 🛠️ การติดตั้งและรัน

### 1. สร้างโปรเจกต์
```bash
# สร้าง directory
mkdir task-api
cd task-api

# Initialize Go module
go mod init task-api
```

### 2. ติดตั้ง Dependencies
```bash
# Gin framework
go get github.com/gin-gonic/gin

# Database
go get github.com/gorm-io/gorm
go get github.com/gorm-io/driver/sqlite

# JWT
go get github.com/golang-jwt/jwt/v5

# Validation
go get github.com/go-playground/validator/v10

# Environment variables
go get github.com/joho/godotenv

# Password hashing
go get golang.org/x/crypto/bcrypt

# Rate limiting
go get github.com/gin-contrib/cors
go get golang.org/x/time/rate

# Update dependencies
go mod tidy
```

### 3. สร้างไฟล์ Environment
```bash
# สร้าง .env file
cp .env.example .env

# แก้ไขค่าต่างๆ ใน .env
```

### 4. รันเซิร์ฟเวอร์
```bash
# Development mode
go run main.go

# Build และ run
go build -o task-api
./task-api
```

## 💻 ตัวอย่างการใช้งาน API

### 1. สมัครสมาชิก
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "securepassword123"
  }'
```

### 2. เข้าสู่ระบบ
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepassword123"
  }'
```

### 3. สร้าง Task ใหม่
```bash
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "เรียน Golang",
    "description": "ทำโปรเจกต์ REST API",
    "priority": "high",
    "due_date": "2024-12-31T23:59:59Z"
  }'
```

### 4. ดูรายการ Tasks
```bash
curl -X GET http://localhost:8080/api/tasks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 📚 แนวคิดที่จะได้เรียนรู้

### 1. HTTP และ REST API
- RESTful API design principles
- HTTP methods และ status codes
- JSON request/response handling

### 2. Gin Framework
- Router และ middleware
- Request binding และ validation
- Error handling และ recovery

### 3. Database Operations
- GORM ORM สำหรับ database operations
- Database migrations และ seeding
- Relationships และ associations

### 4. Authentication & Security
- JWT token authentication
- Password hashing ด้วย bcrypt
- CORS และ security headers

### 5. Middleware Patterns
- Authentication middleware
- Logging middleware
- Rate limiting middleware

## 🧪 การทดสอบ

### Manual Testing ด้วย curl
```bash
# Health check
curl http://localhost:8080/health

# Register user
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"password123"}'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'
```

### Testing ด้วย Postman
1. Import API collection
2. Set environment variables
3. Test all endpoints
4. Verify responses

### Unit Testing
```bash
# รัน tests
go test ./...

# รัน tests พร้อม coverage
go test -cover ./...

# รัน specific test
go test ./controllers -v
```

## 🔧 Configuration

### Environment Variables (.env)
```env
# Server
PORT=8080
GIN_MODE=debug

# Database
DB_PATH=./database.db

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE_HOURS=24

# Rate Limiting
RATE_LIMIT_REQUESTS=100
RATE_LIMIT_WINDOW=3600
```

## 🚀 การ Deploy

### 1. Build สำหรับ Production
```bash
# Build binary
CGO_ENABLED=1 go build -o task-api

# Build สำหรับ different OS
GOOS=linux GOARCH=amd64 go build -o task-api-linux
```

### 2. Docker Deployment
```dockerfile
FROM golang:1.19-alpine AS builder
WORKDIR /app
COPY . .
RUN go build -o task-api

FROM alpine:latest
RUN apk --no-cache add ca-certificates
WORKDIR /root/
COPY --from=builder /app/task-api .
EXPOSE 8080
CMD ["./task-api"]
```

### 3. Cloud Deployment
- **Heroku**: ใช้ Procfile
- **AWS**: Deploy บน EC2 หรือ Lambda
- **Google Cloud**: Deploy บน Cloud Run

## 💡 ฟีเจอร์เพิ่มเติม (Advanced)

- **Pagination**: แบ่งหน้าสำหรับรายการ tasks
- **Filtering**: กรองข้อมูลตามเงื่อนไข
- **Sorting**: เรียงลำดับข้อมูล
- **File Upload**: อัพโหลดไฟล์แนบ
- **Email Notifications**: ส่งอีเมลแจ้งเตือน
- **WebSocket**: Real-time updates
- **Caching**: Redis สำหรับ caching
- **Monitoring**: Metrics และ logging

## 🌟 การพัฒนาต่อ

หลังจากเสร็จสิ้นโปรเจกต์นี้ คุณสามารถ:

- เพิ่ม GraphQL API
- สร้าง microservices architecture
- เพิ่ม message queue (RabbitMQ, Kafka)
- ใช้ PostgreSQL หรือ MongoDB
- เพิ่ม monitoring ด้วย Prometheus
- สร้าง admin dashboard
- เพิ่ม mobile app integration

---

**เริ่มต้นได้เลย!** ลองสร้าง REST API แรกของคุณและเรียนรู้ backend development ด้วย Go