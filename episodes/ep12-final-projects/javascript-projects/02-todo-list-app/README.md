# Todo List App - แอปจัดการงาน

## ภาพรวมโปรเจกต์

สร้างแอปพลิเคชันจัดการงานที่ใช้งานได้จริง พร้อมฟีเจอร์ครบครันและบันทึกข้อมูลใน localStorage

## วัตถุประสงค์การเรียนรู้

- ฝึกการจัดการ DOM และ Event Handling
- เรียนรู้การใช้ localStorage สำหรับเก็บข้อมูล
- ฝึกการสร้าง CRUD operations
- เรียนรู้การจัดการ state ของแอปพลิเคชัน
- ฝึกการทำ responsive design และ UX/UI

## ฟีเจอร์ที่ต้องพัฒนา

### ฟีเจอร์พื้นฐาน (Required)
- [x] เพิ่มงานใหม่
- [x] แสดงรายการงานทั้งหมด
- [x] ทำเครื่องหมายงานเสร็จ/ยังไม่เสร็จ
- [x] ลบงาน
- [x] แก้ไขงาน
- [x] บันทึกข้อมูลใน localStorage

### ฟีเจอร์ขั้นสูง (Optional)
- [x] กรองงานตามสถานะ (ทั้งหมด/ยังไม่เสร็จ/เสร็จแล้ว)
- [x] ค้นหางาน
- [x] จัดเรียงงาน (วันที่/ชื่อ/สถานะ)
- [x] หมวดหมู่งาน (Category)
- [x] กำหนดวันครบกำหนด
- [x] ระดับความสำคัญ (Priority)
- [x] Dark/Light mode
- [x] สถิติงาน
- [x] Export/Import ข้อมูล

## โครงสร้างไฟล์

```
02-todo-list-app/
├── index.html          # หน้าเว็บหลัก
├── css/
│   ├── style.css      # CSS หลัก
│   ├── themes.css     # CSS สำหรับ themes
│   └── responsive.css # CSS สำหรับ responsive
├── js/
│   ├── app.js         # Logic หลักของแอป
│   ├── storage.js     # จัดการ localStorage
│   ├── ui.js          # จัดการ UI และ DOM
│   └── utils.js       # Utility functions
├── assets/
│   ├── icons/         # ไอคอนต่างๆ
│   └── sounds/        # เสียงแจ้งเตือน (optional)
└── README.md          # เอกสารโปรเจกต์
```

## ขั้นตอนการพัฒนา

### Phase 1: HTML Structure (1 วัน)
1. สร้างโครงสร้าง HTML พื้นฐาน
2. สร้างฟอร์มเพิ่มงาน
3. สร้างพื้นที่แสดงรายการงาน
4. เพิ่ม navigation และ filters

### Phase 2: CSS Styling (2 วัน)
1. ออกแบบ layout ของแอป
2. สร้าง card design สำหรับงาน
3. ทำ responsive design
4. เพิ่ม animations และ transitions

### Phase 3: Basic JavaScript (2 วัน)
1. สร้างฟังก์ชันเพิ่มงาน
2. สร้างฟังก์ชันแสดงรายการงาน
3. สร้างฟังก์ชันลบและแก้ไขงาน
4. เพิ่มการทำเครื่องหมายเสร็จ

### Phase 4: Advanced Features (2 วัน)
1. เพิ่มระบบกรองและค้นหา
2. เพิ่มหมวดหมู่และความสำคัญ
3. เพิ่มวันครบกำหนด
4. สร้างระบบสถิติ

### Phase 5: Storage & Polish (1 วัน)
1. เพิ่ม localStorage support
2. ทดสอบและแก้ไข bugs
3. ปรับปรุง UX/UI
4. เขียนเอกสาร

## Technical Requirements

### HTML
- ใช้ semantic HTML5 elements
- มี proper accessibility attributes
- Form validation

### CSS
- ใช้ CSS Grid และ Flexbox
- Responsive design (mobile-first)
- CSS custom properties
- Smooth animations

### JavaScript
- ES6+ syntax
- Modular code structure
- Error handling
- Clean และ readable code

## Data Structure

### Todo Item Model
```javascript
{
  id: 'unique-id',
  title: 'ชื่องาน',
  description: 'รายละเอียดงาน',
  completed: false,
  category: 'งานบ้าน',
  priority: 'สูง', // สูง, กลาง, ต่ำ
  dueDate: '2025-01-25',
  createdAt: '2025-01-21T10:30:00Z',
  updatedAt: '2025-01-21T10:30:00Z'
}
```

