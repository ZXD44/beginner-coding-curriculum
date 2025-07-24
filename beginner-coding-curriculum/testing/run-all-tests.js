/**
 * Test Runner - รันการทดสอบทั้งหมดสำหรับหลักสูตร
 * ทดสอบเนื้อหา ตัวอย่างโค้ด และระบบโจทย์ฝึกหัด
 */

const ContentValidator = require('./content-validator');
const ExerciseTester = require('./exercise-tester');
const fs = require('fs');
const path = require('path');

class TestRunner {
    constructor() {
        this.results = {
            contentValidation: null,
            exerciseTesting: null,
            overallStatus: 'pending',
            startTime: null,
            endTime: null,
            duration: null
        };
    }

    /**
     * รันการทดสอบทั้งหมด
     */
    async runAllTests() {
        console.log('🚀 เริ่มการทดสอบหลักสูตรทั้งหมด...');
        console.log('='.repeat(60));
        
        this.results.startTime = new Date();
        
        try {
            // ทดสอบเนื้อหาและตัวอย่างโค้ด
            console.log('\n📚 Phase 1: Content Validation');
            console.log('-'.repeat(40));
            const contentValidator = new ContentValidator();
            await contentValidator.validateAll();
            this.results.contentValidation = contentValidator.results;
            
            // ทดสอบระบบโจทย์ฝึกหัด
            console.log('\n🏋️ Phase 2: Exercise Testing');
            console.log('-'.repeat(40));
            const exerciseTester = new ExerciseTester();
            await exerciseTester.testAll();
            this.results.exerciseTesting = exerciseTester.results;
            
            // สร้างรายงานรวม
            this.results.endTime = new Date();
            this.results.duration = this.results.endTime - this.results.startTime;
            
            this.generateFinalReport();
            
        } catch (error) {
            console.error('❌ เกิดข้อผิดพลาดในการทดสอบ:', error.message);
            this.results.overallStatus = 'error';
            this.results.error = error.message;
        }
    }

    /**
     * สร้างรายงานสรุปผลรวม
     */
    generateFinalReport() {
        console.log('\n📊 รายงานสรุปผลการทดสอบทั้งหมด');
        console.log('='.repeat(60));
        
        // คำนวณสถิติรวม
        const stats = this.calculateOverallStats();
        
        // แสดงสรุปผล
        console.log(`\n⏱️  เวลาที่ใช้: ${Math.round(this.results.duration / 1000)} วินาที`);
        console.log(`\n📈 สถิติรวม:`);
        console.log(`  รายการทั้งหมด: ${stats.totalItems}`);
        console.log(`  ผ่านการทดสอบ: ${stats.passedItems}`);
        console.log(`  ข้อผิดพลาด: ${stats.totalErrors}`);
        console.log(`  คำเตือน: ${stats.totalWarnings}`);
        console.log(`  อัตราความสำเร็จ: ${stats.successRate}%`);
        
        // กำหนดสถานะรวม
        this.results.overallStatus = this.determineOverallStatus(stats);
        
        // แสดงสถานะรวม
        console.log(`\n🎯 สถานะรวม: ${this.getStatusEmoji(this.results.overallStatus)} ${this.results.overallStatus.toUpperCase()}`);
        
        // แสดงรายละเอียดแต่ละส่วน
        this.showDetailedResults();
        
        // แสดงคำแนะนำ
        this.showRecommendations(stats);
        
        // บันทึกรายงานรวม
        this.saveFinalReport();
    }

    /**
     * คำนวณสถิติรวม
     */
    calculateOverallStats() {
        const stats = {
            totalItems: 0,
            passedItems: 0,
            totalErrors: 0,
            totalWarnings: 0,
            successRate: 0
        };

        // สถิติจาก Content Validation
        if (this.results.contentValidation) {
            const contentStats = this.getContentStats();
            stats.totalItems += contentStats.total;
            stats.passedItems += contentStats.passed;
            stats.totalErrors += contentStats.errors;
            stats.totalWarnings += contentStats.warnings;
        }

        // สถิติจาก Exercise Testing
        if (this.results.exerciseTesting) {
            const exerciseStats = this.getExerciseStats();
            stats.totalItems += exerciseStats.total;
            stats.passedItems += exerciseStats.passed;
            stats.totalErrors += exerciseStats.errors;
            stats.totalWarnings += exerciseStats.warnings;
        }

        // คำนวณอัตราความสำเร็จ
        stats.successRate = stats.totalItems > 0 ? 
            Math.round((stats.passedItems / stats.totalItems) * 100) : 100;

        return stats;
    }

