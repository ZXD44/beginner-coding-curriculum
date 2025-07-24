# Task Management API Documentation

## Base URL
```
http://localhost:8080
```

## Authentication
This API uses JWT (JSON Web Token) for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Health Check

#### GET /health
Check server health status.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-21T10:30:00Z",
  "version": "1.0.0",
  "database": "connected"
}
```

---

### Authentication

#### POST /api/auth/register
Register a new user.

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "username": "john_doe",
      "email": "john@example.com",
      "created_at": "2024-01-21T10:30:00Z"
    },
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 86400
  }
}
```

#### POST /api/auth/login
Login with existing credentials.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "username": "john_doe",
      "email": "john@example.com",
      "created_at": "2024-01-21T10:30:00Z"
    },
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 86400
  }
}
```

#### POST /api/auth/refresh
Refresh JWT token (requires authentication).

**Response:**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 86400
  }
}
```

---

### User Profile

#### GET /api/profile
Get current user profile (requires authentication).

**Response:**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "created_at": "2024-01-21T10:30:00Z"
  }
}
```

#### PUT /api/profile
Update current user profile (requires authentication).

**Request Body:**
```json
{
  "username": "new_username",
  "email": "newemail@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": 1,
    "username": "new_username",
    "email": "newemail@example.com",
    "created_at": "2024-01-21T10:30:00Z"
  }
}
```

#### GET /api/stats
Get user statistics (requires authentication).

**Response:**
```json
{
  "success": true,
  "message": "Statistics retrieved successfully",
  "data": {
    "total_tasks": 15,
    "tasks_by_status": {
      "pending": 5,
      "in_progress": 3,
      "completed": 6,
      "cancelled": 1
    },
    "tasks_by_priority": {
      "low": 4,
      "medium": 8,
      "high": 3
    },
    "overdue_tasks": 2
  }
}
```

---

### Tasks

#### GET /api/tasks
Get all tasks for the authenticated user.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10, max: 100)
- `status` (optional): Filter by status (pending, in_progress, completed, cancelled)
- `priority` (optional): Filter by priority (low, medium, high)

**Example:** `/api/tasks?page=1&limit=5&status=pending&priority=high`

**Response:**
```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "เรียน Golang",
      "description": "ทำโปรเจกต์ REST API",
      "priority": "high",
      "status": "pending",
      "due_date": "2024-01-28T23:59:59Z",
      "user_id": 1,
      "created_at": "2024-01-21T10:30:00Z",
      "updated_at": "2024-01-21T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 15,
    "total_pages": 2
  }
}
```

#### GET /api/tasks/:id
Get a specific task by ID.

**Response:**
```json
{
  "success": true,
  "message": "Task retrieved successfully",
  "data": {
    "id": 1,
    "title": "เรียน Golang",
    "description": "ทำโปรเจกต์ REST API",
    "priority": "high",
    "status": "pending",
    "due_date": "2024-01-28T23:59:59Z",
    "user_id": 1,
    "user": {
      "id": 1,
      "username": "john_doe",
      "email": "john@example.com",
      "created_at": "2024-01-21T10:30:00Z"
    },
    "created_at": "2024-01-21T10:30:00Z",
    "updated_at": "2024-01-21T10:30:00Z"
  }
}
```

#### POST /api/tasks
Create a new task.

**Request Body:**
```json
{
  "title": "เรียน Golang",
  "description": "ทำโปรเจกต์ REST API ด้วย Gin framework",
  "priority": "high",
  "due_date": "2024-01-28T23:59:59Z"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": 1,
    "title": "เรียน Golang",
    "description": "ทำโปรเจกต์ REST API ด้วย Gin framework",
    "priority": "high",
    "status": "pending",
    "due_date": "2024-01-28T23:59:59Z",
    "user_id": 1,
    "created_at": "2024-01-21T10:30:00Z",
    "updated_at": "2024-01-21T10:30:00Z"
  }
}
```

#### PUT /api/tasks/:id
Update an existing task.

**Request Body (all fields optional):**
```json
{
  "title": "เรียน Golang - Updated",
  "description": "ทำโปรเจกต์ REST API ด้วย Gin framework - Updated",
  "priority": "medium",
  "status": "in_progress",
  "due_date": "2024-01-30T23:59:59Z"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "id": 1,
    "title": "เรียน Golang - Updated",
    "description": "ทำโปรเจกต์ REST API ด้วย Gin framework - Updated",
    "priority": "medium",
    "status": "in_progress",
    "due_date": "2024-01-30T23:59:59Z",
    "user_id": 1,
    "created_at": "2024-01-21T10:30:00Z",
    "updated_at": "2024-01-21T11:00:00Z"
  }
}
```

#### DELETE /api/tasks/:id
Delete a task.

**Response:**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message description"
}
```

### Common HTTP Status Codes

- `200 OK`: Request successful
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Authentication required or invalid
- `403 Forbidden`: Access denied
- `404 Not Found`: Resource not found
- `409 Conflict`: Resource already exists
- `422 Unprocessable Entity`: Validation errors
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error

---

## Rate Limiting

The API implements rate limiting:
- **Default**: 100 requests per hour per IP address
- **Headers**: Rate limit information is included in response headers
- **Exceeded**: Returns 429 status code when limit is exceeded

---

## Data Validation

### User Registration/Login
- **Username**: 3-50 characters, required
- **Email**: Valid email format, required
- **Password**: Minimum 6 characters, required

### Task Creation/Update
- **Title**: 1-200 characters, required
- **Description**: Maximum 1000 characters, optional
- **Priority**: Must be one of: low, medium, high
- **Status**: Must be one of: pending, in_progress, completed, cancelled
- **Due Date**: Valid ISO 8601 datetime format

---

## Testing Examples

### Using curl

```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"password123"}'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'

# Create Task (replace TOKEN with actual JWT)
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"Test Task","description":"Test Description","priority":"high"}'

# Get Tasks
curl -X GET http://localhost:8080/api/tasks \
  -H "Authorization: Bearer TOKEN"
```