# 🚀 MarsLens Deployment Guide

This guide covers deploying MarsLens to production environments.

## 📋 Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Environment variables configured
- [ ] Tile sources configured and tested
- [ ] API endpoints working
- [ ] No console errors
- [ ] Mobile responsive verified
- [ ] PWA manifest configured

## 🌐 Deployment Options

### Option 1: Vercel (Frontend) + Railway (Backend) [Recommended]

#### Frontend to Vercel

**Step 1: Prepare for Deployment**

```powershell
cd apps/frontend

# Test production build locally
npm run build
npm run start
```

**Step 2: Deploy to Vercel**

1. Install Vercel CLI:
```powershell
npm install -g vercel
```

2. Login to Vercel:
```powershell
vercel login
```

3. Deploy:
```powershell
vercel
```

4. Follow prompts:
   - Project name: `marslens`
   - Framework: `Next.js`
   - Root directory: `apps/frontend`

**Step 3: Configure Environment Variables**

In Vercel Dashboard:
- Go to Project Settings → Environment Variables
- Add:
  - `NEXT_PUBLIC_API_URL` = `https://your-backend-url.railway.app`
  - `NEXT_PUBLIC_SUPABASE_URL` = (if using Supabase)
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (if using Supabase)

**Step 4: Redeploy**
```powershell
vercel --prod
```

#### Backend to Railway

**Step 1: Prepare Backend**

Create `railway.json` in `apps/backend/`:
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "uvicorn main:app --host 0.0.0.0 --port $PORT",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

Create `Procfile` in `apps/backend/`:
```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

**Step 2: Deploy to Railway**

1. Go to https://railway.app/
2. Sign up/Login with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Set root directory: `apps/backend`
6. Railway auto-detects Python and deploys

**Step 3: Configure Environment Variables**

In Railway Dashboard:
- Add variables:
  - `CORS_ORIGINS` = `https://your-vercel-app.vercel.app`
  - `DATABASE_URL` = (if using database)
  - `HF_TOKEN` = (if using Hugging Face models)

**Step 4: Get Backend URL**

- Railway provides a URL like: `https://marslens-backend.railway.app`
- Update Vercel frontend environment variable with this URL

---

### Option 2: Netlify (Frontend) + Render (Backend)

#### Frontend to Netlify

**Step 1: Build Configuration**

Create `netlify.toml` in project root:
```toml
[build]
  base = "apps/frontend"
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

**Step 2: Deploy**

1. Go to https://netlify.com/
2. Click "Add new site" → "Import an existing project"
3. Connect to Git repository
4. Configure:
   - Base directory: `apps/frontend`
   - Build command: `npm run build`
   - Publish directory: `apps/frontend/.next`

**Step 3: Environment Variables**

In Netlify Dashboard → Site settings → Environment variables:
- Add `NEXT_PUBLIC_API_URL`

#### Backend to Render

**Step 1: Create `render.yaml`**

In `apps/backend/`:
```yaml
services:
  - type: web
    name: marslens-backend
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: PYTHON_VERSION
        value: 3.10.0
```

**Step 2: Deploy**

1. Go to https://render.com/
2. Click "New" → "Web Service"
3. Connect repository
4. Select `apps/backend` directory
5. Render auto-deploys

---

### Option 3: Self-Hosted (VPS/Cloud)

#### Using Docker (Recommended for Self-Hosting)

**Step 1: Create Dockerfiles**

`apps/frontend/Dockerfile`:
```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]
```

`apps/backend/Dockerfile`:
```dockerfile
FROM python:3.10-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Step 2: Create docker-compose.yml**

In project root:
```yaml
version: '3.8'

services:
  frontend:
    build:
      context: ./apps/frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://backend:8000
    depends_on:
      - backend

  backend:
    build:
      context: ./apps/backend
      dockerfile: Dockerfile
    ports:
      - "8000:8000"
    environment:
      - CORS_ORIGINS=http://localhost:3000

  # Optional: Add PostgreSQL
  # postgres:
  #   image: postgres:15
  #   environment:
  #     POSTGRES_DB: marslens
  #     POSTGRES_USER: user
  #     POSTGRES_PASSWORD: password
  #   volumes:
  #     - postgres_data:/var/lib/postgresql/data

# volumes:
#   postgres_data:
```

**Step 3: Deploy**

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

---

## 🔒 Security Best Practices

### Environment Variables

**Never commit:**
- API keys
- Database credentials
- Secret tokens

**Use:**
- `.env.local` for local development
- Platform environment variables for production
- Secrets management services (AWS Secrets Manager, etc.)

### CORS Configuration

