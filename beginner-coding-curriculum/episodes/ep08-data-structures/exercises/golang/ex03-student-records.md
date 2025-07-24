# Exercise 3: Student Records Management

## จุดประสงค์
สร้างระบบจัดการข้อมูลนักเรียนโดยใช้ Structs, Slices และ Maps

## โจทย์

```go
package main

import (
    "fmt"
    "sort"
)

// กำหนด struct สำหรับนักเรียน
type Student struct {
    ID       int
    Name     string
    Age      int
    Email    string
    Subjects []string
    Grades   map[string]int
}

// กำหนด struct สำหรับระบบจัดการ
type StudentManager struct {
    students map[int]Student
    nextID   int
}

func main() {
    // สร้าง StudentManager
    sm := NewStudentManager()

    // ทดสอบการใช้งาน
    testStudentManager(sm)
}

// 1. สร้าง constructor สำหรับ StudentManager
func NewStudentManager() *StudentManager {
    // เขียนโค้ดที่นี่
}

// 2. เพิ่มนักเรียนใหม่
func (sm *StudentManager) AddStudent(name string, age int, email string) *Student {
    // เขียนโค้ดที่นี่
}

// 3. หานักเรียนตาม ID
func (sm *StudentManager) GetStudentByID(id int) (*Student, bool) {
    // เขียนโค้ดที่นี่
}

// 4. เพิ่มวิชาให้นักเรียน
func (sm *StudentManager) AddSubject(studentID int, subject string) error {
    // เขียนโค้ดที่นี่
}

// 5. เพิ่มคะแนนให้นักเรียน
func (sm *StudentManager) AddGrade(studentID int, subject string, grade int) error {
    // เขียนโค้ดที่นี่
}

// 6. คำนวณเกรดเฉลี่ยของนักเรียน
func (sm *StudentManager) CalculateAverage(studentID int) (float64, error) {
    // เขียนโค้ดที่นี่
}

// 7. หานักเรียนที่เรียนวิชาที่กำหนด
func (sm *StudentManager) GetStudentsBySubject(subject string) []Student {
    // เขียนโค้ดที่นี่
}

// 8. เรียงลำดับนักเรียนตามเกรดเฉลี่ย
func (sm *StudentManager) GetStudentsSortedByAverage() []StudentWithAverage {
    // เขียนโค้ดที่นี่
}

// 9. ลบนักเรียน
func (sm *StudentManager) RemoveStudent(studentID int) error {
    // เขียนโค้ดที่นี่
}

// 10. สร้างรายงานสรุป
func (sm *StudentManager) GenerateReport() {
    // เขียนโค้ดที่นี่
}

// Helper struct สำหรับการเรียงลำดับ
type StudentWithAverage struct {
    Student Student
    Average float64
}

// ฟังก์ชันทดสอบ
func testStudentManager(sm *StudentManager) {
    fmt.Println("=== Student Records Management System ===")

    // เพิ่มนักเรียน
    fmt.Println("\n=== Adding Students ===")
    alice := sm.AddStudent("Alice Johnson", 20, "alice@school.com")
    bob := sm.AddStudent("Bob Smith", 19, "bob@school.com")
    charlie := sm.AddStudent("Charlie Brown", 21, "charlie@school.com")

    fmt.Printf("Added: %s (ID: %d)\n", alice.Name, alice.ID)
    fmt.Printf("Added: %s (ID: %d)\n", bob.Name, bob.ID)
    fmt.Printf("Added: %s (ID: %d)\n", charlie.Name, charlie.ID)

    // เพิ่มวิชา
    fmt.Println("\n=== Adding Subjects ===")
    sm.AddSubject(alice.ID, "Math")
    sm.AddSubject(alice.ID, "Physics")
    sm.AddSubject(bob.ID, "Math")
    sm.AddSubject(bob.ID, "Biology")
    sm.AddSubject(charlie.ID, "Physics")
    sm.AddSubject(charlie.ID, "Chemistry")

    // เพิ่มคะแนน
    fmt.Println("\n=== Adding Grades ===")
    sm.AddGrade(alice.ID, "Math", 95)
    sm.AddGrade(alice.ID, "Physics", 88)
    sm.AddGrade(bob.ID, "Math", 82)
    sm.AddGrade(bob.ID, "Biology", 90)
    sm.AddGrade(charlie.ID, "Physics", 94)
    sm.AddGrade(charlie.ID, "Chemistry", 89)

    // คำนวณเกรดเฉลี่ย
    fmt.Println("\n=== Student Averages ===")
    if avg, err := sm.CalculateAverage(alice.ID); err == nil {
        fmt.Printf("Alice's average: %.2f\n", avg)
    }

    // หานักเรียนที่เรียน Math
    fmt.Println("\n=== Students taking Math ===")
    mathStudents := sm.GetStudentsBySubject("Math")
    for _, student := range mathStudents {
        fmt.Printf("- %s\n", student.Name)
    }

    // เรียงลำดับตามเกรดเฉลี่ย
    fmt.Println("\n=== Students sorted by average ===")
    sortedStudents := sm.GetStudentsSortedByAverage()
    for i, item := range sortedStudents {
        fmt.Printf("%d. %s: %.2f\n", i+1, item.Student.Name, item.Average)
    }

    // สร้างรายงาน
    fmt.Println("\n=== Summary Report ===")
    sm.GenerateReport()
}
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

```go
package main

