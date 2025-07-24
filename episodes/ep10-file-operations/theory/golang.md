# Golang File Operations and I/O

## บทนำ (Introduction)

Go มีความสามารถในการทำงานกับไฟล์ที่ยอดเยี่ยม ด้วย standard library ที่ครบครันและมีประสิทธิภาพสูง Go เป็นภาษาที่เหมาะสำหรับการสร้างแอปพลิเคชันที่ต้องจัดการไฟล์และข้อมูลจำนวนมาก

## การ Import Packages ที่จำเป็น

```go
package main

import (
    "bufio"
    "encoding/json"
    "fmt"
    "io"
    "io/ioutil"
    "os"
    "path/filepath"
    "strings"
)
```
## การอ่านไฟล์ (Reading Files)

### 1. การอ่านไฟล์ทั้งหมดในครั้งเดียว

```go
package main

import (
    "fmt"
    "io/ioutil"
    "os"
)

func readEntireFile(filename string) {
    // วิธีที่ 1: ใช้ ioutil.ReadFile (Go < 1.16)
    content, err := ioutil.ReadFile(filename)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }
    
    fmt.Printf("เนื้อหาไฟล์:\n%s\n", string(content))
}

func readEntireFileNew(filename string) {
    // วิธีที่ 2: ใช้ os.ReadFile (Go >= 1.16)
    content, err := os.ReadFile(filename)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }
    
    fmt.Printf("เนื้อหาไฟล์:\n%s\n", string(content))
}

func main() {
    readEntireFile("example.txt")
}
```
### 2. การอ่านไฟล์ด้วย os.Open

```go
package main

import (
    "fmt"
    "io"
    "os"
)

func readFileWithOpen(filename string) {
    // เปิดไฟล์
    file, err := os.Open(filename)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }
    defer file.Close() // ปิดไฟล์เมื่อฟังก์ชันจบ

    // อ่านข้อมูลทั้งหมด
    content, err := io.ReadAll(file)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }

    fmt.Printf("เนื้อหาไฟล์:\n%s\n", string(content))
}

func main() {
    readFileWithOpen("example.txt")
}```golang
### 
3. การอ่านไฟล์ทีละบรรทัด

```
package main

import (
    "bufio"
    "fmt"
    "os"
)

func readFileLineByLine(filename string) {
    file, err := os.Open(filename)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }
    defer file.Close()

    scanner := bufio.NewScanner(file)
    lineNumber := 1

    for scanner.Scan() {
        line := scanner.Text()
        fmt.Printf("บรรทัดที่ %d: %s\n", lineNumber, line)
        lineNumber++
    }

    if err := scanner.Err(); err != nil {
        fmt.Printf("เกิดข้อผิดพลาดในการอ่าน: %v\n", err)
    }
}

func main() {
    readFileLineByLine("example.txt")
}
```golang
### 4. การอ่านไฟล์ขนาดใหญ่แบบ Buffered

```
package main

import (
    "bufio"
    "fmt"
    "io"
    "os"
)

func readLargeFile(filename string, bufferSize int) {
    file, err := os.Open(filename)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }
    defer file.Close()

    reader := bufio.NewReaderSize(file, bufferSize)
    buffer := make([]byte, bufferSize)

    for {
        n, err := reader.Read(buffer)
        if err != nil && err != io.EOF {
            fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
            return
        }

        if n == 0 {
            break
        }

        // ประมวลผลข้อมูลทีละส่วน
        fmt.Printf("อ่านได้ %d bytes: %s\n", n, string(buffer[:n]))
    }
}

func main() {
    readLargeFile("large_file.txt", 1024)
}
```golang
## การเขียนไฟล์ (Writing Files)

### 1. การเขียนไฟล์พื้นฐาน

```
package main

import (
    "fmt"
    "os"
)

func writeFile(filename, content string) {
    // วิธีที่ 1: ใช้ os.WriteFile (Go >= 1.16)
    err := os.WriteFile(filename, []byte(content), 0644)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }
    
    fmt.Printf("เขียนไฟล์ %s สำเร็จ!\n", filename)
}

func writeFileOld(filename, content string) {
    // วิธีที่ 2: ใช้ ioutil.WriteFile (Go < 1.16)
    err := ioutil.WriteFile(filename, []byte(content), 0644)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }
    
    fmt.Printf("เขียนไฟล์ %s สำเร็จ!\n", filename)
}

func main() {
    content := "สวัสดีครับ!\nนี่คือข้อมูลใหม่\nบรรทัดสุดท้าย"
    writeFile("output.txt", content)
}
```golang
### 2. การเขียนไฟล์ด้วย os.Create

