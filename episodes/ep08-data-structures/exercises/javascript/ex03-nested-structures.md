# Exercise 3: Nested Structures

## จุดประสงค์
ฝึกการใช้งาน Nested Data Structures (Array ของ Objects, Object ที่มี Arrays, Object ซ้อน Object)

## โจทย์

### 3.1 Array ของ Objects
สร้างและจัดการ Array ที่มี Objects เป็นสมาชิก

```javascript
// สร้าง Array ของนักเรียน (อย่างน้อย 3 คน)
let students = [
    // เขียนโค้ดที่นี่ - แต่ละ Object ควรมี: name, age, grade, score
];

// แสดงชื่อนักเรียนทุกคน
console.log("All students:");
// เขียนโค้ดที่นี่

// หานักเรียนที่ได้เกรด A
let gradeAStudents = // เขียนโค้ดที่นี่

// คำนวณคะแนนเฉลี่ยของนักเรียนทั้งหมด
let averageScore = // เขียนโค้ดที่นี่

console.log("Grade A students:", gradeAStudents);
console.log("Average score:", averageScore);
```

### 3.2 Object ที่มี Arrays
สร้าง Object ที่มี Arrays เป็น properties

```javascript
// สร้าง Object ของห้องเรียน
let classroom = {
    teacher: 'Ms. Johnson',
    subject: 'Mathematics',
    students: ['Alice', 'Bob', 'Charlie'],
    grades: [95, 87, 92]
};

// เพิ่มนักเรียนใหม่ 'Diana' พร้อมคะแนน 89
// เขียนโค้ดที่นี่

// หาคะแนนสูงสุดและต่ำสุด
let maxGrade = // เขียนโค้ดที่นี่
let minGrade = // เขียนโค้ดที่นี่

// สร้าง Array ที่รวมชื่อนักเรียนกับคะแนน
let studentGrades = // เขียนโค้ดที่นี่ (ใช้ map หรือ loop)

console.log("Updated classroom:", classroom);
console.log("Max grade:", maxGrade);
console.log("Min grade:", minGrade);
console.log("Student grades:", studentGrades);
```

### 3.3 Object ซ้อน Object
สร้างและจัดการ Object ที่มี Object ซ้อนอยู่ข้างใน

```javascript
// สร้าง Object ของบริษัท
let company = {
    name: 'Tech Solutions',
    address: {
        street: '123 Innovation St',
        city: 'Bangkok',
        country: 'Thailand'
    },
    employees: {
        total: 50,
        departments: {
            engineering: 20,
            marketing: 15,
            hr: 10,
            finance: 5
        }
    }
};

// เข้าถึงและแสดงข้อมูลซ้อน
console.log("Company name:", /* เขียนโค้ดที่นี่ */);
console.log("City:", /* เขียนโค้ดที่นี่ */);
console.log("Engineering employees:", /* เขียนโค้ดที่นี่ */);

// เพิ่มแผนก sales ที่มีพนักงาน 8 คน
// เขียนโค้ดที่นี่

// อัพเดทจำนวนพนักงานรวม
// เขียนโค้ดที่นี่

// สร้างฟังก์ชันคำนวณเปอร์เซ็นต์พนักงานในแต่ละแผนก
function calculateDepartmentPercentages(company) {
    // เขียนโค้ดที่นี่
}

let percentages = calculateDepartmentPercentages(company);
console.log("Department percentages:", percentages);
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

### 3.1 Array ของ Objects
```javascript
// สร้าง Array ของนักเรียน
let students = [
    { name: 'Alice', age: 20, grade: 'A', score: 95 },
    { name: 'Bob', age: 19, grade: 'B', score: 87 },
    { name: 'Charlie', age: 21, grade: 'A', score: 92 },
    { name: 'Diana', age: 20, grade: 'B', score: 89 }
];

// แสดงชื่อนักเรียนทุกคน
console.log("All students:");
students.forEach(student => {
    console.log(`- ${student.name} (Age: ${student.age}, Grade: ${student.grade})`);
});

// หานักเรียนที่ได้เกรด A
let gradeAStudents = students.filter(student => student.grade === 'A');

// คำนวณคะแนนเฉลี่ยของนักเรียนทั้งหมด
let totalScore = students.reduce((sum, student) => sum + student.score, 0);
let averageScore = totalScore / students.length;

console.log("Grade A students:", gradeAStudents);
console.log("Average score:", averageScore.toFixed(2));
```

### 3.2 Object ที่มี Arrays
```javascript
let classroom = {
    teacher: 'Ms. Johnson',
    subject: 'Mathematics',
    students: ['Alice', 'Bob', 'Charlie'],
    grades: [95, 87, 92]
};

// เพิ่มนักเรียนใหม่ 'Diana' พร้อมคะแนน 89
classroom.students.push('Diana');
classroom.grades.push(89);

// หาคะแนนสูงสุดและต่ำสุด
let maxGrade = Math.max(...classroom.grades);
let minGrade = Math.min(...classroom.grades);

// สร้าง Array ที่รวมชื่อนักเรียนกับคะแนน
let studentGrades = classroom.students.map((student, index) => ({
    name: student,
    grade: classroom.grades[index]
}));

console.log("Updated classroom:", classroom);
console.log("Max grade:", maxGrade);
console.log("Min grade:", minGrade);
console.log("Student grades:", studentGrades);
```

### 3.3 Object ซ้อน Object
```javascript
let company = {
    name: 'Tech Solutions',
    address: {
        street: '123 Innovation St',
        city: 'Bangkok',
        country: 'Thailand'
    },
    employees: {
        total: 50,
        departments: {
            engineering: 20,
            marketing: 15,
            hr: 10,
            finance: 5
        }
    }
};

// เข้าถึงและแสดงข้อมูลซ้อน
console.log("Company name:", company.name);
console.log("City:", company.address.city);
console.log("Engineering employees:", company.employees.departments.engineering);

// เพิ่มแผนก sales ที่มีพนักงาน 8 คน
company.employees.departments.sales = 8;

// อัพเดทจำนวนพนักงานรวม
company.employees.total = 58;

// สร้างฟังก์ชันคำนวณเปอร์เซ็นต์พนักงานในแต่ละแผนก
function calculateDepartmentPercentages(company) {
    const departments = company.employees.departments;
    const total = company.employees.total;
    const percentages = {};
    
    for (let dept in departments) {
        percentages[dept] = ((departments[dept] / total) * 100).toFixed(2) + '%';
    }
    
    return percentages;
}

let percentages = calculateDepartmentPercentages(company);
console.log("Department percentages:", percentages);
```

</details>

## เคล็ดลับ
- ใช้ dot notation หลายชั้นเพื่อเข้าถึงข้อมูลซ้อน เช่น `obj.prop1.prop2`
- Array methods เช่น `filter()`, `map()`, `reduce()` มีประโยชน์มากในการจัดการ Array ของ Objects
- ใช้ `Math.max()` และ `Math.min()` กับ spread operator เพื่อหาค่าสูงสุดและต่ำสุดใน Array
- การรวมข้อมูลจาก Arrays หลายตัวสามารถใช้ `map()` กับ index ได้