import (
    "fmt"
    "sort"
    "errors"
)

// กำหนด struct สำหรับนักเรียน
type Student struct {
    ID       int
    Name     string
    Age      int
    Email    string
    Subjects []string
    Grades   map[string]int
}

// กำหนด struct สำหรับระบบจัดการ
type StudentManager struct {
    students map[int]Student
    nextID   int
}

// Helper struct สำหรับการเรียงลำดับ
type StudentWithAverage struct {
    Student Student
    Average float64
}

func main() {
    // สร้าง StudentManager
    sm := NewStudentManager()

    // ทดสอบการใช้งาน
    testStudentManager(sm)
}

// 1. สร้าง constructor สำหรับ StudentManager
func NewStudentManager() *StudentManager {
    return &StudentManager{
        students: make(map[int]Student),
        nextID:   1,
    }
}

// 2. เพิ่มนักเรียนใหม่
func (sm *StudentManager) AddStudent(name string, age int, email string) *Student {
    student := Student{
        ID:       sm.nextID,
        Name:     name,
        Age:      age,
        Email:    email,
        Subjects: make([]string, 0),
        Grades:   make(map[string]int),
    }
    
    sm.students[sm.nextID] = student
    sm.nextID++
    
    return &student
}

// 3. หานักเรียนตาม ID
func (sm *StudentManager) GetStudentByID(id int) (*Student, bool) {
    student, exists := sm.students[id]
    if exists {
        return &student, true
    }
    return nil, false
}

// 4. เพิ่มวิชาให้นักเรียน
func (sm *StudentManager) AddSubject(studentID int, subject string) error {
    student, exists := sm.students[studentID]
    if !exists {
        return errors.New("student not found")
    }
    
    // ตรวจสอบว่ามีวิชานี้อยู่แล้วหรือไม่
    for _, s := range student.Subjects {
        if s == subject {
            return errors.New("subject already exists")
        }
    }
    
    student.Subjects = append(student.Subjects, subject)
    sm.students[studentID] = student
    return nil
}

// 5. เพิ่มคะแนนให้นักเรียน
func (sm *StudentManager) AddGrade(studentID int, subject string, grade int) error {
    student, exists := sm.students[studentID]
    if !exists {
        return errors.New("student not found")
    }
    
    // ตรวจสอบว่ามีวิชานี้หรือไม่
    hasSubject := false
    for _, s := range student.Subjects {
        if s == subject {
            hasSubject = true
            break
        }
    }
    
    if !hasSubject {
        return errors.New("subject not found for this student")
    }
    
    student.Grades[subject] = grade
    sm.students[studentID] = student
    return nil
}

// 6. คำนวณเกรดเฉลี่ยของนักเรียน
func (sm *StudentManager) CalculateAverage(studentID int) (float64, error) {
    student, exists := sm.students[studentID]
    if !exists {
        return 0, errors.New("student not found")
    }
    
    if len(student.Grades) == 0 {
        return 0, errors.New("no grades available")
    }
    
    total := 0
    for _, grade := range student.Grades {
        total += grade
    }
    
    return float64(total) / float64(len(student.Grades)), nil
}

// 7. หานักเรียนที่เรียนวิชาที่กำหนด
func (sm *StudentManager) GetStudentsBySubject(subject string) []Student {
    var result []Student
    
    for _, student := range sm.students {
        for _, s := range student.Subjects {
            if s == subject {
                result = append(result, student)
                break
            }
        }
    }
    
    return result
}

// 8. เรียงลำดับนักเรียนตามเกรดเฉลี่ย
func (sm *StudentManager) GetStudentsSortedByAverage() []StudentWithAverage {
    var studentsWithAvg []StudentWithAverage
    
    for _, student := range sm.students {
        if avg, err := sm.CalculateAverage(student.ID); err == nil {
            studentsWithAvg = append(studentsWithAvg, StudentWithAverage{
                Student: student,
                Average: avg,
            })
        }
    }
    
    // เรียงลำดับจากมากไปน้อย
    sort.Slice(studentsWithAvg, func(i, j int) bool {
        return studentsWithAvg[i].Average > studentsWithAvg[j].Average
    })
    
    return studentsWithAvg
}

// 9. ลบนักเรียน
func (sm *StudentManager) RemoveStudent(studentID int) error {
    if _, exists := sm.students[studentID]; !exists {
        return errors.New("student not found")
    }
    
    delete(sm.students, studentID)
    return nil
}

