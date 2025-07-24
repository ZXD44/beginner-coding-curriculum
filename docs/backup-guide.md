# 💾 คู่มือการสำรองและกู้คืนข้อมูล

## 📋 ภาพรวม

คู่มือนี้จะแนะนำวิธีการสำรองข้อมูลความคืบหน้าและการตั้งค่าต่างๆ ของหลักสูตร เพื่อป้องกันการสูญหายของข้อมูลและสามารถกู้คืนได้เมื่อจำเป็น

## 🎯 ข้อมูลที่ควรสำรอง

### ข้อมูลสำคัญ
- **Progress Tracker** - ความคืบหน้าการเรียน
- **Personal Notes** - บันทึกส่วนตัว
- **Custom Code** - โค้ดที่เขียนเอง
- **Project Files** - ไฟล์โปรเจกต์ที่สร้าง

### ไฟล์ที่ต้องสำรอง
```
beginner-coding-curriculum/
├── progress-tracker/          # ข้อมูลความคืบหน้า
│   ├── overall-progress.json
│   ├── javascript-progress.json
│   ├── python-progress.json
│   └── golang-progress.json
├── exercises/                 # โค้ดที่เขียนในโจทย์
├── episodes/ep12-final-projects/ # โปรเจกต์ส่วนตัว
└── notes/                     # บันทึกส่วนตัว (ถ้ามี)
```

---

## 🔄 วิธีการสำรองข้อมูล

### วิธีที่ 1: Manual Backup (แนะนำสำหรับผู้เริ่มต้น)

#### สำรองด้วย Copy-Paste
```bash
# สร้างโฟลเดอร์ backup
mkdir backup

# สำรองข้อมูลความคืบหน้า
cp -r progress-tracker/ backup/progress-tracker-$(date +%Y%m%d)/

# สำรองโจทย์ที่ทำแล้ว
cp -r exercises/ backup/exercises-$(date +%Y%m%d)/

# สำรองโปรเจกต์
cp -r episodes/ep12-final-projects/ backup/projects-$(date +%Y%m%d)/
```

#### สำรองเป็น ZIP
```bash
# Windows
powershell Compress-Archive -Path progress-tracker -DestinationPath backup-progress-%date%.zip

# Linux/macOS
zip -r backup-progress-$(date +%Y%m%d).zip progress-tracker/
zip -r backup-exercises-$(date +%Y%m%d).zip exercises/
zip -r backup-projects-$(date +%Y%m%d).zip episodes/ep12-final-projects/
```

### วิธีที่ 2: Automated Backup Script

สร้างไฟล์ `backup.js`:
```javascript
#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class BackupManager {
  constructor() {
    this.backupDir = 'backups';
    this.timestamp = new Date().toISOString().split('T')[0];
  }

  createBackupDir() {
    if (!fs.existsSync(this.backupDir)) {
      fs.mkdirSync(this.backupDir, { recursive: true });
    }
  }

  backupProgress() {
    const sourceDir = 'progress-tracker';
    const targetDir = path.join(this.backupDir, `progress-${this.timestamp}`);
    
    if (fs.existsSync(sourceDir)) {
      execSync(`cp -r ${sourceDir} ${targetDir}`);
      console.log(`✅ Progress backed up to ${targetDir}`);
    }
  }

  backupExercises() {
    const sourceDir = 'exercises';
    const targetDir = path.join(this.backupDir, `exercises-${this.timestamp}`);
    
    if (fs.existsSync(sourceDir)) {
      execSync(`cp -r ${sourceDir} ${targetDir}`);
      console.log(`✅ Exercises backed up to ${targetDir}`);
    }
  }

  backupProjects() {
    const sourceDir = 'episodes/ep12-final-projects';
    const targetDir = path.join(this.backupDir, `projects-${this.timestamp}`);
    
    if (fs.existsSync(sourceDir)) {
      execSync(`cp -r ${sourceDir} ${targetDir}`);
      console.log(`✅ Projects backed up to ${targetDir}`);
    }
  }

  createBackupInfo() {
    const info = {
      timestamp: new Date().toISOString(),
      date: this.timestamp,
      files: {
        progress: `progress-${this.timestamp}`,
        exercises: `exercises-${this.timestamp}`,
        projects: `projects-${this.timestamp}`
      },
      system: {
        platform: process.platform,
        node: process.version
      }
    };
    
    const infoPath = path.join(this.backupDir, `backup-info-${this.timestamp}.json`);
    fs.writeFileSync(infoPath, JSON.stringify(info, null, 2));
    console.log(`✅ Backup info saved to ${infoPath}`);
  }

  run() {
    console.log('🔄 Starting backup process...');
    
    this.createBackupDir();
    this.backupProgress();
    this.backupExercises();
    this.backupProjects();
    this.createBackupInfo();
    
    console.log('✨ Backup completed successfully!');
  }
}

if (require.main === module) {
  const backup = new BackupManager();
  backup.run();
}

module.exports = BackupManager;
```

