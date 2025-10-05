from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

app = FastAPI(
    title="MarsLens AI API",
    description="Backend API for MarsLens multimodal AI Mars exploration platform",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response Models
class SemanticSearchRequest(BaseModel):
    query: str
    viewport_bounds: Optional[dict] = None

class FeatureDetectionRequest(BaseModel):
    viewport_bounds: dict
    image_url: Optional[str] = None

class ChatRequest(BaseModel):
    message: str
    conversation_history: List[dict] = []
    viewport_context: Optional[dict] = None

class Detection(BaseModel):
    id: str
    type: str
    confidence: float
    bbox: List[float]
    description: str

class ChatResponse(BaseModel):
    message: str
    timestamp: str

class SearchResult(BaseModel):
    id: str
    name: str
    type: str
    coordinates: dict
    confidence: float
    description: str

# Health check
@app.get("/")
async def root():
    return {
        "name": "MarsLens AI API",
        "version": "1.0.0",
        "status": "operational",
        "endpoints": [
            "/ai/semantic-search",
            "/ai/detect-features",
            "/ai/chat",
            "/ai/generate-hypothesis",
        ]
    }

async def health_check():
    return {"status": "healthy"}

# AI Endpoints (Stubs - replace with actual model inference)

@app.post("/api/search", response_model=List[SearchResult])
async def semantic_search(request: SemanticSearchRequest):
    """Semantic search for Mars features with comprehensive database"""
    query = request.query.lower()
    
    # Check if it's a coordinate query
    if "," in query:
        try:
            parts = query.split(",")
            lat = float(parts[0].strip())
            lon = float(parts[1].strip())
            return [{
                "id": "coord-1",
                "name": f"Location at {lat}, {lon}",
                "type": "coordinate",
                "coordinates": {"lat": lat, "lon": lon},
                "confidence": 1.0,
                "description": f"Exact coordinate location"
            }]
        except:
            pass
    
    # Comprehensive Mars features database
    mars_features = {
        "olympus mons": {
            "id": "olympus-1", "name": "Olympus Mons", "type": "volcano",
            "coordinates": {"lat": 18.65, "lon": -133.8}, "confidence": 0.98,
            "description": "Largest volcano in solar system - 21km high"
        },
        "valles marineris": {
            "id": "valles-1", "name": "Valles Marineris", "type": "canyon",
            "coordinates": {"lat": -14, "lon": -59}, "confidence": 0.97,
            "description": "Massive canyon system - 4000km long"
        },
        "gale crater": {
            "id": "gale-1", "name": "Gale Crater", "type": "crater",
            "coordinates": {"lat": -5.4, "lon": 137.8}, "confidence": 0.95,
            "description": "Curiosity rover landing site"
        },
        "jezero crater": {
            "id": "jezero-1", "name": "Jezero Crater", "type": "crater",
            "coordinates": {"lat": 18.5, "lon": 77.5}, "confidence": 0.96,
            "description": "Perseverance rover location"
        },
        "hellas basin": {
            "id": "hellas-1", "name": "Hellas Basin", "type": "impact_basin",
            "coordinates": {"lat": -42.4, "lon": 70}, "confidence": 0.94,
            "description": "Deepest impact crater - 7km deep"
        }
    }
    
    # Search for matching features
    results = []
    for key, feature in mars_features.items():
        if key in query or query in feature["name"].lower():
            results.append(feature)
    
    if not results:
        results = [mars_features["olympus mons"]]
    
    return results[:5]

@app.post("/ai/chat")
async def chat(request: ChatRequest):
    """
    Conversational AI endpoint (Curiosity Companion)
    TODO: Integrate with Phi-3-Mini, LLaVA-1.6
    """
    # Mock responses based on common queries
    responses = {
        "olympus": "Olympus Mons is the largest volcano in our solar system, standing about 21 km high - nearly three times the height of Mount Everest!",
        "water": "Mars likely had liquid water on its surface billions of years ago. Evidence includes ancient river valleys, lake beds, and mineral deposits.",
        "crater": "Impact craters on Mars provide valuable information about the planet's geological history and surface age.",
        "default": "That's a fascinating question about Mars! Based on current scientific understanding, I can help you explore this topic further."
    }
    
    # Simple keyword matching (replace with actual LLM)
    message_lower = request.message.lower()
    response_text = responses.get("default")
    
    for key, value in responses.items():
        if key in message_lower:
            response_text = value
            break
    
    return ChatResponse(
        message=response_text,
        timestamp="2024-01-01T12:00:00Z"
    )

@app.post("/ai/generate-hypothesis")
async def generate_hypothesis(viewport_bounds: dict):
    """
    Scientific hypothesis generation based on viewport features
    TODO: Integrate with SciLLama or similar scientific LLM
    """
    return {
        "hypotheses": [
            {
                "id": "hyp_1",
                "title": "Ancient Water Flow Analysis",
                "description": "The channel patterns suggest possible water flow. Investigate erosion patterns and mineral composition.",
                "confidence": 0.82,
                "related_papers": ["doi:10.1234/mars.2023.001"]
            },
            {
                "id": "hyp_2",
                "title": "Impact Crater Dating",
                "description": "Crater density analysis could provide age estimates for this region.",
                "confidence": 0.75,
                "related_papers": ["doi:10.1234/mars.2023.002"]
            }
        ]
    }

@app.post("/ai/image-similarity")
async def image_similarity(reference_image_url: str, search_region: Optional[dict] = None):
    """
    Image similarity search using vision models
    TODO: Integrate with CLIP, DINOv2 for visual similarity
    """
    return {
        "similar_regions": [
            {
                "lat": 18.5,
                "lon": -134.0,
                "similarity_score": 0.89,
                "description": "Similar geological formation"
            }
        ],
        "processing_time_ms": 567
    }

# Model management endpoints

@app.get("/models/status")
async def model_status():
    """Check status of loaded AI models"""
    return {
        "models": {
            "vision": {
                "geofoundation": {"loaded": False, "status": "not_initialized"},
                "yolov8": {"loaded": False, "status": "not_initialized"},
                "mobilesam": {"loaded": False, "status": "not_initialized"}
            },
            "language": {
                "phi3": {"loaded": False, "status": "not_initialized"},
                "llava": {"loaded": False, "status": "not_initialized"}
            },
            "audio": {
                "whisper": {"loaded": False, "status": "not_initialized"},
                "bark": {"loaded": False, "status": "not_initialized"}
            }
        },
        "gpu_available": False,
        "memory_usage_mb": 0
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
