// ตัวอย่างการใช้งาน Nested Structures ใน JavaScript

console.log("=== Array ของ Objects ===");

// ข้อมูลนักเรียน
let students = [
    {
        id: 1,
        name: 'Alice Johnson',
        age: 20,
        grade: 'A',
        subjects: ['Math', 'Physics', 'Chemistry'],
        scores: { math: 95, physics: 88, chemistry: 92 }
    },
    {
        id: 2,
        name: 'Bob Smith',
        age: 19,
        grade: 'B',
        subjects: ['Math', 'Biology', 'English'],
        scores: { math: 82, biology: 90, english: 85 }
    },
    {
        id: 3,
        name: 'Charlie Brown',
        age: 21,
        grade: 'A',
        subjects: ['Physics', 'Chemistry', 'Math'],
        scores: { physics: 94, chemistry: 89, math: 91 }
    }
];

console.log("Students data:", students);

// เข้าถึงข้อมูลซ้อน
console.log("\n=== การเข้าถึงข้อมูลซ้อน ===");
console.log("First student name:", students[0].name);
console.log("Second student's first subject:", students[1].subjects[0]);
console.log("Third student's math score:", students[2].scores.math);

// วนลูปผ่าน array ของ objects
console.log("\n=== การวนลูปผ่านข้อมูล ===");
students.forEach((student, index) => {
    console.log(`Student ${index + 1}:`);
    console.log(`  Name: ${student.name}`);
    console.log(`  Age: ${student.age}`);
    console.log(`  Grade: ${student.grade}`);
    console.log(`  Subjects: ${student.subjects.join(', ')}`);
    
    // วนลูปผ่าน scores object
    console.log(`  Scores:`);
    for (let subject in student.scores) {
        console.log(`    ${subject}: ${student.scores[subject]}`);
    }
    console.log('');
});

// การกรองและค้นหาข้อมูล
console.log("=== การกรองและค้นหาข้อมูล ===");

// หานักเรียนเกรด A
let gradeAStudents = students.filter(student => student.grade === 'A');
console.log("Grade A students:", gradeAStudents.map(s => s.name));

// หานักเรียนที่เรียน Math
let mathStudents = students.filter(student => student.subjects.includes('Math'));
console.log("Math students:", mathStudents.map(s => s.name));

// หานักเรียนที่อายุมากกว่า 19
let olderStudents = students.filter(student => student.age > 19);
console.log("Students older than 19:", olderStudents.map(s => `${s.name} (${s.age})`));

// หานักเรียนตาม ID
function findStudentById(id) {
    return students.find(student => student.id === id);
}

let foundStudent = findStudentById(2);
console.log("Student with ID 2:", foundStudent ? foundStudent.name : 'Not found');

console.log("\n=== Object ที่มี Arrays ===");

// ข้อมูลห้องเรียน
let classroom = {
    teacher: 'Ms. Anderson',
    subject: 'Computer Science',
    room: 'CS-101',
    schedule: {
        days: ['Monday', 'Wednesday', 'Friday'],
        time: '09:00-10:30',
        semester: 'Fall 2024'
    },
    students: ['Alice', 'Bob', 'Charlie', 'Diana'],
    assignments: [
        {
            title: 'Programming Basics',
            dueDate: '2024-02-15',
            maxScore: 100,
            submissions: [
                { student: 'Alice', score: 95, submitted: true },
                { student: 'Bob', score: 88, submitted: true },
                { student: 'Charlie', score: 0, submitted: false }
            ]
        },
        {
            title: 'Data Structures',
            dueDate: '2024-02-28',
            maxScore: 100,
            submissions: [
                { student: 'Alice', score: 92, submitted: true },
                { student: 'Bob', score: 85, submitted: true },
                { student: 'Charlie', score: 90, submitted: true }
            ]
        }
    ]
};

console.log("Classroom info:");
console.log(`Teacher: ${classroom.teacher}`);
console.log(`Subject: ${classroom.subject}`);
console.log(`Schedule: ${classroom.schedule.days.join(', ')} at ${classroom.schedule.time}`);
console.log(`Students: ${classroom.students.join(', ')}`);

// วิเคราะห์ข้อมูลการส่งงาน
console.log("\n=== การวิเคราะห์ข้อมูลการส่งงาน ===");

classroom.assignments.forEach((assignment, index) => {
    console.log(`\nAssignment ${index + 1}: ${assignment.title}`);
    console.log(`Due date: ${assignment.dueDate}`);
    
    // คำนวณสถิติ
    let submittedCount = assignment.submissions.filter(sub => sub.submitted).length;
    let totalScore = assignment.submissions
        .filter(sub => sub.submitted)
        .reduce((sum, sub) => sum + sub.score, 0);
    let averageScore = submittedCount > 0 ? totalScore / submittedCount : 0;
    
    console.log(`Submitted: ${submittedCount}/${assignment.submissions.length}`);
    console.log(`Average score: ${averageScore.toFixed(2)}`);
    
    // รายละเอียดการส่งงาน
    assignment.submissions.forEach(submission => {
        let status = submission.submitted ? `Score: ${submission.score}` : 'Not submitted';
        console.log(`  ${submission.student}: ${status}`);
    });
});

console.log("\n=== Object ซ้อน Object ===");

