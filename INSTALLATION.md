# MarsLens Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed on your Windows system:

### Required Software

1. **Node.js (v18 or higher)**
   - Download from: https://nodejs.org/
   - Verify installation: `node --version` and `npm --version`

2. **Python (v3.10 or higher)**
   - Download from: https://www.python.org/downloads/
   - During installation, check "Add Python to PATH"
   - Verify installation: `python --version` and `pip --version`

3. **Git (optional, for version control)**
   - Download from: https://git-scm.com/downloads

## Installation Steps

### Step 1: Install Node.js Dependencies

Open PowerShell or Command Prompt in the project root directory:

```powershell
# Navigate to project directory
cd d:\Hari\CascadeProjects\windsurf-project

# Install all dependencies (this will install both frontend and backend npm packages)
npm install
```

### Step 2: Install Frontend Dependencies

```powershell
# Navigate to frontend directory
cd apps\frontend

# Install dependencies
npm install

# Additional dependency (if needed)
npm install tailwindcss-animate @radix-ui/react-slot
```

### Step 3: Install Python Backend Dependencies

```powershell
# Navigate to backend directory
cd ..\backend

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
.\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### Step 4: Configure Environment Variables

#### Frontend Configuration

Create `.env.local` in `apps/frontend/`:

```bash
# Copy example file
cd apps\frontend
copy .env.local.example .env.local

# Edit .env.local with your settings
NEXT_PUBLIC_API_URL=http://localhost:8000
```

#### Backend Configuration

Create `.env` in `apps/backend/`:

```bash
# Copy example file
cd ..\backend
copy .env.example .env

# Edit .env with your settings
CORS_ORIGINS=http://localhost:3000
```

### Step 5: Run the Application

#### Option A: Run Frontend and Backend Separately

**Terminal 1 - Frontend:**
```powershell
cd apps\frontend
npm run dev
```

**Terminal 2 - Backend:**
```powershell
cd apps\backend
.\venv\Scripts\activate  # If using virtual environment
python main.py
```

#### Option B: Run Both from Root (requires both terminals)

**Terminal 1:**
```powershell
npm run dev
```

**Terminal 2:**
```powershell
npm run dev:backend
```

### Step 6: Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## Troubleshooting

### Node.js/npm not recognized

If you get "npm is not recognized" error:
1. Restart your terminal after installing Node.js
2. Verify Node.js is in your PATH: `echo $env:PATH`
3. Reinstall Node.js and ensure "Add to PATH" is checked

### Python not recognized

If you get "python is not recognized" error:
1. Restart your terminal after installing Python
2. Try using `py` instead of `python`
3. Add Python to PATH manually in System Environment Variables

### Port already in use

If port 3000 or 8000 is already in use:

**Frontend (port 3000):**
```powershell
# Find process using port
netstat -ano | findstr :3000
# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Backend (port 8000):**
```powershell
# Find process using port
netstat -ano | findstr :8000
# Kill process
taskkill /PID <PID> /F
```

### Module not found errors

If you encounter module import errors:

**Frontend:**
```powershell
cd apps\frontend
rm -r node_modules
rm package-lock.json
npm install
```

**Backend:**
```powershell
cd apps\backend
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall
```

## Optional: AI Model Setup

To enable full AI features (optional for basic functionality):

```powershell
cd apps\backend

# Install AI dependencies (uncomment in requirements.txt first)
pip install torch transformers accelerate pillow numpy opencv-python

# Set Hugging Face token (optional, for gated models)
# Create account at https://huggingface.co/
# Get token from https://huggingface.co/settings/tokens
# Add to .env: HF_TOKEN=your_token_here
```

## Next Steps

1. ✅ Verify both frontend and backend are running
2. ✅ Open http://localhost:3000 in your browser
3. ✅ Click "Start Exploring" to launch the Mars viewer
4. ✅ Configure tile sources in Settings panel
5. ✅ Test AI features (Search, Chat, Feature Detection)

## Development Tips

### Hot Reload

Both frontend and backend support hot reload:
- Frontend: Changes to `.tsx`, `.ts`, `.css` files auto-reload
- Backend: Changes to `.py` files auto-reload (with `reload=True` in uvicorn)

### Building for Production

**Frontend:**
```powershell
cd apps\frontend
npm run build
npm run start
```

**Backend:**
```powershell
cd apps\backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

## Support

For issues or questions:
- Check the main README.md
- Review API documentation at http://localhost:8000/docs
- Check browser console for frontend errors
- Check terminal output for backend errors

---

**Happy Mars Exploring! 🚀🔴**
