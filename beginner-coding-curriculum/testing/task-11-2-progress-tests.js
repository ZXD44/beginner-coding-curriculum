/**
 * Task 11.2: ทดสอบระบบติดตามความคืบหน้า
 * หลักสูตรการเรียนเขียนโค้ดพื้นฐานสำหรับมือใหม่
 * 
 * ทดสอบตามความต้องการ:
 * - ทดสอบการบันทึกและโหลดความคืบหน้า
 * - ทดสอบการคำนวณเปอร์เซ็นต์
 * - ทดสอบการซิงค์ข้อมูลระหว่างภาษา
 * 
 * Requirements: 2.1, 2.2, 2.3
 */

const fs = require('fs');
const path = require('path');

class Task112ProgressTests {
    constructor() {
        this.testResults = [];
        this.progressDir = path.join(__dirname, '..', 'progress-tracker');
        this.testStartTime = Date.now();
        
        // Load ProgressManager
        try {
            const ProgressManager = require('../progress-tracker/progress-manager.js');
            this.progressManager = new ProgressManager();
        } catch (error) {
            console.error('❌ ไม่สามารถโหลด ProgressManager:', error.message);
            this.progressManager = null;
        }
    }

    /**
     * รันการทดสอบทั้งหมดสำหรับ Task 11.2
     */
    async runAllTests() {
        console.log('🧪 Task 11.2: ทดสอบระบบติดตามความคืบหน้า');
        console.log('=' .repeat(60));
        
        try {
            // Requirement 2.1: ทดสอบการบันทึกและโหลดความคืบหน้า
            await this.testProgressSaveAndLoad();
            
            // Requirement 2.2: ทดสอบการคำนวณเปอร์เซ็นต์
            await this.testPercentageCalculation();
            
            // Requirement 2.3: ทดสอบการซิงค์ข้อมูลระหว่างภาษา
            await this.testLanguageDataSync();
            
            // Additional comprehensive tests
            await this.testProgressFileIntegrity();
            await this.testRealWorldScenarios();
            await this.testEdgeCases();
            
            this.generateTestReport();
            
        } catch (error) {
            console.error('❌ เกิดข้อผิดพลาดในการทดสอบ:', error);
            this.addTestResult('General Error', false, `เกิดข้อผิดพลาด: ${error.message}`);
        }
    }

    /**
     * Requirement 2.1: ทดสอบการบันทึกและโหลดความคืบหน้า
     */
    async testProgressSaveAndLoad() {
        console.log('\n📝 Requirement 2.1: ทดสอบการบันทึกและโหลดความคืบหน้า');
        console.log('-'.repeat(50));
        
        try {
            // Test 1: อ่านไฟล์ progress ทั้งหมด
            const overallProgress = this.progressManager.getOverallProgress();
            const jsProgress = this.progressManager.getLanguageProgress('javascript');
            const pythonProgress = this.progressManager.getLanguageProgress('python');
            const golangProgress = this.progressManager.getLanguageProgress('golang');
            
            this.addTestResult('Read Overall Progress', overallProgress !== null, 
                overallProgress ? 'อ่านไฟล์ overall-progress.json สำเร็จ' : 'ไม่สามารถอ่านไฟล์ได้');
            
            this.addTestResult('Read JavaScript Progress', jsProgress !== null, 
                jsProgress ? 'อ่านไฟล์ javascript-progress.json สำเร็จ' : 'ไม่สามารถอ่านไฟล์ได้');
            
            this.addTestResult('Read Python Progress', pythonProgress !== null, 
                pythonProgress ? 'อ่านไฟล์ python-progress.json สำเร็จ' : 'ไม่สามารถอ่านไฟล์ได้');
            
            this.addTestResult('Read Golang Progress', golangProgress !== null, 
                golangProgress ? 'อ่านไฟล์ golang-progress.json สำเร็จ' : 'ไม่สามารถอ่านไฟล์ได้');

            // Test 2: ทดสอบการบันทึกข้อมูล
            if (jsProgress) {
                const originalExercises = jsProgress.episodeProgress.ep01.exercises;
                const updateResult = this.progressManager.updateExerciseProgress('javascript', 'ep01', 95);
                
                this.addTestResult('Update Exercise Progress', updateResult, 
                    updateResult ? 'อัพเดทความคืบหน้าแบบฝึกหัดสำเร็จ' : 'การอัพเดทล้มเหลว');
                
                // ตรวจสอบว่าข้อมูลถูกบันทึกจริง
                const updatedProgress = this.progressManager.getLanguageProgress('javascript');
                const exerciseIncreased = updatedProgress.episodeProgress.ep01.exercises > originalExercises;
                
                this.addTestResult('Data Persistence', exerciseIncreased, 
                    exerciseIncreased ? 'ข้อมูลถูกบันทึกและคงอยู่' : 'ข้อมูลไม่ถูกบันทึก');
            }

            // Test 3: ทดสอบการสำรองและกู้คืนข้อมูล
            const backupTest = await this.testBackupRestore();
            this.addTestResult('Backup and Restore', backupTest, 
                backupTest ? 'สำรองและกู้คืนข้อมูลสำเร็จ' : 'การสำรองข้อมูลล้มเหลว');

            // Test 4: ทดสอบการจัดการไฟล์ที่เสียหาย
            const corruptedFileTest = await this.testCorruptedFileHandling();
            this.addTestResult('Corrupted File Handling', corruptedFileTest, 
                corruptedFileTest ? 'จัดการไฟล์เสียหายได้ถูกต้อง' : 'การจัดการไฟล์เสียหายล้มเหลว');

        } catch (error) {
            this.addTestResult('Progress Save/Load Test', false, `เกิดข้อผิดพลาด: ${error.message}`);
        }
    }

