# Web Calculator - เครื่องคิดเลขบนเว็บ

## ภาพรวมโปรเจกต์

สร้างเครื่องคิดเลขที่ใช้งานได้จริงบนเว็บเบราว์เซอร์ พร้อมฟีเจอร์ครบครันและการออกแบบที่สวยงาม

## วัตถุประสงค์การเรียนรู้

- ฝึกการจัดการ DOM และ Event Handling
- เรียนรู้การสร้าง UI ที่ใช้งานง่าย
- ฝึกการเขียน JavaScript logic ที่ซับซ้อน
- เรียนรู้การจัดการ state และ data flow
- ฝึกการทำ responsive design

## ฟีเจอร์ที่ต้องพัฒนา

### ฟีเจอร์พื้นฐาน (Required)
- [x] การคำนวณพื้นฐาน: +, -, ×, ÷
- [x] ปุ่มตัวเลข 0-9
- [x] ปุ่ม Clear (C) และ Clear Entry (CE)
- [x] ปุ่ม Equals (=)
- [x] แสดงผลการคำนวณบนหน้าจอ
- [x] จัดการข้อผิดพลาด (หารด้วย 0)

### ฟีเจอร์ขั้นสูง (Optional)
- [x] การคำนวณเปอร์เซ็นต์ (%)
- [x] รากที่สอง (√)
- [x] ยกกำลังสอง (x²)
- [x] ปุ่ม +/- (เปลี่ยนเครื่องหมาย)
- [x] จุดทศนิยม
- [x] ประวัติการคำนวณ
- [x] Keyboard support
- [x] Responsive design

## โครงสร้างไฟล์

```
01-web-calculator/
├── index.html          # หน้าเว็บหลัก
├── css/
│   ├── style.css      # CSS หลัก
│   └── responsive.css # CSS สำหรับ responsive
├── js/
│   ├── calculator.js  # Logic การคำนวณ
│   ├── display.js     # จัดการการแสดงผล
│   └── history.js     # จัดการประวัติ
├── assets/
│   └── icons/         # ไอคอนต่างๆ
└── README.md          # เอกสารโปรเจกต์
```

## ขั้นตอนการพัฒนา

### Phase 1: HTML Structure (1 วัน)
1. สร้างโครงสร้าง HTML พื้นฐาน
2. สร้างปุ่มตัวเลขและเครื่องหมาย
3. สร้างหน้าจอแสดงผล
4. เพิ่ม semantic HTML

### Phase 2: CSS Styling (2 วัน)
1. ออกแบบ layout ของเครื่องคิดเลข
2. สร้าง button styles ที่สวยงาม
3. ทำ hover และ active effects
4. เพิ่ม responsive design

### Phase 3: Basic JavaScript (2 วัน)
1. สร้างฟังก์ชันรับ input จากปุ่ม
2. สร้างฟังก์ชันแสดงผลบนหน้าจอ
3. สร้างฟังก์ชันการคำนวณพื้นฐาน
4. จัดการ edge cases

### Phase 4: Advanced Features (2 วัน)
1. เพิ่มฟีเจอร์การคำนวณขั้นสูง
2. สร้างระบบประวัติ
3. เพิ่ม keyboard support
4. ปรับปรุง UX/UI

### Phase 5: Testing & Polish (1 วัน)
1. ทดสอบฟีเจอร์ทั้งหมด
2. แก้ไข bugs
3. ปรับปรุงประสิทธิภาพ
4. เขียนเอกสาร

## Technical Requirements

### HTML
- ใช้ semantic HTML5 elements
- มี proper accessibility attributes
- Valid HTML structure

### CSS
- ใช้ CSS Grid หรือ Flexbox สำหรับ layout
- Responsive design (mobile-first)
- CSS custom properties (variables)
- Smooth transitions และ animations

### JavaScript
- ES6+ syntax
- Modular code structure
- Error handling
- Clean และ readable code
- Comments ภาษาไทย

## การทดสอบ

### Manual Testing Checklist
- [ ] ทดสอบการคำนวณพื้นฐานทุกตัว
- [ ] ทดสอบการหารด้วย 0
- [ ] ทดสอบตัวเลขทศนิยม
- [ ] ทดสอบการคำนวณต่อเนื่อง
- [ ] ทดสอบ keyboard input
- [ ] ทดสอบบนหน้าจอขนาดต่างๆ
- [ ] ทดสอบประวัติการคำนวณ

### Test Cases
```javascript
// ตัวอย่าง test cases
console.assert(calculate(5, '+', 3) === 8, 'Addition test failed');
console.assert(calculate(10, '-', 4) === 6, 'Subtraction test failed');
console.assert(calculate(6, '*', 7) === 42, 'Multiplication test failed');
console.assert(calculate(15, '/', 3) === 5, 'Division test failed');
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
| **Functionality** | 40% | เครื่องคิดเลขทำงานได้ถูกต้อง |
| **Code Quality** | 25% | โค้ดเขียนได้ดี มีการจัดระเบียบ |
| **UI/UX Design** | 20% | ออกแบบสวยงาม ใช้งานง่าย |
| **Responsive** | 10% | ใช้งานได้ดีบนทุกอุปกรณ์ |
| **Documentation** | 5% | มี README และ comments |

## ทรัพยากรเพิ่มเติม

### CSS Frameworks (Optional)
- [Bootstrap](https://getbootstrap.com/)
- [Tailwind CSS](https://tailwindcss.com/)

### Icons
- [Font Awesome](https://fontawesome.com/)
- [Feather Icons](https://feathericons.com/)

### Color Palettes
- [Coolors.co](https://coolors.co/)
- [Adobe Color](https://color.adobe.com/)

## Tips สำหรับการพัฒนา

1. **เริ่มจากง่ายไปยาก**: ทำฟีเจอร์พื้นฐานให้เสร็จก่อน
2. **ทดสอบบ่อยๆ**: ทดสอบทุกครั้งที่เพิ่มฟีเจอร์ใหม่
3. **เขียน comments**: อธิบายโค้ดที่ซับซ้อน
4. **ใช้ console.log**: debug โค้ดเมื่อมีปัญหา
5. **ศึกษา UX**: ดูเครื่องคิดเลขจริงเป็นแรงบันดาลใจ

## Common Issues & Solutions

### ปัญหาที่พบบ่อย
1. **การคำนวณไม่ถูกต้อง**: ตรวจสอบ operator precedence
2. **Display overflow**: จำกัดจำนวนหลักที่แสดง
3. **Multiple decimal points**: ป้องกันการใส่จุดทศนิยมซ้ำ
4. **Keyboard events**: จัดการ event listeners ให้ถูกต้อง

### Solutions
```javascript
// ตัวอย่างการจัดการจุดทศนิยม
function addDecimal() {
    if (!currentNumber.includes('.')) {
        currentNumber += '.';
        updateDisplay();
    }
}
```

---

**เป้าหมาย**: สร้างเครื่องคิดเลขที่ใช้งานได้จริงและพร้อมใส่ใน portfolio!