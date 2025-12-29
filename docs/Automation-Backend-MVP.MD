# Home Automation Backend - MVP

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Setup MongoDB

**Option A: Local MongoDB (for testing)**

- Install MongoDB Community Edition from [mongodb.com](https://www.mongodb.com/try/download/community)
- Start MongoDB service
- Use connection string: `mongodb://localhost:27017/home_automation`

**Option B: MongoDB Atlas (recommended for deployment)**

- Create free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Create a new cluster (Free tier M0)
- Click "Connect" → "Connect your application"
- Copy connection string
- Replace `<password>` with your database user password
- Replace `<dbname>` with `home_automation`

### 3. Configure Environment Variables

Create `.env` file in backend directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/home_automation
JWT_SECRET=your_super_secret_jwt_key_12345
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
ESP_API_KEY=esp8266_secure_key_12345
```

**IMPORTANT:** Change `JWT_SECRET` and `ESP_API_KEY` to random strings in production!

### 4. Start Development Server

```bash
npm run dev
```

Server will start at: http://localhost:5000

### 5. Test API Health

Open browser or Postman: `http://localhost:5000/api/health`

You should see:

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-XX-XXTXX:XX:XX.XXXZ"
}
```

---

## 📡 API Endpoints Reference

### Authentication Endpoints

**Register New User**

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Your Name",
  "email": "your@email.com",
  "password": "password123"
}
```

**Login**

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "your@email.com",
  "password": "password123"
}
```

**Get Current User**

```http
GET /api/auth/me
Authorization: Bearer <your_jwt_token>
```

### Device Endpoints

**Get All Devices**

```http
GET /api/devices
Authorization: Bearer <your_jwt_token>
```

**Create Device**

```http
POST /api/devices
Authorization: Bearer <your_jwt_token>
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

**Update Device (Toggle State)**

```http
PUT /api/devices/<device_id>
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "state": true
}
```

**Delete Device**

```http
DELETE /api/devices/<device_id>
Authorization: Bearer <your_jwt_token>
```

**ESP8266 Get States**

```http
GET /api/devices/esp/states
X-API-Key: esp8266_secure_key_12345
```

### Sensor Endpoints

**Get Current Readings**

```http
GET /api/sensors/current
Authorization: Bearer <your_jwt_token>
```

**Get Sensor History**

```http
GET /api/sensors/history?sensorType=temperature&hours=24
Authorization: Bearer <your_jwt_token>
```

**ESP8266 Post Sensor Data**

```http
POST /api/sensors/data
X-API-Key: esp8266_secure_key_12345
Content-Type: application/json

{
  "temperature": 25.5,
  "humidity": 60.2
}
```

### Schedule Endpoints

**Get All Schedules**

```http
GET /api/schedules
Authorization: Bearer <your_jwt_token>
```

**Create Schedule**

```http
POST /api/schedules
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "name": "Morning Light",
  "deviceId": "<device_id>",
  "action": "on",
  "time": "07:00",
  "daysOfWeek": [1, 2, 3, 4, 5],
  "isActive": true
}
```

**Update Schedule**

```http
PUT /api/schedules/<schedule_id>
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "isActive": false
}
```

**Delete Schedule**

```http
DELETE /api/schedules/<schedule_id>
Authorization: Bearer <your_jwt_token>
```

---

## 🧪 Testing with Postman

### Step 1: Register a User

1. Open Postman
2. Create new request: `POST http://localhost:5000/api/auth/register`
3. Set Body → raw → JSON
4. Paste registration data (see above)
5. Send request
6. Copy the `token` from response

### Step 2: Test Protected Routes

1. For all protected routes, add header:
   - Key: `Authorization`
   - Value: `Bearer <paste_your_token_here>`

### Step 3: Create Test Devices

Create 4 devices (one for each relay):

- Relay 1: Living Room Light
- Relay 2: Bedroom Fan
- Relay 3: Kitchen Light
- Relay 4: Garage Light

---

## 🔧 Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running: `sudo systemctl status mongod`
- Check connection string in `.env`
- For Atlas: Verify IP whitelist and credentials

### JWT Token Errors

- Ensure token is included in Authorization header
- Format: `Bearer <token>` (with space)
- Token expires after 7 days (default)

### CORS Errors

- Check `FRONTEND_URL` in `.env` matches your React app URL
- Default is `http://localhost:5173` for Vite

### Scheduler Not Running

- Check console for "Scheduler service started"
- Schedules execute only when time matches exactly
- Check `daysOfWeek` array (0 = Sunday, 6 = Saturday)

---

## 📝 Database Collections

After running the server, these collections will be created:

1. **users** - User accounts and credentials
2. **devices** - IoT devices (relays, etc.)
3. **sensordatas** - Temperature/humidity readings
4. **schedules** - Time-based automation rules

You can view them using MongoDB Compass:

- Connection string: `mongodb://localhost:27017`
- Database: `home_automation`

---

## 🚀 Next Steps

1. ✅ Backend API is ready
2. ⏭️ Create Frontend (React Dashboard)
3. ⏭️ Program ESP8266 Firmware
4. ⏭️ Wire Hardware Components
5. ⏭️ Integration Testing
6. ⏭️ Deploy to Cloud

---

## 📦 Production Deployment (Later)

### Deploy to Render.com (Free Tier)

1. Push code to GitHub
2. Create account on Render.com
3. New → Web Service
4. Connect GitHub repository
5. Set environment variables
6. Deploy!

### Environment Variables for Production

- `NODE_ENV=production`
- `MONGODB_URI=<atlas_connection_string>`
- `JWT_SECRET=<strong_random_string>`
- `FRONTEND_URL=<netlify_or_vercel_url>`
- `ESP_API_KEY=<strong_random_string>`

---

**Backend Complete! ✅**
Ready to build the frontend dashboard next!