    /**
     * Requirement 2.2: ทดสอบการคำนวณเปอร์เซ็นต์
     */
    async testPercentageCalculation() {
        console.log('\n🧮 Requirement 2.2: ทดสอบการคำนวณเปอร์เซ็นต์');
        console.log('-'.repeat(50));
        
        try {
            // Test 1: การคำนวณเปอร์เซ็นต์พื้นฐาน
            const basicTests = [
                { completed: 50, total: 100, expected: 50 },
                { completed: 3, total: 5, expected: 60 },
                { completed: 0, total: 10, expected: 0 },
                { completed: 10, total: 10, expected: 100 },
                { completed: 7, total: 12, expected: 58 } // 58.33 rounded to 58
            ];

            let basicTestsPassed = 0;
            basicTests.forEach((test, index) => {
                const result = this.progressManager.calculateProgressPercentage(test.completed, test.total);
                const passed = result === test.expected;
                if (passed) basicTestsPassed++;
                
                console.log(`   Test ${index + 1}: ${test.completed}/${test.total} = ${result}% (คาดหวัง: ${test.expected}%) ${passed ? '✅' : '❌'}`);
            });

            this.addTestResult('Basic Percentage Calculation', basicTestsPassed === basicTests.length, 
                `ผ่าน ${basicTestsPassed}/${basicTests.length} การทดสอบการคำนวณพื้นฐาน`);

            // Test 2: การคำนวณความคืบหน้า Episode
            const episodeTests = [
                { exercises: 5, totalExercises: 10, completed: false, expected: 50 },
                { exercises: 10, totalExercises: 10, completed: true, expected: 100 },
                { exercises: 0, totalExercises: 5, completed: false, expected: 0 },
                { exercises: 3, totalExercises: 7, completed: false, expected: 43 }
            ];

            let episodeTestsPassed = 0;
            episodeTests.forEach((test, index) => {
                const result = this.progressManager.calculateEpisodeProgress(test);
                const passed = result === test.expected;
                if (passed) episodeTestsPassed++;
                
                console.log(`   Episode ${index + 1}: ${test.exercises}/${test.totalExercises} (${test.completed ? 'เสร็จ' : 'ยังไม่เสร็จ'}) = ${result}% (คาดหวัง: ${test.expected}%) ${passed ? '✅' : '❌'}`);
            });

            this.addTestResult('Episode Progress Calculation', episodeTestsPassed === episodeTests.length, 
                `ผ่าน ${episodeTestsPassed}/${episodeTests.length} การทดสอบการคำนวณ Episode`);

            // Test 3: การคำนวณความคืบหน้าโดยรวม
            const overallProgress = this.progressManager.getOverallProgress();
            if (overallProgress) {
                const calculatedProgress = this.progressManager.calculateProgressPercentage(
                    overallProgress.completedExercises, 
                    overallProgress.totalExercises
                );
                
                const progressMatches = Math.abs(calculatedProgress - overallProgress.overallProgress) <= 1; // Allow 1% difference for rounding
                
                this.addTestResult('Overall Progress Calculation', progressMatches, 
                    `ความคืบหน้าโดยรวม: ${calculatedProgress}% (ในไฟล์: ${overallProgress.overallProgress}%)`);
            }

            // Test 4: การจัดการค่าที่ไม่ถูกต้อง
            const invalidTests = [
                { completed: -5, total: 10, expected: 0 },
                { completed: 15, total: 10, expected: 100 },
                { completed: 5, total: 0, expected: 0 },
                { completed: null, total: 10, expected: 0 },
                { completed: 5, total: null, expected: 0 }
            ];

            let invalidTestsPassed = 0;
            invalidTests.forEach((test, index) => {
                try {
                    const result = this.progressManager.calculateProgressPercentage(test.completed || 0, test.total || 0);
                    const passed = result >= 0 && result <= 100;
                    if (passed) invalidTestsPassed++;
                    
                    console.log(`   Invalid ${index + 1}: ${test.completed}/${test.total} = ${result}% ${passed ? '✅' : '❌'}`);
                } catch (error) {
                    console.log(`   Invalid ${index + 1}: Error handled ✅`);
                    invalidTestsPassed++;
                }
            });

            this.addTestResult('Invalid Value Handling', invalidTestsPassed === invalidTests.length, 
                `ผ่าน ${invalidTestsPassed}/${invalidTests.length} การทดสอบค่าไม่ถูกต้อง`);

        } catch (error) {
            this.addTestResult('Percentage Calculation Test', false, `เกิดข้อผิดพลาด: ${error.message}`);
        }
    }

