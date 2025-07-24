# Progress Tracking System

ระบบติดตามความคืบหน้าสำหรับหลักสูตรการเรียนเขียนโค้ดพื้นฐาน

## โครงสร้างไฟล์

```
progress-tracker/
├── overall-progress.json       # ความคืบหน้าโดยรวม
├── javascript-progress.json    # ความคืบหน้า JavaScript
├── python-progress.json        # ความคืบหน้า Python
├── golang-progress.json        # ความคืบหน้า Golang
├── progress-manager.js         # คลาสจัดการความคืบหน้า
├── test-progress.js           # ไฟล์ทดสอบ
└── README.md                  # เอกสารนี้
```

## การใช้งาน

### 1. สร้าง ProgressManager

```javascript
const ProgressManager = require('./progress-manager');
const progressManager = new ProgressManager();
```

### 2. อ่านความคืบหน้า

```javascript
// อ่านความคืบหน้าโดยรวม
const overallProgress = progressManager.getOverallProgress();

// อ่านความคืบหน้าของภาษาเฉพาะ
const jsProgress = progressManager.getLanguageProgress('javascript');
const pythonProgress = progressManager.getLanguageProgress('python');
const golangProgress = progressManager.getLanguageProgress('golang');
```

### 3. อัพเดทความคืบหน้า

```javascript
// อัพเดทเมื่อทำแบบฝึกหัดเสร็จ
const success = progressManager.updateExerciseProgress('javascript', 'ep01', 85);

// พารามิเตอร์:
// - language: 'javascript', 'python', หรือ 'golang'
// - episodeId: 'ep01', 'ep02', ..., 'ep12'
// - exerciseScore: คะแนน 0-100 (default: 100)
```

### 4. ดูสถิติ

```javascript
// ดูสถิติความคืบหน้าทั้งหมด
const stats = progressManager.getProgressStats();
console.log(stats);
```

### 5. รีเซ็ตความคืบหน้า

```javascript
// รีเซ็ตความคืบหน้าทั้งหมด
const resetSuccess = progressManager.resetAllProgress();
```

## ฟังก์ชันหลัก

### `readProgressFile(filePath)`
อ่านไฟล์ progress JSON

### `writeProgressFile(filePath, data)`
เขียนไฟล์ progress JSON พร้อมอัพเดท timestamp

### `calculateProgressPercentage(completed, total)`
คำนวณเปอร์เซ็นต์ความคืบหน้า

### `updateExerciseProgress(language, episodeId, exerciseScore)`
อัพเดทความคืบหน้าเมื่อทำแบบฝึกหัดเสร็จ

### `updateOverallProgress()`
อัพเดทความคืบหน้าโดยรวมจากทุกภาษา

## โครงสร้างข้อมูล

### Overall Progress
```json
{
  "totalEpisodes": 12,
  "completedEpisodes": 0,
  "currentEpisode": 1,
  "overallProgress": 0,
  "episodeProgress": {
    "ep01": { "completed": false, "score": 0, "exercises": 0, "totalExercises": 5 }
  },
  "lastUpdated": "2025-01-21T00:00:00Z",
  "totalExercises": 93,
  "completedExercises": 0
}
```

### Language Progress
```json
{
  "language": "javascript",
  "totalEpisodes": 12,
  "completedEpisodes": 0,
  "currentEpisode": 1,
  "overallProgress": 0,
  "episodeProgress": {
    "ep01": { 
      "completed": false, 
      "score": 0, 
      "exercises": 0, 
      "totalExercises": 5,
      "timeSpent": 0,
      "lastAccessed": null
    }
  },
  "lastUpdated": "2025-01-21T00:00:00Z",
  "totalExercises": 93,
  "completedExercises": 0,
  "totalTimeSpent": 0,
  "averageScore": 0
}
```

## การทดสอบ

รันไฟล์ทดสอบ:

```bash
node test-progress.js
```

ไฟล์ทดสอบจะตรวจสอบ:
- การอ่านไฟล์ progress
- การคำนวณเปอร์เซ็นต์
- การอัพเดทความคืบหน้า
- การดูสถิติ

## หมายเหตุ

- ไฟล์ progress จะถูกอัพเดท timestamp อัตโนมัติเมื่อมีการเปลี่ยนแปลง
- ระบบจะคำนวณความคืบหน้าโดยรวมจากทั้ง 3 ภาษา
- Episode จะถูกปลดล็อคเมื่อทำแบบฝึกหัดครบทุกข้อ
- คะแนนเฉลี่ยจะคำนวณจาก episode ที่เสร็จสิ้นแล้วเท่านั้น