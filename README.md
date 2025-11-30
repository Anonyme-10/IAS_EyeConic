# Eyeconic - Factory Digital Twin Dashboard for Tunisian Olive Mills

A real-time digital twin dashboard for industrial olive mill environments, combining IoT data, AI predictions, and 3D visualization to provide supervisors with instant awareness and proactive insights for safety and maintenance.

---

## 🎯 Overview

Eyeconic monitors critical aspects of olive mill operations during Tunisia's short, high-pressure milling season:
- **Machine Health**: Early detection of mechanical wear, overheating, and misalignment
- **Worker Safety**: Fall detection, crowding analysis, and proximity alerts
- **Predictive Analytics**: AI-driven predictions to prevent downtime and accidents
- **Real-time Visualization**: Live 3D/2D factory floor monitoring

### Why Olive Mills Matter in Tunisia
- Olive oil represents ~50% of agricultural exports and ~5% of total exports
- Tunisia is among the top 5 world exporters of olive oil
- The sector supports large rural employment across harvesting, milling, and bottling
- Any machine stoppage or accident during harvest season directly impacts output and revenue

---

## 🚀 Key Features

### Real-Time Factory Mirroring
- Live 3D visualization of factory floor (machines, workers, environmental sensors)
- Color-coded status indicators for immediate awareness
- Interactive camera controls and zone selection

### Machine Health Prediction
AI detects early mechanical issues using IoT sensor data:
- **Conveyor Motor Monitoring**: Temperature, vibration, current analysis
- **Pump Health Detection**: Misalignment prediction via multi-axis vibration
- **Context-Aware Alerts**: Environmental factors (temperature, humidity) considered

### Worker Safety & Proximity Analysis
- **Fall Detection**: Real-time analysis of worker posture and movement
- **Crowding Detection**: Monitors safe distances in bottling/packaging areas
- **Danger Zone Alerts**: Proximity warnings near hazardous equipment

### Intelligent Alerts & Dashboard
- Color-coded priority system (normal, warning, critical)
- Event logs with timestamps and confidence scores
- Analytics charts for historical trends
- Predictive maintenance scheduling

---

## 🏭 Olive Mill Scenarios

### Scenario 1: Overworked Conveyor Motor
**Machine**: 3 kW induction motor driving olive conveyor  
**Monitored**: Motor temp, vibration, current, room temp, belt speed  
**Business Impact**: Fewer shutdowns, better fruit flow, reduced motor failures

### Scenario 2: Misaligned Cooling/Transfer Pump
**Machine**: 5 kW centrifugal pump (olive paste/hot water/oil)  
**Monitored**: 3-axis vibration, pump temp, current, maintenance hours  
**Business Impact**: Prevent breakdowns, avoid spills, reduce product loss

### Scenario 3: Context-Aware Motor Heat
**Machine**: Conveyor motor with environmental awareness  
**Monitored**: Room temp, humidity, motor temp, current, shift  
**Business Impact**: Fewer false alarms, higher operator trust

### Scenario 4: Fall Detection near Decanter/Press
**Zone**: Floor area around decanter and hydraulic press  
**Monitored**: Torso angle, body height, vertical speed, posture time  
**Business Impact**: Faster rescue response, fewer severe injuries

### Scenario 5: Crowding Detection at Bottling Line
**Zone**: Bottling/packaging area  
**Monitored**: People count, avg distance, time over limit, conveyor proximity  
**Business Impact**: Fewer crush injuries, better workspace flow

---

## 🛠 Tech Stack

### Frontend
- **React + TypeScript + Vite**: Fast, modular UI framework
- **TailwindCSS + shadcn/ui**: Modern, responsive dashboard
- **Three.js + React-Three-Fiber + Drei**: 3D factory visualization
- **Recharts**: Data visualization and analytics
- **Socket.io-client**: Real-time updates
- **Framer Motion**: Smooth animations

### Backend
- **Node.js + Express.js**: REST API and real-time communication
- **Socket.io**: Live updates for sensors and workers
- **MongoDB + Mongoose**: Store logs, alerts, and user data
- **JWT**: Secure authentication (access + refresh tokens)