```
package main

import (
    "fmt"
    "os"
)

func writeFileWithCreate(filename, content string) {
    file, err := os.Create(filename)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }
    defer file.Close()

    _, err = file.WriteString(content)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }

    fmt.Printf("เขียนไฟล์ %s สำเร็จ!\n", filename)
}

func main() {
    content := "สวัสดีครับ!\nนี่คือข้อมูลใหม่"
    writeFileWithCreate("output.txt", content)
}
```golang
### 3. การเพิ่มข้อมูลในไฟล์เดิม (Append)

```
package main

import (
    "fmt"
    "os"
)

func appendToFile(filename, content string) {
    file, err := os.OpenFile(filename, os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0644)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }
    defer file.Close()

    _, err = file.WriteString(content)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }

    fmt.Printf("เพิ่มข้อมูลในไฟล์ %s สำเร็จ!\n", filename)
}

func main() {
    newContent := "\nบรรทัดใหม่ที่เพิ่มเข้าไป"
    appendToFile("output.txt", newContent)
}
```golang
## การทำงานกับ JSON Files

### การอ่าน JSON File

```
package main

import (
    "encoding/json"
    "fmt"
    "os"
)

type User struct {
    Name     string   `json:"name"`
    Age      int      `json:"age"`
    Hobbies  []string `json:"hobbies"`
    Address  Address  `json:"address"`
}

type Address struct {
    City    string `json:"city"`
    Country string `json:"country"`
}

func readJSONFile(filename string) (*User, error) {
    data, err := os.ReadFile(filename)
    if err != nil {
        return nil, fmt.Errorf("ไม่สามารถอ่านไฟล์ได้: %v", err)
    }

    var user User
    err = json.Unmarshal(data, &user)
    if err != nil {
        return nil, fmt.Errorf("ไม่สามารถแปลง JSON ได้: %v", err)
    }

    return &user, nil
}

func main() {
    user, err := readJSONFile("user_data.json")
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }

    fmt.Printf("ข้อมูลผู้ใช้: %+v\n", user)
}
```golang
### การเขียน JSON File

```
package main

import (
    "encoding/json"
    "fmt"
    "os"
)

func writeJSONFile(filename string, data interface{}) error {
    jsonData, err := json.MarshalIndent(data, "", "  ")
    if err != nil {
        return fmt.Errorf("ไม่สามารถแปลงเป็น JSON ได้: %v", err)
    }

    err = os.WriteFile(filename, jsonData, 0644)
    if err != nil {
        return fmt.Errorf("ไม่สามารถเขียนไฟล์ได้: %v", err)
    }

    return nil
}

func main() {
    user := User{
        Name:    "สมชาย",
        Age:     25,
        Hobbies: []string{"อ่านหนังสือ", "เขียนโค้ด", "ฟังเพลง"},
        Address: Address{
            City:    "กรุงเทพฯ",
            Country: "ไทย",
        },
    }

    err := writeJSONFile("user_data.json", user)
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }

    fmt.Println("บันทึก JSON สำเร็จ!")
}
```golang
## การรับ Input จากผู้ใช้

### 1. การรับ Input พื้นฐาน

```
package main

import (
    "bufio"
    "fmt"
    "os"
    "strconv"
    "strings"
)

func getUserInput() {
    reader := bufio.NewReader(os.Stdin)

    fmt.Print("ชื่อของคุณคือ? ")
    name, _ := reader.ReadString('\n')
    name = strings.TrimSpace(name)

    fmt.Print("อายุของคุณคือ? ")
    ageStr, _ := reader.ReadString('\n')
    ageStr = strings.TrimSpace(ageStr)
    
    age, err := strconv.Atoi(ageStr)
    if err != nil {
        fmt.Println("กรุณาใส่ตัวเลขสำหรับอายุ")
        return
    }

    fmt.Printf("สวัสดี %s! คุณอายุ %d ปี\n", name, age)
}

func main() {
    getUserInput()
}
```golang
### 2. การสร้าง Interactive Menu

