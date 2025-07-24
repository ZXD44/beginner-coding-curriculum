#!/usr/bin/env python3
"""
Data Analyzer - เครื่องมือวิเคราะห์ข้อมูล CSV
เครื่องมือสำหรับวิเคราะห์ข้อมูลจากไฟล์ CSV พร้อมสร้างกราฟและรายงาน

Author: Beginner Coding Curriculum
Version: 1.0
"""

import os
import sys
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np
from pathlib import Path
from datetime import datetime

# ตั้งค่า matplotlib สำหรับภาษาไทย
plt.rcParams['font.family'] = ['DejaVu Sans', 'Arial Unicode MS', 'Tahoma']
plt.rcParams['axes.unicode_minus'] = False

# ตั้งค่า seaborn theme
sns.set_style("whitegrid")
sns.set_palette("husl")

class DataAnalyzer:
    """คลาสหลักสำหรับวิเคราะห์ข้อมูล"""
    
    def __init__(self):
        """สร้าง DataAnalyzer instance"""
        self.df = None
        self.file_path = None
        self.reports_dir = Path('reports')
        self.reports_dir.mkdir(exist_ok=True)
    
    def load_csv(self, file_path):
        """
        โหลดไฟล์ CSV
        
        Args:
            file_path (str): path ของไฟล์ CSV
        
        Returns:
            bool: True ถ้าโหลดสำเร็จ, False ถ้าไม่สำเร็จ
        """
        try:
            self.file_path = Path(file_path)
            self.df = pd.read_csv(file_path)
            
            print(f"✅ โหลดไฟล์สำเร็จ: {self.file_path.name}")
            print(f"📊 ข้อมูล: {len(self.df)} แถว, {len(self.df.columns)} คอลัมน์")
            
            return True
            
        except FileNotFoundError:
            print(f"❌ ไม่พบไฟล์: {file_path}")
            return False
        except pd.errors.EmptyDataError:
            print("❌ ไฟล์ว่างเปล่า")
            return False
        except Exception as e:
            print(f"❌ เกิดข้อผิดพลาดในการโหลดไฟล์: {e}")
            return False
    
    def show_basic_info(self):
        """แสดงข้อมูลพื้นฐานของ dataset"""
        if self.df is None:
            print("❌ กรุณาโหลดไฟล์ก่อน")
            return
        
        print("\n" + "="*60)
        print("📋 ข้อมูลพื้นฐาน (Basic Information)")
        print("="*60)
        
        print(f"📁 ไฟล์: {self.file_path.name}")
        print(f"📊 จำนวนแถว: {len(self.df):,}")
        print(f"📊 จำนวนคอลัมน์: {len(self.df.columns)}")
        
        print(f"\n📝 ชื่อคอลัมน์:")
        for i, col in enumerate(self.df.columns, 1):
            dtype = str(self.df[col].dtype)
            null_count = self.df[col].isnull().sum()
            print(f"  {i:2d}. {col:<20} ({dtype:<10}) - Null: {null_count}")
        
        print(f"\n💾 ขนาดหน่วยความจำ: {self.df.memory_usage(deep=True).sum() / 1024:.1f} KB")
        
        # แสดงตัวอย่างข้อมูล
        print(f"\n👀 ตัวอย่างข้อมูล (5 แถวแรก):")
        print(self.df.head().to_string())
    
    def calculate_statistics(self):
        """คำนวณสถิติพื้นฐาน"""
        if self.df is None:
            print("❌ กรุณาโหลดไฟล์ก่อน")
            return
        
        print("\n" + "="*60)
        print("📊 สถิติพื้นฐาน (Basic Statistics)")
        print("="*60)
        
        # หาคอลัมน์ที่เป็นตัวเลข
        numeric_columns = self.df.select_dtypes(include=[np.number]).columns
        
        if len(numeric_columns) == 0:
            print("❌ ไม่พบคอลัมน์ที่เป็นตัวเลข")
            return
        
        for col in numeric_columns:
            print(f"\n📈 {col}:")
            print(f"  ค่าเฉลี่ย (Mean):     {self.df[col].mean():.2f}")
            print(f"  ค่ากลาง (Median):    {self.df[col].median():.2f}")
            print(f"  ส่วนเบี่ยงเบนมาตรฐาน: {self.df[col].std():.2f}")
            print(f"  ค่าต่ำสุด (Min):      {self.df[col].min():.2f}")
            print(f"  ค่าสูงสุด (Max):      {self.df[col].max():.2f}")
            print(f"  ข้อมูลที่หายไป:       {self.df[col].isnull().sum()}")
        
        # สถิติโดยรวม
        print(f"\n📋 สรุปสถิติ:")
        print(self.df.describe().round(2).to_string())
    
    def create_visualizations(self):
        """สร้างกราฟและแผนภูมิ"""
        if self.df is None:
            print("❌ กรุณาโหลดไฟล์ก่อน")
            return
        
        print("\n" + "="*60)
        print("📊 การสร้างกราฟ (Data Visualization)")
        print("="*60)
        
        numeric_columns = self.df.select_dtypes(include=[np.number]).columns
        categorical_columns = self.df.select_dtypes(include=['object']).columns
        
        if len(numeric_columns) == 0:
            print("❌ ไม่พบคอลัมน์ที่เป็นตัวเลข")
            return
        
        # สร้างโฟลเดอร์สำหรับเก็บกราฟ
        charts_dir = self.reports_dir / 'charts'
        charts_dir.mkdir(exist_ok=True)
        
        # 1. Histogram สำหรับคอลัมน์ตัวเลข
        print("📊 กำลังสร้าง Histogram...")
        fig, axes = plt.subplots(2, 2, figsize=(15, 10))
        axes = axes.ravel()
        
        for i, col in enumerate(numeric_columns[:4]):  # แสดงแค่ 4 คอลัมน์แรก
            if i < len(axes):
                self.df[col].hist(bins=20, ax=axes[i], alpha=0.7)
                axes[i].set_title(f'Distribution of {col}')
                axes[i].set_xlabel(col)
                axes[i].set_ylabel('Frequency')
        
        # ซ่อน subplot ที่ไม่ใช้
        for i in range(len(numeric_columns), len(axes)):
            axes[i].set_visible(False)
        
        plt.tight_layout()
        plt.savefig(charts_dir / 'histograms.png', dpi=300, bbox_inches='tight')
        plt.show()
        
        # 2. Correlation Heatmap (ถ้ามีคอลัมน์ตัวเลขมากกว่า 1)
        if len(numeric_columns) > 1:
            print("📊 กำลังสร้าง Correlation Heatmap...")
            plt.figure(figsize=(10, 8))
            correlation_matrix = self.df[numeric_columns].corr()
            sns.heatmap(correlation_matrix, annot=True, cmap='coolwarm', center=0,
                       square=True, fmt='.2f')
            plt.title('Correlation Matrix')
            plt.tight_layout()
            plt.savefig(charts_dir / 'correlation_heatmap.png', dpi=300, bbox_inches='tight')
            plt.show()
        
        # 3. Bar Chart สำหรับคอลัมน์ categorical
        if len(categorical_columns) > 0:
            print("📊 กำลังสร้าง Bar Chart...")
            for col in categorical_columns[:2]:  # แสดงแค่ 2 คอลัมน์แรก
                plt.figure(figsize=(12, 6))
                value_counts = self.df[col].value_counts().head(10)  # แสดงแค่ 10 อันดับแรก
                
                bars = plt.bar(range(len(value_counts)), value_counts.values)
                plt.xlabel(col)
                plt.ylabel('Count')
                plt.title(f'Top 10 {col} Distribution')
                plt.xticks(range(len(value_counts)), value_counts.index, rotation=45)
                
                # เพิ่มค่าบน bar
                for bar, value in zip(bars, value_counts.values):
                    plt.text(bar.get_x() + bar.get_width()/2, bar.get_height() + 0.1,
                            str(value), ha='center', va='bottom')
                
                plt.tight_layout()
                plt.savefig(charts_dir / f'{col}_distribution.png', dpi=300, bbox_inches='tight')
                plt.show()
        
        print(f"✅ กราฟทั้งหมดถูกบันทึกในโฟลเดอร์: {charts_dir}")
    
    def clean_data(self):
        """ทำความสะอาดข้อมูล"""
        if self.df is None:
            print("❌ กรุณาโหลดไฟล์ก่อน")
            return
        
        print("\n" + "="*60)
        print("🧹 การทำความสะอาดข้อมูล (Data Cleaning)")
        print("="*60)
        
        original_rows = len(self.df)
        
        # 1. ตรวจหาข้อมูลที่หายไป
        print("🔍 ตรวจสอบข้อมูลที่หายไป...")
        missing_data = self.df.isnull().sum()
        missing_data = missing_data[missing_data > 0]
        
        if len(missing_data) > 0:
            print("❌ พบข้อมูลที่หายไป:")
            for col, count in missing_data.items():
                percentage = (count / len(self.df)) * 100
                print(f"  {col}: {count} ({percentage:.1f}%)")
            
            # ตัวเลือกการจัดการข้อมูลที่หายไป
            print("\n🔧 ตัวเลือกการจัดการ:")
            print("1. ลบแถวที่มีข้อมูลหายไป")
            print("2. เติมค่าเฉลี่ยสำหรับคอลัมน์ตัวเลข")
            print("3. เติมค่าที่พบบ่อยที่สุดสำหรับคอลัมน์ text")
            print("4. ข้าม")
            
            choice = input("เลือกตัวเลือก (1-4): ").strip()
            
            if choice == '1':
                self.df = self.df.dropna()
                print(f"✅ ลบแถวที่มีข้อมูลหายไป: {original_rows - len(self.df)} แถว")
            elif choice == '2':
                numeric_cols = self.df.select_dtypes(include=[np.number]).columns
                for col in numeric_cols:
                    if col in missing_data:
                        mean_value = self.df[col].mean()
                        self.df[col].fillna(mean_value, inplace=True)
                        print(f"✅ เติมค่าเฉลี่ย {mean_value:.2f} ในคอลัมน์ {col}")
            elif choice == '3':
                categorical_cols = self.df.select_dtypes(include=['object']).columns
                for col in categorical_cols:
                    if col in missing_data:
                        mode_value = self.df[col].mode()[0] if not self.df[col].mode().empty else 'Unknown'
                        self.df[col].fillna(mode_value, inplace=True)
                        print(f"✅ เติมค่า '{mode_value}' ในคอลัมน์ {col}")
        else:
            print("✅ ไม่พบข้อมูลที่หายไป")
        
        # 2. ตรวจหาข้อมูลซ้ำ
        print("\n🔍 ตรวจสอบข้อมูลซ้ำ...")
        duplicates = self.df.duplicated().sum()
        
        if duplicates > 0:
            print(f"❌ พบข้อมูลซ้ำ: {duplicates} แถว")
            if input("ต้องการลบข้อมูลซ้ำหรือไม่? (y/n): ").lower() == 'y':
                self.df = self.df.drop_duplicates()
                print(f"✅ ลบข้อมูลซ้ำแล้ว")
        else:
            print("✅ ไม่พบข้อมูลซ้ำ")
        
        # 3. ตรวจหา outliers
        print("\n🔍 ตรวจสอบ outliers...")
        numeric_columns = self.df.select_dtypes(include=[np.number]).columns
        
        for col in numeric_columns:
            Q1 = self.df[col].quantile(0.25)
            Q3 = self.df[col].quantile(0.75)
            IQR = Q3 - Q1
            lower_bound = Q1 - 1.5 * IQR
            upper_bound = Q3 + 1.5 * IQR
            
            outliers = self.df[(self.df[col] < lower_bound) | (self.df[col] > upper_bound)]
            
            if len(outliers) > 0:
                print(f"⚠️  พบ outliers ในคอลัมน์ {col}: {len(outliers)} ค่า")
                print(f"   ช่วงปกติ: {lower_bound:.2f} - {upper_bound:.2f}")
        
        print(f"\n✅ การทำความสะอาดข้อมูลเสร็จสิ้น")
        print(f"📊 ข้อมูลหลังทำความสะอาด: {len(self.df)} แถว")
    
    def advanced_analysis(self):
        """การวิเคราะห์ขั้นสูง"""
        if self.df is None:
            print("❌ กรุณาโหลดไฟล์ก่อน")
            return
        
        print("\n" + "="*60)
        print("🔬 การวิเคราะห์ขั้นสูง (Advanced Analysis)")
        print("="*60)
        
        numeric_columns = self.df.select_dtypes(include=[np.number]).columns
        categorical_columns = self.df.select_dtypes(include=['object']).columns
        
        # 1. การวิเคราะห์ตามกลุ่ม
        if len(categorical_columns) > 0 and len(numeric_columns) > 0:
            print("📊 การวิเคราะห์ตามกลุ่ม (Group Analysis):")
            
            group_col = categorical_columns[0]  # ใช้คอลัมน์ categorical แรก
            numeric_col = numeric_columns[0]    # ใช้คอลัมน์ numeric แรก
            
            grouped = self.df.groupby(group_col)[numeric_col].agg(['count', 'mean', 'sum', 'std'])
            print(f"\n📈 {numeric_col} แยกตาม {group_col}:")
            print(grouped.round(2).to_string())
            
            # สร้างกราฟ box plot
            plt.figure(figsize=(12, 6))
            sns.boxplot(data=self.df, x=group_col, y=numeric_col)
            plt.title(f'{numeric_col} by {group_col}')
            plt.xticks(rotation=45)
            plt.tight_layout()
            plt.savefig(self.reports_dir / 'charts' / 'boxplot_analysis.png', dpi=300, bbox_inches='tight')
            plt.show()
        
        # 2. การหาความสัมพันธ์ที่แข็งแกร่ง
        if len(numeric_columns) > 1:
            print("\n🔗 ความสัมพันธ์ที่แข็งแกร่ง (Strong Correlations):")
            corr_matrix = self.df[numeric_columns].corr()
            
            # หาคู่ที่มี correlation สูง
            strong_correlations = []
            for i in range(len(corr_matrix.columns)):
                for j in range(i+1, len(corr_matrix.columns)):
                    corr_value = corr_matrix.iloc[i, j]
                    if abs(corr_value) > 0.5:  # correlation > 0.5
                        strong_correlations.append({
                            'var1': corr_matrix.columns[i],
                            'var2': corr_matrix.columns[j],
                            'correlation': corr_value
                        })
            
            if strong_correlations:
                for corr in sorted(strong_correlations, key=lambda x: abs(x['correlation']), reverse=True):
                    print(f"  {corr['var1']} ↔ {corr['var2']}: {corr['correlation']:.3f}")
            else:
                print("  ไม่พบความสัมพันธ์ที่แข็งแกร่ง (|correlation| > 0.5)")
        
        # 3. การวิเคราะห์แนวโน้ม (ถ้ามีคอลัมน์วันที่)
        date_columns = []
        for col in self.df.columns:
            if 'date' in col.lower() or 'time' in col.lower():
                try:
                    pd.to_datetime(self.df[col])
                    date_columns.append(col)
                except:
                    pass
        
        if date_columns and len(numeric_columns) > 0:
            print(f"\n📅 การวิเคราะห์แนวโน้มตามเวลา:")
            date_col = date_columns[0]
            numeric_col = numeric_columns[0]
            
            # แปลงเป็น datetime
            self.df[date_col] = pd.to_datetime(self.df[date_col])
            
            # สร้างกราฟแนวโน้ม
            plt.figure(figsize=(12, 6))
            daily_data = self.df.groupby(self.df[date_col].dt.date)[numeric_col].sum()
            plt.plot(daily_data.index, daily_data.values, marker='o')
            plt.title(f'{numeric_col} Trend Over Time')
            plt.xlabel('Date')
            plt.ylabel(numeric_col)
            plt.xticks(rotation=45)
            plt.tight_layout()
            plt.savefig(self.reports_dir / 'charts' / 'trend_analysis.png', dpi=300, bbox_inches='tight')
            plt.show()
    
    def generate_report(self):
        """สร้างรายงานสรุป"""
        if self.df is None:
            print("❌ กรุณาโหลดไฟล์ก่อน")
            return
        
        print("\n" + "="*60)
        print("📄 การสร้างรายงาน (Generate Report)")
        print("="*60)
        
        # สร้างรายงาน HTML
        report_file = self.reports_dir / f'report_{datetime.now().strftime("%Y%m%d_%H%M%S")}.html'
        
        html_content = f"""
        <!DOCTYPE html>
        <html lang="th">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Data Analysis Report</title>
            <style>
                body {{ font-family: Arial, sans-serif; margin: 40px; }}
                h1, h2 {{ color: #2c3e50; }}
                table {{ border-collapse: collapse; width: 100%; margin: 20px 0; }}
                th, td {{ border: 1px solid #ddd; padding: 8px; text-align: left; }}
                th {{ background-color: #f2f2f2; }}
                .summary {{ background-color: #e8f4fd; padding: 15px; border-radius: 5px; }}
            </style>
        </head>
        <body>
            <h1>📊 Data Analysis Report</h1>
            <div class="summary">
                <h2>📋 สรุปข้อมูล</h2>
                <p><strong>ไฟล์:</strong> {self.file_path.name}</p>
                <p><strong>วันที่สร้างรายงาน:</strong> {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}</p>
                <p><strong>จำนวนแถว:</strong> {len(self.df):,}</p>
                <p><strong>จำนวนคอลัมน์:</strong> {len(self.df.columns)}</p>
            </div>
            
            <h2>📊 สถิติพื้นฐาน</h2>
            {self.df.describe().to_html()}
            
            <h2>📝 ข้อมูลที่หายไป</h2>
            {self.df.isnull().sum().to_frame('Missing Values').to_html()}
            
            <h2>👀 ตัวอย่างข้อมูล</h2>
            {self.df.head(10).to_html()}
        </body>
        </html>
        """
        
        try:
            with open(report_file, 'w', encoding='utf-8') as f:
                f.write(html_content)
            
            print(f"✅ สร้างรายงาน HTML สำเร็จ: {report_file}")
            print(f"🌐 เปิดไฟล์ในเบราว์เซอร์เพื่อดูรายงาน")
            
        except Exception as e:
            print(f"❌ ไม่สามารถสร้างรายงานได้: {e}")

