// ตัวอย่างที่ 2: การรับ Input ง่ายๆ
// Example 2: Simple Input
package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
	"time"
)

// Person struct สำหรับเก็บข้อมูลผู้ใช้
type Person struct {
	Name   string
	Age    int
	Hobby  string
	City   string
}

// Method สำหรับแนะนำตัว
func (p Person) Introduce() string {
	return fmt.Sprintf("ฉันชื่อ %s อายุ %d ปี อยู่ที่ %s ชอบ%s", p.Name, p.Age, p.City, p.Hobby)
}

// Method สำหรับกำหนดกลุ่มอายุ
func (p Person) GetAgeGroup() (string, string) {
	switch {
	case p.Age < 13:
		return "เด็ก", "👶"
	case p.Age < 20:
		return "วัยรุ่น", "🧒"
	case p.Age < 30:
		return "วัยหนุ่มสาว", "👨‍💼"
	case p.Age < 60:
		return "ผู้ใหญ่", "👨‍💼"
	default:
		return "ผู้สูงอายุ", "👴"
	}
}

// Method สำหรับคำนวณปีเกิด
func (p Person) GetBirthYear() int {
	currentYear := time.Now().Year()
	return currentYear - p.Age
}

func main() {
	reader := bufio.NewReader(os.Stdin)
	
	fmt.Println("🎯 โปรแกรมรับข้อมูลจากผู้ใช้")
	fmt.Println("🎯 User Input Program")
	fmt.Println(strings.Repeat("=", 40))
	
	// รับข้อมูลจากผู้ใช้
	person, err := getUserInfo(reader)
	if err != nil {
		fmt.Printf("❌ เกิดข้อผิดพลาด: %v\n", err)
		return
	}
	
	// แสดงโปรไฟล์ผู้ใช้
	displayUserProfile(person)
	
	// ถามว่าต้องการข้อมูลเพิ่มเติมหรือไม่
	if askForMore(reader) {
		additionalInfo := getAdditionalInfo(reader)
		displayAdditionalInfo(additionalInfo)
	}
	
	// สร้างการ์ดสรุป
	createSummaryCard(person)
	
	fmt.Println("\n🎉 ขอบคุณที่ใช้โปรแกรม!")
	fmt.Printf("👋 แล้วพบกันใหม่ %s!\n", person.Name)
}

// ฟังก์ชันรับข้อมูลจากผู้ใช้
func getUserInfo(reader *bufio.Reader) (Person, error) {
	var person Person
	
	// รับชื่อ
	for {
		fmt.Print("👤 ใส่ชื่อของคุณ: ")
		name, err := reader.ReadString('\n')
		if err != nil {
			return person, err
		}
		
		name = strings.TrimSpace(name)
		if name != "" {
			person.Name = name
			break
		}
		fmt.Println("❌ กรุณาใส่ชื่อ!")
	}
	
	// รับอายุ
	for {
		fmt.Print("🎂 ใส่อายุของคุณ: ")
		ageStr, err := reader.ReadString('\n')
		if err != nil {
			return person, err
		}
		
		ageStr = strings.TrimSpace(ageStr)
		age, err := strconv.Atoi(ageStr)
		if err != nil {
			fmt.Println("❌ กรุณาใส่ตัวเลข!")
			continue
		}
		
		if age < 0 || age > 150 {
			fmt.Println("❌ อายุต้องอยู่ระหว่าง 0-150 ปี!")
			continue
		}
		
		person.Age = age
		break
	}
	
	// รับงานอดิเรก
	fmt.Print("🎨 ใส่งานอดิเรกของคุณ: ")
	hobby, err := reader.ReadString('\n')
	if err != nil {
		return person, err
	}
	
	hobby = strings.TrimSpace(hobby)
	if hobby == "" {
		hobby = "ไม่ระบุ"
	}
	person.Hobby = hobby
	
	// รับเมืองที่อยู่
	fmt.Print("🏙️ ใส่เมืองที่คุณอยู่: ")
	city, err := reader.ReadString('\n')
	if err != nil {
		return person, err
	}
	
	city = strings.TrimSpace(city)
	if city == "" {
		city = "ไม่ระบุ"
	}
	person.City = city
	
	return person, nil
}

