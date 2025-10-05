# 🔴 MarsLens: Multimodal AI Mars Exploration Platform

**NASA Space Apps Challenge 2025 - Intermediate Challenge**

MarsLens is a Progressive Web App (PWA) that enables seamless exploration of NASA's massive Mars image datasets through multimodal AI interactions.

## 🚀 Features

### Input Modalities (4)
- 📝 **Text Input**: Natural language queries, coordinates, feature names
- 🖼️ **Image Input**: Upload reference images, sketch-to-search
- 🎤 **Voice Input**: Voice commands, dictation, multi-language support
- 👋 **Gesture Input**: Webcam-based hand tracking for museum kiosk mode

### Output Modalities (5)
- 👁️ **Visual**: Interactive gigapixel viewer, 3D terrain, temporal animations
- 📄 **Text**: AI-generated descriptions, scientific reports, exports
- 🔊 **Audio**: Text-to-speech narration, accessibility features
- 🎬 **Video**: Time-lapse generation, flythrough animations
- 📊 **Data**: 3D models, GeoJSON, CSV exports, API responses

### WOW Features
- 🤖 **AI Curiosity Companion**: Real-time conversational guide
- ⏰ **Mars Time Machine**: Temporal slider for seasonal changes
- 🧠 **Neural Feature Detector**: Real-time AI scanning
- 📱 **Mars AR Explorer**: Generate AR experiences
- 🔬 **Scientific Hypothesis Generator**: AI-powered research suggestions
- 🎵 **Soundscape Synthesizer**: Data sonification
- 🌍 **Cross-Planetary Comparator**: Mars vs Earth geology
- 👥 **Collaborative Discovery Network**: Real-time multiplayer
- 🗺️ **Intelligent Route Planner**: Rover mission planning
- 🕸️ **Mars Knowledge Graph**: Interactive feature relationships

## 🏗️ Architecture

```
marslens/
├── apps/
│   ├── frontend/          # Next.js 14 PWA (React, TypeScript)
│   └── backend/           # FastAPI (Python, AI models)
└── package.json           # npm workspaces root
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router, TypeScript)
- **UI**: shadcn/ui, Tailwind CSS, Framer Motion
- **Maps**: Leaflet.js (gigapixel tiles)
- **3D**: React Three Fiber, Three.js
- **State**: Zustand
- **PWA**: next-pwa

### Backend
- **API**: FastAPI (Python)
- **AI Models**: Hugging Face Transformers, PyTorch
- **Database**: PostgreSQL (Supabase)
- **Storage**: Cloudflare R2
- **Vector Search**: Pinecone

### AI Models (Open Source)
- **Vision**: GeoFoundation (IBM/NASA), MobileSAM, DINOv2
- **Language**: Phi-3-Mini, SciLLama
- **Multimodal**: LLaVA-1.6, BLIP-2
- **Audio**: Whisper, Bark
- **Specialized**: ChangeCLIP, Depth-Anything-V2

## 📦 Installation

### Prerequisites
- Node.js 18+
- Python 3.10+
- npm

### Setup

1. **Clone and install dependencies**:
```bash
npm install
```

2. **Configure environment**:
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

3. **Start development servers**:

Frontend only:
```bash
npm run dev
```

Backend only:
```bash
npm run dev:backend
```

Both (parallel):
```bash
npm run dev:all
```

4. **Access the app**:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## 🎯 Quick Start

1. Open http://localhost:3000
2. Configure tile sources in Settings (or use defaults)
3. Start exploring Mars with:
   - Voice: "Show me Olympus Mons"
   - Text: Search for coordinates or feature names
   - Gestures: Enable webcam for hand tracking
   - Images: Upload reference images to find similar features

## 📚 Documentation

- [Architecture Overview](./docs/architecture.md) _(coming soon)_
- [API Reference](./docs/api.md) _(coming soon)_
- [Deployment Guide](./docs/deployment.md) _(coming soon)_

## 🚀 Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy to Vercel
```

### Backend (Railway)
```bash
# Deploy Python FastAPI to Railway
```

## 🤝 Contributing

This project was created for NASA Space Apps Challenge 2025.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- NASA for providing incredible Mars datasets
- USGS, ESA for Mars tile services
- Hugging Face for open-source AI models
- The open-source community

---

**Built with ❤️ for Mars exploration and discovery**
