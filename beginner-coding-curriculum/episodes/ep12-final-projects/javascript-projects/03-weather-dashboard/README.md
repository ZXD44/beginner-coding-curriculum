# Weather Dashboard - แดชบอร์ดสภาพอากาศ

## ภาพรวมโปรเจกต์

สร้างแดชบอร์ดแสดงสภาพอากาศที่เชื่อมต่อกับ API จริง พร้อมฟีเจอร์ครบครันและการออกแบบที่สวยงาม

## วัตถุประสงค์การเรียนรู้

- ฝึกการเรียกใช้ API และจัดการ Async/Await
- เรียนรู้การจัดการข้อมูล JSON
- ฝึกการสร้าง Dynamic UI
- เรียนรู้การใช้ Geolocation API
- ฝึกการทำ Error Handling และ Loading States

## ฟีเจอร์ที่ต้องพัฒนา

### ฟีเจอร์พื้นฐาน (Required)
- [x] ค้นหาสภาพอากาศตามชื่อเมือง
- [x] แสดงสภาพอากาศปัจจุบัน
- [x] แสดงอุณหภูมิ, ความชื้น, ความเร็วลม
- [x] แสดงไอคอนสภาพอากาศ
- [x] พยากรณ์อากาศ 5 วัน
- [x] บันทึกเมืองโปรดใน localStorage

### ฟีเจอร์ขั้นสูง (Optional)
- [x] ใช้ GPS หาตำแหน่งปัจจุบัน
- [x] แสดงแผนที่สภาพอากาศ
- [x] กราฟแสดงการเปลี่ยนแปลงอุณหภูมิ
- [x] การแจ้งเตือนสภาพอากาศเลวร้าย
- [x] หน่วยวัดที่เปลี่ยนได้ (°C/°F)
- [x] ธีมที่เปลี่ยนตามสภาพอากาศ
- [x] ข้อมูลดัชนี UV และคุณภาพอากาศ
- [x] Responsive design

## โครงสร้างไฟล์

```
03-weather-dashboard/
├── index.html          # หน้าเว็บหลัก
├── css/
│   ├── style.css      # CSS หลัก
│   ├── themes.css     # CSS สำหรับ themes
│   └── responsive.css # CSS สำหรับ responsive
├── js/
│   ├── app.js         # Logic หลักของแอป
│   ├── api.js         # จัดการ API calls
│   ├── ui.js          # จัดการ UI และ DOM
│   ├── chart.js       # จัดการกราฟ
│   └── utils.js       # Utility functions
├── assets/
│   ├── icons/         # ไอคอนสภาพอากาศ
│   └── images/        # รูปภาพพื้นหลัง
└── README.md          # เอกสารโปรเจกต์
```

## ขั้นตอนการพัฒนา

### Phase 1: HTML Structure (1 วัน)
1. สร้างโครงสร้าง HTML พื้นฐาน
2. สร้างฟอร์มค้นหาเมือง
3. สร้างพื้นที่แสดงสภาพอากาศปัจจุบัน
4. สร้างส่วนแสดงพยากรณ์อากาศ

### Phase 2: CSS Styling (2 วัน)
1. ออกแบบ layout ของแดชบอร์ด
2. สร้าง card design สำหรับข้อมูลอากาศ
3. ทำ responsive design
4. เพิ่ม animations และ loading states

### Phase 3: API Integration (2 วัน)
1. สมัครและเชื่อมต่อ Weather API
2. สร้างฟังก์ชันเรียก API
3. จัดการข้อมูล JSON response
4. เพิ่ม error handling

### Phase 4: Advanced Features (2 วัน)
1. เพิ่ม Geolocation support
2. สร้างระบบเมืองโปรด
3. เพิ่มกราฟและแผนที่
4. เพิ่มการแจ้งเตือน

### Phase 5: Polish & Testing (1 วัน)
1. ทดสอบและแก้ไข bugs
2. ปรับปรุง UX/UI
3. เพิ่ม loading states
4. เขียนเอกสาร

## API Requirements