รันด้วย:
```bash
node backup.js
```

### วิธีที่ 3: Git Backup (แนะนำสำหรับผู้ที่รู้จัก Git)

#### ตั้งค่า Git Repository
```bash
# เริ่มต้น Git repository
git init

# เพิ่มไฟล์ .gitignore
echo "node_modules/
*.log
.DS_Store
Thumbs.db" > .gitignore

# เพิ่มไฟล์ทั้งหมด
git add .

# Commit แรก
git commit -m "Initial commit: Setup curriculum"
```

#### สำรองความคืบหน้าด้วย Git
```bash
# เพิ่มไฟล์ที่เปลี่ยนแปลง
git add progress-tracker/ exercises/ episodes/ep12-final-projects/

# Commit การเปลี่ยนแปลง
git commit -m "Update progress: $(date)"

# Push ไปยัง remote repository (ถ้ามี)
git push origin main
```

#### สร้าง Branch สำหรับ Backup
```bash
# สร้าง branch ใหม่สำหรับ backup
git checkout -b backup-$(date +%Y%m%d)

# Commit ข้อมูลปัจจุบัน
git add .
git commit -m "Backup: $(date)"

# กลับไป main branch
git checkout main
```

---

## ☁️ Cloud Backup

### Google Drive
1. ติดตั้ง Google Drive Desktop
2. ย้ายโฟลเดอร์หลักสูตรไปใน Google Drive
3. ข้อมูลจะ sync อัตโนมัติ

### Dropbox
1. ติดตั้ง Dropbox Desktop
2. สร้างโฟลเดอร์ใน Dropbox
3. Copy ไฟล์สำคัญไปเก็บ

### OneDrive (Windows)
1. เปิด OneDrive
2. เลือกโฟลเดอร์ที่ต้องการ sync
3. ข้อมูลจะสำรองอัตโนมัติ

### GitHub (สำหรับผู้ที่รู้จัก Git)
```bash
# สร้าง repository ใหม่บน GitHub
# Clone repository
git clone https://github.com/yourusername/your-curriculum-backup.git

# เพิ่มไฟล์
git add .
git commit -m "Backup curriculum progress"
git push origin main
```

---

## 🔧 Automated Backup Scripts

### Daily Backup Script (Linux/macOS)

สร้างไฟล์ `daily-backup.sh`:
```bash
#!/bin/bash

# Configuration
BACKUP_DIR="$HOME/curriculum-backups"
SOURCE_DIR="$(pwd)"
DATE=$(date +%Y%m%d)

# Create backup directory
mkdir -p "$BACKUP_DIR"

# Backup progress
if [ -d "progress-tracker" ]; then
    tar -czf "$BACKUP_DIR/progress-$DATE.tar.gz" progress-tracker/
    echo "✅ Progress backed up"
fi

# Backup exercises
if [ -d "exercises" ]; then
    tar -czf "$BACKUP_DIR/exercises-$DATE.tar.gz" exercises/
    echo "✅ Exercises backed up"
fi

# Backup projects
if [ -d "episodes/ep12-final-projects" ]; then
    tar -czf "$BACKUP_DIR/projects-$DATE.tar.gz" episodes/ep12-final-projects/
    echo "✅ Projects backed up"
fi

# Clean old backups (keep last 7 days)
find "$BACKUP_DIR" -name "*.tar.gz" -mtime +7 -delete

echo "✨ Daily backup completed: $DATE"
```

