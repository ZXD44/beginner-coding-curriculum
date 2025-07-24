# Episode 10: File Operations - Python Examples
# ตัวอย่างที่ 2: การทำงานกับไฟล์ JSON และ CSV

import json
import csv
import os
from datetime import datetime

# ข้อมูลตัวอย่างสำหรับทดสอบ
sample_user_data = {
    "name": "สมชาย ใจดี",
    "age": 25,
    "email": "somchai@example.com",
    "hobbies": ["อ่านหนังสือ", "เขียนโค้ด", "ฟังเพลง", "ดูหนัง"],
    "address": {
        "street": "123 ถนนสุขุมวิท",
        "city": "กรุงเทพฯ",
        "country": "ไทย",
        "zipCode": "10110"
    },
    "preferences": {
        "theme": "dark",
        "language": "th",
        "notifications": True
    },
    "createdAt": datetime.now().isoformat()
}

def read_json_file(filename):
    """อ่านไฟล์ JSON"""
    print(f"=== การอ่านไฟล์ JSON: {filename} ===")
    
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            data = json.load(file)
            
        print("ข้อมูลที่อ่านได้:")
        print(json.dumps(data, ensure_ascii=False, indent=2))
        
        return data
        
    except FileNotFoundError:
        print(f"ไฟล์ {filename} ไม่พบ")
        return None
    except json.JSONDecodeError as e:
        print(f"ไฟล์ JSON ผิดรูปแบบ: {e}")
        return None
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return None

def write_json_file(filename, data):
    """เขียนไฟล์ JSON"""
    print(f"\n=== การเขียนไฟล์ JSON: {filename} ===")
    
    try:
        with open(filename, 'w', encoding='utf-8') as file:
            json.dump(data, file, ensure_ascii=False, indent=2)
        
        print(f"เขียนไฟล์ {filename} สำเร็จ!")
        
        # แสดงขนาดไฟล์
        size = os.path.getsize(filename)
        print(f"ขนาดไฟล์: {size} bytes")
        
        return True
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return False

def update_json_file(filename, updates):
    """อัพเดทข้อมูลใน JSON"""
    print(f"\n=== การอัพเดทไฟล์ JSON: {filename} ===")
    
    try:
        # อ่านข้อมูลเดิม
        existing_data = read_json_file(filename)
        
        if existing_data is None:
            print("ไม่พบข้อมูลเดิม สร้างข้อมูลใหม่")
            existing_data = {}
        
        # รวมข้อมูลใหม่เข้ากับข้อมูลเดิม
        existing_data.update(updates)
        existing_data["updatedAt"] = datetime.now().isoformat()
        
        # เขียนข้อมูลที่อัพเดทแล้ว
        success = write_json_file(filename, existing_data)
        
        if success:
            print("อัพเดทข้อมูลสำเร็จ!")
            print("ข้อมูลที่เปลี่ยนแปลง:")
            print(json.dumps(updates, ensure_ascii=False, indent=2))
        
        return success
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาดในการอัพเดท: {e}")
        return False

def manage_json_array(filename, action, item):
    """จัดการ Array ใน JSON"""
    print(f"\n=== การจัดการ Array ใน JSON: {action} ===")
    
    try:
        data = read_json_file(filename)
        
        if data is None:
            data = {"items": []}
        
        if "items" not in data or not isinstance(data["items"], list):
            data["items"] = []
        
        if action == "add":
            new_item = {
                "id": len(data["items"]) + 1,
                **item,
                "createdAt": datetime.now().isoformat()
            }
            data["items"].append(new_item)
            print(f"เพิ่มรายการใหม่: {item}")
            
        elif action == "remove":
            initial_length = len(data["items"])
            data["items"] = [existing_item for existing_item in data["items"] 
                           if existing_item.get("id") != item.get("id")]
            
            if len(data["items"]) < initial_length:
                print(f"ลบรายการสำเร็จ: {item}")
            else:
                print("ไม่พบรายการที่ต้องการลบ")
                
        elif action == "update":
            found = False
            for i, existing_item in enumerate(data["items"]):
                if existing_item.get("id") == item.get("id"):
                    data["items"][i].update(item)
                    data["items"][i]["updatedAt"] = datetime.now().isoformat()
                    found = True
                    break
            
            if found:
                print(f"อัพเดทรายการสำเร็จ: {item}")
            else:
                print("ไม่พบรายการที่ต้องการอัพเดท")
        else:
            print("การดำเนินการไม่ถูกต้อง")
            return False
        
        data["lastModified"] = datetime.now().isoformat()
        
        success = write_json_file(filename, data)
        
        if success:
            print(f"จำนวนรายการทั้งหมด: {len(data['items'])}")
        
        return success
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return False

