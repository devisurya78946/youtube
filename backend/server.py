from fastapi import FastAPI, APIRouter
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import os
import logging
from pathlib import Path

# Import core modules
from core.database import connect_to_mongo, close_mongo_connection

# Import API routes
from api.routes.auth import router as auth_router
from api.routes.videos import router as videos_router

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Lifespan events
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Handle startup and shutdown events."""
    # Startup
    logger.info("Starting YouTube Clone API...")
    await connect_to_mongo()
    logger.info("API startup complete")
    
    yield
    
    # Shutdown
    logger.info("Shutting down YouTube Clone API...")
    await close_mongo_connection()
    logger.info("API shutdown complete")

# Create the main app
app = FastAPI(
    title="YouTube Clone API",
    description="A comprehensive YouTube clone backend API",
    version="1.0.0",
    lifespan=lifespan
)

# Create API router with /api prefix
api_router = APIRouter(prefix="/api")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
api_router.include_router(auth_router)
api_router.include_router(videos_router)

# Health check endpoint
@api_router.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "message": "YouTube Clone API is running"}

@api_router.get("/")
async def root():
    """Root endpoint."""
    return {"message": "YouTube Clone API", "version": "1.0.0"}

# Include the API router
app.include_router(api_router)

# Serve static files
uploads_dir = Path("uploads")
uploads_dir.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "server:app",
        host="0.0.0.0",
        port=8001,
        reload=True,
        log_level="info"
    )
