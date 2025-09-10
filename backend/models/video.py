from pydantic import BaseModel, Field, HttpUrl
from typing import List, Optional, Dict, Any, Annotated
from datetime import datetime
from bson import ObjectId
from enum import Enum

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, field_schema):
        field_schema.update(type="string")
        return field_schema

class VideoStatus(str, Enum):
    PROCESSING = "processing"
    PUBLISHED = "published"
    PRIVATE = "private"
    UNLISTED = "unlisted"
    DELETED = "deleted"

class VideoCategory(str, Enum):
    EDUCATION = "Education"
    ENTERTAINMENT = "Entertainment"
    GAMING = "Gaming"
    MUSIC = "Music"
    NEWS = "News & Politics"
    PEOPLE_BLOGS = "People & Blogs"
    SCIENCE_TECH = "Science & Technology"
    SPORTS = "Sports"
    TRAVEL = "Travel & Events"
    FILM_ANIMATION = "Film & Animation"
    AUTOS = "Autos & Vehicles"
    COMEDY = "Comedy"
    PETS = "Pets & Animals"

class VideoBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = Field(None, max_length=5000)
    category: VideoCategory
    tags: List[str] = Field(default_factory=list, max_items=10)
    thumbnail_url: Optional[str] = None
    status: VideoStatus = VideoStatus.PRIVATE

class VideoCreate(VideoBase):
    pass

class VideoUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = Field(None, max_length=5000)
    category: Optional[VideoCategory] = None
    tags: Optional[List[str]] = Field(None, max_items=10)
    thumbnail_url: Optional[str] = None
    status: Optional[VideoStatus] = None

class VideoInDB(VideoBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    owner_id: PyObjectId
    video_url: str
    duration: Optional[int] = None  # in seconds
    file_size: Optional[int] = None  # in bytes
    resolution: Optional[str] = None  # e.g., "1920x1080"
    format: Optional[str] = None  # e.g., "mp4"
    
    # Analytics
    view_count: int = 0
    like_count: int = 0
    dislike_count: int = 0
    comment_count: int = 0
    share_count: int = 0
    
    # Timestamps
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    published_at: Optional[datetime] = None
    
    # SEO and metadata
    meta_tags: Dict[str, Any] = Field(default_factory=dict)
    processing_status: str = "completed"
    
    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class VideoPublic(BaseModel):
    id: str
    title: str
    description: Optional[str] = None
    category: VideoCategory
    tags: List[str] = []
    thumbnail_url: Optional[str] = None
    video_url: str
    duration: Optional[int] = None
    view_count: int = 0
    like_count: int = 0
    dislike_count: int = 0
    comment_count: int = 0
    created_at: datetime
    published_at: Optional[datetime] = None
    owner: Dict[str, Any] = {}  # Will be populated with user info
    
    class Config:
        orm_mode = True

class VideoDetail(VideoPublic):
    owner_id: str
    share_count: int = 0
    resolution: Optional[str] = None
    format: Optional[str] = None
    processing_status: str = "completed"
    updated_at: datetime
    is_liked: Optional[bool] = None  # Will be set based on current user
    is_subscribed: Optional[bool] = None  # Will be set based on current user

class VideoListResponse(BaseModel):
    videos: List[VideoPublic]
    total: int
    page: int
    page_size: int
    has_next: bool

class VideoStats(BaseModel):
    video_id: str
    view_count: int
    like_count: int
    dislike_count: int
    comment_count: int
    share_count: int
    updated_at: datetime