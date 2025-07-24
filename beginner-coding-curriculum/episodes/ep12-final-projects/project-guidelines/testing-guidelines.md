# Testing Guidelines - คู่มือการทดสอบ

## ทำไมต้องทดสอบ?

การทดสอบเป็นส่วนสำคัญของการพัฒนาซอฟต์แวร์ที่ช่วยให้:
- **มั่นใจในคุณภาพ** - รู้ว่าโค้ดทำงานถูกต้อง
- **ป้องกัน Bug** - จับข้อผิดพลาดก่อนผู้ใช้เจอ
- **ง่ายต่อการแก้ไข** - รู้ทันทีเมื่อมีอะไรพัง
- **เพิ่มความมั่นใจในการ Refactor** - แก้ไขโค้ดโดยไม่กลัวทำพัง

## ประเภทของการทดสอบ

### 1. Unit Testing (การทดสอบหน่วยย่อย)

ทดสอบฟังก์ชันหรือ component แต่ละตัวแยกกัน

#### ตัวอย่าง JavaScript (Jest):
```javascript
// math.js
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

module.exports = { add, multiply };

// math.test.js
const { add, multiply } = require('./math');

describe('Math functions', () => {
    test('should add two numbers correctly', () => {
        expect(add(2, 3)).toBe(5);
        expect(add(-1, 1)).toBe(0);
        expect(add(0, 0)).toBe(0);
    });

    test('should multiply two numbers correctly', () => {
        expect(multiply(3, 4)).toBe(12);
        expect(multiply(-2, 3)).toBe(-6);
        expect(multiply(0, 5)).toBe(0);
    });
});
```

#### ตัวอย่าง Python (pytest):
```python
# calculator.py
def add(a, b):
    return a + b

def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

# test_calculator.py
import pytest
from calculator import add, divide

def test_add():
    assert add(2, 3) == 5
    assert add(-1, 1) == 0
    assert add(0, 0) == 0

def test_divide():
    assert divide(10, 2) == 5
    assert divide(9, 3) == 3
    
    # ทดสอบ exception
    with pytest.raises(ValueError):
        divide(10, 0)
```

#### ตัวอย่าง Golang:
```go
// calculator.go
package main

func Add(a, b int) int {
    return a + b
}

func Divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("cannot divide by zero")
    }
    return a / b, nil
}

// calculator_test.go
package main

import (
    "testing"
)

func TestAdd(t *testing.T) {
    result := Add(2, 3)
    expected := 5
    
    if result != expected {
        t.Errorf("Add(2, 3) = %d; want %d", result, expected)
    }
}

func TestDivide(t *testing.T) {
    result, err := Divide(10, 2)
    
    if err != nil {
        t.Errorf("Unexpected error: %v", err)
    }
    
    if result != 5 {
        t.Errorf("Divide(10, 2) = %f; want 5", result)
    }
}

func TestDivideByZero(t *testing.T) {
    _, err := Divide(10, 0)
    
    if err == nil {
        t.Error("Expected error for division by zero")
    }
}
```

### 2. Integration Testing (การทดสอบการทำงานร่วมกัน)

ทดสอบการทำงานร่วมกันของส่วนต่างๆ

#### ตัวอย่าง API Testing:
```javascript
// api.test.js
const request = require('supertest');
const app = require('../app');

describe('Todo API', () => {
    test('should create a new todo', async () => {
        const newTodo = {
            title: 'Test Todo',
            completed: false
        };

        const response = await request(app)
            .post('/api/todos')
            .send(newTodo)
            .expect(201);

        expect(response.body.title).toBe(newTodo.title);
        expect(response.body.completed).toBe(false);
    });

    test('should get all todos', async () => {
        const response = await request(app)
            .get('/api/todos')
            .expect(200);

        expect(Array.isArray(response.body)).toBe(true);
    });
});
```

### 3. End-to-End Testing (การทดสอบแบบครบวงจร)

ทดสอบการทำงานของระบบทั้งหมดจากมุมมองผู้ใช้

#### ตัวอย่าง Playwright:
```javascript
// e2e.test.js
const { test, expect } = require('@playwright/test');

test('Todo App E2E', async ({ page }) => {
    // ไปที่หน้าแอป
    await page.goto('http://localhost:3000');

    // เพิ่ม todo ใหม่
    await page.fill('[data-testid="todo-input"]', 'Buy groceries');
    await page.click('[data-testid="add-button"]');

    // ตรวจสอบว่า todo ถูกเพิ่ม
    await expect(page.locator('[data-testid="todo-item"]')).toContainText('Buy groceries');

    // ทำเครื่องหมายเสร็จ
    await page.click('[data-testid="todo-checkbox"]');
    await expect(page.locator('[data-testid="todo-item"]')).toHaveClass(/completed/);

    // ลบ todo
    await page.click('[data-testid="delete-button"]');
    await expect(page.locator('[data-testid="todo-item"]')).toHaveCount(0);
});
```