```
package main

import (
    "bufio"
    "fmt"
    "os"
    "strconv"
    "strings"
)

func showMenu() {
    fmt.Println("\n=== เมนูหลัก ===")
    fmt.Println("1. อ่านไฟล์")
    fmt.Println("2. เขียนไฟล์")
    fmt.Println("3. ลบไฟล์")
    fmt.Println("4. แสดงรายการไฟล์")
    fmt.Println("5. ออกจากโปรแกรม")
    fmt.Println("================")
}

func getMenuChoice(reader *bufio.Reader) (int, error) {
    fmt.Print("เลือกตัวเลือก (1-5): ")
    input, _ := reader.ReadString('\n')
    input = strings.TrimSpace(input)
    
    choice, err := strconv.Atoi(input)
    if err != nil {
        return 0, fmt.Errorf("กรุณาใส่ตัวเลข")
    }
    
    if choice < 1 || choice > 5 {
        return 0, fmt.Errorf("กรุณาเลือกตัวเลข 1-5")
    }
    
    return choice, nil
}

func runInteractiveMenu() {
    reader := bufio.NewReader(os.Stdin)
    
    for {
        showMenu()
        choice, err := getMenuChoice(reader)
        
        if err != nil {
            fmt.Printf("ข้อผิดพลาด: %v\n", err)
            continue
        }
        
        switch choice {
        case 1:
            fmt.Println("คุณเลือกอ่านไฟล์")
            // เรียกฟังก์ชันอ่านไฟล์
        case 2:
            fmt.Println("คุณเลือกเขียนไฟล์")
            // เรียกฟังก์ชันเขียนไฟล์
        case 3:
            fmt.Println("คุณเลือกลบไฟล์")
            // เรียกฟังก์ชันลบไฟล์
        case 4:
            fmt.Println("คุณเลือกแสดงรายการไฟล์")
            // เรียกฟังก์ชันแสดงรายการไฟล์
        case 5:
            fmt.Println("ขอบคุณที่ใช้งาน!")
            return
        }
    }
}

func main() {
    runInteractiveMenu()
}
```golang
### 3. การรับ Input แบบปลอดภัย

```
package main

import (
    "bufio"
    "fmt"
    "os"
    "strconv"
    "strings"
)

func safeIntInput(reader *bufio.Reader, prompt string, min, max int) (int, error) {
    for {
        fmt.Print(prompt)
        input, _ := reader.ReadString('\n')
        input = strings.TrimSpace(input)
        
        value, err := strconv.Atoi(input)
        if err != nil {
            fmt.Println("กรุณาใส่ตัวเลข")
            continue
        }
        
        if value < min || value > max {
            fmt.Printf("กรุณาใส่ตัวเลขระหว่าง %d-%d\n", min, max)
            continue
        }
        
        return value, nil
    }
}

func safeStringInput(reader *bufio.Reader, prompt string) string {
    for {
        fmt.Print(prompt)
        input, _ := reader.ReadString('\n')
        input = strings.TrimSpace(input)
        
        if input != "" {
            return input
        }
        
        fmt.Println("กรุณาใส่ข้อมูล")
    }
}

func main() {
    reader := bufio.NewReader(os.Stdin)
    
    name := safeStringInput(reader, "ชื่อของคุณ: ")
    age, _ := safeIntInput(reader, "อายุของคุณ (0-150): ", 0, 150)
    
    fmt.Printf("สวัสดี %s! คุณอายุ %d ปี\n", name, age)
}
```golang
## การจัดการไฟล์และโฟลเดอร์

### ตรวจสอบและจัดการไฟล์