// ฟังก์ชันแสดงโปรไฟล์ผู้ใช้
func displayUserProfile(person Person) {
	fmt.Println("\n" + strings.Repeat("=", 50))
	fmt.Println("📋 โปรไฟล์ของคุณ")
	fmt.Println(strings.Repeat("=", 50))
	
	// ข้อมูลพื้นฐาน
	fmt.Printf("👤 ชื่อ: %s\n", person.Name)
	fmt.Printf("🎂 อายุ: %d ปี\n", person.Age)
	
	// กลุ่มอายุ
	ageGroup, emoji := person.GetAgeGroup()
	fmt.Printf("👥 กลุ่มอายุ: %s %s\n", emoji, ageGroup)
	
	fmt.Printf("🎨 งานอดิเรก: %s\n", person.Hobby)
	fmt.Printf("🏙️ เมืองที่อยู่: %s\n", person.City)
	fmt.Printf("📅 ปีเกิด (โดยประมาณ): %d\n", person.GetBirthYear())
	
	// ข้อความทักทาย
	fmt.Printf("\n💬 ข้อความทักทาย:\n")
	fmt.Printf("   %s\n", person.Introduce())
	
	// ข้อมูลเพิ่มเติม
	fmt.Printf("\n📊 ข้อมูลเพิ่มเติม:\n")
	
	// คำนวณจำนวนวันที่มีชีวิต
	daysLived := person.Age * 365
	fmt.Printf("   📆 คุณมีชีวิตมาแล้วประมาณ: %s วัน\n", formatNumber(daysLived))
	
	// คำนวณจำนวนชั่วโมงที่มีชีวิต
	hoursLived := daysLived * 24
	fmt.Printf("   ⏰ หรือประมาณ: %s ชั่วโมง\n", formatNumber(hoursLived))
	
	// ข้อความกำลังใจ
	motivation := getMotivationMessage(person.Age)
	fmt.Printf("   %s\n", motivation)
}

// ฟังก์ชันสร้างข้อความกำลังใจ
func getMotivationMessage(age int) string {
	switch {
	case age < 18:
		return "🌟 คุณยังเป็นเด็ก/วัยรุ่น มีอนาคตที่สดใสรออยู่!"
	case age < 30:
		return "🚀 คุณอยู่ในวัยที่เต็มไปด้วยพลังและโอกาส!"
	case age < 50:
		return "💪 คุณมีประสบการณ์และภูมิปัญญาที่มีค่า!"
	default:
		return "🏆 คุณมีประสบการณ์ชีวิตที่ล้ำค่ามาก!"
	}
}

// ฟังก์ชันจัดรูปแบบตัวเลข (เพิ่มคอมม่า)
func formatNumber(n int) string {
	str := strconv.Itoa(n)
	if len(str) <= 3 {
		return str
	}
	
	var result strings.Builder
	for i, digit := range str {
		if i > 0 && (len(str)-i)%3 == 0 {
			result.WriteString(",")
		}
		result.WriteRune(digit)
	}
	
	return result.String()
}

// ฟังก์ชันถามว่าต้องการข้อมูลเพิ่มเติมหรือไม่
func askForMore(reader *bufio.Reader) bool {
	fmt.Print("\n❓ ต้องการใส่ข้อมูลเพิ่มเติมหรือไม่? (y/n): ")
	response, err := reader.ReadString('\n')
	if err != nil {
		return false
	}
	
	response = strings.ToLower(strings.TrimSpace(response))
	return response == "y" || response == "yes"
}

// AdditionalInfo struct สำหรับข้อมูลเพิ่มเติม
type AdditionalInfo struct {
	FavoriteSubject string
	FavoriteColor   string
	FavoriteFood    string
	Dream          string
}

// ฟังก์ชันรับข้อมูลเพิ่มเติม
func getAdditionalInfo(reader *bufio.Reader) AdditionalInfo {
	var info AdditionalInfo
	
	fmt.Println("\n" + strings.Repeat("=", 40))
	fmt.Println("📝 ข้อมูลเพิ่มเติม (ไม่บังคับ)")
	fmt.Println(strings.Repeat("=", 40))
	
	// รับวิชาที่ชอบ
	fmt.Print("📚 วิชาที่ชอบ (หรือกด Enter เพื่อข้าม): ")
	subject, _ := reader.ReadString('\n')
	info.FavoriteSubject = strings.TrimSpace(subject)
	
	// รับสีที่ชอบ
	fmt.Print("🎨 สีที่ชอบ (หรือกด Enter เพื่อข้าม): ")
	color, _ := reader.ReadString('\n')
	info.FavoriteColor = strings.TrimSpace(color)
	
	// รับอาหารที่ชอบ
	fmt.Print("🍕 อาหารที่ชอบ (หรือกด Enter เพื่อข้าม): ")
	food, _ := reader.ReadString('\n')
	info.FavoriteFood = strings.TrimSpace(food)
	
	// รับความฝัน
	fmt.Print("💭 ความฝันของคุณ (หรือกด Enter เพื่อข้าม): ")
	dream, _ := reader.ReadString('\n')
	info.Dream = strings.TrimSpace(dream)
	
	return info
}