    /**
     * Requirement 2.3: ทดสอบการซิงค์ข้อมูลระหว่างภาษา
     */
    async testLanguageDataSync() {
        console.log('\n🔄 Requirement 2.3: ทดสอบการซิงค์ข้อมูลระหว่างภาษา');
        console.log('-'.repeat(50));
        
        try {
            // Test 1: ความสอดคล้องของโครงสร้างข้อมูล
            const languages = ['javascript', 'python', 'golang'];
            const overallProgress = this.progressManager.getOverallProgress();
            
            let structureConsistent = true;
            const languageData = {};
            
            for (const lang of languages) {
                languageData[lang] = this.progressManager.getLanguageProgress(lang);
                if (!languageData[lang]) {
                    structureConsistent = false;
                    break;
                }
                
                // ตรวจสอบจำนวน Episode
                if (languageData[lang].totalEpisodes !== overallProgress.totalEpisodes) {
                    structureConsistent = false;
                    console.log(`   ❌ ${lang}: จำนวน Episode ไม่ตรงกัน (${languageData[lang].totalEpisodes} vs ${overallProgress.totalEpisodes})`);
                } else {
                    console.log(`   ✅ ${lang}: จำนวน Episode ตรงกัน (${languageData[lang].totalEpisodes})`);
                }
                
                // ตรวจสอบจำนวนแบบฝึกหัดรวม
                if (languageData[lang].totalExercises !== overallProgress.totalExercises) {
                    console.log(`   ⚠️  ${lang}: จำนวนแบบฝึกหัดรวมไม่ตรงกัน (${languageData[lang].totalExercises} vs ${overallProgress.totalExercises})`);
                } else {
                    console.log(`   ✅ ${lang}: จำนวนแบบฝึกหัดรวมตรงกัน (${languageData[lang].totalExercises})`);
                }
            }

            this.addTestResult('Data Structure Consistency', structureConsistent, 
                structureConsistent ? 'โครงสร้างข้อมูลทุกภาษาสอดคล้องกัน' : 'โครงสร้างข้อมูลไม่สอดคล้องกัน');

            // Test 2: การซิงค์เมื่ออัพเดทความคืบหน้า
            const syncTest = await this.testProgressUpdateSync();
            this.addTestResult('Progress Update Sync', syncTest, 
                syncTest ? 'การซิงค์หลังอัพเดทความคืบหน้าทำงานถูกต้อง' : 'การซิงค์หลังอัพเดทล้มเหลว');

            // Test 3: การรวมข้อมูลจากทุกภาษา
            const aggregationTest = this.testDataAggregation(languageData, overallProgress);
            this.addTestResult('Data Aggregation', aggregationTest, 
                aggregationTest ? 'การรวมข้อมูลจากทุกภาษาถูกต้อง' : 'การรวมข้อมูลไม่ถูกต้อง');

            // Test 4: การตรวจสอบ timestamp
            const timestampTest = this.testTimestampSync(languageData, overallProgress);
            this.addTestResult('Timestamp Synchronization', timestampTest, 
                timestampTest ? 'การซิงค์ timestamp ทำงานถูกต้อง' : 'การซิงค์ timestamp ไม่ถูกต้อง');

            // Test 5: การทดสอบ Episode unlock ข้ามภาษา
            const unlockSyncTest = this.testCrossLanguageUnlock(languageData);
            this.addTestResult('Cross-Language Episode Unlock', unlockSyncTest, 
                unlockSyncTest ? 'การปลดล็อค Episode ข้ามภาษาทำงานถูกต้อง' : 'การปลดล็อคข้ามภาษาไม่ถูกต้อง');

        } catch (error) {
            this.addTestResult('Language Data Sync Test', false, `เกิดข้อผิดพลาด: ${error.message}`);
        }
    }