ทำให้ executable และรัน:
```bash
chmod +x daily-backup.sh
./daily-backup.sh
```

### Windows Batch Script

สร้างไฟล์ `backup.bat`:
```batch
@echo off
set BACKUP_DIR=%USERPROFILE%\curriculum-backups
set DATE=%date:~-4,4%%date:~-10,2%%date:~-7,2%

if not exist "%BACKUP_DIR%" mkdir "%BACKUP_DIR%"

if exist "progress-tracker" (
    powershell Compress-Archive -Path progress-tracker -DestinationPath "%BACKUP_DIR%\progress-%DATE%.zip" -Force
    echo ✅ Progress backed up
)

if exist "exercises" (
    powershell Compress-Archive -Path exercises -DestinationPath "%BACKUP_DIR%\exercises-%DATE%.zip" -Force
    echo ✅ Exercises backed up
)

if exist "episodes\ep12-final-projects" (
    powershell Compress-Archive -Path episodes\ep12-final-projects -DestinationPath "%BACKUP_DIR%\projects-%DATE%.zip" -Force
    echo ✅ Projects backed up
)

echo ✨ Backup completed: %DATE%
pause
```

---

## 📅 Scheduled Backups

### Linux/macOS (Cron)
```bash
# เปิด crontab
crontab -e

# เพิ่มบรรทัดนี้เพื่อรัน backup ทุกวันเวลา 23:00
0 23 * * * /path/to/curriculum/daily-backup.sh

# หรือทุกสัปดาห์วันอาทิตย์
0 23 * * 0 /path/to/curriculum/daily-backup.sh
```

### Windows (Task Scheduler)
1. เปิด Task Scheduler
2. Create Basic Task
3. ตั้งชื่อ "Curriculum Backup"
4. เลือกความถี่ (Daily/Weekly)
5. เลือก Action: Start a program
6. Program: `backup.bat`
7. Start in: โฟลเดอร์หลักสูตร

---

## 🔄 การกู้คืนข้อมูล

### กู้คืนจาก Manual Backup
```bash
# กู้คืนความคืบหน้า
cp -r backup/progress-tracker-20250723/ progress-tracker/

# กู้คืนโจทย์
cp -r backup/exercises-20250723/ exercises/

# กู้คืนโปรเจกต์
cp -r backup/projects-20250723/ episodes/ep12-final-projects/
```

### กู้คืนจาก ZIP
```bash
# แตกไฟล์ ZIP
unzip backup-progress-20250723.zip -d progress-tracker/
unzip backup-exercises-20250723.zip -d exercises/
unzip backup-projects-20250723.zip -d episodes/ep12-final-projects/
```

### กู้คืนจาก Git
```bash
# ดูประวัติ commits
git log --oneline

# กู้คืนไปยัง commit เฉพาะ
git checkout <commit-hash> -- progress-tracker/

# หรือกู้คืนทั้งหมด
git reset --hard <commit-hash>
```

### กู้คืนจาก Cloud
1. เข้า Google Drive/Dropbox/OneDrive
2. หาไฟล์ backup ที่ต้องการ
3. ดาวน์โหลดและแตกไฟล์
4. Copy กลับไปยังโฟลเดอร์เดิม

---

## 🧪 การทดสอบ Backup

### ทดสอบการสำรอง
```bash
# รัน backup script
node backup.js

# ตรวจสอบไฟล์ที่สร้าง
ls -la backups/

# ทดสอบการแตกไฟล์
mkdir test-restore
cp backups/progress-20250723.tar.gz test-restore/
cd test-restore
tar -xzf progress-20250723.tar.gz
```

### ทดสอบการกู้คืน
```bash
# สำรองข้อมูลปัจจุบันก่อน
cp -r progress-tracker/ progress-tracker-backup/

# ลบข้อมูลทดสอบ
rm -rf progress-tracker/

# กู้คืนจาก backup
cp -r backups/progress-20250723/ progress-tracker/

# ตรวจสอบว่าข้อมูลกลับมาครบ
ls -la progress-tracker/
```

---

## 📊 Backup Monitoring