### IoT Integration
- **MQTT Client**: IoT device communication
- **Mock Data Generators**: Testing without physical sensors
- **AI Prediction Services**: Machine learning integration ready

---

## 💻 Getting Started

### Prerequisites
- Node.js v18+ (recommended: v20.x LTS)
- npm or yarn
- MongoDB (local or Atlas)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Eyeconic
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your configuration

# Start backend server
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Frontend Setup
```bash
cd frontend
npm install

# Create .env file
cp .env.example .env
# Edit .env with backend URL

# Start frontend dev server
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## 📁 Project Structure

```
/backend
 ├─ src/
 │   ├─ config/              # Configuration files
 │   ├─ models/              # Database models
 │   ├─ modules/             # Feature modules (auth, user)
 │   ├─ services/            # Business logic (AI, monitoring)
 │   ├─ shared/              # Shared utilities, middleware
 │   └─ app.js               # Express app entry
 ├─ docs/                    # AI/IoT integration guides
 └─ package.json

/frontend
 ├─ public/models/           # 3D models (.glb/.gltf)
 ├─ src/
 │   ├─ components/
 │   │   ├─ auth/            # Authentication components
 │   │   ├─ landing/         # Landing page components
 │   │   └─ visualization/   # 3D visualization components
 │   ├─ pages/               # Dashboard pages
 │   ├─ services/            # API + socket logic
 │   ├─ contexts/            # React contexts
 │   └─ main.tsx             # App entry point
 └─ package.json
```

---

## 🔌 IoT Integration

### For AI Team
See `backend/docs/AI_TEAM_QUICKSTART.md` for:
- Model integration steps
- Input/output data formats
- Raspberry Pi connection guide

### For IoT Team
See `backend/docs/AI_IOT_INTEGRATION.md` for:
- Sensor connection details
- MQTT/HTTP protocols
- Data transmission formats

### Mock Mode
The system includes mock data generators for testing without physical sensors:
```bash
# In backend/.env
USE_MOCK_MODE=true
```

---

## 🎨 Features Implementation Status

### ✅ Completed Features
- [x] Authentication system (JWT with access + refresh tokens)
- [x] Real-time WebSocket communication (Socket.IO)
- [x] Landing page with 3D visualizations
- [x] Backend IoT service architecture
- [x] Olive mill scenario mock data (all 5 scenarios)
- [x] Machine health dashboard (Conveyor Motor, Pump, Contextual Motor)
- [x] Worker safety monitoring (Fall Detection, Crowding Detection)
- [x] 3D factory floor visualization (React Three Fiber)
- [x] Analytics and reporting (Recharts integration)
- [x] System Overview panel with health scoring
- [x] Alert feed with severity levels
- [x] Context-aware motor monitoring

### 🔄 In Progress / Next Steps
- [ ] Import custom 3D model (.glb) for olive mill
- [ ] Historical data persistence (MongoDB integration)
- [ ] User role-based access control
- [ ] Mobile responsive optimization
- [ ] Notification system (email/SMS alerts)
- [ ] Export reports to PDF

---

## 📊 Data Flow

```
IoT Sensors → Raspberry Pi (AI Model) → Backend (Node.js)
                                            ↓
                                      Socket.IO
                                            ↓
                                    Frontend Dashboard
                                            ↓
                                  3D Visualization + Charts
```

---

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel
```

### Backend (Render/Railway)
```bash
cd backend
# Push to GitHub
# Connect to Render/Railway
# Set environment variables
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/olive-mill-scenario`)
3. Commit your changes (`git commit -m 'Add olive mill scenario'`)
4. Push to the branch (`git push origin feature/olive-mill-scenario`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 📧 Contact

For questions or collaboration opportunities, please open an issue on GitHub.

---

## 🙏 Acknowledgments

- Tunisian olive oil industry data from ONAGRI, World Bank
- Safety statistics from Khelil et al., 2019
- IoT and AI integration patterns from industry best practices