def read_csv_file(filename):
    """อ่านไฟล์ CSV"""
    print(f"\n=== การอ่านไฟล์ CSV: {filename} ===")
    
    try:
        with open(filename, 'r', encoding='utf-8') as file:
            # อ่านเป็น dictionary
            csv_reader = csv.DictReader(file)
            
            print("ข้อมูลในไฟล์ CSV:")
            print("-" * 50)
            
            rows = []
            for row_number, row in enumerate(csv_reader, 1):
                print(f"แถวที่ {row_number}: {dict(row)}")
                rows.append(dict(row))
            
            print(f"\nรวม {len(rows)} แถว")
            return rows
            
    except FileNotFoundError:
        print(f"ไฟล์ {filename} ไม่พบ")
        return None
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return None

def write_csv_file(filename, data, headers):
    """เขียนไฟล์ CSV"""
    print(f"\n=== การเขียนไฟล์ CSV: {filename} ===")
    
    try:
        with open(filename, 'w', newline='', encoding='utf-8') as file:
            writer = csv.writer(file)
            
            # เขียน header
            writer.writerow(headers)
            
            # เขียนข้อมูล
            writer.writerows(data)
        
        print(f"เขียนไฟล์ {filename} สำเร็จ!")
        print(f"จำนวนแถว: {len(data)} (ไม่รวม header)")
        
        return True
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return False

def write_csv_dict_file(filename, data, fieldnames):
    """เขียนไฟล์ CSV จาก dictionary"""
    print(f"\n=== การเขียนไฟล์ CSV จาก Dictionary: {filename} ===")
    
    try:
        with open(filename, 'w', newline='', encoding='utf-8') as file:
            writer = csv.DictWriter(file, fieldnames=fieldnames)
            
            # เขียน header
            writer.writeheader()
            
            # เขียนข้อมูล
            writer.writerows(data)
        
        print(f"เขียนไฟล์ {filename} สำเร็จ!")
        print(f"จำนวนแถว: {len(data)}")
        
        return True
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return False

def convert_json_to_csv(json_filename, csv_filename):
    """แปลงไฟล์ JSON เป็น CSV"""
    print(f"\n=== แปลง JSON เป็น CSV: {json_filename} -> {csv_filename} ===")
    
    try:
        # อ่านข้อมูล JSON
        json_data = read_json_file(json_filename)
        
        if json_data is None:
            return False
        
        # ถ้าข้อมูลมี items array
        if "items" in json_data and isinstance(json_data["items"], list):
            data_to_convert = json_data["items"]
        elif isinstance(json_data, list):
            data_to_convert = json_data
        else:
            # แปลง object เดียวเป็น list
            data_to_convert = [json_data]
        
        if not data_to_convert:
            print("ไม่มีข้อมูลที่จะแปลง")
            return False
        
        # หา fieldnames จากข้อมูลแรก
        fieldnames = list(data_to_convert[0].keys())
        
        # เขียนไฟล์ CSV
        success = write_csv_dict_file(csv_filename, data_to_convert, fieldnames)
        
        if success:
            print(f"แปลงไฟล์สำเร็จ! {len(data_to_convert)} แถว")
        
        return success
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")
        return False

def analyze_csv_data(filename):
    """วิเคราะห์ข้อมูลใน CSV"""
    print(f"\n=== การวิเคราะห์ข้อมูล CSV: {filename} ===")
    
    try:
        data = read_csv_file(filename)
        
        if not data:
            return
        
        print("\n📊 สถิติข้อมูล:")
        print(f"จำนวนแถว: {len(data)}")
        print(f"จำนวนคอลัมน์: {len(data[0]) if data else 0}")
        
        if data:
            print("\nคอลัมน์ทั้งหมด:")
            for i, column in enumerate(data[0].keys(), 1):
                print(f"  {i}. {column}")
            
            # วิเคราะห์ข้อมูลตัวเลข
            numeric_columns = []
            for column in data[0].keys():
                try:
                    # ลองแปลงค่าแรกเป็นตัวเลข
                    float(data[0][column])
                    numeric_columns.append(column)
                except:
                    pass
            
            if numeric_columns:
                print(f"\nคอลัมน์ที่เป็นตัวเลข: {', '.join(numeric_columns)}")
                
                for column in numeric_columns:
                    values = []
                    for row in data:
                        try:
                            values.append(float(row[column]))
                        except:
                            pass
                    
                    if values:
                        print(f"\n{column}:")
                        print(f"  ค่าต่ำสุด: {min(values)}")
                        print(f"  ค่าสูงสุด: {max(values)}")
                        print(f"  ค่าเฉลี่ย: {sum(values)/len(values):.2f}")
        
    except Exception as e:
        print(f"เกิดข้อผิดพลาด: {e}")