```
package main

import (
    "fmt"
    "os"
    "path/filepath"
    "time"
)

func fileOperationsDemo() {
    filename := "example.txt"
    
    // ตรวจสอบว่าไฟล์มีอยู่หรือไม่
    if _, err := os.Stat(filename); err == nil {
        fmt.Printf("ไฟล์ %s มีอยู่\n", filename)
        
        // ดูข้อมูลไฟล์
        fileInfo, _ := os.Stat(filename)
        fmt.Printf("ขนาดไฟล์: %d bytes\n", fileInfo.Size())
        fmt.Printf("แก้ไขล่าสุด: %v\n", fileInfo.ModTime())
        fmt.Printf("เป็นไฟล์: %v\n", !fileInfo.IsDir())
        
    } else if os.IsNotExist(err) {
        fmt.Printf("ไฟล์ %s ไม่มีอยู่\n", filename)
    } else {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
    }
    
    // สร้างโฟลเดอร์
    dirName := "test_folder"
    err := os.MkdirAll(dirName, 0755)
    if err != nil {
        fmt.Printf("ไม่สามารถสร้างโฟลเดอร์ได้: %v\n", err)
    } else {
        fmt.Printf("สร้างโฟลเดอร์ %s สำเร็จ\n", dirName)
    }
    
    // แสดงรายการไฟล์ในโฟลเดอร์
    fmt.Println("ไฟล์ในโฟลเดอร์ปัจจุบัน:")
    files, err := os.ReadDir(".")
    if err != nil {
        fmt.Printf("ไม่สามารถอ่านโฟลเดอร์ได้: %v\n", err)
        return
    }
    
    for _, file := range files {
        if file.IsDir() {
            fmt.Printf("  📁 %s\n", file.Name())
        } else {
            fmt.Printf("  📄 %s\n", file.Name())
        }
    }
}

func main() {
    fileOperationsDemo()
}
```golang
### การใช้ filepath Package

```
package main

import (
    "fmt"
    "path/filepath"
    "strings"
)

func filepathDemo() {
    path := "/home/user/documents/file.txt"
    
    fmt.Printf("Path: %s\n", path)
    fmt.Printf("Directory: %s\n", filepath.Dir(path))
    fmt.Printf("Filename: %s\n", filepath.Base(path))
    fmt.Printf("Extension: %s\n", filepath.Ext(path))
    
    // สร้าง path แบบ cross-platform
    newPath := filepath.Join("home", "user", "documents", "newfile.txt")
    fmt.Printf("New path: %s\n", newPath)
    
    // ค้นหาไฟล์ตามรูปแบบ
    matches, err := filepath.Glob("*.txt")
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
        return
    }
    
    fmt.Println("ไฟล์ .txt ทั้งหมด:")
    for _, match := range matches {
        fmt.Printf("  📄 %s\n", match)
    }
}

func main() {
    filepathDemo()
}
```golang
## การจัดการข้อผิดพลาด (Error Handling)

### ข้อผิดพลาดที่พบบ่อย

```
package main

import (
    "fmt"
    "os"
)

func robustFileOperation(filename string) (string, error) {
    // ตรวจสอบว่าไฟล์มีอยู่หรือไม่
    if _, err := os.Stat(filename); os.IsNotExist(err) {
        return "", fmt.Errorf("ไฟล์ %s ไม่พบ", filename)
    }
    
    // อ่านไฟล์
    content, err := os.ReadFile(filename)
    if err != nil {
        // จัดการข้อผิดพลาดตามประเภท
        if os.IsPermission(err) {
            return "", fmt.Errorf("ไม่มีสิทธิ์เข้าถึงไฟล์ %s", filename)
        }
        return "", fmt.Errorf("เกิดข้อผิดพลาดในการอ่านไฟล์: %v", err)
    }
    
    return string(content), nil
}

func safeFileWrite(filename, content string) error {
    // สร้างสำเนาสำรองก่อน (ถ้าไฟล์มีอยู่)
    if _, err := os.Stat(filename); err == nil {
        backupName := filename + ".backup"
        if err := copyFile(filename, backupName); err != nil {
            return fmt.Errorf("ไม่สามารถสร้างสำเนาสำรองได้: %v", err)
        }
        fmt.Printf("สร้างสำเนาสำรอง: %s\n", backupName)
    }
    
    // เขียนไฟล์
    err := os.WriteFile(filename, []byte(content), 0644)
    if err != nil {
        return fmt.Errorf("ไม่สามารถเขียนไฟล์ได้: %v", err)
    }
    
    return nil
}

func copyFile(src, dst string) error {
    data, err := os.ReadFile(src)
    if err != nil {
        return err
    }
    
    return os.WriteFile(dst, data, 0644)
}

func main() {
    // ทดสอบการอ่านไฟล์
    content, err := robustFileOperation("example.txt")
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
    } else {
        fmt.Printf("อ่านไฟล์สำเร็จ: %s\n", content)
    }
    
    // ทดสอบการเขียนไฟล์แบบปลอดภัย
    err = safeFileWrite("test.txt", "ข้อมูลทดสอบ")
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
    } else {
        fmt.Println("เขียนไฟล์สำเร็จ!")
    }
}
```golang
## การทำงานกับไฟล์ขนาดใหญ่

### การประมวลผลไฟล์ขนาดใหญ่

