from pydantic import BaseModel, Field
from typing import List, Optional, Annotated
from datetime import datetime
from bson import ObjectId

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

class CommentBase(BaseModel):
    content: str = Field(..., min_length=1, max_length=1000)

class CommentCreate(CommentBase):
    pass

class CommentUpdate(BaseModel):
    content: str = Field(..., min_length=1, max_length=1000)

class CommentInDB(CommentBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    video_id: PyObjectId
    user_id: PyObjectId
    parent_id: Optional[PyObjectId] = None  # For replies
    like_count: int = 0
    dislike_count: int = 0
    reply_count: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    is_edited: bool = False
    is_deleted: bool = False

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class CommentPublic(BaseModel):
    id: str
    content: str
    video_id: str
    user_id: str
    parent_id: Optional[str] = None
    like_count: int = 0
    dislike_count: int = 0
    reply_count: int = 0
    created_at: datetime
    updated_at: datetime
    is_edited: bool = False
    user: dict = {}  # Will be populated with user info
    replies: List['CommentPublic'] = []
    is_liked: Optional[bool] = None  # Will be set based on current user

    class Config:
        orm_mode = True

class CommentListResponse(BaseModel):
    comments: List[CommentPublic]
    total: int
    page: int
    page_size: int
    has_next: bool

# Enable forward references
CommentPublic.model_rebuild()