### สร้าง Backup Log
```javascript
// backup-monitor.js
const fs = require('fs');
const path = require('path');

class BackupMonitor {
  constructor() {
    this.logFile = 'backup.log';
  }

  log(message) {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message}\n`;
    fs.appendFileSync(this.logFile, logEntry);
    console.log(logEntry.trim());
  }

  checkBackupHealth() {
    const backupDir = 'backups';
    if (!fs.existsSync(backupDir)) {
      this.log('❌ Backup directory not found');
      return false;
    }

    const files = fs.readdirSync(backupDir);
    const recentBackups = files.filter(file => {
      const stat = fs.statSync(path.join(backupDir, file));
      const daysSinceModified = (Date.now() - stat.mtime) / (1000 * 60 * 60 * 24);
      return daysSinceModified <= 7; // Last 7 days
    });

    if (recentBackups.length === 0) {
      this.log('⚠️ No recent backups found');
      return false;
    }

    this.log(`✅ Found ${recentBackups.length} recent backups`);
    return true;
  }

  generateReport() {
    const backupDir = 'backups';
    if (!fs.existsSync(backupDir)) return;

    const files = fs.readdirSync(backupDir);
    const report = {
      timestamp: new Date().toISOString(),
      totalBackups: files.length,
      backups: files.map(file => {
        const stat = fs.statSync(path.join(backupDir, file));
        return {
          name: file,
          size: stat.size,
          created: stat.birthtime,
          modified: stat.mtime
        };
      })
    };

    fs.writeFileSync('backup-report.json', JSON.stringify(report, null, 2));
    this.log('📊 Backup report generated');
  }
}

if (require.main === module) {
  const monitor = new BackupMonitor();
  monitor.checkBackupHealth();
  monitor.generateReport();
}
```

---

## 🚨 Emergency Recovery

### กรณีข้อมูลหายทั้งหมด
1. **อย่าตื่นตระหนก** - ข้อมูลส่วนใหญ่กู้คืนได้
2. **ตรวจสอบ Recycle Bin/Trash** - อาจยังอยู่
3. **ใช้ Recovery Software** - Recuva, PhotoRec
4. **กู้คืนจาก Cloud** - ถ้ามี sync
5. **กู้คืนจาก Git** - ถ้าใช้ version control

### Recovery Checklist
- [ ] ตรวจสอบ Recycle Bin/Trash
- [ ] ตรวจสอบ Cloud Storage
- [ ] ตรวจสอบ Git history
- [ ] ตรวจสอบ backup folders
- [ ] ใช้ recovery software
- [ ] ติดต่อ IT support (ถ้ามี)

---

## 💡 Best Practices

### การสำรองที่ดี
1. **3-2-1 Rule**: 3 copies, 2 different media, 1 offsite
2. **Regular Schedule**: สำรองเป็นประจำ
3. **Test Restores**: ทดสอบการกู้คืน
4. **Version Control**: เก็บหลายเวอร์ชัน
5. **Documentation**: บันทึกวิธีการ

### สิ่งที่ควรหลีกเลี่ยง
1. **Single Point of Failure**: อย่าเก็บที่เดียว
2. **Manual Only**: อย่าพึ่งการสำรองด้วยมือเท่านั้น
3. **No Testing**: อย่าไม่ทดสอบการกู้คืน
4. **Irregular Backups**: อย่าสำรองไม่สม่ำเสมอ
5. **No Monitoring**: อย่าไม่ติดตามสถานะ

---

## 📞 การขอความช่วยเหลือ

หากมีปัญหาเกี่ยวกับการสำรองหรือกู้คืนข้อมูล:

1. **ตรวจสอบ log files** - ดู backup.log
2. **ดู error messages** - อ่านข้อความแจ้งข้อผิดพลาด
3. **ทดสอบ step by step** - ทำทีละขั้นตอน
4. **ใช้ recovery tools** - เครื่องมือกู้คืนข้อมูล
5. **ขอความช่วยเหลือ** - จากชุมชนหรือผู้เชี่ยวชาญ

---

**การสำรองข้อมูลเป็นสิ่งสำคัญ! อย่าลืมทำเป็นประจำ 💾**

**สร้างด้วย ❤️ สำหรับผู้ที่ต้องการเริ่มต้นเส้นทาง Developer**

*อัพเดทล่าสุด: 2025-07-23*