// ข้อมูลบริษัท
let company = {
    name: 'TechCorp Solutions',
    founded: 2020,
    headquarters: {
        address: {
            street: '123 Innovation Drive',
            city: 'Bangkok',
            country: 'Thailand',
            postalCode: '10110'
        },
        contact: {
            phone: '+66-2-123-4567',
            email: 'info@techcorp.com',
            website: 'www.techcorp.com'
        }
    },
    departments: {
        engineering: {
            manager: 'John Smith',
            employees: 25,
            budget: 2500000,
            projects: ['Web Platform', 'Mobile App', 'AI System']
        },
        marketing: {
            manager: 'Sarah Johnson',
            employees: 8,
            budget: 800000,
            campaigns: ['Social Media', 'Content Marketing', 'SEO']
        },
        hr: {
            manager: 'Mike Wilson',
            employees: 5,
            budget: 400000,
            responsibilities: ['Recruitment', 'Training', 'Employee Relations']
        }
    },
    financials: {
        revenue: {
            2022: 15000000,
            2023: 18500000,
            2024: 22000000
        },
        expenses: {
            2022: 12000000,
            2023: 14500000,
            2024: 17000000
        }
    }
};

console.log("Company Overview:");
console.log(`Name: ${company.name}`);
console.log(`Founded: ${company.founded}`);
console.log(`Location: ${company.headquarters.address.city}, ${company.headquarters.address.country}`);
console.log(`Contact: ${company.headquarters.contact.email}`);

// วิเคราะห์ข้อมูลแผนก
console.log("\n=== Department Analysis ===");
for (let deptName in company.departments) {
    let dept = company.departments[deptName];
    console.log(`\n${deptName.toUpperCase()} Department:`);
    console.log(`  Manager: ${dept.manager}`);
    console.log(`  Employees: ${dept.employees}`);
    console.log(`  Budget: $${dept.budget.toLocaleString()}`);
    
    if (dept.projects) {
        console.log(`  Projects: ${dept.projects.join(', ')}`);
    }
    if (dept.campaigns) {
        console.log(`  Campaigns: ${dept.campaigns.join(', ')}`);
    }
    if (dept.responsibilities) {
        console.log(`  Responsibilities: ${dept.responsibilities.join(', ')}`);
    }
}

// วิเคราะห์ข้อมูลการเงิน
console.log("\n=== Financial Analysis ===");
let years = Object.keys(company.financials.revenue);
years.forEach(year => {
    let revenue = company.financials.revenue[year];
    let expenses = company.financials.expenses[year];
    let profit = revenue - expenses;
    let profitMargin = ((profit / revenue) * 100).toFixed(2);
    
    console.log(`${year}:`);
    console.log(`  Revenue: $${revenue.toLocaleString()}`);
    console.log(`  Expenses: $${expenses.toLocaleString()}`);
    console.log(`  Profit: $${profit.toLocaleString()}`);
    console.log(`  Profit Margin: ${profitMargin}%`);
});

console.log("\n=== การจัดการข้อมูลซับซ้อน ===");

// ฟังก์ชันช่วยในการจัดการข้อมูล
function getTotalEmployees(company) {
    return Object.values(company.departments)
        .reduce((total, dept) => total + dept.employees, 0);
}

function getTotalBudget(company) {
    return Object.values(company.departments)
        .reduce((total, dept) => total + dept.budget, 0);
}

function getRevenueGrowth(financials) {
    let years = Object.keys(financials.revenue).sort();
    let growthRates = [];
    
    for (let i = 1; i < years.length; i++) {
        let currentYear = years[i];
        let previousYear = years[i - 1];
        let currentRevenue = financials.revenue[currentYear];
        let previousRevenue = financials.revenue[previousYear];
        let growthRate = ((currentRevenue - previousRevenue) / previousRevenue * 100).toFixed(2);
        
        growthRates.push({
            year: currentYear,
            growthRate: `${growthRate}%`
        });
    }
    
    return growthRates;
}

console.log("Company Statistics:");
console.log(`Total Employees: ${getTotalEmployees(company)}`);
console.log(`Total Budget: $${getTotalBudget(company).toLocaleString()}`);

let growthRates = getRevenueGrowth(company.financials);
console.log("Revenue Growth:");
growthRates.forEach(item => {
    console.log(`  ${item.year}: ${item.growthRate}`);
});

console.log("\n=== การเพิ่มและแก้ไขข้อมูลซ้อน ===");

// เพิ่มแผนกใหม่
company.departments.sales = {
    manager: 'Lisa Chen',
    employees: 12,
    budget: 600000,
    targets: ['Q1: $5M', 'Q2: $6M', 'Q3: $7M', 'Q4: $8M']
};

// เพิ่มโปรเจกต์ใหม่ให้แผนก engineering
company.departments.engineering.projects.push('Blockchain Platform');

// อัพเดทข้อมูลการเงินปี 2024
company.financials.revenue[2024] = 25000000;
company.financials.expenses[2024] = 19000000;

// เพิ่มข้อมูลติดต่อเพิ่มเติม
company.headquarters.contact.socialMedia = {
    facebook: 'facebook.com/techcorp',
    twitter: '@techcorp',
    linkedin: 'linkedin.com/company/techcorp'
};

console.log("Updated company data:");
console.log(`New department added: Sales (Manager: ${company.departments.sales.manager})`);
console.log(`Engineering projects: ${company.departments.engineering.projects.join(', ')}`);
console.log(`2024 Profit: $${(company.financials.revenue[2024] - company.financials.expenses[2024]).toLocaleString()}`);
console.log(`Social Media: ${Object.keys(company.headquarters.contact.socialMedia).join(', ')}`);