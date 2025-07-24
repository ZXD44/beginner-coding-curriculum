# แบบฝึกหัดที่ 3: ระบบเข้าสู่ระบบ (Login System)

## โจทย์
สร้างระบบตรวจสอบการเข้าสู่ระบบโดยใช้ logical operators

## ความต้องการ
1. สร้างตัวแปรสำหรับข้อมูลผู้ใช้:
   - `username` = "admin"
   - `password` = "12345"
   - `isActive` = true
2. สร้างตัวแปรสำหรับข้อมูลที่ป้อน:
   - `inputUsername` = "admin"
   - `inputPassword` = "12345"
3. ตรวจสอบการเข้าสู่ระบบ:
   - ชื่อผู้ใช้ถูกต้อง AND รหัสผ่านถูกต้อง AND บัญชีเปิดใช้งาน
4. แสดงข้อความที่เหมาะสม

## ตัวอย่างผลลัพธ์
```
✅ เข้าสู่ระบบสำเร็จ
```

## เฉลย
```javascript
// แบบฝึกหัดที่ 3: ระบบเข้าสู่ระบบ
let username = "admin";
let password = "12345";
let isActive = true;

let inputUsername = "admin";
let inputPassword = "12345";

if (inputUsername === username && inputPassword === password && isActive) {
    console.log("✅ เข้าสู่ระบบสำเร็จ");
} else {
    console.log("❌ เข้าสู่ระบบไม่สำเร็จ");
    
    if (inputUsername !== username) {
        console.log("- ชื่อผู้ใช้ไม่ถูกต้อง");
    }
    if (inputPassword !== password) {
        console.log("- รหัสผ่านไม่ถูกต้อง");
    }
    if (!isActive) {
        console.log("- บัญชีถูกปิดใช้งาน");
    }
}
```

## คำใบ้
- ใช้ `===` แทน `==` เพื่อความปลอดภัย
- ลองเปลี่ยนค่าต่างๆ เพื่อทดสอบกรณีที่ล้มเหลว