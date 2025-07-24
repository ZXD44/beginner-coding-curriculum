# Exercise 6: Data Analysis with Arrays and Objects

## จุดประสงค์
ฝึกการวิเคราะห์ข้อมูลโดยใช้ Arrays และ Objects ในสถานการณ์จริง

## โจทย์

```javascript
// ข้อมูลยอดขายรายเดือน
const salesData = [
    { month: 'Jan', sales: 120000, expenses: 80000, region: 'North' },
    { month: 'Feb', sales: 135000, expenses: 85000, region: 'North' },
    { month: 'Mar', sales: 150000, expenses: 90000, region: 'South' },
    { month: 'Apr', sales: 140000, expenses: 88000, region: 'South' },
    { month: 'May', sales: 160000, expenses: 95000, region: 'North' },
    { month: 'Jun', sales: 175000, expenses: 100000, region: 'South' }
];

// 1. คำนวณกำไรของแต่ละเดือน
function calculateProfit(data) {
    // เขียนโค้ดที่นี่
}

// 2. หาเดือนที่มียอดขายสูงสุด
function findBestSalesMonth(data) {
    // เขียนโค้ดที่นี่
}

// 3. คำนวณยอดขายเฉลี่ยต่อเดือน
function calculateAverageSales(data) {
    // เขียนโค้ดที่นี่
}

// 4. จัดกลุ่มข้อมูลตาม region
function groupByRegion(data) {
    // เขียนโค้ดที่นี่
}

// 5. สร้างรายงานสรุป
function generateSummaryReport(data) {
    // เขียนโค้ดที่นี่
}

// ทดสอบการใช้งาน
console.log("=== Profit Analysis ===");
const profits = calculateProfit(salesData);
console.log(profits);

console.log("\n=== Best Sales Month ===");
const bestMonth = findBestSalesMonth(salesData);
console.log(bestMonth);

console.log("\n=== Average Sales ===");
const avgSales = calculateAverageSales(salesData);
console.log(`Average monthly sales: ${avgSales.toLocaleString()} บาท`);

console.log("\n=== Regional Analysis ===");
const regionalData = groupByRegion(salesData);
console.log(regionalData);

console.log("\n=== Summary Report ===");
generateSummaryReport(salesData);
```

## คำตอบ

<details>
<summary>คลิกเพื่อดูคำตอบ</summary>

```javascript
// ข้อมูลยอดขายรายเดือน
const salesData = [
    { month: 'Jan', sales: 120000, expenses: 80000, region: 'North' },
    { month: 'Feb', sales: 135000, expenses: 85000, region: 'North' },
    { month: 'Mar', sales: 150000, expenses: 90000, region: 'South' },
    { month: 'Apr', sales: 140000, expenses: 88000, region: 'South' },
    { month: 'May', sales: 160000, expenses: 95000, region: 'North' },
    { month: 'Jun', sales: 175000, expenses: 100000, region: 'South' }
];

// 1. คำนวณกำไรของแต่ละเดือน
function calculateProfit(data) {
    return data.map(item => ({
        month: item.month,
        profit: item.sales - item.expenses,
        profitMargin: ((item.sales - item.expenses) / item.sales * 100).toFixed(2) + '%'
    }));
}

// 2. หาเดือนที่มียอดขายสูงสุด
function findBestSalesMonth(data) {
    return data.reduce((best, current) => 
        current.sales > best.sales ? current : best
    );
}

// 3. คำนวณยอดขายเฉลี่ยต่อเดือน
function calculateAverageSales(data) {
    const totalSales = data.reduce((sum, item) => sum + item.sales, 0);
    return totalSales / data.length;
}

// 4. จัดกลุ่มข้อมูลตาม region
function groupByRegion(data) {
    const grouped = data.reduce((acc, item) => {
        if (!acc[item.region]) {
            acc[item.region] = [];
        }
        acc[item.region].push(item);
        return acc;
    }, {});

    // คำนวณสถิติของแต่ละ region
    const result = {};
    for (let region in grouped) {
        const regionData = grouped[region];
        const totalSales = regionData.reduce((sum, item) => sum + item.sales, 0);
        const totalExpenses = regionData.reduce((sum, item) => sum + item.expenses, 0);
        
        result[region] = {
            months: regionData.length,
            totalSales: totalSales,
            totalExpenses: totalExpenses,
            totalProfit: totalSales - totalExpenses,
            averageSales: totalSales / regionData.length,
            data: regionData
        };
    }
    
    return result;
}

// 5. สร้างรายงานสรุป
function generateSummaryReport(data) {
    const totalSales = data.reduce((sum, item) => sum + item.sales, 0);
    const totalExpenses = data.reduce((sum, item) => sum + item.expenses, 0);
    const totalProfit = totalSales - totalExpenses;
    
    const bestMonth = findBestSalesMonth(data);
    const worstMonth = data.reduce((worst, current) => 
        current.sales < worst.sales ? current : worst
    );
    
    const regionalData = groupByRegion(data);
    
    console.log("📊 SALES SUMMARY REPORT");
    console.log("=" .repeat(50));
    console.log(`📈 Total Sales: ${totalSales.toLocaleString()} บาท`);
    console.log(`💰 Total Expenses: ${totalExpenses.toLocaleString()} บาท`);
    console.log(`💵 Total Profit: ${totalProfit.toLocaleString()} บาท`);
    console.log(`📊 Profit Margin: ${(totalProfit/totalSales*100).toFixed(2)}%`);
    console.log(`📅 Period: ${data.length} months`);
    
    console.log("\n🏆 PERFORMANCE HIGHLIGHTS");
    console.log("-".repeat(30));
    console.log(`🥇 Best Month: ${bestMonth.month} (${bestMonth.sales.toLocaleString()} บาท)`);
    console.log(`📉 Worst Month: ${worstMonth.month} (${worstMonth.sales.toLocaleString()} บาท)`);
    
    console.log("\n🌍 REGIONAL BREAKDOWN");
    console.log("-".repeat(30));
    for (let region in regionalData) {
        const data = regionalData[region];
        console.log(`📍 ${region} Region:`);
        console.log(`   Sales: ${data.totalSales.toLocaleString()} บาท`);
        console.log(`   Profit: ${data.totalProfit.toLocaleString()} บาท`);
        console.log(`   Avg/Month: ${data.averageSales.toLocaleString()} บาท`);
    }
}

// ทดสอบการใช้งาน
console.log("=== Profit Analysis ===");
const profits = calculateProfit(salesData);
console.log(profits);

console.log("\n=== Best Sales Month ===");
const bestMonth = findBestSalesMonth(salesData);
console.log(bestMonth);

console.log("\n=== Average Sales ===");
const avgSales = calculateAverageSales(salesData);
console.log(`Average monthly sales: ${avgSales.toLocaleString()} บาท`);

console.log("\n=== Regional Analysis ===");
const regionalData = groupByRegion(salesData);
console.log(regionalData);

console.log("\n=== Summary Report ===");
generateSummaryReport(salesData);
```

</details>