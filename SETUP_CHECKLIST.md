# 🚀 MarsLens Setup Checklist

Use this checklist to ensure your MarsLens installation is complete and working.

## ✅ Pre-Installation Checklist

### System Requirements

- [ ] **Operating System**: Windows 10/11
- [ ] **RAM**: Minimum 8GB (16GB recommended)
- [ ] **Storage**: At least 2GB free space
- [ ] **Internet**: Active connection for tile loading

### Software Installation

- [ ] **Node.js v18+** installed
  - Download: https://nodejs.org/
  - Verify: `node --version` shows v18.x or higher
  - Verify: `npm --version` shows 9.x or higher

- [ ] **Python 3.10+** installed
  - Download: https://www.python.org/downloads/
  - Verify: `python --version` shows 3.10.x or higher
  - Verify: `pip --version` works

- [ ] **Git** (optional but recommended)
  - Download: https://git-scm.com/downloads

## ✅ Installation Checklist

### Step 1: Project Setup

- [ ] Navigate to project directory
  ```powershell
  cd d:\Hari\CascadeProjects\windsurf-project
  ```

- [ ] Verify project structure exists
  ```powershell
  ls
  # Should see: apps/, package.json, README.md, etc.
  ```

### Step 2: Frontend Setup

- [ ] Navigate to frontend
  ```powershell
  cd apps\frontend
  ```

- [ ] Install dependencies
  ```powershell
  npm install
  ```
  - [ ] Wait for installation to complete (may take 2-5 minutes)
  - [ ] No error messages appear
  - [ ] `node_modules` folder created

- [ ] Create environment file
  ```powershell
  copy .env.local.example .env.local
  ```

- [ ] Edit `.env.local` (optional)
  - [ ] Set `NEXT_PUBLIC_API_URL=http://localhost:8000`

### Step 3: Backend Setup

- [ ] Navigate to backend
  ```powershell
  cd ..\backend
  ```

- [ ] Create virtual environment (recommended)
  ```powershell
  python -m venv venv
  ```

- [ ] Activate virtual environment
  ```powershell
  .\venv\Scripts\activate
  ```
  - [ ] Prompt shows `(venv)` prefix

- [ ] Install Python dependencies
  ```powershell
  pip install -r requirements.txt
  ```
  - [ ] Wait for installation to complete
  - [ ] No error messages appear

- [ ] Create environment file
  ```powershell
  copy .env.example .env
  ```

## ✅ Running the Application

### Terminal 1: Frontend

- [ ] Open PowerShell/Terminal
- [ ] Navigate to frontend
  ```powershell
  cd d:\Hari\CascadeProjects\windsurf-project\apps\frontend
  ```
- [ ] Start development server
  ```powershell
  npm run dev
  ```
- [ ] Verify output shows:
  - [ ] `✓ Ready in X seconds`
  - [ ] `Local: http://localhost:3000`
  - [ ] No error messages

### Terminal 2: Backend

- [ ] Open NEW PowerShell/Terminal
- [ ] Navigate to backend
  ```powershell
  cd d:\Hari\CascadeProjects\windsurf-project\apps\backend
  ```
- [ ] Activate virtual environment (if created)
  ```powershell
  .\venv\Scripts\activate
  ```
- [ ] Start backend server
  ```powershell
  python main.py
  ```
- [ ] Verify output shows:
  - [ ] `INFO: Uvicorn running on http://0.0.0.0:8000`
  - [ ] `INFO: Application startup complete`
  - [ ] No error messages

## ✅ Verification Checklist

### Browser Tests

- [ ] Open browser (Chrome, Edge, Firefox)
- [ ] Navigate to http://localhost:3000
  - [ ] Landing page loads successfully
  - [ ] No console errors (F12 → Console tab)
  - [ ] Mars-themed design visible

- [ ] Test navigation
  - [ ] Click "Start Exploring" → Explore page loads
  - [ ] Click "Learn More" → Learn page loads
  - [ ] Back button works

### Explore Page Tests

- [ ] Explore page loads
  - [ ] Map viewer appears (may show placeholder if no tiles configured)
  - [ ] Control buttons visible (Search, Layers, Time, etc.)
  - [ ] Coordinate display at bottom left
  - [ ] No JavaScript errors

- [ ] Test Search panel
  - [ ] Click "Search" button
  - [ ] Search panel appears on right
  - [ ] Try example searches:
    - [ ] "Olympus Mons" → Shows result
    - [ ] "18.65, -133.8" → Shows coordinate toast
    - [ ] "Crater" → Shows crater results

- [ ] Test Layer Control
  - [ ] Click "Layers" button
  - [ ] Layer panel appears
  - [ ] Base layers listed
  - [ ] Can click to select different base layer

