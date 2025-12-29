# 🔧 Complete Troubleshooting & FAQ Guide

---

## 🚨 BACKEND ISSUES

### Issue: "Error: Cannot find module"

**Cause:** Dependencies not installed
**Solution:**

```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Issue: "MongooseServerSelectionError"

**Cause:** MongoDB not running or connection string wrong
**Solutions:**

**For Local MongoDB:**

```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Verify it's running
mongosh  # Should connect without error
```

**For MongoDB Atlas:**

1. Check connection string has correct password
2. Verify IP is whitelisted (0.0.0.0/0 for testing)
3. Ensure database name is included in URI
4. Check network connectivity

### Issue: "JsonWebTokenError: invalid token"

**Cause:** Token expired or malformed
**Solution:**

```bash
# Clear browser localStorage
# In Browser Console (F12):
localStorage.clear()

# Or login again to get new token
```

### Issue: "Port 5000 is already in use"

**Cause:** Another process using port 5000
**Solutions:**

**Option 1: Kill the process**

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

**Option 2: Use different port**

```bash
# In .env
PORT=5001
```

### Issue: Socket.IO not connecting

**Cause:** CORS or Socket.IO configuration
**Solution:**

1. Check `FRONTEND_URL` in backend .env matches frontend URL
2. Restart both backend and frontend
3. Clear browser cache
4. Check browser console for errors

---

## 💻 FRONTEND ISSUES

### Issue: "Module not found: Can't resolve..."

**Solution:**

```bash
cd frontend
npm install <missing-module-name>

# Or reinstall all
rm -rf node_modules package-lock.json
npm install
```

### Issue: API requests returning 401 Unauthorized

**Cause:** Token not being sent or expired
**Solution:**

```javascript
// Check localStorage in Browser Console (F12)
localStorage.getItem('token')

// If null, login again
// If exists but still 401, token expired - login again
```

### Issue: Dashboard shows "Loading..." forever

**Causes & Solutions:**

1. **Backend not running:**

   ```bash
   # Check backend status
   curl http://localhost:5000/api/health
   ```

2. **Wrong API URL:**

   ```env
   # Check frontend .env
   VITE_API_URL=http://localhost:5000/api  # Must match backend
   ```

3. **CORS error:**
   ```bash
   # Check browser console (F12) for CORS errors
   # Verify backend FRONTEND_URL in .env
   ```

### Issue: Real-time updates not working

**Solution:**

```javascript
// Check Socket.IO connection in browser console (F12)
// Should see: "Socket connected: <socket_id>"

// If not connecting:
1. Verify VITE_SOCKET_URL in frontend .env
2. Restart backend server
3. Clear browser cache
4. Try different browser
```

### Issue: "npm run dev" fails with Vite errors

**Solution:**

```bash
# Clear Vite cache
rm -rf node_modules/.vite

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Start dev server
npm run dev
```

---

## ⚡ ESP8266 ISSUES

### Issue: ESP8266 won't connect to WiFi

**Common Causes:**

**1. Wrong credentials**

```cpp
// Verify SSID and password are EXACTLY correct
const char* ssid = "MyWiFi";     // Case-sensitive!
const char* password = "Pass123"; // Check for typos
```

**2. 5GHz WiFi**

```
ESP8266 ONLY supports 2.4GHz WiFi
- Check router settings
- Use 2.4GHz network or enable dual-band
```

**3. Hidden SSID**

```cpp
// For hidden networks, explicitly set SSID
WiFi.begin(ssid, password);
WiFi.config(ip, gateway, subnet); // May need static IP
```

**4. Router security**

```
- ESP8266 supports WPA/WPA2, not WPA3
- Try changing router to WPA2 temporarily
- Disable MAC filtering for testing
```

**Debugging Steps:**

```cpp
// Add this to see WiFi scan results
void setup() {
  Serial.begin(115200);
  delay(1000);

  // Scan for networks
  int n = WiFi.scanNetworks();
  Serial.println("Networks found:");
  for (int i = 0; i < n; i++) {
    Serial.print(i + 1);
    Serial.print(": ");
    Serial.println(WiFi.SSID(i));
  }

  // Then try to connect
  WiFi.begin(ssid, password);
}
```

### Issue: "Failed to read from DHT sensor!"

**Common Causes:**

**1. Wrong wiring**

```
Correct wiring:
DHT11 VCC  → NodeMCU 3V3 (NOT 5V!)
DHT11 DATA → NodeMCU D4
DHT11 GND  → NodeMCU GND
```

**2. Faulty DHT11 sensor**

```
Solution: Try different DHT11 module
Some cheap modules are defective
```

**3. Missing pull-up resistor**

```
Some DHT11 modules need external pull-up resistor
Add 10kΩ resistor between DATA and VCC
```

**4. Wrong DHT type**

```cpp
// If using DHT22 instead of DHT11:
#define DHTTYPE DHT22  // Change from DHT11
```

**Testing Code:**

```cpp
void loop() {
  float temp = dht.readTemperature();
  float hum = dht.readHumidity();

  Serial.print("Temp raw: ");
  Serial.println(temp);
  Serial.print("Humidity raw: ");
  Serial.println(hum);

  if (isnan(temp)) Serial.println("ERROR: Temperature NaN");
  if (isnan(hum)) Serial.println("ERROR: Humidity NaN");

  delay(2000);
}
```

### Issue: Relays not switching

**Common Causes:**

**1. Insufficient power**

```
Solution: Use external 5V 2A power supply
Don't power relay module from USB
```

**2. Active HIGH vs Active LOW**

```cpp
// Try both configurations:

