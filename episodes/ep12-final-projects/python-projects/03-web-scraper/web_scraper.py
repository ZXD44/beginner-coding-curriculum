#!/usr/bin/env python3
"""
Web Scraper - โปรแกรมดึงข้อมูลจากเว็บ
โปรแกรมสำหรับดึงข้อมูลจากเว็บไซต์ต่างๆ อย่างปลอดภัยและมีจริยธรรม

Author: Beginner Coding Curriculum
Version: 1.0
"""

import requests
from bs4 import BeautifulSoup
import pandas as pd
import json
import time
import re
from datetime import datetime
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.robotparser import RobotFileParser
import csv

class WebScraper:
    """คลาสหลักสำหรับ Web Scraping"""
    
    def __init__(self):
        """สร้าง WebScraper instance"""
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        })
        
        # สร้างโฟลเดอร์สำหรับเก็บข้อมูล
        self.data_dir = Path('data')
        self.data_dir.mkdir(exist_ok=True)
        
        # การตั้งค่า
        self.delay = 1  # หน่วงเวลาระหว่าง request (วินาที)
        self.timeout = 10  # timeout สำหรับ request
        
    def check_robots_txt(self, url):
        """
        ตรวจสอบ robots.txt ของเว็บไซต์
        
        Args:
            url (str): URL ของเว็บไซต์
        
        Returns:
            bool: True ถ้าสามารถเข้าถึงได้, False ถ้าไม่ได้
        """
        try:
            parsed_url = urlparse(url)
            robots_url = f"{parsed_url.scheme}://{parsed_url.netloc}/robots.txt"
            
            rp = RobotFileParser()
            rp.set_url(robots_url)
            rp.read()
            
            return rp.can_fetch(self.session.headers.get('User-Agent', '*'), url)
        except Exception as e:
            print(f"ไม่สามารถตรวจสอบ robots.txt ได้: {e}")
            return True  # ถ้าตรวจสอบไม่ได้ ให้อนุญาต
    
    def get_page(self, url):
        """
        ดึงหน้าเว็บ
        
        Args:
            url (str): URL ที่ต้องการดึง
        
        Returns:
            str: HTML content หรือ None ถ้าเกิดข้อผิดพลาด
        """
        try:
            # ตรวจสอบ robots.txt
            if not self.check_robots_txt(url):
                print(f"robots.txt ไม่อนุญาตให้เข้าถึง: {url}")
                return None
            
            # หน่วงเวลาเพื่อไม่ให้ส่ง request เร็วเกินไป
            time.sleep(self.delay)
            
            response = self.session.get(url, timeout=self.timeout)
            response.raise_for_status()
            
            return response.text
        except requests.exceptions.RequestException as e:
            print(f"ข้อผิดพลาดในการดึงหน้าเว็บ {url}: {e}")
            return None
    
    def parse_html(self, html):
        """
        แปลง HTML เป็น BeautifulSoup object
        
        Args:
            html (str): HTML content
        
        Returns:
            BeautifulSoup: Parsed HTML object
        """
        return BeautifulSoup(html, 'html.parser')
    
    def save_to_csv(self, data, filename):
        """
        บันทึกข้อมูลเป็น CSV
        
        Args:
            data (list): รายการข้อมูล
            filename (str): ชื่อไฟล์
        """
        filepath = self.data_dir / f"{filename}.csv"
        
        if data:
            df = pd.DataFrame(data)
            df.to_csv(filepath, index=False, encoding='utf-8-sig')
            print(f"บันทึกข้อมูลเป็น CSV: {filepath}")
        else:
            print("ไม่มีข้อมูลให้บันทึก")
    
    def save_to_json(self, data, filename):
        """
        บันทึกข้อมูลเป็น JSON
        
        Args:
            data (list/dict): ข้อมูล
            filename (str): ชื่อไฟล์
        """
        filepath = self.data_dir / f"{filename}.json"
        
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        
        print(f"บันทึกข้อมูลเป็น JSON: {filepath}")


