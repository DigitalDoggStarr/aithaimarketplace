from fastapi import FastAPI, APIRouter, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path

# Import routes
from routes import auth_routes, tools_routes, tutorials_routes

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="AiThaiMarketPlace API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Dependency to get database
async def get_db():
    return db

# Override the get_db dependency in route modules
auth_routes.get_db = get_db
tools_routes.get_db = get_db
tutorials_routes.get_db = get_db

# Health check endpoint
@api_router.get("/")
async def root():
    return {"message": "AiThaiMarketPlace API is running", "version": "1.0.0"}

# Include routers
api_router.include_router(auth_routes.router)
api_router.include_router(tools_routes.router)
api_router.include_router(tutorials_routes.router)

# Include the api router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    logger.info("🚀 Application startup")
    logger.info(f"📊 Connected to MongoDB: {os.environ['DB_NAME']}")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
    logger.info("👋 Application shutdown")