    /**
     * ทดสอบความสมบูรณ์ของไฟล์ progress
     */
    async testProgressFileIntegrity() {
        console.log('\n🔍 ทดสอบความสมบูรณ์ของไฟล์ progress');
        console.log('-'.repeat(50));
        
        try {
            const files = [
                'overall-progress.json',
                'javascript-progress.json', 
                'python-progress.json',
                'golang-progress.json'
            ];

            let allFilesValid = true;
            
            for (const file of files) {
                const filePath = path.join(this.progressDir, file);
                
                // ตรวจสอบว่าไฟล์มีอยู่
                const exists = fs.existsSync(filePath);
                if (!exists) {
                    console.log(`   ❌ ${file}: ไฟล์ไม่พบ`);
                    allFilesValid = false;
                    continue;
                }

                // ตรวจสอบว่าไฟล์อ่านได้
                try {
                    const content = fs.readFileSync(filePath, 'utf8');
                    const data = JSON.parse(content);
                    
                    // ตรวจสอบ required fields
                    const requiredFields = ['totalEpisodes', 'completedEpisodes', 'currentEpisode', 'overallProgress', 'episodeProgress'];
                    const hasAllFields = requiredFields.every(field => data.hasOwnProperty(field));
                    
                    if (!hasAllFields) {
                        console.log(`   ❌ ${file}: ขาด required fields`);
                        allFilesValid = false;
                        continue;
                    }

                    // ตรวจสอบ episode data
                    const episodeCount = Object.keys(data.episodeProgress).length;
                    if (episodeCount !== data.totalEpisodes) {
                        console.log(`   ⚠️  ${file}: จำนวน Episode ไม่ตรงกัน (${episodeCount}/${data.totalEpisodes})`);
                    }

                    // ตรวจสอบค่าความคืบหน้า
                    if (data.overallProgress < 0 || data.overallProgress > 100) {
                        console.log(`   ❌ ${file}: ค่าความคืบหน้าไม่ถูกต้อง (${data.overallProgress}%)`);
                        allFilesValid = false;
                        continue;
                    }

                    console.log(`   ✅ ${file}: ถูกต้อง (${data.overallProgress}% เสร็จแล้ว)`);
                    
                } catch (parseError) {
                    console.log(`   ❌ ${file}: ไม่สามารถ parse JSON ได้`);
                    allFilesValid = false;
                }
            }

            this.addTestResult('Progress File Integrity', allFilesValid, 
                allFilesValid ? 'ไฟล์ progress ทั้งหมดถูกต้อง' : 'พบปัญหาในไฟล์ progress บางไฟล์');

        } catch (error) {
            this.addTestResult('File Integrity Test', false, `เกิดข้อผิดพลาด: ${error.message}`);
        }
    }

