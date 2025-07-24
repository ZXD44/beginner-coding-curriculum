# แบบฝึกหัดที่ 6: ตะกร้าสินค้า (Shopping Cart)

## โจทย์
สร้างระบบคำนวณราคาสินค้าในตะกร้าโดยใช้ assignment operators

## ความต้องการ
1. สร้างตัวแปร `totalPrice` = 0
2. เพิ่มสินค้าลงตะกร้า:
   - เสื้อ: 350 บาท (จำนวน 2 ตัว)
   - กางเกง: 750 บาท (จำนวน 1 ตัว)
   - รองเท้า: 1200 บาท (จำนวน 1 คู่)
3. คำนวณส่วนลด 10% ถ้าซื้อเกิน 2000 บาท
4. เพิ่มค่าจัดส่ง 50 บาท
5. แสดงรายละเอียดการคำนวณ

## ตัวอย่างผลลัพธ์
```
=== ตะกร้าสินค้า ===
เพิ่มเสื้อ 2 ตัว: 700 บาท
ราคารวม: 700 บาท

เพิ่มกางเกง 1 ตัว: 750 บาท
ราคารวม: 1450 บาท

เพิ่มรองเท้า 1 คู่: 1200 บาท
ราคารวม: 2650 บาท

ราคาก่อนส่วนลด: 2650 บาท
ได้รับส่วนลด 10%: -265 บาท
ราคาหลังส่วนลด: 2385 บาท

เพิ่มค่าจัดส่ง: 50 บาท
ราคาสุดท้าย: 2435 บาท
```

## เฉลย
```javascript
// แบบฝึกหัดที่ 6: ตะกร้าสินค้า
let totalPrice = 0;

console.log("=== ตะกร้าสินค้า ===");

// เพิ่มเสื้อ
let shirtPrice = 350;
let shirtQuantity = 2;
let shirtTotal = shirtPrice * shirtQuantity;
totalPrice += shirtTotal;
console.log(`เพิ่มเสื้อ ${shirtQuantity} ตัว: ${shirtTotal} บาท`);
console.log(`ราคารวม: ${totalPrice} บาท\n`);

// เพิ่มกางเกง
let pantsPrice = 750;
let pantsQuantity = 1;
let pantsTotal = pantsPrice * pantsQuantity;
totalPrice += pantsTotal;
console.log(`เพิ่มกางเกง ${pantsQuantity} ตัว: ${pantsTotal} บาท`);
console.log(`ราคารวม: ${totalPrice} บาท\n`);

// เพิ่มรองเท้า
let shoesPrice = 1200;
let shoesQuantity = 1;
let shoesTotal = shoesPrice * shoesQuantity;
totalPrice += shoesTotal;
console.log(`เพิ่มรองเท้า ${shoesQuantity} คู่: ${shoesTotal} บาท`);
console.log(`ราคารวม: ${totalPrice} บาท\n`);

// คำนวณส่วนลด
console.log(`ราคาก่อนส่วนลด: ${totalPrice} บาท`);

if (totalPrice > 2000) {
    let discount = totalPrice * 0.1;
    totalPrice -= discount;
    console.log(`ได้รับส่วนลด 10%: -${discount} บาท`);
    console.log(`ราคาหลังส่วนลด: ${totalPrice} บาท\n`);
}

// เพิ่มค่าจัดส่ง
let shippingFee = 50;
totalPrice += shippingFee;
console.log(`เพิ่มค่าจัดส่ง: ${shippingFee} บาท`);
console.log(`ราคาสุดท้าย: ${totalPrice} บาท`);
```

## คำใบ้
- ใช้ `+=`, `-=`, `*=` เพื่อคำนวณราคา
- แยกการคำนวณเป็นขั้นตอนเพื่อให้เข้าใจง่าย
- ลองเปลี่ยนราคาและจำนวนสินค้า