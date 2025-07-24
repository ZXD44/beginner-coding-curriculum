# Exercise 3: Inventory Management System

## จุดประสงค์
สร้างระบบจัดการสินค้าคงคลังโดยใช้ Lists และ Dictionaries

## โจทย์

```python
# ข้อมูลสินค้าเริ่มต้น
inventory = [
    {'id': 1, 'name': 'Laptop', 'price': 25000, 'quantity': 10, 'category': 'Electronics'},
    {'id': 2, 'name': 'Mouse', 'price': 500, 'quantity': 50, 'category': 'Electronics'},
    {'id': 3, 'name': 'Book', 'price': 300, 'quantity': 100, 'category': 'Education'},
    {'id': 4, 'name': 'Desk', 'price': 5000, 'quantity': 20, 'category': 'Furniture'}
]

# 1. เพิ่มสินค้าใหม่
def add_product(inventory, product_data):
    """เพิ่มสินค้าใหม่ โดยสร้าง ID ใหม่อัตโนมัติ"""
    # เขียนโค้ดที่นี่
    pass

# 2. ค้นหาสินค้าตาม ID
def find_product_by_id(inventory, product_id):
    """หาสินค้าตาม ID"""
    # เขียนโค้ดที่นี่
    pass

# 3. อัพเดทจำนวนสินค้า
def update_quantity(inventory, product_id, new_quantity):
    """อัพเดทจำนวนสินค้า"""
    # เขียนโค้ดที่นี่
    pass

# 4. ลบสินค้า
def remove_product(inventory, product_id):
    """ลบสินค้าออกจาก inventory"""
    # เขียนโค้ดที่นี่
    pass

# 5. กรองสินค้าตาม category
def get_products_by_category(inventory, category):
    """หาสินค้าตาม category"""
    # เขียนโค้ดที่นี่
    pass

# 6. หาสินค้าที่ใกล้หมด (quantity < 20)
def get_low_stock_products(inventory, threshold=20):
    """หาสินค้าที่ quantity น้อยกว่า threshold"""
    # เขียนโค้ดที่นี่
    pass

# 7. คำนวณมูลค่าสินค้าคงคลัง
def calculate_inventory_value(inventory):
    """คำนวณมูลค่ารวมของสินค้าทั้งหมด"""
    # เขียนโค้ดที่นี่
    pass

# 8. สร้างรายงานสรุป
def generate_inventory_report(inventory):
    """สร้างรายงานสรุปสินค้าคงคลัง"""
    # เขียนโค้ดที่นี่
    pass

# 9. เรียงลำดับสินค้าตามราคา
def sort_products_by_price(inventory, reverse=False):
    """เรียงลำดับสินค้าตามราคา"""
    # เขียนโค้ดที่นี่
    pass

# 10. ค้นหาสินค้าตามชื่อ (partial match)
def search_products_by_name(inventory, search_term):
    """ค้นหาสินค้าที่ชื่อมีคำที่ค้นหา"""
    # เขียนโค้ดที่นี่
    pass

# ทดสอบการใช้งาน
if __name__ == "__main__":
    print("=== Inventory Management System ===")
    
    # แสดงสินค้าเริ่มต้น
    print("Initial inventory:")
    for product in inventory:
        print(f"  {product['name']}: {product['quantity']} units @ {product['price']} บาท")
    
    # เพิ่มสินค้าใหม่
    print("\n=== Adding new product ===")
    add_product(inventory, {
        'name': 'Monitor', 
        'price': 8000, 
        'quantity': 15, 
        'category': 'Electronics'
    })
    
    # ค้นหาสินค้า
    print("\n=== Finding product ===")
    product = find_product_by_id(inventory, 1)
    if product:
        print(f"Found: {product['name']}")
    
    # อัพเดทจำนวน
    print("\n=== Updating quantity ===")
    update_quantity(inventory, 2, 30)
    
    # หาสินค้าใกล้หมด
    print("\n=== Low stock products ===")
    low_stock = get_low_stock_products(inventory)
    for product in low_stock:
        print(f"  {product['name']}: {product['quantity']} units left")
    
    # คำนวณมูลค่า
    print("\n=== Inventory value ===")
    total_value = calculate_inventory_value(inventory)
    print(f"Total inventory value: {total_value:,} บาท")
    
    # สร้างรายงาน
    print("\n=== Inventory Report ===")
    generate_inventory_report(inventory)
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

```python
# ข้อมูลสินค้าเริ่มต้น
inventory = [
    {'id': 1, 'name': 'Laptop', 'price': 25000, 'quantity': 10, 'category': 'Electronics'},
    {'id': 2, 'name': 'Mouse', 'price': 500, 'quantity': 50, 'category': 'Electronics'},
    {'id': 3, 'name': 'Book', 'price': 300, 'quantity': 100, 'category': 'Education'},
    {'id': 4, 'name': 'Desk', 'price': 5000, 'quantity': 20, 'category': 'Furniture'}
]

# 1. เพิ่มสินค้าใหม่
def add_product(inventory, product_data):
    """เพิ่มสินค้าใหม่ โดยสร้าง ID ใหม่อัตโนมัติ"""
    max_id = max([product['id'] for product in inventory]) if inventory else 0
    new_product = {
        'id': max_id + 1,
        **product_data
    }
    inventory.append(new_product)
    return new_product

