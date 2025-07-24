# แบบฝึกหัดที่ 7: ตรวจสอบรหัสผ่าน (Password Validator)

## โจทย์
สร้างโปรแกรมตรวจสอบความแข็งแกร่งของรหัสผ่านโดยใช้ logical operators

## ความต้องการ
1. สร้างฟังก์ชัน `validatePassword(password)` ที่ตรวจสอบ:
   - ความยาวอย่างน้อย 8 ตัวอักษร
   - มีตัวเลขอย่างน้อย 1 ตัว
   - มีตัวอักษรพิมพ์ใหญ่อย่างน้อย 1 ตัว
   - มีตัวอักษรพิมพ์เล็กอย่างน้อย 1 ตัว
2. ทดสอบกับรหัสผ่านหลายแบบ
3. แสดงผลการตรวจสอบและข้อเสนอแนะ

## ตัวอย่างผลลัพธ์
```
=== ตรวจสอบรหัสผ่าน ===

รหัสผ่าน: "123"
❌ รหัสผ่านไม่ปลอดภัย
- ความยาวต้องอย่างน้อย 8 ตัวอักษร
- ต้องมีตัวอักษรพิมพ์ใหญ่
- ต้องมีตัวอักษรพิมพ์เล็ก

รหัสผ่าน: "MyPassword123"
✅ รหัสผ่านปลอดภัย
```

## เฉลย
```javascript
// แบบฝึกหัดที่ 7: ตรวจสอบรหัสผ่าน
function validatePassword(password) {
    let isValid = true;
    let errors = [];
    
    // ตรวจสอบความยาว
    if (password.length < 8) {
        isValid = false;
        errors.push("ความยาวต้องอย่างน้อย 8 ตัวอักษร");
    }
    
    // ตรวจสอบตัวเลข
    let hasNumber = false;
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= '0' && password[i] <= '9') {
            hasNumber = true;
            break;
        }
    }
    if (!hasNumber) {
        isValid = false;
        errors.push("ต้องมีตัวเลขอย่างน้อย 1 ตัว");
    }
    
    // ตรวจสอบตัวพิมพ์ใหญ่
    let hasUppercase = false;
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= 'A' && password[i] <= 'Z') {
            hasUppercase = true;
            break;
        }
    }
    if (!hasUppercase) {
        isValid = false;
        errors.push("ต้องมีตัวอักษรพิมพ์ใหญ่");
    }
    
    // ตรวจสอบตัวพิมพ์เล็ก
    let hasLowercase = false;
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= 'a' && password[i] <= 'z') {
            hasLowercase = true;
            break;
        }
    }
    if (!hasLowercase) {
        isValid = false;
        errors.push("ต้องมีตัวอักษรพิมพ์เล็ก");
    }
    
    return { isValid, errors };
}

// ทดสอบรหัสผ่าน
let passwords = ["123", "password", "PASSWORD123", "MyPassword123", "short"];

console.log("=== ตรวจสอบรหัสผ่าน ===\n");

for (let password of passwords) {
    console.log(`รหัสผ่าน: "${password}"`);
    
    let result = validatePassword(password);
    
    if (result.isValid) {
        console.log("✅ รหัสผ่านปลอดภัย");
    } else {
        console.log("❌ รหัสผ่านไม่ปลอดภัย");
        for (let error of result.errors) {
            console.log(`- ${error}`);
        }
    }
    console.log();
}
```

## คำใบ้
- ใช้ logical operators (&&, ||, !) ในการตรวจสอบเงื่อนไข
- ใช้ loop เพื่อตรวจสอบตัวอักษรแต่ละตัว
- สร้าง array เก็บข้อผิดพลาดเพื่อแสดงผลที่ละเอียด