class PriceMonitor(WebScraper):
    """คลาสสำหรับติดตามราคาสินค้า"""
    
    def __init__(self):
        super().__init__()
        self.products = []
    
    def add_product(self, name, url, price_selector):
        """
        เพิ่มสินค้าที่ต้องการติดตาม
        
        Args:
            name (str): ชื่อสินค้า
            url (str): URL ของสินค้า
            price_selector (str): CSS selector สำหรับราคา
        """
        product = {
            'name': name,
            'url': url,
            'price_selector': price_selector,
            'price_history': []
        }
        self.products.append(product)
        print(f"เพิ่มสินค้า: {name}")
    
    def get_price(self, product):
        """
        ดึงราคาของสินค้า
        
        Args:
            product (dict): ข้อมูลสินค้า
        
        Returns:
            float: ราคาสินค้า หรือ None ถ้าไม่พบ
        """
        html = self.get_page(product['url'])
        if not html:
            return None
        
        soup = self.parse_html(html)
        price_element = soup.select_one(product['price_selector'])
        
        if price_element:
            # ดึงตัวเลขจากข้อความราคา
            price_text = price_element.get_text().strip()
            price_match = re.search(r'[\d,]+\.?\d*', price_text.replace(',', ''))
            
            if price_match:
                return float(price_match.group())
        
        return None
    
    def check_all_prices(self):
        """ตรวจสอบราคาสินค้าทั้งหมด"""
        results = []
        
        for product in self.products:
            print(f"กำลังตรวจสอบราคา: {product['name']}")
            
            current_price = self.get_price(product)
            timestamp = datetime.now().isoformat()
            
            if current_price:
                price_record = {
                    'timestamp': timestamp,
                    'price': current_price
                }
                product['price_history'].append(price_record)
                
                result = {
                    'name': product['name'],
                    'url': product['url'],
                    'current_price': current_price,
                    'timestamp': timestamp
                }
                results.append(result)
                
                print(f"ราคาปัจจุบัน: {current_price:,.2f} บาท")
            else:
                print(f"ไม่สามารถดึงราคาได้: {product['name']}")
        
        return results
    
    def save_price_history(self):
        """บันทึกประวัติราคา"""
        self.save_to_json(self.products, 'price_history')


class NewsScraper(WebScraper):
    """คลาสสำหรับดึงข่าวสาร"""
    
    def scrape_news(self, url, title_selector, link_selector, summary_selector=None):
        """
        ดึงข่าวจากเว็บไซต์
        
        Args:
            url (str): URL ของหน้าข่าว
            title_selector (str): CSS selector สำหรับหัวข้อ
            link_selector (str): CSS selector สำหรับลิงก์
            summary_selector (str): CSS selector สำหรับสรุป (optional)
        
        Returns:
            list: รายการข่าว
        """
        html = self.get_page(url)
        if not html:
            return []
        
        soup = self.parse_html(html)
        news_list = []
        
        titles = soup.select(title_selector)
        links = soup.select(link_selector)
        summaries = soup.select(summary_selector) if summary_selector else []
        
        for i, title in enumerate(titles):
            news_item = {
                'title': title.get_text().strip(),
                'link': urljoin(url, links[i].get('href')) if i < len(links) else '',
                'summary': summaries[i].get_text().strip() if i < len(summaries) else '',
                'scraped_at': datetime.now().isoformat()
            }
            news_list.append(news_item)
        
        return news_list
    
    def scrape_multiple_sources(self, sources):
        """
        ดึงข่าวจากหลายแหล่ง
        
        Args:
            sources (list): รายการแหล่งข่าว
        
        Returns:
            list: รายการข่าวทั้งหมด
        """
        all_news = []
        
        for source in sources:
            print(f"กำลังดึงข่าวจาก: {source['name']}")
            
            news = self.scrape_news(
                source['url'],
                source['title_selector'],
                source['link_selector'],
                source.get('summary_selector')
            )
            
            # เพิ่มแหล่งที่มา
            for item in news:
                item['source'] = source['name']
            
            all_news.extend(news)
            print(f"ดึงข่าวได้ {len(news)} ข่าว")
        
        return all_news


