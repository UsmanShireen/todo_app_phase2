from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import logging
import time
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app with lifespan to handle startup/shutdown
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Log startup
    logger.info("Application starting up...")
    yield
    # Shutdown: cleanup if needed
    logger.info("Application shutdown")

app = FastAPI(
    title="Todo API",
    version="1.0.0",
    lifespan=lifespan
)

# Custom middleware for request/response logging
@app.middleware("http")
async def log_requests(request, call_next):
    start_time = time.time()

    response = await call_next(request)

    process_time = time.time() - start_time
    logger.info(f"{request.method} {request.url} - Status: {response.status_code} - Process time: {process_time:.4f}s")

    return response

# Configure CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://localhost:3002"],  # Frontend URLs for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import routes after app creation to avoid circular imports
from routes import tasks
from routes import auth

# Include the tasks router with the proper prefix
app.include_router(tasks.router, prefix="/api")
# Include the auth router with the proper prefix
app.include_router(auth.router, prefix="/api")

@app.get("/")
def read_root():
    logger.info("Root endpoint accessed")
    return {"message": "Welcome to the Todo API"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "Todo API"}

@app.get("/init-db")
def initialize_database():
    """Initialize the database and create tables."""
    from db import create_tables
    try:
        create_tables()
        return {"status": "success", "message": "Database initialized successfully"}
    except Exception as e:
        return {"status": "error", "message": f"Database initialization failed: {str(e)}"}

# For running with uvicorn directly
if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))  # Use PORT env var or default to 8000
    uvicorn.run(app, host="0.0.0.0", port=port)