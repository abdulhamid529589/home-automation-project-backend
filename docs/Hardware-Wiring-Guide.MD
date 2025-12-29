# 🔌 Complete Hardware Wiring Guide

## 📋 Required Components

### Essential Components (MVP)

1. **NodeMCU ESP8266** (1 unit) - ₹250
2. **4-Channel 5V Relay Module** (1 unit) - ₹180
3. **DHT11 Temperature & Humidity Sensor** (1 unit) - ₹100
4. **5V 2A Power Adapter** (1 unit) - ₹120
5. **Male-to-Female Jumper Wires** (20 pieces) - ₹30
6. **Female-to-Female Jumper Wires** (10 pieces) - ₹20
7. **Breadboard** (optional for testing) - ₹50

**Total Cost: ~₹750**

---

## 🔧 Pin Connections

### NodeMCU ESP8266 Pin Mapping

| NodeMCU Pin | GPIO   | Function        | Connected To          |
| ----------- | ------ | --------------- | --------------------- |
| D1          | GPIO5  | Relay 1 Control | Relay Module IN1      |
| D2          | GPIO4  | Relay 2 Control | Relay Module IN2      |
| D3          | GPIO0  | Relay 3 Control | Relay Module IN3      |
| D4          | GPIO2  | DHT11 Data      | DHT11 DATA pin        |
| D5          | GPIO14 | Relay 4 Control | Relay Module IN4      |
| 3V3         | 3.3V   | Power           | DHT11 VCC             |
| GND         | Ground | Ground          | DHT11 GND + Relay GND |
| VIN         | 5V     | Power Input     | Relay Module VCC      |

---

## 📐 Detailed Wiring Instructions

### Step 1: DHT11 Sensor Wiring

```
DHT11 Sensor          NodeMCU ESP8266
─────────────────────────────────────
VCC (+)        →      3V3 (3.3V)
DATA           →      D4 (GPIO2)
GND (-)        →      GND
```

**Notes:**

- DHT11 has 3 pins (some versions have 4 pins, ignore the NC pin)
- Ensure you connect VCC to 3.3V, NOT 5V
- Some DHT11 modules have built-in pull-up resistors

### Step 2: 4-Channel Relay Module Wiring

```
Relay Module          NodeMCU ESP8266
─────────────────────────────────────
VCC            →      VIN (5V) or external 5V supply
GND            →      GND
IN1            →      D1 (GPIO5)
IN2            →      D2 (GPIO4)
IN3            →      D3 (GPIO0)
IN4            →      D5 (GPIO14)
```

**IMPORTANT NOTES:**

1. **Power Supply**: If controlling high-power devices (like AC bulbs), use an external 5V power supply for the relay module
2. **Relay Type**: Most relay modules are **ACTIVE LOW** (trigger with LOW signal)
3. **VCC Connection**:
   - For testing with LEDs: Use NodeMCU VIN
   - For AC devices: Use separate 5V 2A adapter

### Step 3: Connecting Loads to Relays

```
For Each Relay Channel:

Live Wire (AC)  →  Relay COM (Common)
Relay NO        →  Load (Light/Fan) → Neutral Wire

┌─────────────┐
│   Relay 1   │
├─────────────┤
│ COM  NC  NO │
│  │   │   │  │
└──┼───┼───┼──┘
   │       │
   │       └─→ Light/Fan → Neutral
   │
   └─→ Live Wire (AC 220V)
```

**Relay Terminal Explanation:**

- **COM (Common)**: Connect live wire here
- **NO (Normally Open)**: Connect to your load (opens when OFF, closes when ON)
- **NC (Normally Closed)**: Not used in this project

---

## ⚡ Power Supply Options

### Option 1: USB Power (Testing Only)

```
Computer USB  →  Micro USB Cable  →  NodeMCU
```

**Use for:** Initial testing, programming, debugging
**Limitation:** Not suitable for high-power devices

### Option 2: External Power Supply (Recommended)

```
5V 2A Adapter  →  Relay Module VCC & GND
              →  NodeMCU VIN & GND (via jumper wires)
```

**Use for:** Final deployment with AC devices
**Advantages:** Stable power, supports multiple relays

---

## 🎯 Complete Circuit Diagram (ASCII)