- [ ] Test Time Slider
  - [ ] Click "Time" button
  - [ ] Time slider appears at bottom
  - [ ] Can drag slider
  - [ ] Play/pause buttons work

- [ ] Test AI Chat
  - [ ] Click "AI Chat" button
  - [ ] Chat panel appears
  - [ ] Welcome message visible
  - [ ] Can type message and send
  - [ ] AI responds (mock response)

- [ ] Test Feature Detector
  - [ ] Click "AI Detect" button
  - [ ] Detector panel appears
  - [ ] Click "Scan Viewport"
  - [ ] Mock detections appear after 2 seconds

- [ ] Test Config Panel
  - [ ] Click "Config" button
  - [ ] Config panel appears
  - [ ] Can add custom tile layer
  - [ ] Preset tile sources listed

### Backend API Tests

- [ ] Navigate to http://localhost:8000
  - [ ] API info page loads
  - [ ] Shows version and endpoints

- [ ] Navigate to http://localhost:8000/docs
  - [ ] Swagger UI loads
  - [ ] All endpoints listed
  - [ ] Can test endpoints

- [ ] Test health endpoint
  - [ ] Navigate to http://localhost:8000/health
  - [ ] Returns `{"status": "healthy"}`

## ✅ Tile Configuration (Optional but Recommended)

- [ ] Click "Config" in explore page
- [ ] Add Mars Viking MDIM tile source:
  - [ ] Name: `Mars Viking MDIM`
  - [ ] URL: `https://cartocdn-gusc.global.ssl.fastly.net/opmbuilder/api/v1/map/named/opm-mars-basemap-v0-2/all/{z}/{x}/{y}.png`
  - [ ] Attribution: `NASA/USGS via OpenPlanetary`
  - [ ] Click "Add Layer"
- [ ] Go to "Layers" panel
- [ ] Select new tile source
- [ ] Mars imagery loads on map

## ✅ Mobile/Responsive Tests

- [ ] Resize browser window to mobile size (F12 → Device toolbar)
- [ ] All panels adapt to smaller screen
- [ ] Buttons remain accessible
- [ ] Map viewer still functional

## ✅ PWA Tests (Optional)

- [ ] In Chrome, click install icon in address bar
- [ ] Install MarsLens as PWA
- [ ] App opens in standalone window
- [ ] Works like native app

## 🐛 Troubleshooting Checklist

### If Frontend Won't Start

- [ ] Check Node.js version: `node --version`
- [ ] Delete `node_modules` and reinstall:
  ```powershell
  rm -r node_modules
  rm package-lock.json
  npm install
  ```
- [ ] Check port 3000 not in use:
  ```powershell
  netstat -ano | findstr :3000
  ```

### If Backend Won't Start

- [ ] Check Python version: `python --version`
- [ ] Verify virtual environment activated (see `(venv)` in prompt)
- [ ] Reinstall dependencies:
  ```powershell
  pip install -r requirements.txt --force-reinstall
  ```
- [ ] Check port 8000 not in use:
  ```powershell
  netstat -ano | findstr :8000
  ```

### If Tiles Won't Load

- [ ] Check internet connection
- [ ] Verify tile URL format (has `{z}`, `{x}`, `{y}`)
- [ ] Check browser console for CORS errors
- [ ] Try different tile source from TILE_SOURCES.md
- [ ] Check zoom level (some tiles only work at certain zooms)

### If AI Features Don't Work

- [ ] Verify backend is running (http://localhost:8000/health)
- [ ] Check frontend `.env.local` has correct API URL
- [ ] Check browser console for network errors
- [ ] Verify CORS settings in backend `main.py`

## ✅ Final Verification

- [ ] Frontend running on http://localhost:3000
- [ ] Backend running on http://localhost:8000
- [ ] Can navigate between pages
- [ ] Can search for Mars features
- [ ] Can interact with AI chat
- [ ] Can configure tile sources
- [ ] No critical errors in console
- [ ] Application is responsive

## 🎉 Success Criteria

If you've checked all items above, congratulations! 🎊

Your MarsLens installation is **COMPLETE** and **OPERATIONAL**!

## 📚 Next Steps

1. **Explore Mars**: Try searching for famous features
2. **Configure Tiles**: Add high-resolution tile sources
3. **Test AI Features**: Chat with Curiosity Companion
4. **Customize**: Modify colors, add features
5. **Deploy**: Follow deployment guide for production

## 📞 Need Help?

- **Installation Issues**: See INSTALLATION.md
- **Tile Sources**: See TILE_SOURCES.md
- **Quick Reference**: See QUICKSTART.md
- **Full Documentation**: See README.md

---

**Checklist Version**: 1.0  
**Last Updated**: 2025-01-04  
**Status**: ✅ Ready for Use
