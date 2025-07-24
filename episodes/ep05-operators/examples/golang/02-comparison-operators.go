// ตัวอย่างการใช้งาน Comparison Operators
package main

import "fmt"

func main() {
	fmt.Println("=== Comparison Operators ===")

	x := 10
	y := 5
	z := "10"

	// เท่ากับ (==) และไม่เท่ากับ (!=)
	fmt.Printf("%d == %d: %t\n", x, y, x == y)        // false
	fmt.Printf("%d != %d: %t\n", x, y, x != y)        // true
	fmt.Printf("%d == \"%s\": ไม่สามารถเปรียบเทียบได้ (ชนิดข้อมูลต่างกัน)\n", x, z)

	// มากกว่าและน้อยกว่า
	fmt.Printf("%d > %d: %t\n", x, y, x > y)          // true
	fmt.Printf("%d < %d: %t\n", x, y, x < y)          // false
	fmt.Printf("%d >= %d: %t\n", x, y, x >= y)        // true
	fmt.Printf("%d <= %d: %t\n", x, y, x <= y)        // false

	fmt.Println("\n=== String Comparison ===")

	name1 := "Alice"
	name2 := "Bob"
	name3 := "Alice"

	fmt.Printf("\"%s\" == \"%s\": %t\n", name1, name3, name1 == name3) // true
	fmt.Printf("\"%s\" < \"%s\": %t\n", name1, name2, name1 < name2)   // true (A มาก่อน B)

	// การเปรียบเทียบ string ภาษาไทย
	thai1 := "กบ"
	thai2 := "ไก่"
	fmt.Printf("\"%s\" < \"%s\": %t\n", thai1, thai2, thai1 < thai2) // true

	fmt.Println("\n=== Array Comparison ===")

	// การเปรียบเทียบ array (ต้องมีขนาดเท่ากัน)
	arr1 := [3]int{1, 2, 3}
	arr2 := [3]int{1, 2, 3}
	arr3 := [3]int{1, 2, 4}

	fmt.Printf("%v == %v: %t\n", arr1, arr2, arr1 == arr2) // true
	fmt.Printf("%v == %v: %t\n", arr1, arr3, arr1 == arr3) // false

	// Slice ไม่สามารถเปรียบเทียบได้โดยตรง (ยกเว้นกับ nil)
	slice1 := []int{1, 2, 3}
	var slice2 []int
	fmt.Printf("slice2 == nil: %t\n", slice2 == nil) // true
	fmt.Printf("slice1 == nil: %t\n", slice1 == nil) // false

	fmt.Println("\n=== Struct Comparison ===")

	type Person struct {
		Name string
		Age  int
	}

	person1 := Person{Name: "John", Age: 30}
	person2 := Person{Name: "John", Age: 30}
	person3 := Person{Name: "Jane", Age: 25}

	fmt.Printf("%+v == %+v: %t\n", person1, person2, person1 == person2) // true
	fmt.Printf("%+v == %+v: %t\n", person1, person3, person1 == person3) // false

	fmt.Println("\n=== Practical Examples ===")

	// ตัวอย่างการตรวจสอบอายุ
	userAge := 18
	minimumAge := 18

	if userAge >= minimumAge {
		fmt.Println("✅ อายุพอสำหรับการสมัคร")
	} else {
		fmt.Println("❌ อายุไม่พอสำหรับการสมัคร")
	}

	// ตัวอย่างการตรวจสอบคะแนน
	testScores := []int{45, 65, 78, 82, 91}

	fmt.Println("\nผลการประเมิน:")
	for i, score := range testScores {
		fmt.Printf("นักเรียนคนที่ %d (คะแนน %d): ", i+1, score)
		if score >= 80 {
			fmt.Println("เกรด A - ดีเยี่ยม")
		} else if score >= 70 {
			fmt.Println("เกรด B - ดี")
		} else if score >= 60 {
			fmt.Println("เกรด C - พอใช้")
		} else if score >= 50 {
			fmt.Println("เกรด D - ต้องปรับปรุง")
		} else {
			fmt.Println("เกรด F - ไม่ผ่าน")
		}
	}

	// ตัวอย่างการเปรียบเทียบราคา
	type Product struct {
		Name  string
		Price int
	}

	products := []Product{
		{Name: "โทรศัพท์", Price: 15000},
		{Name: "แท็บเล็ต", Price: 8000},
		{Name: "หูฟัง", Price: 2500},
	}
	budget := 10000

	fmt.Printf("\nสินค้าที่ซื้อได้ด้วยงบประมาณ %d บาท:\n", budget)
	for _, product := range products {
		if product.Price <= budget {
			fmt.Printf("✅ %s: %d บาท\n", product.Name, product.Price)
		} else {
			fmt.Printf("❌ %s: %d บาท (เกินงบประมาณ)\n", product.Name, product.Price)
		}
	}

	// ตัวอย่างการตรวจสอบช่วงอายุ
	ages := []int{15, 18, 25, 45, 65, 70}

	fmt.Println("\nการตรวจสอบช่วงอายุทำงาน:")
	for _, age := range ages {
		if age >= 18 && age <= 65 {
			fmt.Printf("อายุ %d: ในช่วงทำงาน\n", age)
		} else {
			fmt.Printf("อายุ %d: ไม่ในช่วงทำงาน\n", age)
		}
	}

	// ตัวอย่างการเปรียบเทียบ float (ระวังความแม่นยำ)
	fmt.Println("\n=== Float Comparison (ระวังความแม่นยำ) ===")

	a := 0.1 + 0.2
	b := 0.3
	fmt.Printf("0.1 + 0.2 = %.17f\n", a)
	fmt.Printf("0.3 = %.17f\n", b)
	fmt.Printf("a == b: %t\n", a == b) // false เพราะความไม่แม่นยำของ floating point

	// วิธีเปรียบเทียบ float ที่ถูกต้อง
	epsilon := 1e-9
	if abs(a-b) < epsilon {
		fmt.Println("a และ b เท่ากัน (ภายในขอบเขตความผิดพลาด)")
	} else {
		fmt.Println("a และ b ไม่เท่ากัน")
	}

	// ตัวอย่างการหาค่าสูงสุดและต่ำสุด
	numbers := []int{23, 45, 12, 67, 34, 89, 15}
	if len(numbers) > 0 {
		max := numbers[0]
		min := numbers[0]

		for _, num := range numbers {
			if num > max {
				max = num
			}
			if num < min {
				min = num
			}
		}

		fmt.Printf("\nตัวเลข: %v\n", numbers)
		fmt.Printf("ค่าสูงสุด: %d\n", max)
		fmt.Printf("ค่าต่ำสุด: %d\n", min)
	}
}

// ฟังก์ชันช่วยสำหรับหาค่าสัมบูรณ์
func abs(x float64) float64 {
	if x < 0 {
		return -x
	}
	return x
}