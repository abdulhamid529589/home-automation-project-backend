# 🚀 MASTER QUICK START GUIDE

## Get Your Home Automation System Running in 30 Minutes

---

## 📋 Prerequisites

### Software (Download First)

1. Node.js v18+ → [nodejs.org](https://nodejs.org)
2. MongoDB Compass → [mongodb.com/try/download/compass](https://www.mongodb.com/try/download/compass)
3. Arduino IDE → [arduino.cc/en/software](https://www.arduino.cc/en/software)
4. Git → [git-scm.com](https://git-scm.com)
5. VS Code → [code.visualstudio.com](https://code.visualstudio.com)

### Hardware (Buy from Local Electronics Store)

1. NodeMCU ESP8266 - ₹250
2. 4-Channel Relay Module - ₹180
3. DHT11 Sensor - ₹100
4. Jumper Wires - ₹50
5. 5V Power Adapter - ₹120
   **Total: ~₹700**

---

## ⚡ 30-MINUTE SETUP

### MINUTE 0-5: Project Setup

```bash
# 1. Create project folder
mkdir home-automation
cd home-automation

# 2. Create backend
mkdir backend
cd backend

# 3. Copy all backend files from artifacts:
# - package.json
# - .env
# - src/ folder with all files

# 4. Install backend dependencies
npm install

# 5. Go back and create frontend
cd ..
npm create vite@latest frontend -- --template react
cd frontend

# 6. Install frontend dependencies
npm install axios socket.io-client react-router-dom lucide-react recharts

# 7. Copy frontend files from artifacts:
# - package.json
# - vite.config.js
# - .env
# - src/ folder with all files
```

### MINUTE 5-10: Start Backend

```bash
# Terminal 1: Backend
cd backend

# Start MongoDB (if local)
# Windows: Start MongoDB service
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Start backend server
npm run dev

# You should see:
# ✓ MongoDB Connected
# ✓ Server running on port 5000
# ✓ Scheduler service started
```

### MINUTE 10-15: Start Frontend

```bash
# Terminal 2: Frontend
cd frontend
npm run dev

# You should see:
# ➜  Local:   http://localhost:5173/
```

**Test in Browser:**

1. Open http://localhost:5173
2. Click "Register"
3. Create account:
   - Name: Test User
   - Email: test@test.com
   - Password: password123
4. You should see the dashboard!

### MINUTE 15-20: Setup ESP8266

```bash
# 1. Open Arduino IDE
# 2. Install ESP8266 board:
#    - File → Preferences
#    - Additional Board Manager URLs:
#      http://arduino.esp8266.com/stable/package_esp8266com_index.json
#    - Tools → Board → Board Manager
#    - Search "ESP8266" → Install

# 3. Install Libraries:
#    - Sketch → Include Library → Manage Libraries
#    - Install: DHT sensor library (Adafruit)
#    - Install: Adafruit Unified Sensor
#    - Install: ArduinoJson

# 4. Create new sketch: home_automation_mvp
# 5. Copy ESP8266 firmware code from artifacts
# 6. Update these lines:
```

```cpp
const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";
const char* serverUrl = "http://YOUR_COMPUTER_IP:5000/api";
```

**Find Your Computer IP:**

- Windows: `ipconfig` (look for IPv4)
- Mac/Linux: `ifconfig` or `ip addr` (look for inet)
- Example: `192.168.1.100`

```bash
# 7. Connect NodeMCU via USB
# 8. Select:
#    - Tools → Board → NodeMCU 1.0 (ESP-12E Module)
#    - Tools → Port → [Your COM Port]
# 9. Click Upload (➜)
```

### MINUTE 20-25: Wire Hardware

**DHT11 Wiring:**

```
DHT11 → NodeMCU
VCC   → 3V3
DATA  → D4
GND   → GND
```

**Relay Wiring:**

```
Relay → NodeMCU
VCC   → VIN (5V)
GND   → GND
IN1   → D1
IN2   → D2
IN3   → D3
IN4   → D5
```

**Test with LEDs** (safer than AC):

```
LED + 220Ω Resistor → Relay NO
LED Cathode (-)      → Relay COM
Relay COM            → GND
```

### MINUTE 25-28: Create Test Devices

**Option 1: Using Postman**

```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@test.com",
  "password": "password123"
}
```

Copy the token, then:

```http
POST http://localhost:5000/api/devices
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "deviceId": "relay_1",
  "name": "Living Room Light",
  "type": "light",
  "room": "Living Room",
  "relayPin": 1,
  "state": false
}
```

Repeat for relays 2, 3, 4 with different names.

**Option 2: Using curl**

```bash
# Login and get token
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}' \
  | jq -r '.token')

# Create 4 devices
for i in {1..4}; do
  curl -X POST http://localhost:5000/api/devices \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "{\"deviceId\":\"relay_$i\",\"name\":\"Device $i\",\"type\":\"light\",\"room\":\"Room\",\"relayPin\":$i,\"state\":false}"
done
```

### MINUTE 28-30: FINAL TEST! 🎉

1. **Open Serial Monitor** (Arduino IDE)

   - Tools → Serial Monitor
   - Set baud rate: 115200
   - You should see:
     ```
     WiFi connected!
     Temperature: 25.5 °C
     ✓ Sensor data sent
     ✓ Device states synced
     ```

2. **Refresh Dashboard**

   - Should see 4 device cards
   - Should see temperature and humidity values

3. **Toggle a Device**

   - Click any device toggle button
   - Watch:
     - LED turns ON/OFF
     - Serial Monitor shows relay change
     - Dashboard updates in real-time

4. **Test Real-time Sync**
   - Open dashboard in TWO browser tabs
   - Toggle device in one tab
   - Other tab updates automatically!

---

## ✅ SUCCESS CHECKLIST

After 30 minutes, you should have:

- [ ] Backend server running
- [ ] Frontend dashboard accessible
- [ ] MongoDB storing data
- [ ] ESP8266 connected to WiFi
- [ ] Sensor data appearing on dashboard
- [ ] Devices controllable from dashboard
- [ ] Real-time updates working
- [ ] LEDs responding to relay commands

---

## 🔥 COMMON ISSUES & QUICK FIXES

### Issue: Backend won't start

```bash
# Fix: MongoDB not running
# Windows: Start MongoDB service
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Issue: ESP8266 won't connect to WiFi

```cpp
// Fix: Check WiFi credentials
const char* ssid = "YourWiFiName";  // Must match exactly
const char* password = "YourPassword";  // Case-sensitive
```

### Issue: Dashboard shows no data

```bash
# Fix: Check CORS and API URL
# Backend .env:
FRONTEND_URL=http://localhost:5173

# Frontend .env:
VITE_API_URL=http://localhost:5000/api
```

### Issue: Relays not switching

```cpp
// Fix: Some relays are active HIGH instead of LOW
// Change line 200 in ESP8266 code:
digitalWrite(gpioPin, state ? HIGH : LOW);  // If active HIGH
```

### Issue: DHT11 shows NaN

- Check DHT11 wiring (VCC to 3V3, NOT 5V)
- Try different DHT11 sensor (some are faulty)
- Add 10kΩ pull-up resistor between DATA and VCC

---

## 🎯 NEXT STEPS

### After MVP is Working:

1. **Create Schedules**

```bash
curl -X POST http://localhost:5000/api/schedules \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Morning Light",
    "deviceId": "DEVICE_ID",
    "action": "on",
    "time": "07:00",
    "daysOfWeek": [1,2,3,4,5],
    "isActive": true
  }'
```

2. **Test with AC Loads** (CAREFULLY!)

   - Use proper enclosure
   - Follow all safety warnings
   - Test one relay at a time
   - Have circuit breaker ready

3. **Deploy to Cloud**

   - MongoDB Atlas (free)
   - Render.com backend (free)
   - Netlify frontend (free)
   - See deployment guide

4. **Add More Features**
   - Motion sensor (PIR)
   - Gas sensor (MQ-2)
   - Voice control
   - Mobile app

---

## 📱 Demo Day Preparation

**1 Day Before:**

- [ ] Test entire system end-to-end
- [ ] Prepare backup hardware
- [ ] Print wiring diagrams
- [ ] Create demo account
- [ ] Test on mobile device
- [ ] Rehearse demo flow

**Demo Day:**

- [ ] Arrive early to setup
- [ ] Test internet connection
- [ ] Have backup plan (hotspot)
- [ ] Bring power strips
- [ ] Keep Serial Monitor open
- [ ] Have confidence! 😊

---

## 📚 Resources

### Your Project Files Location:

```
home-automation/
├── backend/          # All backend artifacts
├── frontend/         # All frontend artifacts
└── esp8266/          # ESP8266 firmware
```

### Documentation Reference:

- Complete system documentation (in artifacts)
- Hardware wiring guide (in artifacts)
- Testing & deployment guide (in artifacts)
- All code with comments (in artifacts)

### Support:

- Arduino ESP8266 Forum: [arduino-esp8266.readthedocs.io](https://arduino-esp8266.readthedocs.io)
- MongoDB Docs: [docs.mongodb.com](https://docs.mongodb.com)
- React Docs: [react.dev](https://react.dev)
- Express.js Docs: [expressjs.com](https://expressjs.com)

---

## 🎓 Project Grading Criteria (Expected)

| Criteria              | Points   | Your Implementation    |
| --------------------- | -------- | ---------------------- |
| **Working Hardware**  | 20%      | ✅ 4 relays + DHT11    |
| **Backend API**       | 20%      | ✅ RESTful + Socket.IO |
| **Frontend UI**       | 15%      | ✅ React + Responsive  |
| **Real-time Updates** | 15%      | ✅ Socket.IO sync      |
| **Authentication**    | 10%      | ✅ JWT-based           |
| **Automation**        | 10%      | ✅ Schedule system     |
| **Documentation**     | 5%       | ✅ Complete docs       |
| **Demo**              | 5%       | ✅ Live demo ready     |
| **Total**             | **100%** | **Expected: A/A+** 🌟  |

---

## 💪 You've Got This!

**What You've Built:**

- Full-stack IoT application
- Cloud-based architecture
- Real-time communication
- Professional-grade code
- Scalable system design

**Skills Demonstrated:**

- Backend development (Node.js, Express)
- Frontend development (React)
- Database design (MongoDB)
- IoT programming (ESP8266, Arduino)
- Hardware interfacing
- Real-time systems (WebSockets)
- Cloud deployment
- System architecture

**This is not just a project – it's a portfolio piece!** 🚀

---

**TIME TO BUILD!** ⏰
Follow the steps above, and in 30 minutes you'll have a working home automation system!

Good luck with your final year project! 🎓