def main():
    """ฟังก์ชันหลักของโปรแกรม"""
    print("📊 Data Analyzer - เครื่องมือวิเคราะห์ข้อมูล CSV")
    print("="*60)
    
    analyzer = DataAnalyzer()
    
    # โหลดไฟล์
    while True:
        file_path = input("\n📁 กรุณาระบุ path ของไฟล์ CSV: ").strip()
        
        if not file_path:
            print("❌ กรุณาระบุ path ของไฟล์")
            continue
        
        if analyzer.load_csv(file_path):
            break
    
    # เมนูหลัก
    while True:
        print("\n" + "="*60)
        print("📋 เลือกการทำงาน:")
        print("1. 📋 แสดงข้อมูลพื้นฐาน")
        print("2. 📊 คำนวณสถิติ")
        print("3. 📈 สร้างกราฟ")
        print("4. 🧹 ทำความสะอาดข้อมูล")
        print("5. 🔬 วิเคราะห์ขั้นสูง")
        print("6. 📄 สร้างรายงาน")
        print("7. 🔄 โหลดไฟล์ใหม่")
        print("8. ❌ ออกจากโปรแกรม")
        
        choice = input("\nเลือกตัวเลข (1-8): ").strip()
        
        if choice == '1':
            analyzer.show_basic_info()
        elif choice == '2':
            analyzer.calculate_statistics()
        elif choice == '3':
            analyzer.create_visualizations()
        elif choice == '4':
            analyzer.clean_data()
        elif choice == '5':
            analyzer.advanced_analysis()
        elif choice == '6':
            analyzer.generate_report()
        elif choice == '7':
            while True:
                file_path = input("\n📁 กรุณาระบุ path ของไฟล์ CSV ใหม่: ").strip()
                if file_path and analyzer.load_csv(file_path):
                    break
        elif choice == '8':
            print("👋 ขอบคุณที่ใช้งาน Data Analyzer!")
            break
        else:
            print("❌ กรุณาเลือกตัวเลข 1-8")

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n👋 โปรแกรมถูกยกเลิกโดยผู้ใช้")
    except Exception as e:
        print(f"\n❌ เกิดข้อผิดพลาด: {e}")
        sys.exit(1)