```
package main

import (
    "bufio"
    "fmt"
    "os"
    "strings"
)

func processLargeFile(filename string) error {
    file, err := os.Open(filename)
    if err != nil {
        return fmt.Errorf("ไม่สามารถเปิดไฟล์ได้: %v", err)
    }
    defer file.Close()

    scanner := bufio.NewScanner(file)
    
    lineCount := 0
    wordCount := 0
    charCount := 0

    for scanner.Scan() {
        line := scanner.Text()
        lineCount++
        charCount += len(line)
        wordCount += len(strings.Fields(line))
        
        // ประมวลผลทีละบรรทัด
        if lineCount%1000 == 0 {
            fmt.Printf("ประมวลผลแล้ว %d บรรทัด...\n", lineCount)
        }
    }

    if err := scanner.Err(); err != nil {
        return fmt.Errorf("เกิดข้อผิดพลาดในการอ่าน: %v", err)
    }

    fmt.Printf("สรุปผลลัพธ์:\n")
    fmt.Printf("จำนวนบรรทัด: %d\n", lineCount)
    fmt.Printf("จำนวนคำ: %d\n", wordCount)
    fmt.Printf("จำนวนตัวอักษร: %d\n", charCount)

    return nil
}

func main() {
    err := processLargeFile("large_file.txt")
    if err != nil {
        fmt.Printf("เกิดข้อผิดพลาด: %v\n", err)
    }
}
```golang
## Best Practices

### 1. ใช้ defer เพื่อปิดไฟล์

```
// ✅ แนะนำ - ใช้ defer
func readFile(filename string) error {
    file, err := os.Open(filename)
    if err != nil {
        return err
    }
    defer file.Close() // จะถูกเรียกเมื่อฟังก์ชันจบ

    // ทำงานกับไฟล์
    return nil
}

// ❌ ไม่แนะนำ - ลืมปิดไฟล์
func badReadFile(filename string) error {
    file, err := os.Open(filename)
    if err != nil {
        return err
    }
    // ลืมปิดไฟล์!
    
    return nil
}
```golang
### 2. จัดการข้อผิดพลาดอย่างเหมาะสม

```
// ✅ แนะนำ - จัดการข้อผิดพลาดเฉพาะเจาะจง
func safeReadFile(filename string) ([]byte, error) {
    data, err := os.ReadFile(filename)
    if err != nil {
        if os.IsNotExist(err) {
            return nil, fmt.Errorf("ไฟล์ %s ไม่พบ", filename)
        }
        if os.IsPermission(err) {
            return nil, fmt.Errorf("ไม่มีสิทธิ์เข้าถึงไฟล์ %s", filename)
        }
        return nil, fmt.Errorf("เกิดข้อผิดพลาด: %v", err)
    }
    return data, nil
}
```golang
### 3. ใช้ bufio สำหรับไฟล์ขนาดใหญ่

```
// ✅ แนะนำ - ใช้ bufio สำหรับไฟล์ขนาดใหญ่
func efficientRead(filename string) error {
    file, err := os.Open(filename)
    if err != nil {
        return err
    }
    defer file.Close()

    scanner := bufio.NewScanner(file)
    for scanner.Scan() {
        // ประมวลผลทีละบรรทัด
        line := scanner.Text()
        _ = line
    }
    
    return scanner.Err()
}

// ❌ ไม่แนะนำ - อ่านไฟล์ขนาดใหญ่ทั้งหมด
func inefficientRead(filename string) error {
    data, err := os.ReadFile(filename) // อาจใช้ memory มาก
    if err != nil {
        return err
    }
    _ = data
    return nil
}
```go
## สรุป (Summary)

Go มีเครื่องมือที่ยอดเยี่ยมสำหรับการทำงานกับไฟล์:

1. **Standard Library**: packages ที่ครบครันและมีประสิทธิภาพ
2. **Error Handling**: การจัดการข้อผิดพลาดที่ชัดเจน
3. **Memory Efficient**: เหมาะสำหรับไฟล์ขนาดใหญ่
4. **Cross Platform**: ทำงานได้ทุก OS
5. **Type Safety**: ความปลอดภัยในการจัดการข้อมูล

การเรียนรู้ File Operations ใน Go จะช่วยให้คุณสามารถสร้างแอปพลิเคชันที่ทำงานกับข้อมูลจริงได้อย่างมีประสิทธิภาพและเสถียร!
```