    /**
     * หาสถิติจาก Content Validation
     */
    getContentStats() {
        const content = this.results.contentValidation;
        const stats = { total: 0, passed: 0, errors: 0, warnings: 0 };

        // Episodes
        content.episodes.forEach(ep => {
            stats.total++;
            if (ep.status === 'valid') stats.passed++;
            else if (ep.status === 'error') stats.errors++;
            else if (ep.status === 'warning') stats.warnings++;
        });

        // Examples
        content.examples.forEach(ex => {
            stats.total++;
            if (ex.status === 'valid') stats.passed++;
            else if (ex.status === 'error') stats.errors++;
            else if (ex.status === 'warning') stats.warnings++;
        });

        // Errors and warnings
        stats.errors += content.errors.length;
        stats.warnings += content.warnings.length;

        return stats;
    }

    /**
     * หาสถิติจาก Exercise Testing
     */
    getExerciseStats() {
        const exercise = this.results.exerciseTesting;
        const stats = { total: 0, passed: 0, errors: 0, warnings: 0 };

        // Exercises
        exercise.exercises.forEach(ex => {
            stats.total++;
            if (ex.status === 'valid') stats.passed++;
            else if (ex.status === 'error') stats.errors++;
            else if (ex.status === 'warning') stats.warnings++;
        });

        // Validation tests
        exercise.validationTests.forEach(test => {
            stats.total++;
            if (test.passed) stats.passed++;
            else stats.errors++;
        });

        // Hint tests
        exercise.hintTests.forEach(test => {
            stats.total++;
            if (test.passed) stats.passed++;
            else stats.warnings++;
        });

        // Errors and warnings
        stats.errors += exercise.errors.length;
        stats.warnings += exercise.warnings.length;

        return stats;
    }

    /**
     * กำหนดสถานะรวม
     */
    determineOverallStatus(stats) {
        if (stats.totalErrors > 0) {
            return 'failed';
        } else if (stats.totalWarnings > 0) {
            return 'warning';
        } else if (stats.successRate >= 90) {
            return 'excellent';
        } else if (stats.successRate >= 80) {
            return 'good';
        } else {
            return 'needs_improvement';
        }
    }

    /**
     * หา emoji สำหรับสถานะ
     */
    getStatusEmoji(status) {
        switch (status) {
            case 'excellent': return '🌟';
            case 'good': return '✅';
            case 'warning': return '⚠️';
            case 'failed': return '❌';
            case 'needs_improvement': return '🔧';
            default: return '❓';
        }
    }

    /**
     * แสดงผลลัพธ์รายละเอียด
     */
    showDetailedResults() {
        console.log('\n📋 รายละเอียดผลการทดสอบ:');
        
        // Content Validation Results
        if (this.results.contentValidation) {
            console.log('\n  📚 Content Validation:');
            console.log(`    Episodes: ${this.results.contentValidation.episodes.length} รายการ`);
            console.log(`    Examples: ${this.results.contentValidation.examples.length} ไฟล์`);
            console.log(`    Errors: ${this.results.contentValidation.errors.length} รายการ`);
            console.log(`    Warnings: ${this.results.contentValidation.warnings.length} รายการ`);
        }

        // Exercise Testing Results
        if (this.results.exerciseTesting) {
            console.log('\n  🏋️ Exercise Testing:');
            console.log(`    Exercises: ${this.results.exerciseTesting.exercises.length} รายการ`);
            console.log(`    Validation Tests: ${this.results.exerciseTesting.validationTests.length} รายการ`);
            console.log(`    Hint Tests: ${this.results.exerciseTesting.hintTests.length} รายการ`);
            console.log(`    Errors: ${this.results.exerciseTesting.errors.length} รายการ`);
            console.log(`    Warnings: ${this.results.exerciseTesting.warnings.length} รายการ`);
        }
    }