def backup_data_files():
    """สำรองไฟล์ข้อมูล"""
    print("\n=== การสำรองไฟล์ข้อมูล ===")
    
    files_to_backup = ['user-data.json', 'todo-list.json', 'people.csv']
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    
    for filename in files_to_backup:
        if os.path.exists(filename):
            try:
                backup_name = f"{filename}.backup_{timestamp}"
                
                with open(filename, 'r', encoding='utf-8') as src:
                    content = src.read()
                
                with open(backup_name, 'w', encoding='utf-8') as dst:
                    dst.write(content)
                
                print(f"✅ สำรอง {filename} -> {backup_name}")
                
            except Exception as e:
                print(f"❌ ไม่สามารถสำรอง {filename}: {e}")
        else:
            print(f"⚠️  ไฟล์ {filename} ไม่พบ")

def main():
    """ฟังก์ชันหลักสำหรับทดสอบ"""
    print("🚀 Python JSON & CSV Operations Examples")
    print("========================================")
    
    # ทดสอบ JSON Operations
    user_file = 'user-data.json'
    todo_file = 'todo-list.json'
    
    # เขียนไฟล์ JSON
    write_json_file(user_file, sample_user_data)
    
    # อ่านไฟล์ JSON
    user_data = read_json_file(user_file)
    
    # อัพเดทข้อมูล
    if user_data:
        update_json_file(user_file, {
            "age": 26,
            "lastLogin": datetime.now().isoformat(),
            "preferences": {
                **user_data.get("preferences", {}),
                "theme": "light"
            }
        })
    
    # จัดการ Array
    manage_json_array(todo_file, 'add', {
        "title": "เรียน Python",
        "completed": False,
        "priority": "high"
    })
    
    manage_json_array(todo_file, 'add', {
        "title": "ทำแบบฝึกหัด",
        "completed": False,
        "priority": "medium"
    })
    
    manage_json_array(todo_file, 'add', {
        "title": "สร้างโปรเจกต์",
        "completed": True,
        "priority": "high"
    })
    
    # แสดงข้อมูล Todo List
    todo_data = read_json_file(todo_file)
    if todo_data and "items" in todo_data:
        print("\n=== รายการ Todo ===")
        for i, item in enumerate(todo_data["items"], 1):
            status = "✅" if item.get("completed") else "❌"
            print(f"{i}. {status} {item.get('title')} ({item.get('priority')})")
    
    # ทดสอบ CSV Operations
    csv_file = 'people.csv'
    
    # ข้อมูลตัวอย่างสำหรับ CSV
    headers = ['ชื่อ', 'อายุ', 'เมือง', 'เงินเดือน']
    people_data = [
        ['สมชาย', '25', 'กรุงเทพฯ', '35000'],
        ['สมหญิง', '23', 'เชียงใหม่', '28000'],
        ['สมศักดิ์', '30', 'ภูเก็ต', '42000'],
        ['สมใจ', '28', 'ขอนแก่น', '31000'],
        ['สมปอง', '35', 'หาดใหญ่', '38000']
    ]
    
    # เขียนไฟล์ CSV
    write_csv_file(csv_file, people_data, headers)
    
    # อ่านไฟล์ CSV
    csv_data = read_csv_file(csv_file)
    
    # วิเคราะห์ข้อมูล CSV
    analyze_csv_data(csv_file)
    
    # แปลง JSON เป็น CSV
    convert_json_to_csv(todo_file, 'todo-list.csv')
    
    # สำรองไฟล์
    backup_data_files()
    
    print("\n✅ เสร็จสิ้นการทดสอบ JSON & CSV Operations!")

if __name__ == "__main__":
    main()