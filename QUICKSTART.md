# MarsLens Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites Check

Open PowerShell and verify:

```powershell
node --version   # Should show v18.x or higher
npm --version    # Should show 9.x or higher
python --version # Should show 3.10.x or higher
```

❌ **If any command fails**, install the missing software:
- Node.js: https://nodejs.org/
- Python: https://www.python.org/downloads/

### Quick Installation

```powershell
# 1. Navigate to project
cd d:\Hari\CascadeProjects\windsurf-project

# 2. Install frontend dependencies
cd apps\frontend
npm install

# 3. Install backend dependencies
cd ..\backend
pip install -r requirements.txt

# 4. Done! Ready to run
```

### Running MarsLens

**Open TWO terminal windows:**

**Terminal 1 - Frontend:**
```powershell
cd d:\Hari\CascadeProjects\windsurf-project\apps\frontend
npm run dev
```

**Terminal 2 - Backend:**
```powershell
cd d:\Hari\CascadeProjects\windsurf-project\apps\backend
python main.py
```

### Access the App

Open your browser:
- **MarsLens App**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs

## 🎯 First Steps

1. **Landing Page** → Click "Start Exploring"
2. **Configure Tiles** → Click "Config" button → Add tile sources
3. **Search Mars** → Click "Search" → Try "Olympus Mons"
4. **AI Chat** → Click "AI Chat" → Ask about Mars features
5. **Detect Features** → Click "AI Detect" → Scan viewport

## 🗺️ Recommended Tile Sources

### Quick Setup

Click **Config** → Add these tile URLs:

**Mars Viking MDIM (Base Layer):**
```
https://cartocdn-gusc.global.ssl.fastly.net/opmbuilder/api/v1/map/named/opm-mars-basemap-v0-2/all/{z}/{x}/{y}.png
```

**Mars THEMIS Day IR (Alternative):**
```
https://trek.nasa.gov/tiles/Mars/EQ/Mars_Viking_MDIM21_ClrMosaic_global_232m/1.0.0//default/default028mm/{z}/{y}/{x}.jpg
```

## 🎮 Key Features to Try

### 1. Semantic Search
- Search by name: "Olympus Mons"
- Search by coordinates: "18.65, -133.8"
- Natural language: "largest volcano"

### 2. Layer Control
- Switch between base layers
- Toggle overlay layers
- Adjust opacity

### 3. Time Machine
- Slide through Mars seasons
- Compare temporal changes
- Play/pause animation

### 4. AI Curiosity Companion
- Ask questions about Mars
- Get contextual information
- Learn about features

### 5. Neural Feature Detector
- Scan current viewport
- Auto-detect craters, channels, dunes
- Enable auto-scan mode

## 🐛 Common Issues

### "npm is not recognized"
→ Install Node.js and restart terminal

### "python is not recognized"
→ Install Python with "Add to PATH" checked

### Port 3000 already in use
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Backend not connecting
→ Verify backend is running on http://localhost:8000
→ Check CORS settings in `apps/backend/main.py`

## 📚 Learn More

- Full documentation: See `README.md`
- Installation guide: See `INSTALLATION.md`
- API reference: http://localhost:8000/docs

## 🎉 You're Ready!

Start exploring Mars with AI-powered multimodal interactions!

**Next Challenge**: Configure custom tile sources and discover new Mars features!

---

**Need Help?** Check the troubleshooting section in INSTALLATION.md
