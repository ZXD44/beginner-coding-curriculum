const ProgressManager = require('./progress-manager');

// สร้าง instance ของ ProgressManager
const progressManager = new ProgressManager();

console.log('=== Testing Progress Manager ===\n');

// ทดสอบการอ่านไฟล์ progress
console.log('1. Testing reading progress files...');
const overallProgress = progressManager.getOverallProgress();
const jsProgress = progressManager.getLanguageProgress('javascript');
const pythonProgress = progressManager.getLanguageProgress('python');
const golangProgress = progressManager.getLanguageProgress('golang');

console.log('Overall progress loaded:', overallProgress ? '✓' : '✗');
console.log('JavaScript progress loaded:', jsProgress ? '✓' : '✗');
console.log('Python progress loaded:', pythonProgress ? '✓' : '✗');
console.log('Golang progress loaded:', golangProgress ? '✓' : '✗');

// ทดสอบการคำนวณเปอร์เซ็นต์
console.log('\n2. Testing percentage calculation...');
console.log('50% of 100:', progressManager.calculateProgressPercentage(50, 100));
console.log('3 of 5 exercises:', progressManager.calculateProgressPercentage(3, 5));
console.log('0 of 10 exercises:', progressManager.calculateProgressPercentage(0, 10));

// ทดสอบการอัพเดทความคืบหน้า
console.log('\n3. Testing exercise progress update...');
console.log('Updating JavaScript ep01 exercise...');
const updateResult1 = progressManager.updateExerciseProgress('javascript', 'ep01', 85);
console.log('Update result:', updateResult1 ? '✓' : '✗');

console.log('Updating Python ep01 exercise...');
const updateResult2 = progressManager.updateExerciseProgress('python', 'ep01', 90);
console.log('Update result:', updateResult2 ? '✓' : '✗');

// ทดสอบการอ่านความคืบหน้าหลังอัพเดท
console.log('\n4. Testing progress after update...');
const updatedJsProgress = progressManager.getLanguageProgress('javascript');
const updatedOverallProgress = progressManager.getOverallProgress();

if (updatedJsProgress) {
    console.log('JavaScript ep01 exercises completed:', updatedJsProgress.episodeProgress.ep01.exercises);
    console.log('JavaScript ep01 score:', updatedJsProgress.episodeProgress.ep01.score);
    console.log('JavaScript overall progress:', updatedJsProgress.overallProgress + '%');
}

if (updatedOverallProgress) {
    console.log('Overall progress:', updatedOverallProgress.overallProgress + '%');
    console.log('Overall completed exercises:', updatedOverallProgress.completedExercises);
}

// ทดสอบการดูสถิติ
console.log('\n5. Testing progress stats...');
const stats = progressManager.getProgressStats();
if (stats) {
    console.log('Stats retrieved successfully ✓');
    console.log('Languages in stats:', Object.keys(stats.languages));
} else {
    console.log('Failed to get stats ✗');
}

console.log('\n=== Test Complete ===');