// For Active LOW relays (most common):
digitalWrite(gpioPin, state ? LOW : HIGH);

// For Active HIGH relays:
digitalWrite(gpioPin, state ? HIGH : LOW);
```

**3. Wrong GPIO pins**

```cpp
// Verify pin definitions:
#define RELAY1 D1  // Should be D1, D2, D3, D5
#define RELAY2 D2  // NOT D0 (causes boot issues)
```

**Testing Code:**

```cpp
void setup() {
  pinMode(D1, OUTPUT);

  // Test relay manually
  while(true) {
    digitalWrite(D1, LOW);   // Try ON
    delay(1000);
    digitalWrite(D1, HIGH);  // Try OFF
    delay(1000);
  }
}
```

### Issue: ESP8266 keeps restarting

**Common Causes:**

**1. Power supply issues**

```
Solution: Use quality 5V 2A adapter
Add 100µF capacitor across VIN and GND
```

**2. Watchdog timer**

```cpp
// Add in loop():
void loop() {
  yield();  // Feed watchdog timer
  // or
  ESP.wdtFeed();

  // Your code here
  delay(100);  // Small delays help
}
```

**3. Memory issues**

```cpp
// Check free heap
Serial.print("Free Heap: ");
Serial.println(ESP.getFreeHeap());

// If low (<10000), optimize:
- Reduce JSON document sizes
- Use smaller buffers
- Avoid String concatenation
```

### Issue: "HTTP Error: -1" or connection timeouts

**Causes:**

**1. Wrong server URL**

```cpp
// Must be IP address, not localhost
const char* serverUrl = "http://192.168.1.100:5000/api";
// NOT "http://localhost:5000/api"
```

**2. Firewall blocking**

```bash
# Windows: Allow Node.js through firewall
# Check: Control Panel → Firewall → Allow an app

# Or temporarily disable firewall for testing
```

**3. Backend not accessible from network**

```bash
# Backend must bind to 0.0.0.0, not localhost
# Check server.js:
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
```

**Testing:**

```bash
# From computer, test if backend is accessible:
curl http://YOUR_COMPUTER_IP:5000/api/health

# Should return: {"success":true,"message":"Server is running"...}
```

---

## 🔌 HARDWARE ISSUES

### Issue: Relay clicking but load not turning ON

**Cause:** Load not connected correctly
**Solution:**

```
Correct wiring:
Live Wire → Relay COM
Relay NO → Load → Neutral Wire