### OpenWeatherMap API
- สมัครบัญชีฟรีที่ [OpenWeatherMap](https://openweathermap.org/api)
- รับ API key
- ใช้ Current Weather Data API
- ใช้ 5 Day Weather Forecast API

### API Endpoints
```javascript
// Current Weather
const CURRENT_WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';

// 5 Day Forecast
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

// Geocoding (ค้นหาพิกัดจากชื่อเมือง)
const GEOCODING_URL = 'https://api.openweathermap.org/geo/1.0/direct';
```

## Data Structure

### Weather Data Model
```javascript
{
  location: {
    name: 'กรุงเทพมหานคร',
    country: 'TH',
    lat: 13.7563,
    lon: 100.5018
  },
  current: {
    temperature: 32,
    feelsLike: 35,
    humidity: 65,
    pressure: 1013,
    windSpeed: 3.5,
    windDirection: 180,
    visibility: 10,
    uvIndex: 8,
    description: 'ท้องฟ้าแจ่มใส',
    icon: '01d',
    timestamp: '2025-01-21T10:30:00Z'
  },
  forecast: [
    {
      date: '2025-01-22',
      tempMax: 34,
      tempMin: 26,
      description: 'มีเมฆบางส่วน',
      icon: '02d',
      humidity: 60,
      windSpeed: 4.2
    }
    // ... 4 more days
  ]
}
```

### Favorite Cities Model
```javascript
[
  {
    id: 'bangkok-th',
    name: 'กรุงเทพมหานคร',
    country: 'TH',
    lat: 13.7563,
    lon: 100.5018,
    addedAt: '2025-01-21T10:30:00Z'
  }
]
```

## การทดสอบ

### Manual Testing Checklist
- [ ] ค้นหาเมืองได้
- [ ] แสดงสภาพอากาศปัจจุบันได้
- [ ] แสดงพยากรณ์อากาศได้
- [ ] ใช้ GPS หาตำแหน่งได้
- [ ] บันทึกเมืองโปรดได้
- [ ] เปลี่ยนหน่วยวัดได้
- [ ] แสดง error message เมื่อเกิดข้อผิดพลาด
- [ ] ใช้งานได้บนมือถือ
- [ ] โหลดเร็วและ responsive

### Test Cases
```javascript
// ตัวอย่าง test cases
describe('Weather Dashboard', () => {
  test('should fetch weather data', async () => {
    const weather = await getWeatherByCity('Bangkok');
    expect(weather.location.name).toBe('Bangkok');
    expect(weather.current.temperature).toBeGreaterThan(0);
  });
  
  test('should handle API errors', async () => {
    const result = await getWeatherByCity('InvalidCity');
    expect(result.error).toBeDefined();
  });
});
```

## การ Deploy

### Environment Variables
```javascript
// config.js
const CONFIG = {
  API_KEY: 'your-openweathermap-api-key',
  BASE_URL: 'https://api.openweathermap.org/data/2.5',
  DEFAULT_CITY: 'Bangkok',
  DEFAULT_UNITS: 'metric' // metric, imperial
};
```

### GitHub Pages
1. สร้าง GitHub repository
2. เพิ่ม API key ใน GitHub Secrets
3. ใช้ GitHub Actions สำหรับ deployment
4. เปิดใช้งาน GitHub Pages

## เกณฑ์การประเมิน

| หัวข้อ | คะแนน | รายละเอียด |
|--------|-------|------------|
| **API Integration** | 30% | เชื่อมต่อ API และจัดการข้อมูลได้ |
| **Functionality** | 25% | ฟีเจอร์ทำงานได้ถูกต้องครบถ้วน |
| **UI/UX Design** | 20% | ออกแบบสวยงาม ใช้งานง่าย |
| **Error Handling** | 15% | จัดการข้อผิดพลาดได้ดี |
| **Code Quality** | 10% | โค้ดเขียนได้ดี มีการจัดระเบียบ |

## ทรัพยากรเพิ่มเติม

### Weather APIs (Alternatives)
- [WeatherAPI](https://www.weatherapi.com/) - ฟรี 1M calls/month
- [AccuWeather](https://developer.accuweather.com/) - ฟรี 50 calls/day
- [Visual Crossing](https://www.visualcrossing.com/) - ฟรี 1000 calls/day

### Chart Libraries
- [Chart.js](https://www.chartjs.org/) - สำหรับสร้างกราฟ
- [ApexCharts](https://apexcharts.com/) - Alternative

### Map Libraries
- [Leaflet](https://leafletjs.com/) - สำหรับแสดงแผนที่
- [Mapbox](https://www.mapbox.com/) - Alternative

### Icon Libraries
- [Weather Icons](https://erikflowers.github.io/weather-icons/)
- [Feather Icons](https://feathericons.com/)

## Tips สำหรับการพัฒนา

1. **API Key Security**: ไม่เก็บ API key ใน client-side code
2. **Rate Limiting**: จำกัดการเรียก API เพื่อไม่เกิน quota
3. **Caching**: เก็บข้อมูลใน localStorage เพื่อลด API calls
4. **Error Handling**: จัดการทุกกรณีที่ API อาจล้มเหลว
5. **Loading States**: แสดง loading indicator เมื่อรอข้อมูล

## Common Issues & Solutions

### ปัญหาที่พบบ่อย
1. **CORS Error**: ใช้ proxy หรือ server-side API
2. **API Quota Exceeded**: จำกัดการเรียก API
3. **Geolocation Denied**: ให้ fallback เป็นเมืองเริ่มต้น
4. **Slow API Response**: เพิ่ม timeout และ loading states

### Solutions
```javascript
// ตัวอย่างการจัดการ API errors
async function fetchWeatherData(city) {
  try {
    const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return { success: true, data };
    
  } catch (error) {
    console.error('Weather API Error:', error);
    return { 
      success: false, 
      error: 'ไม่สามารถดึงข้อมูลสภาพอากาศได้' 
    };
  }
}
```

## Advanced Features (Bonus)

### PWA Support
- Service Worker สำหรับ offline support
- Web App Manifest
- Push notifications สำหรับการแจ้งเตือน

### Real-time Features
- WebSocket สำหรับข้อมูลแบบ real-time
- Auto-refresh ทุก 30 นาที
- Background sync

### Analytics
- Track popular cities
- Weather data visualization
- User behavior analytics

## Security Considerations

### API Key Protection
```javascript
// ใช้ environment variables
const API_KEY = process.env.WEATHER_API_KEY;

// หรือใช้ proxy server
const PROXY_URL = '/api/weather';
```

### Input Validation
```javascript
function validateCityName(city) {
  // ตรวจสอบ input เพื่อป้องกัน injection
  const sanitized = city.trim().replace(/[<>]/g, '');
  return sanitized.length > 0 && sanitized.length <= 50;
}
```

---

**เป้าหมาย**: สร้าง Weather Dashboard ที่ใช้งานได้จริงและพร้อมใส่ใน portfolio!