// 10. สร้างรายงานสรุป
func (sm *StudentManager) GenerateReport() {
    totalStudents := len(sm.students)
    
    if totalStudents == 0 {
        fmt.Println("No students in the system")
        return
    }
    
    // นับวิชาทั้งหมด
    subjectCount := make(map[string]int)
    totalGrades := 0
    gradeSum := 0
    
    for _, student := range sm.students {
        for _, subject := range student.Subjects {
            subjectCount[subject]++
        }
        
        for _, grade := range student.Grades {
            totalGrades++
            gradeSum += grade
        }
    }
    
    fmt.Printf("📊 Total Students: %d\n", totalStudents)
    fmt.Printf("📚 Total Grades Recorded: %d\n", totalGrades)
    
    if totalGrades > 0 {
        overallAverage := float64(gradeSum) / float64(totalGrades)
        fmt.Printf("📈 Overall Average: %.2f\n", overallAverage)
    }
    
    fmt.Println("\n📋 Subject Enrollment:")
    for subject, count := range subjectCount {
        fmt.Printf("  %s: %d students\n", subject, count)
    }
    
    // หาวิชาที่มีคนเรียนมากที่สุด
    var mostPopularSubject string
    maxCount := 0
    for subject, count := range subjectCount {
        if count > maxCount {
            maxCount = count
            mostPopularSubject = subject
        }
    }
    
    if mostPopularSubject != "" {
        fmt.Printf("\n🏆 Most Popular Subject: %s (%d students)\n", 
            mostPopularSubject, maxCount)
    }
    
    // แสดงนักเรียนที่มีเกรดเฉลี่ยสูงสุด
    sortedStudents := sm.GetStudentsSortedByAverage()
    if len(sortedStudents) > 0 {
        topStudent := sortedStudents[0]
        fmt.Printf("🥇 Top Student: %s (Average: %.2f)\n", 
            topStudent.Student.Name, topStudent.Average)
    }
}

// ฟังก์ชันทดสอบ
func testStudentManager(sm *StudentManager) {
    fmt.Println("=== Student Records Management System ===")

    // เพิ่มนักเรียน
    fmt.Println("\n=== Adding Students ===")
    alice := sm.AddStudent("Alice Johnson", 20, "alice@school.com")
    bob := sm.AddStudent("Bob Smith", 19, "bob@school.com")
    charlie := sm.AddStudent("Charlie Brown", 21, "charlie@school.com")

    fmt.Printf("Added: %s (ID: %d)\n", alice.Name, alice.ID)
    fmt.Printf("Added: %s (ID: %d)\n", bob.Name, bob.ID)
    fmt.Printf("Added: %s (ID: %d)\n", charlie.Name, charlie.ID)

    // เพิ่มวิชา
    fmt.Println("\n=== Adding Subjects ===")
    sm.AddSubject(alice.ID, "Math")
    sm.AddSubject(alice.ID, "Physics")
    sm.AddSubject(bob.ID, "Math")
    sm.AddSubject(bob.ID, "Biology")
    sm.AddSubject(charlie.ID, "Physics")
    sm.AddSubject(charlie.ID, "Chemistry")

    // เพิ่มคะแนน
    fmt.Println("\n=== Adding Grades ===")
    sm.AddGrade(alice.ID, "Math", 95)
    sm.AddGrade(alice.ID, "Physics", 88)
    sm.AddGrade(bob.ID, "Math", 82)
    sm.AddGrade(bob.ID, "Biology", 90)
    sm.AddGrade(charlie.ID, "Physics", 94)
    sm.AddGrade(charlie.ID, "Chemistry", 89)

    // คำนวณเกรดเฉลี่ย
    fmt.Println("\n=== Student Averages ===")
    if avg, err := sm.CalculateAverage(alice.ID); err == nil {
        fmt.Printf("Alice's average: %.2f\n", avg)
    }

    // หานักเรียนที่เรียน Math
    fmt.Println("\n=== Students taking Math ===")
    mathStudents := sm.GetStudentsBySubject("Math")
    for _, student := range mathStudents {
        fmt.Printf("- %s\n", student.Name)
    }

    // เรียงลำดับตามเกรดเฉลี่ย
    fmt.Println("\n=== Students sorted by average ===")
    sortedStudents := sm.GetStudentsSortedByAverage()
    for i, item := range sortedStudents {
        fmt.Printf("%d. %s: %.2f\n", i+1, item.Student.Name, item.Average)
    }

    // สร้างรายงาน
    fmt.Println("\n=== Summary Report ===")
    sm.GenerateReport()
}
```

</details>

## เคล็ดลับ
- ใช้ pointer receivers เมื่อต้องการแก้ไข struct
- ใช้ `errors.New()` เพื่อสร้าง error messages
- Maps ใน Go ต้องใช้ `make()` ก่อนใช้งาน
- ใช้ `sort.Slice()` เพื่อเรียงลำดับ slice ของ structs
- ตรวจสอบการมีอยู่ของ key ใน map ด้วย comma ok idiom