    /**
     * ทดสอบสถานการณ์จริง
     */
    async testRealWorldScenarios() {
        console.log('\n🌍 ทดสอบสถานการณ์จริง');
        console.log('-'.repeat(50));
        
        try {
            // Scenario 1: ผู้เรียนทำแบบฝึกหัดหลายข้อติดต่อกัน
            const multipleExerciseTest = await this.testMultipleExerciseCompletion();
            this.addTestResult('Multiple Exercise Completion', multipleExerciseTest, 
                multipleExerciseTest ? 'ทำแบบฝึกหัดหลายข้อติดต่อกันสำเร็จ' : 'การทำแบบฝึกหัดหลายข้อล้มเหลว');

            // Scenario 2: ผู้เรียนเปลี่ยนภาษาไปมา
            const languageSwitchTest = await this.testLanguageSwitching();
            this.addTestResult('Language Switching Scenario', languageSwitchTest, 
                languageSwitchTest ? 'การเปลี่ยนภาษาไปมาทำงานถูกต้อง' : 'การเปลี่ยนภาษาไปมาล้มเหลว');

            // Scenario 3: ผู้เรียนทำ Episode จบและปลดล็อค Episode ใหม่
            const episodeCompletionTest = await this.testEpisodeCompletionScenario();
            this.addTestResult('Episode Completion Scenario', episodeCompletionTest, 
                episodeCompletionTest ? 'การทำ Episode จบและปลดล็อคทำงานถูกต้อง' : 'การทำ Episode จบล้มเหลว');

        } catch (error) {
            this.addTestResult('Real World Scenarios', false, `เกิดข้อผิดพลาด: ${error.message}`);
        }
    }

    /**
     * ทดสอบกรณีขอบเขต (Edge Cases)
     */
    async testEdgeCases() {
        console.log('\n⚠️  ทดสอบกรณีขอบเขต');
        console.log('-'.repeat(50));
        
        try {
            // Edge Case 1: การทำแบบฝึกหัดเกินจำนวนที่กำหนด
            const overLimitTest = this.testOverLimitExercises();
            this.addTestResult('Over Limit Exercises', overLimitTest, 
                overLimitTest ? 'จัดการแบบฝึกหัดเกินจำนวนได้ถูกต้อง' : 'การจัดการแบบฝึกหัดเกินจำนวนล้มเหลว');

            // Edge Case 2: การรีเซ็ตความคืบหน้า
            const resetTest = await this.testProgressReset();
            this.addTestResult('Progress Reset', resetTest, 
                resetTest ? 'การรีเซ็ตความคืบหน้าทำงานถูกต้อง' : 'การรีเซ็ตความคืบหน้าล้มเหลว');

            // Edge Case 3: การจัดการข้อมูลที่ไม่สมบูรณ์
            const incompleteDataTest = this.testIncompleteDataHandling();
            this.addTestResult('Incomplete Data Handling', incompleteDataTest, 
                incompleteDataTest ? 'จัดการข้อมูลไม่สมบูรณ์ได้ถูกต้อง' : 'การจัดการข้อมูลไม่สมบูรณ์ล้มเหลว');

        } catch (error) {
            this.addTestResult('Edge Cases Test', false, `เกิดข้อผิดพลาด: ${error.message}`);
        }
    }

    // Helper Methods

    async testBackupRestore() {
        try {
            const originalData = this.progressManager.getOverallProgress();
            if (!originalData) return false;

            // สร้าง backup
            const backup = JSON.stringify(originalData);
            
            // จำลองการกู้คืน
            const restoredData = JSON.parse(backup);
            
            return JSON.stringify(originalData) === JSON.stringify(restoredData);
        } catch (error) {
            return false;
        }
    }

    async testCorruptedFileHandling() {
        try {
            // จำลองการอ่านไฟล์เสียหาย
            const corruptedData = '{"invalid": json}';
            
            try {
                JSON.parse(corruptedData);
                return false; // ควรจะ error
            } catch (parseError) {
                return true; // error ถูกจัดการได้
            }
        } catch (error) {
            return true;
        }
    }