# 2. ค้นหาสินค้าตาม ID
def find_product_by_id(inventory, product_id):
    """หาสินค้าตาม ID"""
    for product in inventory:
        if product['id'] == product_id:
            return product
    return None

# 3. อัพเดทจำนวนสินค้า
def update_quantity(inventory, product_id, new_quantity):
    """อัพเดทจำนวนสินค้า"""
    product = find_product_by_id(inventory, product_id)
    if product:
        product['quantity'] = new_quantity
        return True
    return False

# 4. ลบสินค้า
def remove_product(inventory, product_id):
    """ลบสินค้าออกจาก inventory"""
    for i, product in enumerate(inventory):
        if product['id'] == product_id:
            return inventory.pop(i)
    return None

# 5. กรองสินค้าตาม category
def get_products_by_category(inventory, category):
    """หาสินค้าตาม category"""
    return [product for product in inventory if product['category'] == category]

# 6. หาสินค้าที่ใกล้หมด (quantity < 20)
def get_low_stock_products(inventory, threshold=20):
    """หาสินค้าที่ quantity น้อยกว่า threshold"""
    return [product for product in inventory if product['quantity'] < threshold]

# 7. คำนวณมูลค่าสินค้าคงคลัง
def calculate_inventory_value(inventory):
    """คำนวณมูลค่ารวมของสินค้าทั้งหมด"""
    return sum(product['price'] * product['quantity'] for product in inventory)

# 8. สร้างรายงานสรุป
def generate_inventory_report(inventory):
    """สร้างรายงานสรุปสินค้าคงคลัง"""
    total_products = len(inventory)
    total_value = calculate_inventory_value(inventory)
    total_items = sum(product['quantity'] for product in inventory)
    
    # จัดกลุ่มตาม category
    categories = {}
    for product in inventory:
        category = product['category']
        if category not in categories:
            categories[category] = {'count': 0, 'value': 0}
        categories[category]['count'] += 1
        categories[category]['value'] += product['price'] * product['quantity']
    
    print(f"📦 Total Products: {total_products}")
    print(f"📊 Total Items: {total_items}")
    print(f"💰 Total Value: {total_value:,} บาท")
    print(f"📈 Average Value per Product: {total_value/total_products:,.2f} บาท")
    
    print("\n📋 Categories:")
    for category, data in categories.items():
        print(f"  {category}: {data['count']} products, {data['value']:,} บาท")
    
    # สินค้าที่แพงที่สุดและถูกที่สุด
    most_expensive = max(inventory, key=lambda x: x['price'])
    cheapest = min(inventory, key=lambda x: x['price'])
    
    print(f"\n💎 Most Expensive: {most_expensive['name']} ({most_expensive['price']:,} บาท)")
    print(f"💵 Cheapest: {cheapest['name']} ({cheapest['price']:,} บาท)")

# 9. เรียงลำดับสินค้าตามราคา
def sort_products_by_price(inventory, reverse=False):
    """เรียงลำดับสินค้าตามราคา"""
    return sorted(inventory, key=lambda x: x['price'], reverse=reverse)

# 10. ค้นหาสินค้าตามชื่อ (partial match)
def search_products_by_name(inventory, search_term):
    """ค้นหาสินค้าที่ชื่อมีคำที่ค้นหา"""
    search_term = search_term.lower()
    return [product for product in inventory 
            if search_term in product['name'].lower()]

# ทดสอบการใช้งาน
if __name__ == "__main__":
    print("=== Inventory Management System ===")
    
    # แสดงสินค้าเริ่มต้น
    print("Initial inventory:")
    for product in inventory:
        print(f"  {product['name']}: {product['quantity']} units @ {product['price']} บาท")
    
    # เพิ่มสินค้าใหม่
    print("\n=== Adding new product ===")
    new_product = add_product(inventory, {
        'name': 'Monitor', 
        'price': 8000, 
        'quantity': 15, 
        'category': 'Electronics'
    })
    print(f"Added: {new_product['name']} (ID: {new_product['id']})")
    
    # ค้นหาสินค้า
    print("\n=== Finding product ===")
    product = find_product_by_id(inventory, 1)
    if product:
        print(f"Found: {product['name']}")
    
    # อัพเดทจำนวน
    print("\n=== Updating quantity ===")
    if update_quantity(inventory, 2, 30):
        print("Quantity updated successfully")
    
    # หาสินค้าใกล้หมด
    print("\n=== Low stock products ===")
    low_stock = get_low_stock_products(inventory)
    for product in low_stock:
        print(f"  {product['name']}: {product['quantity']} units left")
    
    # คำนวณมูลค่า
    print("\n=== Inventory value ===")
    total_value = calculate_inventory_value(inventory)
    print(f"Total inventory value: {total_value:,} บาท")
    
    # สร้างรายงาน
    print("\n=== Inventory Report ===")
    generate_inventory_report(inventory)
    
    # ค้นหาสินค้า
    print("\n=== Search products ===")
    results = search_products_by_name(inventory, "book")
    for product in results:
        print(f"Found: {product['name']}")
```

</details>