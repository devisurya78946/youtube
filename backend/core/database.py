from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from pymongo.errors import ServerSelectionTimeoutError
import os
import logging
from typing import Optional

logger = logging.getLogger(__name__)

class Database:
    client: Optional[AsyncIOMotorClient] = None
    database: Optional[AsyncIOMotorDatabase] = None

database = Database()

async def connect_to_mongo():
    """Create database connection."""
    try:
        mongo_url = os.environ.get('MONGO_URL')
        db_name = os.environ.get('DB_NAME', 'youtube_clone')
        
        if not mongo_url:
            raise ValueError("MONGO_URL environment variable is required")
        
        database.client = AsyncIOMotorClient(mongo_url)
        database.database = database.client[db_name]
        
        # Test the connection
        await database.client.admin.command('ping')
        logger.info(f"Successfully connected to MongoDB database: {db_name}")
        
        # Create indexes
        await create_indexes()
        
    except ServerSelectionTimeoutError:
        logger.error("Failed to connect to MongoDB - Server selection timeout")
        raise
    except Exception as e:
        logger.error(f"Failed to connect to MongoDB: {e}")
        raise

async def close_mongo_connection():
    """Close database connection."""
    if database.client:
        database.client.close()
        logger.info("Disconnected from MongoDB")

async def create_indexes():
    """Create database indexes for better performance."""
    try:
        # User indexes
        await database.database.users.create_index("email", unique=True)
        await database.database.users.create_index("username", unique=True)
        await database.database.users.create_index("created_at")
        
        # Video indexes
        await database.database.videos.create_index("owner_id")
        await database.database.videos.create_index("created_at")
        await database.database.videos.create_index("status")
        await database.database.videos.create_index("category")
        await database.database.videos.create_index("view_count")
        await database.database.videos.create_index([("title", "text"), ("description", "text"), ("tags", "text")])
        
        # Comment indexes
        await database.database.comments.create_index("video_id")
        await database.database.comments.create_index("user_id")
        await database.database.comments.create_index("parent_id")
        await database.database.comments.create_index("created_at")
        
        # Subscription indexes
        await database.database.subscriptions.create_index([("subscriber_id", 1), ("channel_id", 1)], unique=True)
        await database.database.subscriptions.create_index("subscriber_id")
        await database.database.subscriptions.create_index("channel_id")
        
        # Like indexes
        await database.database.likes.create_index([("user_id", 1), ("video_id", 1)], unique=True)
        await database.database.likes.create_index("user_id")
        await database.database.likes.create_index("video_id")
        
        # View history indexes
        await database.database.views.create_index([("user_id", 1), ("video_id", 1)])
        await database.database.views.create_index("user_id")
        await database.database.views.create_index("video_id")
        await database.database.views.create_index("viewed_at")
        
        logger.info("Database indexes created successfully")
        
    except Exception as e:
        logger.error(f"Failed to create indexes: {e}")

def get_database() -> AsyncIOMotorDatabase:
    """Get database instance."""
    if database.database is None:
        raise RuntimeError("Database not initialized")
    return database.database