class JobScraper(WebScraper):
    """คลาสสำหรับดึงข้อมูลงาน"""
    
    def scrape_jobs(self, url, job_selector, title_selector, company_selector, location_selector=None, salary_selector=None):
        """
        ดึงข้อมูลงาน
        
        Args:
            url (str): URL ของหน้างาน
            job_selector (str): CSS selector สำหรับ job container
            title_selector (str): CSS selector สำหรับตำแหน่งงาน
            company_selector (str): CSS selector สำหรับบริษัท
            location_selector (str): CSS selector สำหรับสถานที่
            salary_selector (str): CSS selector สำหรับเงินเดือน
        
        Returns:
            list: รายการงาน
        """
        html = self.get_page(url)
        if not html:
            return []
        
        soup = self.parse_html(html)
        jobs = []
        
        job_elements = soup.select(job_selector)
        
        for job_element in job_elements:
            job_data = {
                'title': '',
                'company': '',
                'location': '',
                'salary': '',
                'scraped_at': datetime.now().isoformat()
            }
            
            # ดึงข้อมูลแต่ละส่วน
            title_elem = job_element.select_one(title_selector)
            if title_elem:
                job_data['title'] = title_elem.get_text().strip()
            
            company_elem = job_element.select_one(company_selector)
            if company_elem:
                job_data['company'] = company_elem.get_text().strip()
            
            if location_selector:
                location_elem = job_element.select_one(location_selector)
                if location_elem:
                    job_data['location'] = location_elem.get_text().strip()
            
            if salary_selector:
                salary_elem = job_element.select_one(salary_selector)
                if salary_elem:
                    job_data['salary'] = salary_elem.get_text().strip()
            
            jobs.append(job_data)
        
        return jobs


def demo_price_monitoring():
    """ตัวอย่างการติดตามราคา"""
    print("=== ตัวอย่างการติดตามราคาสินค้า ===")
    
    monitor = PriceMonitor()
    
    # เพิ่มสินค้าตัวอย่าง (ใช้เว็บไซต์ทดสอบ)
    monitor.add_product(
        "Test Product",
        "http://books.toscrape.com/catalogue/a-light-in-the-attic_1000/index.html",
        ".price_color"
    )
    
    # ตรวจสอบราคา
    results = monitor.check_all_prices()
    
    if results:
        monitor.save_to_csv(results, 'price_check_results')
        monitor.save_price_history()


def demo_news_scraping():
    """ตัวอย่างการดึงข่าว"""
    print("\n=== ตัวอย่างการดึงข่าวสาร ===")
    
    scraper = NewsScraper()
    
    # ตัวอย่างแหล่งข่าว (ใช้เว็บไซต์ทดสอบ)
    sources = [
        {
            'name': 'Quotes to Scrape',
            'url': 'http://quotes.toscrape.com/',
            'title_selector': '.text',
            'link_selector': 'a',
            'summary_selector': '.author'
        }
    ]
    
    news = scraper.scrape_multiple_sources(sources)
    
    if news:
        scraper.save_to_csv(news, 'news_results')
        scraper.save_to_json(news, 'news_results')
        print(f"ดึงข่าวได้ทั้งหมด {len(news)} ข่าว")


def demo_job_scraping():
    """ตัวอย่างการดึงข้อมูลงาน"""
    print("\n=== ตัวอย่างการดึงข้อมูลงาน ===")
    
    scraper = JobScraper()
    
    # ตัวอย่างการดึงข้อมูลจากเว็บไซต์ทดสอบ
    jobs = scraper.scrape_jobs(
        "http://books.toscrape.com/",
        "article.product_pod",
        "h3 a",
        ".price_color"
    )
    
    if jobs:
        scraper.save_to_csv(jobs, 'job_results')
        print(f"ดึงข้อมูลงานได้ {len(jobs)} ตำแหน่ง")


def main():
    """ฟังก์ชันหลัก"""
    print("🕷️  Web Scraper - โปรแกรมดึงข้อมูลจากเว็บ")
    print("=" * 50)
    
    while True:
        print("\nเลือกประเภทการดึงข้อมูล:")
        print("1. ติดตามราคาสินค้า (Price Monitoring)")
        print("2. ดึงข่าวสาร (News Scraping)")
        print("3. ดึงข้อมูลงาน (Job Scraping)")
        print("4. รันตัวอย่างทั้งหมด")
        print("0. ออกจากโปรแกรม")
        
        choice = input("\nกรุณาเลือก (0-4): ").strip()
        
        if choice == '1':
            demo_price_monitoring()
        elif choice == '2':
            demo_news_scraping()
        elif choice == '3':
            demo_job_scraping()
        elif choice == '4':
            demo_price_monitoring()
            demo_news_scraping()
            demo_job_scraping()
        elif choice == '0':
            print("ขอบคุณที่ใช้งาน Web Scraper!")
            break
        else:
            print("กรุณาเลือกตัวเลข 0-4")


if __name__ == "__main__":
    main()