## การเขียน Test ที่ดี

### 1. AAA Pattern

```javascript
test('should calculate discount correctly', () => {
    // Arrange (เตรียมข้อมูล)
    const originalPrice = 100;
    const discountPercent = 20;
    const expectedPrice = 80;

    // Act (ทำการทดสอบ)
    const result = calculateDiscount(originalPrice, discountPercent);

    // Assert (ตรวจสอบผลลัพธ์)
    expect(result).toBe(expectedPrice);
});
```

### 2. Test Naming Convention

```javascript
// ❌ ไม่ดี
test('test1', () => { ... });
test('user test', () => { ... });

// ✅ ดี
test('should return user data when valid ID is provided', () => { ... });
test('should throw error when user ID is not found', () => { ... });
test('should update user email when valid email is provided', () => { ... });
```

### 3. Test Data Management

```javascript
// ❌ ไม่ดี - ข้อมูลกระจัดกระจาย
test('should create user', () => {
    const user = createUser('John', 'john@email.com', 25);
    expect(user.name).toBe('John');
});

// ✅ ดี - ใช้ Test Data Builder
const createTestUser = (overrides = {}) => ({
    name: 'John Doe',
    email: 'john@example.com',
    age: 25,
    ...overrides
});

test('should create user with default values', () => {
    const user = createTestUser();
    expect(user.name).toBe('John Doe');
});

test('should create user with custom email', () => {
    const user = createTestUser({ email: 'custom@example.com' });
    expect(user.email).toBe('custom@example.com');
});
```

## Test-Driven Development (TDD)

### Red-Green-Refactor Cycle

```javascript
// 1. Red - เขียน test ที่ fail
test('should format currency correctly', () => {
    expect(formatCurrency(1234.56)).toBe('$1,234.56');
});

// 2. Green - เขียนโค้ดให้ test ผ่าน
function formatCurrency(amount) {
    return '$' + amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// 3. Refactor - ปรับปรุงโค้ดให้ดีขึ้น
function formatCurrency(amount, currency = 'USD') {
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    });
    return formatter.format(amount);
}
```

## การทดสอบ Frontend

### 1. DOM Testing

```javascript
// dom.test.js
/**
 * @jest-environment jsdom
 */

test('should add todo to DOM', () => {
    // Setup DOM
    document.body.innerHTML = `
        <div id="app">
            <input id="todo-input" type="text">
            <button id="add-btn">Add</button>
            <ul id="todo-list"></ul>
        </div>
    `;

    // Import และรันโค้ด
    require('../src/todo.js');

    // Simulate user interaction
    const input = document.getElementById('todo-input');
    const button = document.getElementById('add-btn');
    
    input.value = 'Test Todo';
    button.click();

    // Assert
    const todoList = document.getElementById('todo-list');
    expect(todoList.children.length).toBe(1);
    expect(todoList.textContent).toContain('Test Todo');
});
```

### 2. Component Testing (React)

```javascript
// TodoItem.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from './TodoItem';

test('should render todo item', () => {
    const todo = { id: 1, text: 'Test Todo', completed: false };
    render(<TodoItem todo={todo} />);
    
    expect(screen.getByText('Test Todo')).toBeInTheDocument();
});

test('should call onToggle when checkbox is clicked', () => {
    const todo = { id: 1, text: 'Test Todo', completed: false };
    const onToggle = jest.fn();
    
    render(<TodoItem todo={todo} onToggle={onToggle} />);
    
    fireEvent.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith(1);
});
```

## การทดสอบ Backend

### 1. Database Testing

```python
# test_database.py
import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models import User, Base

@pytest.fixture
def db_session():
    # สร้าง in-memory database สำหรับทดสอบ
    engine = create_engine('sqlite:///:memory:')
    Base.metadata.create_all(engine)
    Session = sessionmaker(bind=engine)
    session = Session()
    
    yield session
    
    session.close()

def test_create_user(db_session):
    user = User(name='John', email='john@example.com')
    db_session.add(user)
    db_session.commit()
    
    saved_user = db_session.query(User).filter_by(email='john@example.com').first()
    assert saved_user is not None
    assert saved_user.name == 'John'
```

### 2. API Testing

```python
# test_api.py
import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_create_todo():
    response = client.post(
        "/todos/",
        json={"title": "Test Todo", "completed": False}
    )
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Test Todo"
    assert data["completed"] is False

def test_get_todos():
    response = client.get("/todos/")
    assert response.status_code == 200
    assert isinstance(response.json(), list)
```

## Mock และ Stub

### 1. Mocking External Dependencies

