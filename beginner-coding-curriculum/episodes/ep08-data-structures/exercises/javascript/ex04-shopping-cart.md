# Exercise 4: Shopping Cart System

## จุดประสงค์
สร้างระบบตะกร้าสินค้าโดยใช้ Array และ Object เพื่อฝึกการจัดการข้อมูลในสถานการณ์จริง

## โจทย์

สร้างระบบตะกร้าสินค้าที่มีฟังก์ชันต่างๆ ดังนี้:

```javascript
// สร้าง Array ของสินค้าในตะกร้า
let cart = [
    { id: 1, name: 'Laptop', price: 25000, quantity: 1 },
    { id: 2, name: 'Mouse', price: 500, quantity: 2 },
    { id: 3, name: 'Keyboard', price: 1200, quantity: 1 }
];

// 1. สร้างฟังก์ชันคำนวณราคารวมของสินค้าแต่ละรายการ
function calculateItemTotal(item) {
    // เขียนโค้ดที่นี่
}

// 2. สร้างฟังก์ชันคำนวณราคารวมทั้งหมดในตะกร้า
function calculateCartTotal(cart) {
    // เขียนโค้ดที่นี่
}

// 3. สร้างฟังก์ชันเพิ่มสินค้าใหม่ในตะกร้า
function addToCart(cart, product) {
    // ถ้าสินค้ามีอยู่แล้ว ให้เพิ่ม quantity
    // ถ้าไม่มี ให้เพิ่มสินค้าใหม่
    // เขียนโค้ดที่นี่
}

// 4. สร้างฟังก์ชันลบสินค้าออกจากตะกร้า
function removeFromCart(cart, productId) {
    // เขียนโค้ดที่นี่
}

// 5. สร้างฟังก์ชันอัพเดทจำนวนสินค้า
function updateQuantity(cart, productId, newQuantity) {
    // เขียนโค้ดที่นี่
}

// 6. สร้างฟังก์ชันแสดงรายการสินค้าในตะกร้า
function displayCart(cart) {
    // เขียนโค้ดที่นี่
}

// ทดสอบการใช้งาน
console.log("=== Initial Cart ===");
displayCart(cart);

console.log("\n=== Adding new product ===");
addToCart(cart, { id: 4, name: 'Monitor', price: 8000, quantity: 1 });
displayCart(cart);

console.log("\n=== Adding existing product ===");
addToCart(cart, { id: 2, name: 'Mouse', price: 500, quantity: 1 });
displayCart(cart);

console.log("\n=== Updating quantity ===");
updateQuantity(cart, 1, 2);
displayCart(cart);

console.log("\n=== Removing product ===");
removeFromCart(cart, 3);
displayCart(cart);
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

```javascript
// สร้าง Array ของสินค้าในตะกร้า
let cart = [
    { id: 1, name: 'Laptop', price: 25000, quantity: 1 },
    { id: 2, name: 'Mouse', price: 500, quantity: 2 },
    { id: 3, name: 'Keyboard', price: 1200, quantity: 1 }
];

// 1. สร้างฟังก์ชันคำนวณราคารวมของสินค้าแต่ละรายการ
function calculateItemTotal(item) {
    return item.price * item.quantity;
}

// 2. สร้างฟังก์ชันคำนวณราคารวมทั้งหมดในตะกร้า
function calculateCartTotal(cart) {
    return cart.reduce((total, item) => total + calculateItemTotal(item), 0);
}

// 3. สร้างฟังก์ชันเพิ่มสินค้าใหม่ในตะกร้า
function addToCart(cart, product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += product.quantity;
    } else {
        cart.push({ ...product });
    }
}

// 4. สร้างฟังก์ชันลบสินค้าออกจากตะกร้า
function removeFromCart(cart, productId) {
    const index = cart.findIndex(item => item.id === productId);
    if (index !== -1) {
        cart.splice(index, 1);
    }
}

// 5. สร้างฟังก์ชันอัพเดทจำนวนสินค้า
function updateQuantity(cart, productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(cart, productId);
        } else {
            item.quantity = newQuantity;
        }
    }
}

// 6. สร้างฟังก์ชันแสดงรายการสินค้าในตะกร้า
function displayCart(cart) {
    console.log("Shopping Cart:");
    cart.forEach((item, index) => {
        const itemTotal = calculateItemTotal(item);
        console.log(`${index + 1}. ${item.name} - ${item.price} บาท x ${item.quantity} = ${itemTotal} บาท`);
    });
    
    const total = calculateCartTotal(cart);
    console.log(`Total: ${total} บาท`);
    console.log(`Items in cart: ${cart.length}`);
}

// ทดสอบการใช้งาน
console.log("=== Initial Cart ===");
displayCart(cart);

console.log("\n=== Adding new product ===");
addToCart(cart, { id: 4, name: 'Monitor', price: 8000, quantity: 1 });
displayCart(cart);

console.log("\n=== Adding existing product ===");
addToCart(cart, { id: 2, name: 'Mouse', price: 500, quantity: 1 });
displayCart(cart);

console.log("\n=== Updating quantity ===");
updateQuantity(cart, 1, 2);
displayCart(cart);

console.log("\n=== Removing product ===");
removeFromCart(cart, 3);
displayCart(cart);
```

</details>