Check:
- COM has incoming power
- NO is connected to load
- Load is plugged in / has power
- Circuit breaker is ON
```

### Issue: Relay gets hot

**Cause:** Overload or poor connections
**Solutions:**

1. Check relay rating (usually 10A max per channel)
2. Don't exceed relay capacity
3. Tighten all connections
4. Use proper wire gauge
5. Consider using contactor for high loads

### Issue: DHT11 shows wrong temperature

**Causes:**

1. **Sensor too close to heat source**

   - Move away from NodeMCU, relays, power supply
   - Add 6-inch wires to sensor

2. **Sensor in direct sunlight**

   - Shield sensor from direct light/heat

3. **Calibration needed**
   ```cpp
   // Add calibration offset
   float temp = dht.readTemperature() - 2.0;  // Adjust offset
   ```

### Issue: System works on breadboard but not on PCB

**Common Causes:**

1. Poor solder joints - reflow all connections
2. Broken traces - check continuity with multimeter
3. Short circuits - inspect visually with magnifier
4. Missing ground connections

---

## 🌐 DEPLOYMENT ISSUES

### Issue: MongoDB Atlas connection timeout

**Solutions:**

1. Whitelist IP: Go to Network Access → Add 0.0.0.0/0
2. Check connection string format
3. Verify username/password (no special characters in URL)
4. Ensure database name is included

### Issue: Render deployment failing

**Common Causes:**

**1. Build errors**

```bash
# Check Render logs for specific error
# Common fixes:
- Ensure package.json has "start" script
- Check Node version compatibility
- Verify all dependencies in package.json
```

**2. Environment variables missing**

```
Go to Render Dashboard → Environment
Add all variables from .env file
Click "Save"
```

**3. Port binding issues**

```javascript
// Ensure server binds to process.env.PORT
const PORT = process.env.PORT || 5000
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server on port ${PORT}`)
})
```

### Issue: Netlify build fails

**Solutions:**

```bash
# 1. Check build command
Build command: npm run build
Publish directory: dist

# 2. Test build locally first
cd frontend
npm run build

# Should create dist/ folder

# 3. Check for errors in build log
# Fix any TypeScript, ESLint errors
```

### Issue: ESP8266 can't reach deployed backend

**Common Causes:**

**1. HTTPS vs HTTP**

```
Render provides HTTPS by default
ESP8266 HTTPClient supports both

But check if SSL certificate is valid
Some free tiers have issues
```

**2. API key mismatch**

```cpp
// ESP8266 API key must match backend exactly
const char* apiKey = "esp8266_secure_key_12345";

// Backend .env:
ESP_API_KEY=esp8266_secure_key_12345
```

**Solution for testing:**

```cpp
// Try without HTTPS first
const char* serverUrl = "http://your-app.onrender.com/api";

// If that works, then try HTTPS
const char* serverUrl = "https://your-app.onrender.com/api";
```

---

## ❓ FREQUENTLY ASKED QUESTIONS

### Q: Can I use Raspberry Pi instead of ESP8266?

**A:** Yes, but more expensive (₹3000 vs ₹250). ESP8266 is sufficient for this project and more common in IoT.

### Q: Can I control AC devices (220V)?

**A:** Yes, but EXTREME CAUTION required:

- Use proper relay rated for AC voltage
- Ensure proper insulation
- Use circuit breaker
- Test with low voltage first
- Follow electrical safety guidelines
- Consider consulting electrician

### Q: How many devices can I control?

**A:**

- MVP: 4 devices (4-channel relay)
- Expandable: Add more relay modules
- Use GPIO expanders for 16+ devices
- Or use multiple ESP8266 boards

### Q: Can I access from outside my home?

**A:** Yes, with cloud deployment:

- Deploy backend to Render/Heroku
- Deploy frontend to Netlify/Vercel
- ESP8266 connects via your home WiFi
- Access dashboard from anywhere with internet

### Q: What if WiFi goes down?

**A:**

- System loses remote control capability
- ESP8266 continues running last known state
- Schedules won't execute (backend needed)
- Consider adding manual override switches

### Q: How secure is this system?

**A:** Current MVP security:

- ✅ JWT authentication for users
- ✅ API key for ESP8266
- ✅ Password hashing (bcrypt)
- ⚠️ No HTTPS in local mode
- ⚠️ No device-level encryption

For production:

- Use HTTPS everywhere
- Implement rate limiting
- Add two-factor authentication
- Use secure WebSocket (WSS)
- Implement device pairing mechanism

### Q: Can multiple ESP8266 boards work together?

**A:** Yes! Each ESP8266 can:

- Have unique device ID
- Control different rooms
- Send sensor data independently
- All managed by same backend

### Q: What's the range of control?

**A:**