    /**
     * แสดงคำแนะนำ
     */
    showRecommendations(stats) {
        console.log('\n💡 คำแนะนำ:');
        
        if (stats.totalErrors > 0) {
            console.log('  ❌ พบข้อผิดพลาดที่ต้องแก้ไขก่อนใช้งาน');
            console.log('  📝 ตรวจสอบรายงานรายละเอียดเพื่อหาปัญหาที่ต้องแก้ไข');
        }
        
        if (stats.totalWarnings > 0) {
            console.log('  ⚠️  มีคำเตือนที่ควรปรับปรุง');
            console.log('  🔧 แก้ไขคำเตือนเพื่อเพิ่มคุณภาพของหลักสูตร');
        }
        
        if (stats.successRate < 80) {
            console.log('  📈 อัตราความสำเร็จต่ำกว่า 80%');
            console.log('  🎯 ควรปรับปรุงเนื้อหาและโจทย์ฝึกหัดให้มีคุณภาพมากขึ้น');
        }
        
        if (stats.successRate >= 90) {
            console.log('  🌟 หลักสูตรมีคุณภาพดีมาก!');
            console.log('  🚀 พร้อมสำหรับการใช้งานจริง');
        }
        
        // คำแนะนำเฉพาะ
        this.showSpecificRecommendations();
    }

    /**
     * แสดงคำแนะนำเฉพาะ
     */
    showSpecificRecommendations() {
        // ตรวจสอบปัญหาที่พบบ่อย
        const commonIssues = this.findCommonIssues();
        
        if (commonIssues.length > 0) {
            console.log('\n  🔍 ปัญหาที่พบบ่อย:');
            commonIssues.forEach((issue, index) => {
                console.log(`    ${index + 1}. ${issue}`);
            });
        }
    }

    /**
     * หาปัญหาที่พบบ่อย
     */
    findCommonIssues() {
        const issues = [];
        
        // ตรวจสอบจาก Content Validation
        if (this.results.contentValidation) {
            const contentErrors = this.results.contentValidation.errors;
            const missingFiles = contentErrors.filter(e => e.type === 'missing_file').length;
            if (missingFiles > 0) {
                issues.push(`ไฟล์ที่หายไป: ${missingFiles} ไฟล์`);
            }
        }

        // ตรวจสอบจาก Exercise Testing
        if (this.results.exerciseTesting) {
            const exerciseErrors = this.results.exerciseTesting.errors;
            const syntaxErrors = exerciseErrors.filter(e => e.message.includes('syntax')).length;
            if (syntaxErrors > 0) {
                issues.push(`Syntax errors: ${syntaxErrors} รายการ`);
            }
        }

        return issues;
    }

    /**
     * บันทึกรายงานรวม
     */
    saveFinalReport() {
        const reportPath = path.join(__dirname, 'final-test-report.json');
        const report = {
            timestamp: new Date().toISOString(),
            duration: this.results.duration,
            overallStatus: this.results.overallStatus,
            summary: this.calculateOverallStats(),
            contentValidation: this.results.contentValidation,
            exerciseTesting: this.results.exerciseTesting
        };
        
        fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
        console.log(`\n💾 รายงานรวมถูกบันทึกที่: ${reportPath}`);
        
        // สร้างรายงาน HTML
        this.generateHTMLReport(report);
    }

    /**
     * สร้างรายงาน HTML
     */
    generateHTMLReport(report) {
        const htmlPath = path.join(__dirname, 'test-report.html');
        const html = this.generateHTMLContent(report);
        
        fs.writeFileSync(htmlPath, html);
        console.log(`📄 รายงาน HTML ถูกบันทึกที่: ${htmlPath}`);
    }

