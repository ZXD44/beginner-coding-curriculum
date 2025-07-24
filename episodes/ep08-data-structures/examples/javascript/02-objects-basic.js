// ตัวอย่างการใช้งาน Objects พื้นฐานใน JavaScript

console.log("=== การสร้าง Objects ===");

// การสร้าง Object หลายแบบ
let person = {
    name: 'John',
    age: 25,
    city: 'Bangkok',
    isStudent: true
};

let emptyObject = {};

// สร้างด้วย Object constructor
let car = new Object();
car.brand = 'Toyota';
car.model = 'Camry';
car.year = 2023;

console.log("Person:", person);
console.log("Empty object:", emptyObject);
console.log("Car:", car);

console.log("\n=== การเข้าถึงข้อมูล ===");

// วิธีที่ 1: Dot notation
console.log("Name (dot):", person.name);       // 'John'
console.log("Age (dot):", person.age);         // 25

// วิธีที่ 2: Bracket notation
console.log("Name (bracket):", person['name']); // 'John'
console.log("City (bracket):", person['city']); // 'Bangkok'

// ใช้ตัวแปรเป็น key
let propertyName = 'isStudent';
console.log("Is student:", person[propertyName]); // true

// เข้าถึง property ที่ไม่มี
console.log("Country:", person.country);        // undefined

console.log("\n=== การแก้ไขและเพิ่มข้อมูล ===");

// แก้ไขข้อมูลที่มีอยู่
person.age = 26;
person['name'] = 'Jane';

// เพิ่ม property ใหม่
person.country = 'Thailand';
person['job'] = 'Developer';

console.log("After updates:", person);

console.log("\n=== การลบข้อมูล ===");

// ลบ property
delete person.isStudent;
console.log("After delete:", person);

// ตรวจสอบว่า property มีอยู่หรือไม่
console.log("Has age:", 'age' in person);       // true
console.log("Has isStudent:", 'isStudent' in person); // false

// ใช้ hasOwnProperty
console.log("Has name:", person.hasOwnProperty('name')); // true

console.log("\n=== การวนลูปผ่าน Object ===");

let student = {
    name: 'Alice',
    grade: 'A',
    subject: 'Math',
    score: 95
};

// วิธีที่ 1: for...in loop
console.log("For...in loop:");
for (let key in student) {
    console.log(`  ${key}: ${student[key]}`);
}

// วิธีที่ 2: Object.keys()
console.log("Object.keys():");
Object.keys(student).forEach(key => {
    console.log(`  ${key}: ${student[key]}`);
});

// วิธีที่ 3: Object.entries()
console.log("Object.entries():");
Object.entries(student).forEach(([key, value]) => {
    console.log(`  ${key}: ${value}`);
});

// วิธีที่ 4: Object.values()
console.log("Object.values():");
Object.values(student).forEach(value => {
    console.log(`  Value: ${value}`);
});

console.log("\n=== Object Methods ที่สำคัญ ===");

let product = {
    name: 'Laptop',
    price: 25000,
    category: 'Electronics'
};

// Object.keys() - ได้ array ของ keys
console.log("Keys:", Object.keys(product));     // ['name', 'price', 'category']

// Object.values() - ได้ array ของ values
console.log("Values:", Object.values(product)); // ['Laptop', 25000, 'Electronics']

// Object.entries() - ได้ array ของ [key, value] pairs
console.log("Entries:", Object.entries(product));

// Object.assign() - คัดลอกและรวม objects
let additionalInfo = { brand: 'Dell', warranty: '2 years' };
let fullProduct = Object.assign({}, product, additionalInfo);
console.log("Full product:", fullProduct);

// Spread operator (ES6+)
let updatedProduct = { ...product, price: 23000, inStock: true };
console.log("Updated product:", updatedProduct);

console.log("\n=== Nested Objects ===");

let company = {
    name: 'Tech Corp',
    address: {
        street: '123 Main St',
        city: 'Bangkok',
        country: 'Thailand',
        coordinates: {
            lat: 13.7563,
            lng: 100.5018
        }
    },
    employees: {
        count: 100,
        departments: ['IT', 'HR', 'Finance'],
        ceo: {
            name: 'John Smith',
            age: 45
        }
    }
};

// เข้าถึงข้อมูลซ้อน
console.log("Company name:", company.name);
console.log("City:", company.address.city);
console.log("Employee count:", company.employees.count);
console.log("CEO name:", company.employees.ceo.name);
console.log("Latitude:", company.address.coordinates.lat);

// แก้ไขข้อมูลซ้อน
company.address.postalCode = '10100';
company.employees.departments.push('Marketing');
company.employees.ceo.age = 46;

console.log("Updated company:", company);

console.log("\n=== ตัวอย่างการใช้งานจริง ===");

// ระบบจัดการนักเรียน
let classroom = {
    teacher: 'Mr. Johnson',
    subject: 'Mathematics',
    students: [
        { name: 'Alice', grade: 'A', score: 95 },
        { name: 'Bob', grade: 'B', score: 85 },
        { name: 'Charlie', grade: 'A', score: 92 }
    ],
    
    // Methods ใน Object
    addStudent: function(student) {
        this.students.push(student);
    },
    
    getAverageScore: function() {
        let total = this.students.reduce((sum, student) => sum + student.score, 0);
        return total / this.students.length;
    },
    
    getStudentsByGrade: function(grade) {
        return this.students.filter(student => student.grade === grade);
    }
};

console.log("Classroom:", classroom.teacher, "-", classroom.subject);
console.log("Students:", classroom.students);

// เพิ่มนักเรียนใหม่
classroom.addStudent({ name: 'Diana', grade: 'B', score: 88 });

// คำนวณคะแนนเฉลี่ย
console.log("Average score:", classroom.getAverageScore().toFixed(2));

// หานักเรียนเกรด A
let gradeAStudents = classroom.getStudentsByGrade('A');
console.log("Grade A students:", gradeAStudents);

console.log("\n=== JSON การแปลงข้อมูล ===");

let userData = {
    id: 1,
    username: 'john_doe',
    email: 'john@example.com',
    preferences: {
        theme: 'dark',
        language: 'th'
    }
};

// Object เป็น JSON string
let jsonString = JSON.stringify(userData);
console.log("JSON string:", jsonString);

// JSON string เป็น Object
let parsedObject = JSON.parse(jsonString);
console.log("Parsed object:", parsedObject);

// JSON string แบบสวยงาม
let prettyJson = JSON.stringify(userData, null, 2);
console.log("Pretty JSON:\n", prettyJson);