Update `apps/backend/main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://your-production-domain.com",
        "https://your-vercel-app.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Rate Limiting

Add to `apps/backend/main.py`:
```python
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

@app.get("/ai/chat")
@limiter.limit("10/minute")
async def chat(request: Request, ...):
    ...
```

---

## 📊 Performance Optimization

### Frontend Optimization

1. **Enable Next.js Image Optimization**
   - Already configured in `next.config.mjs`

2. **Enable Compression**
   ```javascript
   // next.config.mjs
   compress: true,
   ```

3. **Optimize Fonts**
   - Using `next/font` (already implemented)

4. **PWA Caching**
   - Service worker configured
   - Tiles cached for offline use

### Backend Optimization

1. **Enable Gzip Compression**
   ```python
   from fastapi.middleware.gzip import GZipMiddleware
   app.add_middleware(GZipMiddleware, minimum_size=1000)
   ```

2. **Add Redis Caching**
   ```python
   from fastapi_cache import FastAPICache
   from fastapi_cache.backends.redis import RedisBackend
   
   @app.on_event("startup")
   async def startup():
       redis = aioredis.from_url("redis://localhost")
       FastAPICache.init(RedisBackend(redis), prefix="marslens-cache")
   ```

3. **Database Connection Pooling**
   - Use SQLAlchemy with connection pooling
   - Configure max connections

---

## 🌍 CDN Configuration

### Cloudflare (Recommended)

1. **Add Site to Cloudflare**
   - Point DNS to your deployment
   - Enable proxy (orange cloud)

2. **Configure Caching**
   - Cache static assets (images, CSS, JS)
   - Cache tile responses with long TTL

3. **Enable R2 for Tile Storage** (Optional)
   - Upload pre-generated tiles to R2
   - Serve via Cloudflare CDN
   - Significantly faster tile loading

---

## 📈 Monitoring & Analytics

### Frontend Monitoring

**Vercel Analytics** (if using Vercel):
```javascript
// apps/frontend/src/app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

**Google Analytics**:
```javascript
// Add to layout.tsx
<Script src="https://www.googletagmanager.com/gtag/js?id=GA_ID" />
```

### Backend Monitoring

**Sentry** (Error Tracking):
```python
import sentry_sdk

sentry_sdk.init(
    dsn="your-sentry-dsn",
    traces_sample_rate=1.0,
)
```

**Logging**:
```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
```

---

## 🧪 Testing Before Deployment

### Frontend Tests

```powershell
cd apps/frontend

# Build test
npm run build

# Start production server
npm run start

# Check for errors
# Visit http://localhost:3000
```

### Backend Tests

```powershell
cd apps/backend

# Run with production settings
uvicorn main:app --host 0.0.0.0 --port 8000

# Test endpoints
curl http://localhost:8000/health
```

### Load Testing

```bash
# Install Apache Bench
# Test API endpoint
ab -n 1000 -c 10 http://localhost:8000/health
```

---

## 📱 Progressive Web App (PWA)

### Verify PWA

1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Run PWA audit
4. Score should be > 90

### PWA Checklist

- [x] Manifest file configured
- [x] Service worker registered
- [x] HTTPS enabled (in production)
- [x] Offline fallback
- [x] App icons (192x192, 512x512)

---

## 🎯 Post-Deployment Checklist

- [ ] Frontend accessible at production URL
- [ ] Backend API accessible
- [ ] CORS configured correctly
- [ ] Environment variables set
- [ ] HTTPS enabled
- [ ] PWA installable
- [ ] Tile sources loading
- [ ] AI endpoints responding
- [ ] Mobile responsive
- [ ] Performance score > 90
- [ ] No console errors
- [ ] Analytics configured
- [ ] Error monitoring active

---

## 🆘 Troubleshooting Deployment

### Build Fails

**Frontend:**
- Check Node.js version matches (18+)
- Clear `.next` folder and rebuild
- Check for TypeScript errors

**Backend:**
- Check Python version (3.10+)
- Verify all dependencies in requirements.txt
- Check for import errors

### CORS Errors

- Verify backend CORS origins include frontend URL
- Check protocol (http vs https)
- Ensure credentials allowed if needed

### Tile Loading Issues

- Verify tile URLs are accessible from production
- Check CORS headers on tile servers
- Test tile URLs in browser

---

## 📞 Support

For deployment issues:
- Check platform documentation (Vercel, Railway, etc.)
- Review error logs in platform dashboard
- Test locally with production build first

---

**Deployment Status**: Ready for production deployment  
**Recommended Stack**: Vercel (Frontend) + Railway (Backend)  
**Estimated Deployment Time**: 30-60 minutes

🚀 **Good luck with your deployment!**
