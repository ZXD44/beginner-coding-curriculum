# Exercise 5: Student Management System

## จุดประสงค์
สร้างระบบจัดการข้อมูลนักเรียนที่ซับซ้อนขึ้น เพื่อฝึกการใช้งาน Data Structures ในสถานการณ์จริง

## โจทย์

```javascript
// ข้อมูลนักเรียนเริ่มต้น
let students = [
    {
        id: 1,
        name: 'Alice Johnson',
        age: 20,
        email: 'alice@school.com',
        subjects: ['Math', 'Physics', 'Chemistry'],
        grades: { Math: 95, Physics: 88, Chemistry: 92 }
    },
    {
        id: 2,
        name: 'Bob Smith',
        age: 19,
        email: 'bob@school.com',
        subjects: ['Math', 'Biology', 'English'],
        grades: { Math: 82, Biology: 90, English: 85 }
    }
];

// 1. สร้างฟังก์ชันเพิ่มนักเรียนใหม่
function addStudent(students, studentData) {
    // สร้าง ID ใหม่โดยหา ID สูงสุด + 1
    // เขียนโค้ดที่นี่
}

// 2. สร้างฟังก์ชันหานักเรียนตาม ID
function findStudentById(students, id) {
    // เขียนโค้ดที่นี่
}

// 3. สร้างฟังก์ชันคำนวณเกรดเฉลี่ยของนักเรียนแต่ละคน
function calculateStudentAverage(student) {
    // เขียนโค้ดที่นี่
}

// 4. สร้างฟังก์ชันหานักเรียนที่เรียนวิชาที่กำหนด
function getStudentsBySubject(students, subject) {
    // เขียนโค้ดที่นี่
}

// 5. สร้างฟังก์ชันเรียงลำดับนักเรียนตามเกรดเฉลี่ย
function sortStudentsByAverage(students) {
    // เขียนโค้ดที่นี่
}

// 6. สร้างฟังก์ชันอัพเดทเกรดของนักเรียน
function updateGrade(students, studentId, subject, newGrade) {
    // เขียนโค้ดที่นี่
}

// 7. สร้างฟังก์ชันสร้างรายงานสรุป
function generateReport(students) {
    // แสดงข้อมูลสรุป: จำนวนนักเรียน, เกรดเฉลี่ยรวม, วิชาที่มีคนเรียนมากที่สุด
    // เขียนโค้ดที่นี่
}

// ทดสอบการใช้งาน
console.log("=== Initial Students ===");
students.forEach(student => {
    console.log(`${student.name}: Average = ${calculateStudentAverage(student).toFixed(2)}`);
});

console.log("\n=== Adding New Student ===");
addStudent(students, {
    name: 'Charlie Brown',
    age: 21,
    email: 'charlie@school.com',
    subjects: ['Physics', 'Chemistry', 'Math'],
    grades: { Physics: 94, Chemistry: 89, Math: 91 }
});

console.log("\n=== Students Taking Math ===");
let mathStudents = getStudentsBySubject(students, 'Math');
mathStudents.forEach(student => console.log(student.name));

console.log("\n=== Updating Grade ===");
updateGrade(students, 1, 'Math', 98);

console.log("\n=== Students Sorted by Average ===");
let sortedStudents = sortStudentsByAverage(students);
sortedStudents.forEach(student => {
    console.log(`${student.name}: ${calculateStudentAverage(student).toFixed(2)}`);
});

console.log("\n=== Report ===");
generateReport(students);
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

```javascript
// ข้อมูลนักเรียนเริ่มต้น
let students = [
    {
        id: 1,
        name: 'Alice Johnson',
        age: 20,
        email: 'alice@school.com',
        subjects: ['Math', 'Physics', 'Chemistry'],
        grades: { Math: 95, Physics: 88, Chemistry: 92 }
    },
    {
        id: 2,
        name: 'Bob Smith',
        age: 19,
        email: 'bob@school.com',
        subjects: ['Math', 'Biology', 'English'],
        grades: { Math: 82, Biology: 90, English: 85 }
    }
];

// 1. สร้างฟังก์ชันเพิ่มนักเรียนใหม่
function addStudent(students, studentData) {
    const maxId = students.length > 0 ? Math.max(...students.map(s => s.id)) : 0;
    const newStudent = {
        id: maxId + 1,
        ...studentData
    };
    students.push(newStudent);
    return newStudent;
}

// 2. สร้างฟังก์ชันหานักเรียนตาม ID
function findStudentById(students, id) {
    return students.find(student => student.id === id);
}

// 3. สร้างฟังก์ชันคำนวณเกรดเฉลี่ยของนักเรียนแต่ละคน
function calculateStudentAverage(student) {
    const grades = Object.values(student.grades);
    return grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
}

// 4. สร้างฟังก์ชันหานักเรียนที่เรียนวิชาที่กำหนด
function getStudentsBySubject(students, subject) {
    return students.filter(student => student.subjects.includes(subject));
}

// 5. สร้างฟังก์ชันเรียงลำดับนักเรียนตามเกรดเฉลี่ย
function sortStudentsByAverage(students) {
    return [...students].sort((a, b) => {
        return calculateStudentAverage(b) - calculateStudentAverage(a);
    });
}

// 6. สร้างฟังก์ชันอัพเดทเกรดของนักเรียน
function updateGrade(students, studentId, subject, newGrade) {
    const student = findStudentById(students, studentId);
    if (student && student.subjects.includes(subject)) {
        student.grades[subject] = newGrade;
        return true;
    }
    return false;
}

// 7. สร้างฟังก์ชันสร้างรายงานสรุป
function generateReport(students) {
    const totalStudents = students.length;
    
    // คำนวณเกรดเฉลี่ยรวม
    const allAverages = students.map(calculateStudentAverage);
    const overallAverage = allAverages.reduce((sum, avg) => sum + avg, 0) / totalStudents;
    
    // หาวิชาที่มีคนเรียนมากที่สุด
    const subjectCount = {};
    students.forEach(student => {
        student.subjects.forEach(subject => {
            subjectCount[subject] = (subjectCount[subject] || 0) + 1;
        });
    });
    
    const mostPopularSubject = Object.keys(subjectCount).reduce((a, b) => 
        subjectCount[a] > subjectCount[b] ? a : b
    );
    
    console.log(`Total Students: ${totalStudents}`);
    console.log(`Overall Average: ${overallAverage.toFixed(2)}`);
    console.log(`Most Popular Subject: ${mostPopularSubject} (${subjectCount[mostPopularSubject]} students)`);
    console.log(`Subject Distribution:`, subjectCount);
}

// ทดสอบการใช้งาน
console.log("=== Initial Students ===");
students.forEach(student => {
    console.log(`${student.name}: Average = ${calculateStudentAverage(student).toFixed(2)}`);
});

console.log("\n=== Adding New Student ===");
addStudent(students, {
    name: 'Charlie Brown',
    age: 21,
    email: 'charlie@school.com',
    subjects: ['Physics', 'Chemistry', 'Math'],
    grades: { Physics: 94, Chemistry: 89, Math: 91 }
});

console.log("\n=== Students Taking Math ===");
let mathStudents = getStudentsBySubject(students, 'Math');
mathStudents.forEach(student => console.log(student.name));

console.log("\n=== Updating Grade ===");
updateGrade(students, 1, 'Math', 98);

console.log("\n=== Students Sorted by Average ===");
let sortedStudents = sortStudentsByAverage(students);
sortedStudents.forEach(student => {
    console.log(`${student.name}: ${calculateStudentAverage(student).toFixed(2)}`);
});

console.log("\n=== Report ===");
generateReport(students);
```

</details>