const ProgressManager = require('./progress-manager');

// สร้าง instance ของ ProgressManager
const progressManager = new ProgressManager();

console.log('=== ตัวอย่างการใช้งาน Progress Manager ===\n');

// ตัวอย่างที่ 1: ดูความคืบหน้าเริ่มต้น
console.log('1. ความคืบหน้าเริ่มต้น:');
const initialProgress = progressManager.getOverallProgress();
console.log(`   - Episode ปัจจุบัน: ${initialProgress.currentEpisode}`);
console.log(`   - ความคืบหน้าโดยรวม: ${initialProgress.overallProgress}%`);
console.log(`   - แบบฝึกหัดที่ทำเสร็จ: ${initialProgress.completedExercises}/${initialProgress.totalExercises * 3}`);

// ตัวอย่างที่ 2: จำลองการเรียน Episode 1
console.log('\n2. จำลองการเรียน Episode 1:');

// ทำแบบฝึกหัด JavaScript ep01 (5 ข้อ)
for (let i = 1; i <= 5; i++) {
    const success = progressManager.updateExerciseProgress('javascript', 'ep01', 80 + i * 2);
    console.log(`   - JavaScript ep01 แบบฝึกหัดที่ ${i}: ${success ? '✓' : '✗'}`);
}

// ทำแบบฝึกหัด Python ep01 (3 ข้อแรก)
for (let i = 1; i <= 3; i++) {
    const success = progressManager.updateExerciseProgress('python', 'ep01', 85 + i);
    console.log(`   - Python ep01 แบบฝึกหัดที่ ${i}: ${success ? '✓' : '✗'}`);
}

// ดูความคืบหน้าหลังทำแบบฝึกหัด
console.log('\n3. ความคืบหน้าหลังทำแบบฝึกหัด:');
const jsProgress = progressManager.getLanguageProgress('javascript');
const pythonProgress = progressManager.getLanguageProgress('python');
const updatedOverall = progressManager.getOverallProgress();

console.log(`   JavaScript:`);
console.log(`   - ep01 เสร็จแล้ว: ${jsProgress.episodeProgress.ep01.completed ? 'ใช่' : 'ไม่'}`);
console.log(`   - แบบฝึกหัด ep01: ${jsProgress.episodeProgress.ep01.exercises}/${jsProgress.episodeProgress.ep01.totalExercises}`);
console.log(`   - คะแนน ep01: ${jsProgress.episodeProgress.ep01.score}`);
console.log(`   - Episode ปัจจุบัน: ${jsProgress.currentEpisode}`);

console.log(`   Python:`);
console.log(`   - ep01 เสร็จแล้ว: ${pythonProgress.episodeProgress.ep01.completed ? 'ใช่' : 'ไม่'}`);
console.log(`   - แบบฝึกหัด ep01: ${pythonProgress.episodeProgress.ep01.exercises}/${pythonProgress.episodeProgress.ep01.totalExercises}`);
console.log(`   - คะแนน ep01: ${pythonProgress.episodeProgress.ep01.score}`);

console.log(`   โดยรวม:`);
console.log(`   - ความคืบหน้า: ${updatedOverall.overallProgress}%`);
console.log(`   - แบบฝึกหัดที่ทำเสร็จ: ${updatedOverall.completedExercises}`);

// ตัวอย่างที่ 4: ดูสถิติทั้งหมด
console.log('\n4. สถิติทั้งหมด:');
const stats = progressManager.getProgressStats();
console.log('   ภาษาที่มีข้อมูล:', Object.keys(stats.languages));

for (const [language, data] of Object.entries(stats.languages)) {
    if (data.completedExercises > 0) {
        console.log(`   ${language.toUpperCase()}:`);
        console.log(`   - ความคืบหน้า: ${data.overallProgress}%`);
        console.log(`   - แบบฝึกหัดที่ทำเสร็จ: ${data.completedExercises}/${data.totalExercises}`);
        console.log(`   - Episode ที่เสร็จแล้ว: ${data.completedEpisodes}/${data.totalEpisodes}`);
    }
}

console.log('\n=== จบตัวอย่าง ===');