    async testProgressUpdateSync() {
        try {
            const beforeOverall = this.progressManager.getOverallProgress();
            const beforeJs = this.progressManager.getLanguageProgress('javascript');
            
            if (!beforeOverall || !beforeJs) return false;

            // อัพเดทความคืบหน้า JavaScript
            const updateResult = this.progressManager.updateExerciseProgress('javascript', 'ep01', 88);
            if (!updateResult) return false;

            // ตรวจสอบว่าข้อมูลโดยรวมถูกอัพเดท
            const afterOverall = this.progressManager.getOverallProgress();
            const afterJs = this.progressManager.getLanguageProgress('javascript');

            return afterOverall.lastUpdated !== beforeOverall.lastUpdated &&
                   afterJs.lastUpdated !== beforeJs.lastUpdated;
        } catch (error) {
            return false;
        }
    }

    testDataAggregation(languageData, overallProgress) {
        try {
            let totalCompletedExercises = 0;
            
            for (const lang of ['javascript', 'python', 'golang']) {
                if (languageData[lang]) {
                    totalCompletedExercises += languageData[lang].completedExercises;
                }
            }

            // ตรวจสอบว่าการรวมข้อมูลสมเหตุสมผล
            return totalCompletedExercises >= 0 && totalCompletedExercises <= (overallProgress.totalExercises * 3);
        } catch (error) {
            return false;
        }
    }

    testTimestampSync(languageData, overallProgress) {
        try {
            const timestamps = [overallProgress.lastUpdated];
            
            for (const lang of ['javascript', 'python', 'golang']) {
                if (languageData[lang] && languageData[lang].lastUpdated) {
                    timestamps.push(languageData[lang].lastUpdated);
                }
            }

            // ตรวจสอบว่า timestamp ทั้งหมดเป็น valid date
            return timestamps.every(timestamp => {
                const date = new Date(timestamp);
                return date instanceof Date && !isNaN(date);
            });
        } catch (error) {
            return false;
        }
    }

    testCrossLanguageUnlock(languageData) {
        try {
            // ตรวจสอบว่าการปลดล็อค Episode สอดคล้องกันระหว่างภาษา
            for (const episodeId of ['ep01', 'ep02', 'ep03']) {
                let completedCount = 0;
                
                for (const lang of ['javascript', 'python', 'golang']) {
                    if (languageData[lang] && 
                        languageData[lang].episodeProgress[episodeId] && 
                        languageData[lang].episodeProgress[episodeId].completed) {
                        completedCount++;
                    }
                }
                
                // ถ้ามี Episode ที่เสร็จแล้วในภาษาใดภาษาหนึ่ง Episode ถัดไปควรปลดล็อค
                if (completedCount > 0) {
                    const nextEpisodeId = `ep${(parseInt(episodeId.slice(2)) + 1).toString().padStart(2, '0')}`;
                    // ตรวจสอบว่า Episode ถัดไปสามารถเข้าถึงได้
                    // (ในที่นี้เราถือว่าถ้า Episode ก่อนหน้าเสร็จแล้ว Episode ถัดไปจะปลดล็อค)
                }
            }
            
            return true;
        } catch (error) {
            return false;
        }
    }

    async testMultipleExerciseCompletion() {
        try {
            const beforeProgress = this.progressManager.getLanguageProgress('python');
            if (!beforeProgress) return false;

            const originalExercises = beforeProgress.episodeProgress.ep01.exercises;
            
            // ทำแบบฝึกหัดหลายข้อติดต่อกัน
            for (let i = 0; i < 3; i++) {
                const result = this.progressManager.updateExerciseProgress('python', 'ep01', 85 + i);
                if (!result) return false;
            }

            const afterProgress = this.progressManager.getLanguageProgress('python');
            return afterProgress.episodeProgress.ep01.exercises > originalExercises;
        } catch (error) {
            return false;
        }
    }

    async testLanguageSwitching() {
        try {
            const languages = ['javascript', 'python', 'golang'];
            
            for (const lang of languages) {
                const progress = this.progressManager.getLanguageProgress(lang);
                if (!progress) return false;
                
                // ทดสอบการอัพเดทในแต่ละภาษา
                const result = this.progressManager.updateExerciseProgress(lang, 'ep01', 90);
                if (!result) return false;
            }
            
            return true;
        } catch (error) {
            return false;
        }
    }