```javascript
// userService.test.js
const userService = require('./userService');
const httpClient = require('./httpClient');

// Mock external HTTP client
jest.mock('./httpClient');

test('should fetch user data', async () => {
    // Setup mock
    const mockUserData = { id: 1, name: 'John' };
    httpClient.get.mockResolvedValue({ data: mockUserData });

    // Test
    const result = await userService.getUser(1);

    // Assert
    expect(httpClient.get).toHaveBeenCalledWith('/users/1');
    expect(result).toEqual(mockUserData);
});
```

### 2. Mocking Time

```javascript
// dateService.test.js
test('should return current date', () => {
    // Mock Date
    const mockDate = new Date('2023-01-01');
    jest.spyOn(global, 'Date').mockImplementation(() => mockDate);

    const result = getCurrentDate();
    
    expect(result).toBe('2023-01-01');
    
    // Restore original Date
    global.Date.mockRestore();
});
```

## Performance Testing

### 1. Load Testing

```javascript
// load-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
    stages: [
        { duration: '30s', target: 10 },
        { duration: '1m', target: 50 },
        { duration: '30s', target: 0 },
    ],
};

export default function() {
    let response = http.get('http://localhost:3000/api/todos');
    
    check(response, {
        'status is 200': (r) => r.status === 200,
        'response time < 500ms': (r) => r.timings.duration < 500,
    });
    
    sleep(1);
}
```

## Test Coverage

### 1. การวัด Coverage

```bash
# JavaScript (Jest)
npm test -- --coverage

# Python (pytest)
pytest --cov=src tests/

# Golang
go test -cover ./...
```

### 2. Coverage Goals

```markdown
## Coverage Targets
- **Unit Tests**: 80-90%
- **Integration Tests**: 60-70%
- **Critical Functions**: 100%
- **Overall Project**: 70-80%
```

## Testing Best Practices

### 1. Test Organization

```
tests/
├── unit/
│   ├── services/
│   ├── utils/
│   └── models/
├── integration/
│   ├── api/
│   └── database/
├── e2e/
│   ├── user-flows/
│   └── critical-paths/
└── fixtures/
    ├── data/
    └── mocks/
```

### 2. Test Maintenance

```markdown
## Test Maintenance Checklist
- [ ] ลบ tests ที่ไม่ใช้แล้ว
- [ ] อัพเดท tests เมื่อ requirements เปลี่ยน
- [ ] Refactor tests ที่ซ้ำซ้อน
- [ ] ตรวจสอบ test performance
- [ ] อัพเดท test data และ fixtures
```

### 3. Common Testing Mistakes

```markdown
## สิ่งที่ควรหลีกเลี่ยง
❌ ทดสอบ implementation details แทน behavior
❌ เขียน tests ที่ depend กัน
❌ ใช้ production data ในการทดสอบ
❌ ไม่ทดสอบ edge cases
❌ เขียน tests ที่ช้าเกินไป

## สิ่งที่ควรทำ
✅ ทดสอบ user behavior
✅ เขียน tests ที่ independent
✅ ใช้ test data ที่เหมาะสม
✅ ทดสอบ happy path และ error cases
✅ เขียน tests ที่รันเร็ว
```

## Testing Tools Setup

### JavaScript Testing Stack

```json
// package.json
{
  "devDependencies": {
    "jest": "^29.0.0",
    "@testing-library/jest-dom": "^5.16.0",
    "@testing-library/react": "^13.0.0",
    "@playwright/test": "^1.28.0",
    "supertest": "^6.3.0"
  },
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:e2e": "playwright test"
  }
}
```

### Python Testing Stack

```txt
# requirements-dev.txt
pytest==7.2.0
pytest-cov==4.0.0
pytest-mock==3.10.0
requests-mock==1.10.0
factory-boy==3.2.1
```

### Golang Testing

```bash
# Built-in testing
go test ./...

# Additional tools
go install github.com/onsi/ginkgo/v2/ginkgo@latest
go install github.com/onsi/gomega/...@latest
```

## สรุป

การทดสอบที่ดีจะช่วยให้:
- **มั่นใจในคุณภาพโค้ด** และลดข้อผิดพลาด
- **ง่ายต่อการ Refactor** และปรับปรุงโค้ด
- **เพิ่มความเร็วในการพัฒนา** ในระยะยาว
- **เตรียมพร้อมสำหรับการทำงานจริง**

**จำไว้**: เริ่มจากการทดสอบง่ายๆ แล้วค่อยเพิ่มความซับซ้อน การทดสอบที่ดีคือการทดสอบที่ทำให้คุณมั่นใจในโค้ดของตัวเอง!

**ขั้นตอนถัดไป**: เลือก testing framework ที่เหมาะกับโปรเจกต์ของคุณ และเริ่มเขียน test แรกเลย! 🧪