// ฟังก์ชันแสดงข้อมูลเพิ่มเติม
func displayAdditionalInfo(info AdditionalInfo) {
	additionalItems := []struct {
		icon  string
		label string
		value string
	}{
		{"📚", "วิชาที่ชอบ", info.FavoriteSubject},
		{"🎨", "สีที่ชอบ", info.FavoriteColor},
		{"🍕", "อาหารที่ชอบ", info.FavoriteFood},
		{"💭", "ความฝัน", info.Dream},
	}
	
	hasInfo := false
	for _, item := range additionalItems {
		if item.value != "" {
			if !hasInfo {
				fmt.Println("\n📋 ข้อมูลเพิ่มเติม:")
				hasInfo = true
			}
			fmt.Printf("   %s %s: %s\n", item.icon, item.label, item.value)
		}
	}
}

// ฟังก์ชันสร้างการ์ดสรุป
func createSummaryCard(person Person) {
	fmt.Println("\n" + strings.Repeat("=", 50))
	fmt.Println("🎴 การ์ดข้อมูลส่วนตัว")
	fmt.Println(strings.Repeat("=", 50))
	
	card := fmt.Sprintf(`
╔══════════════════════════════════════════════════╗
║                  PROFILE CARD                    ║
╠══════════════════════════════════════════════════╣
║ 👤 ชื่อ: %-40s ║
║ 🎂 อายุ: %-2d ปี%-33s ║
║ 🎨 งานอดิเรก: %-32s ║
║ 🏙️ เมือง: %-36s ║
║                                                  ║
║ 📅 สร้างเมื่อ: %-28s ║
╚══════════════════════════════════════════════════╝`,
		person.Name,
		person.Age, "",
		person.Hobby,
		person.City,
		time.Now().Format("2006-01-02 15:04:05"))
	
	fmt.Println(card)
}

// ตัวอย่างการใช้งานแบบง่าย (สำหรับการเรียนรู้)
func simpleInputExample() {
	reader := bufio.NewReader(os.Stdin)
	
	fmt.Println("📚 ตัวอย่างการรับ Input แบบง่าย:")
	fmt.Println(strings.Repeat("-", 30))
	
	// รับข้อความ
	fmt.Print("ใส่ข้อความ: ")
	text, _ := reader.ReadString('\n')
	text = strings.TrimSpace(text)
	fmt.Printf("คุณใส่: %s\n", text)
	
	// รับตัวเลข
	fmt.Print("ใส่ตัวเลข: ")
	numberStr, _ := reader.ReadString('\n')
	numberStr = strings.TrimSpace(numberStr)
	
	if number, err := strconv.Atoi(numberStr); err == nil {
		fmt.Printf("ตัวเลขที่คุณใส่: %d\n", number)
		fmt.Printf("ตัวเลขคูณ 2: %d\n", number*2)
	} else {
		fmt.Println("ไม่ใช่ตัวเลข!")
	}
	
	// รับค่า boolean
	fmt.Print("ตอบ yes หรือ no: ")
	yesNo, _ := reader.ReadString('\n')
	yesNo = strings.ToLower(strings.TrimSpace(yesNo))
	
	switch yesNo {
	case "yes", "y":
		fmt.Println("คุณตอบ Yes!")
	case "no", "n":
		fmt.Println("คุณตอบ No!")
	default:
		fmt.Println("คำตอบไม่ชัดเจน")
	}
}

// ฟังก์ชันตัวอย่างการใช้ struct และ method
func demonstrateStructAndMethods() {
	fmt.Println("\n📚 ตัวอย่างการใช้ Struct และ Methods:")
	fmt.Println(strings.Repeat("-", 40))
	
	// สร้าง Person
	person := Person{
		Name:  "สมชาย",
		Age:   25,
		Hobby: "เขียนโค้ด",
		City:  "กรุงเทพฯ",
	}
	
	// ใช้ methods
	fmt.Printf("แนะนำตัว: %s\n", person.Introduce())
	
	ageGroup, emoji := person.GetAgeGroup()
	fmt.Printf("กลุ่มอายุ: %s %s\n", emoji, ageGroup)
	
	fmt.Printf("ปีเกิด: %d\n", person.GetBirthYear())
}