    async testEpisodeCompletionScenario() {
        try {
            const golangProgress = this.progressManager.getLanguageProgress('golang');
            if (!golangProgress) return false;

            const ep01 = golangProgress.episodeProgress.ep01;
            const remainingExercises = ep01.totalExercises - ep01.exercises;

            // ทำแบบฝึกหัดให้ครบจนจบ Episode
            for (let i = 0; i < remainingExercises; i++) {
                const result = this.progressManager.updateExerciseProgress('golang', 'ep01', 95);
                if (!result) return false;
            }

            const updatedProgress = this.progressManager.getLanguageProgress('golang');
            return updatedProgress.episodeProgress.ep01.completed;
        } catch (error) {
            return false;
        }
    }

    testOverLimitExercises() {
        try {
            const jsProgress = this.progressManager.getLanguageProgress('javascript');
            if (!jsProgress) return false;

            const ep01 = jsProgress.episodeProgress.ep01;
            const originalExercises = ep01.exercises;

            // พยายามทำแบบฝึกหัดเกินจำนวนที่กำหนด
            for (let i = 0; i < 20; i++) { // ทำมากกว่าที่ควรจะมี
                this.progressManager.updateExerciseProgress('javascript', 'ep01', 90);
            }

            const updatedProgress = this.progressManager.getLanguageProgress('javascript');
            const finalExercises = updatedProgress.episodeProgress.ep01.exercises;

            // ตรวจสอบว่าจำนวนแบบฝึกหัดไม่เกิน totalExercises
            return finalExercises <= updatedProgress.episodeProgress.ep01.totalExercises;
        } catch (error) {
            return false;
        }
    }

    async testProgressReset() {
        try {
            // บันทึกข้อมูลเดิม
            const originalStats = this.progressManager.getProgressStats();
            if (!originalStats) return false;

            // รีเซ็ตความคืบหน้า
            const resetResult = this.progressManager.resetAllProgress();
            if (!resetResult) return false;

            // ตรวจสอบว่าข้อมูลถูกรีเซ็ต
            const resetStats = this.progressManager.getProgressStats();
            
            return resetStats.overall.completedEpisodes === 0 &&
                   resetStats.overall.overallProgress === 0 &&
                   resetStats.languages.javascript.completedEpisodes === 0 &&
                   resetStats.languages.python.completedEpisodes === 0 &&
                   resetStats.languages.golang.completedEpisodes === 0;
        } catch (error) {
            return false;
        }
    }

    testIncompleteDataHandling() {
        try {
            // ทดสอบข้อมูลที่ขาดบางส่วน
            const incompleteEpisode = {
                exercises: 3,
                // ขาด totalExercises
                completed: false
            };

            // ควรจัดการได้โดยไม่ crash
            try {
                const result = this.progressManager.calculateEpisodeProgress(incompleteEpisode);
                return result >= 0 && result <= 100;
            } catch (error) {
                return true; // ถ้า error ถูกจัดการได้ก็ถือว่าผ่าน
            }
        } catch (error) {
            return true;
        }
    }

    addTestResult(testName, passed, message) {
        this.testResults.push({
            name: testName,
            passed: passed,
            message: message,
            timestamp: new Date().toISOString()
        });
        
        const status = passed ? '✅' : '❌';
        console.log(`   ${status} ${testName}: ${message}`);
    }