```
                    ┌──────────────────┐
                    │  NodeMCU ESP8266 │
                    │                  │
        ┌───────────┤ D1 (GPIO5)       │
        │           │ D2 (GPIO4)       ├─────────┐
        │   ┌───────┤ D3 (GPIO0)       │         │
        │   │       │ D4 (GPIO2)       ├────┐    │
        │   │   ┌───┤ D5 (GPIO14)      │    │    │
        │   │   │   │                  │    │    │
        │   │   │   │ 3V3              ├────┼────┼───→ DHT11 VCC
        │   │   │   │ GND              ├────┼────┼───→ DHT11 GND
        │   │   │   │ VIN (5V)         ├────┘    │
        │   │   │   └──────────────────┘         │
        │   │   │                                 │
        │   │   │   ┌──────────────────┐         │
        │   │   │   │  4CH Relay Module│         │
        │   │   │   │                  │         │
        ├───┼───┼───┤ IN1              │     ┌───┴───┐
        │   ├───┼───┤ IN2              │     │ DHT11 │
        │   │   ├───┤ IN3              │     │Sensor │
        │   │   │   │ IN4              │     │       │
        │   │   │   │                  │     │ VCC   │
        │   │   │   │ VCC (5V)         │     │ DATA  ├───→ D4
        │   │   │   │ GND              │     │ GND   │
        │   │   │   │                  │     └───────┘
        │   │   │   │ Relay 1 (COM/NO) ├───→ Light 1
        │   │   │   │ Relay 2 (COM/NO) ├───→ Light 2
        │   │   │   │ Relay 3 (COM/NO) ├───→ Fan 1
        │   │   │   │ Relay 4 (COM/NO) ├───→ Fan 2
        │   │   │   └──────────────────┘
        │   │   │
     AC Live Wire (220V)
```

---

## ⚠️ CRITICAL SAFETY WARNINGS

### 🔴 High Voltage AC Safety

1. **NEVER work on AC connections while powered**
2. **Always disconnect from mains before wiring**
3. **Use insulated wires for AC connections**
4. **Keep AC and DC sections separate**
5. **Use proper enclosure box**
6. **Double-check all connections before powering on**

### 🟡 Best Practices

1. Test with LOW VOLTAGE devices (LEDs, 5V loads) first
2. Use multimeter to verify connections
3. Keep relay module away from water
4. Use proper gauge wires for AC loads
5. Add fuse protection for AC circuits
6. Label all wires clearly

---

## 🧪 Testing Procedure

### Step 1: Power-On Test (Without AC Load)

1. Connect only NodeMCU via USB
2. Open Serial Monitor (115200 baud)
3. Check WiFi connection
4. Verify sensor readings

### Step 2: Relay Test (With LEDs)

1. Connect LEDs to relay NO terminals (with resistors)
2. Use dashboard to toggle relays
3. Verify LEDs turn ON/OFF correctly
4. Check Serial Monitor for relay status

### Step 3: DHT11 Sensor Test

1. Check temperature and humidity readings on dashboard
2. Blow warm air on sensor to see temperature change
3. Verify real-time updates via Socket.IO

### Step 4: Full System Test (With AC Loads - Be Careful!)

1. **Disconnect power completely**
2. Wire AC loads through relay NO terminals
3. **Double-check all AC connections**
4. Power on system
5. Test each relay individually
6. Monitor for any sparks or heating

---

## 🔍 Troubleshooting

### Issue: Relay doesn't switch

**Solution:**

- Check if relay module is active LOW or HIGH
- Verify GPIO pin connections
- Ensure relay module has sufficient power (5V 500mA minimum)
- Measure voltage on IN pins (should be 3.3V for HIGH)

### Issue: DHT11 readings show NaN

**Solution:**

- Check VCC connection (must be 3.3V, not 5V)
- Verify DATA pin connection to D4
- Try different DHT11 sensor (some are faulty)
- Add 10kΩ pull-up resistor between DATA and VCC if needed

### Issue: ESP8266 keeps restarting

**Solution:**

- Power supply insufficient (use 2A adapter)
- Reduce load on relays
- Add decoupling capacitor (100µF) across VIN and GND
- Check for short circuits

### Issue: WiFi connection fails

**Solution:**

- Verify SSID and password
- Check 2.4GHz WiFi (ESP8266 doesn't support 5GHz)
- Move closer to router
- Check router firewall settings

---

## 📦 Enclosure and Mounting

### Recommended Enclosure

- **Plastic project box** (150x100x70mm) - ₹150
- Drill holes for wires
- Use standoffs for NodeMCU mounting
- Add ventilation holes for heat dissipation

### Mounting Components

```
┌─────────────────────────────┐
│  [NodeMCU]   [Relay Module] │
│                             │
│  [DHT11]     [Terminal     │
│              Blocks]        │
│                             │
│  [Power Input]              │
└─────────────────────────────┘
```

---

## 🎓 For Project Demonstration

### Setup Checklist

- [ ] All components wired correctly
- [ ] Power supply stable (5V 2A)
- [ ] WiFi credentials configured
- [ ] Backend server running
- [ ] Frontend dashboard accessible
- [ ] Backup hardware ready (in case of failure)
- [ ] Wiring diagram printed for reference
- [ ] Safety measures in place
- [ ] All devices labeled clearly

### Demo Flow

1. Show hardware setup and explain wiring
2. Power on system
3. Show WiFi connection via Serial Monitor
4. Login to dashboard
5. Toggle devices (relays)
6. Show real-time sensor data
7. Create a schedule
8. Wait for schedule to execute (or change system time)
9. Show mobile responsiveness
10. Explain future enhancements

---

**Hardware setup complete! ✅**
Now you're ready to integrate everything!