### Categories
```javascript
[
  { id: 'work', name: 'งาน', color: '#3b82f6' },
  { id: 'personal', name: 'ส่วนตัว', color: '#10b981' },
  { id: 'shopping', name: 'ช้อปปิ้ง', color: '#f59e0b' },
  { id: 'health', name: 'สุขภาพ', color: '#ef4444' }
]
```

## การทดสอบ

### Manual Testing Checklist
- [ ] เพิ่มงานใหม่ได้
- [ ] แก้ไขงานได้
- [ ] ลบงานได้
- [ ] ทำเครื่องหมายเสร็จได้
- [ ] กรองงานได้
- [ ] ค้นหางานได้
- [ ] บันทึกข้อมูลใน localStorage
- [ ] โหลดข้อมูลเมื่อเปิดแอปใหม่
- [ ] ใช้งานได้บนมือถือ

### Test Cases
```javascript
// ตัวอย่าง test cases
describe('Todo App', () => {
  test('should add new todo', () => {
    const todo = addTodo('ทดสอบงาน');
    expect(todo.title).toBe('ทดสอบงาน');
    expect(todo.completed).toBe(false);
  });
  
  test('should mark todo as completed', () => {
    const todo = addTodo('ทดสอบงาน');
    toggleTodo(todo.id);
    expect(getTodo(todo.id).completed).toBe(true);
  });
});
```

## การ Deploy

### GitHub Pages
1. สร้าง GitHub repository
2. Push โค้ดขึ้น GitHub
3. เปิดใช้งาน GitHub Pages
4. ทดสอบการทำงานบน production

### Netlify (Alternative)
1. สร้างบัญชี Netlify
2. Connect กับ GitHub repository
3. Deploy automatically

## เกณฑ์การประเมิน

| หัวข้อ | คะแนน | รายละเอียด |
|--------|-------|------------|
| **Functionality** | 40% | ฟีเจอร์ทำงานได้ถูกต้องครบถ้วน |
| **Code Quality** | 25% | โค้ดเขียนได้ดี มีการจัดระเบียบ |
| **UI/UX Design** | 20% | ออกแบบสวยงาม ใช้งานง่าย |
| **Data Persistence** | 10% | บันทึกและโหลดข้อมูลได้ |
| **Responsive** | 5% | ใช้งานได้ดีบนทุกอุปกรณ์ |

## ทรัพยากรเพิ่มเติม

### UI Libraries (Optional)
- [Material Design Icons](https://materialdesignicons.com/)
- [Feather Icons](https://feathericons.com/)

### Date Libraries
- [Day.js](https://day.js.org/) - สำหรับจัดการวันที่
- [Date-fns](https://date-fns.org/) - Alternative

### Animation Libraries
- [Animate.css](https://animate.style/)
- [AOS](https://michalsnik.github.io/aos/) - Animate On Scroll

## Tips สำหรับการพัฒนา

1. **เริ่มจากง่ายไปยาก**: ทำฟีเจอร์พื้นฐานให้เสร็จก่อน
2. **ใช้ console.log**: debug โค้ดเมื่อมีปัญหา
3. **ทดสอบบ่อยๆ**: ทดสอบทุกครั้งที่เพิ่มฟีเจอร์ใหม่
4. **ศึกษา UX**: ดูแอป todo ที่มีชื่อเสียงเป็นแรงบันดาลใจ
5. **เก็บข้อมูลบ่อยๆ**: บันทึกลง localStorage ทุกครั้งที่มีการเปลี่ยนแปลง

## Common Issues & Solutions

### ปัญหาที่พบบ่อย
1. **localStorage quota exceeded**: จำกัดจำนวนข้อมูลที่เก็บ
2. **Date handling**: ใช้ library สำหรับจัดการวันที่
3. **Performance**: ใช้ virtual scrolling สำหรับรายการยาว
4. **Cross-browser compatibility**: ทดสอบบนหลายเบราว์เซอร์

### Solutions
```javascript
// ตัวอย่างการจัดการ localStorage
function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    if (error.name === 'QuotaExceededError') {
      alert('พื้นที่เก็บข้อมูลเต็ม กรุณาลบข้อมูลเก่า');
    }
  }
}
```

## Advanced Features (Bonus)

### PWA Support
- Service Worker สำหรับ offline support
- Web App Manifest
- Push notifications

### Sync Features
- Export เป็น JSON/CSV
- Import จากไฟล์
- Sync กับ Google Calendar (API)

### Collaboration
- Share todo lists
- Real-time updates (WebSocket)

---

**เป้าหมาย**: สร้างแอป Todo List ที่ใช้งานได้จริงและพร้อมใส่ใน portfolio!