- **Local WiFi:** Limited by router range (30-50m)
- **Cloud deployment:** Unlimited (worldwide!)
- **Consideration:** ESP8266 WiFi range can be extended with repeaters

### Q: Power consumption?

**A:**

- ESP8266: ~80mA (peak 170mA)
- DHT11: ~2.5mA
- Relay module (idle): ~20mA per relay
- Total idle: ~150mA (~0.75W)
- Very low power consumption!

### Q: Can I add voice control?

**A:** Yes! Future enhancement:

- Google Assistant integration (Dialogflow)
- Alexa skill development
- IFTTT integration
- Requires webhook endpoint

### Q: What database size do I need?

**A:**

- Sensor data: ~100 bytes per entry
- 1 reading every 10 seconds = 8,640/day
- Monthly: ~864KB
- MongoDB Atlas Free tier (512MB) = 1-2 years of data!

### Q: Can I use mobile hotspot instead of home WiFi?

**A:** Yes!

- Connect ESP8266 to mobile hotspot
- Backend must be on cloud (not localhost)
- Useful for demos away from home
- Data usage: minimal (<10MB/day)

---

## 🎯 PERFORMANCE OPTIMIZATION TIPS

### Backend Optimization

```javascript
// 1. Add database indexing
deviceSchema.index({ userId: 1, state: 1 })
sensorDataSchema.index({ timestamp: -1 })

// 2. Limit sensor data retention
// Already implemented: 30-day TTL

// 3. Use connection pooling
mongoose.connect(uri, {
  maxPoolSize: 10,
  minPoolSize: 2,
})

// 4. Add caching for frequent queries
```

### Frontend Optimization

```javascript
// 1. Implement lazy loading
const Dashboard = lazy(() => import('./Dashboard'))

// 2. Memoize expensive computations
const sensorChart = useMemo(() => generateChart(sensorData), [sensorData])

// 3. Debounce API calls
const debouncedUpdate = debounce(updateDevice, 500)
```

### ESP8266 Optimization

```cpp
// 1. Adjust sync intervals based on needs
const unsigned long SENSOR_INTERVAL = 30000;  // Less frequent = less power
const unsigned long DEVICE_SYNC_INTERVAL = 10000;

// 2. Use deep sleep for battery operation
ESP.deepSleep(60e6);  // Sleep for 60 seconds

// 3. Optimize JSON document sizes
StaticJsonDocument<128> doc;  // Use smallest size needed
```

---

## 📊 MONITORING & DEBUGGING

### Monitor Backend Health

```bash
# Check logs
npm run dev

# Watch for:
- Database connection errors
- API endpoint errors
- Socket.IO connection issues
- Schedule execution logs
```

### Monitor ESP8266

```cpp
// Add debug prints
void loop() {
  Serial.print("Free Heap: ");
  Serial.println(ESP.getFreeHeap());

  Serial.print("WiFi Signal: ");
  Serial.print(WiFi.RSSI());
  Serial.println(" dBm");

  Serial.print("Uptime: ");
  Serial.print(millis() / 1000);
  Serial.println(" seconds");
}
```

### Monitor Frontend

```javascript
// Browser Console (F12)
// Check for:
- API request errors (Network tab)
- Socket.IO connection status (Console)
- React component errors (Console)
- State updates (React DevTools)
```

---

## 🆘 GETTING HELP

### Before Asking for Help, Check:

1. Serial Monitor output
2. Browser console (F12)
3. Backend server logs
4. API endpoint responses (Postman)
5. This troubleshooting guide

### Where to Get Help:

1. **Arduino ESP8266 Forum:** [arduino-esp8266.readthedocs.io](https://arduino-esp8266.readthedocs.io)
2. **Stack Overflow:** Tag questions with: `esp8266`, `node.js`, `react`, `mongodb`
3. **Reddit:** r/esp8266, r/homeautomation, r/node
4. **GitHub Issues:** Check similar projects
5. **Discord:** IoT and maker communities

### When Asking for Help, Include:

- Exact error message
- Serial Monitor output
- Browser console screenshot
- Code snippet (relevant part only)
- What you've already tried
- Hardware/software versions

---

**Remember: Most issues have simple solutions. Check basics first!** 🔍

- WiFi credentials
- Power supply
- Wiring connections
- API URLs and keys
- Environment variables

**Good luck! You've got this! 💪**