    /**
     * สร้างเนื้อหา HTML
     */
    generateHTMLContent(report) {
        return `
<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>รายงานการทดสอบหลักสูตร</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { text-align: center; margin-bottom: 30px; }
        .status { padding: 10px 20px; border-radius: 5px; display: inline-block; font-weight: bold; }
        .status.excellent { background: #d4edda; color: #155724; }
        .status.good { background: #d1ecf1; color: #0c5460; }
        .status.warning { background: #fff3cd; color: #856404; }
        .status.failed { background: #f8d7da; color: #721c24; }
        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
        .stat-card { background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center; }
        .stat-number { font-size: 2em; font-weight: bold; color: #007bff; }
        .section { margin: 30px 0; }
        .section h2 { color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px; }
        .progress-bar { background: #e9ecef; height: 20px; border-radius: 10px; overflow: hidden; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, #28a745, #20c997); transition: width 0.3s ease; }
        .issue-list { background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 10px 0; }
        .issue-item { margin: 5px 0; padding: 5px 0; border-bottom: 1px solid #dee2e6; }
        .timestamp { color: #6c757d; font-size: 0.9em; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎓 รายงานการทดสอบหลักสูตรการเรียนเขียนโค้ด</h1>
            <div class="status ${report.overallStatus}">${this.getStatusEmoji(report.overallStatus)} ${report.overallStatus.toUpperCase()}</div>
            <p class="timestamp">สร้างเมื่อ: ${new Date(report.timestamp).toLocaleString('th-TH')}</p>
            <p class="timestamp">เวลาที่ใช้: ${Math.round(report.duration / 1000)} วินาที</p>
        </div>

        <div class="stats">
            <div class="stat-card">
                <div class="stat-number">${report.summary.totalItems}</div>
                <div>รายการทั้งหมด</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${report.summary.passedItems}</div>
                <div>ผ่านการทดสอบ</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${report.summary.totalErrors}</div>
                <div>ข้อผิดพลาด</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${report.summary.successRate}%</div>
                <div>อัตราความสำเร็จ</div>
            </div>
        </div>

        <div class="section">
            <h2>📊 ความคืบหน้า</h2>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${report.summary.successRate}%"></div>
            </div>
        </div>

        <div class="section">
            <h2>📚 Content Validation</h2>
            <p>Episodes: ${report.contentValidation?.episodes?.length || 0} รายการ</p>
            <p>Examples: ${report.contentValidation?.examples?.length || 0} ไฟล์</p>
            <p>Errors: ${report.contentValidation?.errors?.length || 0} รายการ</p>
        </div>

        <div class="section">
            <h2>🏋️ Exercise Testing</h2>
            <p>Exercises: ${report.exerciseTesting?.exercises?.length || 0} รายการ</p>
            <p>Validation Tests: ${report.exerciseTesting?.validationTests?.length || 0} รายการ</p>
            <p>Hint Tests: ${report.exerciseTesting?.hintTests?.length || 0} รายการ</p>
        </div>

        ${report.summary.totalErrors > 0 ? `
        <div class="section">
            <h2>❌ ข้อผิดพลาดที่พบ</h2>
            <div class="issue-list">
                ${(report.contentValidation?.errors || []).concat(report.exerciseTesting?.errors || [])
                    .map(error => `<div class="issue-item">${error.message} (${error.location || 'Unknown'})</div>`)
                    .join('')}
            </div>
        </div>
        ` : ''}

        <div class="section">
            <h2>💡 คำแนะนำ</h2>
            <div class="issue-list">
                ${report.summary.successRate >= 90 ? 
                    '<div class="issue-item">🌟 หลักสูตรมีคุณภาพดีมาก! พร้อมสำหรับการใช้งานจริง</div>' :
                    '<div class="issue-item">🔧 ควรปรับปรุงเนื้อหาและโจทย์ฝึกหัดให้มีคุณภาพมากขึ้น</div>'
                }
            </div>
        </div>
    </div>
</body>
</html>`;
    }
}

// รันการทดสอบ
if (require.main === module) {
    const runner = new TestRunner();
    runner.runAllTests().catch(console.error);
}

module.exports = TestRunner;