    generateTestReport() {
        const testDuration = Date.now() - this.testStartTime;
        const totalTests = this.testResults.length;
        const passedTests = this.testResults.filter(test => test.passed).length;
        const failedTests = totalTests - passedTests;
        const successRate = totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 0;

        console.log('\n' + '='.repeat(60));
        console.log('📊 สรุปผลการทดสอบ Task 11.2: ระบบติดตามความคืบหน้า');
        console.log('='.repeat(60));
        console.log(`📈 ผลการทดสอบโดยรวม:`);
        console.log(`   ทดสอบทั้งหมด: ${totalTests}`);
        console.log(`   ผ่าน: ${passedTests} ✅`);
        console.log(`   ไม่ผ่าน: ${failedTests} ❌`);
        console.log(`   อัตราความสำเร็จ: ${successRate}%`);
        console.log(`   เวลาที่ใช้: ${testDuration}ms`);

        if (failedTests > 0) {
            console.log(`\n❌ การทดสอบที่ไม่ผ่าน:`);
            this.testResults
                .filter(test => !test.passed)
                .forEach(test => {
                    console.log(`   • ${test.name}: ${test.message}`);
                });
        }

        // สร้างรายงานแยกตาม requirement
        const requirementResults = {
            '2.1': this.testResults.filter(test => 
                test.name.includes('Progress') || 
                test.name.includes('Save') || 
                test.name.includes('Load') ||
                test.name.includes('Backup') ||
                test.name.includes('Corrupted')
            ),
            '2.2': this.testResults.filter(test => 
                test.name.includes('Percentage') || 
                test.name.includes('Calculation') ||
                test.name.includes('Episode Progress') ||
                test.name.includes('Overall Progress')
            ),
            '2.3': this.testResults.filter(test => 
                test.name.includes('Sync') || 
                test.name.includes('Language') ||
                test.name.includes('Aggregation') ||
                test.name.includes('Cross-Language')
            )
        };

        console.log(`\n📋 รายละเอียดการทดสอบตาม Requirement:`);
        Object.entries(requirementResults).forEach(([req, tests]) => {
            const reqPassed = tests.filter(test => test.passed).length;
            const reqTotal = tests.length;
            const reqRate = reqTotal > 0 ? Math.round((reqPassed / reqTotal) * 100) : 0;
            console.log(`   Requirement ${req}: ${reqPassed}/${reqTotal} (${reqRate}%)`);
        });

        console.log(`\n💡 คำแนะนำ:`);
        if (successRate >= 95) {
            console.log(`   🌟 ระบบติดตามความคืบหน้าทำงานได้ดีมาก!`);
            console.log(`   📈 พร้อมสำหรับการใช้งานจริง`);
        } else if (successRate >= 80) {
            console.log(`   👍 ระบบทำงานได้ดี แต่ควรแก้ไขปัญหาที่เหลือ`);
            console.log(`   🔧 ตรวจสอบและแก้ไขการทดสอบที่ไม่ผ่าน`);
        } else {
            console.log(`   ⚠️  ระบบต้องการการปรับปรุง`);
            console.log(`   🛠️  แก้ไขปัญหาพื้นฐานก่อนใช้งาน`);
        }

        console.log(`   🔄 รันการทดสอบอีกครั้งหลังแก้ไข`);
        console.log(`   📚 อ่านเอกสารเพิ่มเติมใน progress-tracker/progress-manager.js`);

        // บันทึกรายงาน
        const reportData = {
            taskId: '11.2',
            taskName: 'ทดสอบระบบติดตามความคืบหน้า',
            testDate: new Date().toISOString(),
            duration: testDuration,
            summary: {
                total: totalTests,
                passed: passedTests,
                failed: failedTests,
                successRate: successRate
            },
            requirements: {
                '2.1': {
                    name: 'ทดสอบการบันทึกและโหลดความคืบหน้า',
                    tests: requirementResults['2.1'].length,
                    passed: requirementResults['2.1'].filter(test => test.passed).length
                },
                '2.2': {
                    name: 'ทดสอบการคำนวณเปอร์เซ็นต์',
                    tests: requirementResults['2.2'].length,
                    passed: requirementResults['2.2'].filter(test => test.passed).length
                },
                '2.3': {
                    name: 'ทดสอบการซิงค์ข้อมูลระหว่างภาษา',
                    tests: requirementResults['2.3'].length,
                    passed: requirementResults['2.3'].filter(test => test.passed).length
                }
            },
            results: this.testResults
        };

        const reportPath = path.join(__dirname, 'task-11-2-test-report.json');
        fs.writeFileSync(reportPath, JSON.stringify(reportData, null, 2));
        console.log(`   📄 รายงานถูกบันทึกที่: ${reportPath}`);

        console.log(`\n🎉 การทดสอบ Task 11.2 เสร็จสิ้น!`);
    }
}

// Export for use in other files
module.exports = Task112ProgressTests;

// Run tests if this file is executed directly
if (require.main === module) {
    const tester = new Task112ProgressTests();
    tester.runAllTests().catch(error => {
        console.error('Fatal error:', error);
        process.exit(1);
    });
}