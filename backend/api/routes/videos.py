from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form, Query
from typing import Optional, List
import json

from models.video import VideoCreate, VideoPublic, VideoDetail, VideoUpdate, VideoCategory, VideoStatus
from models.user import UserInDB
from services.video_service import VideoService
from api.dependencies import get_current_user, get_current_user_optional

router = APIRouter(prefix="/videos", tags=["Videos"])
video_service = VideoService()

@router.post("/upload", response_model=VideoPublic)
async def upload_video(
    title: str = Form(...),
    description: Optional[str] = Form(None),
    category: VideoCategory = Form(...),
    tags: Optional[str] = Form(None),
    status: VideoStatus = Form(VideoStatus.PRIVATE),
    video_file: UploadFile = File(...),
    current_user: UserInDB = Depends(get_current_user)
):
    """Upload a new video."""
    # Parse tags
    tag_list = []
    if tags:
        try:
            tag_list = json.loads(tags) if tags.startswith('[') else [t.strip() for t in tags.split(',')]
        except:
            tag_list = [t.strip() for t in tags.split(',') if t.strip()]
    
    # Validate file
    if not video_file.content_type.startswith('video/'):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File must be a video"
        )
    
    video_data = VideoCreate(
        title=title,
        description=description,
        category=category,
        tags=tag_list,
        status=status
    )
    
    return await video_service.create_video(video_data, str(current_user.id), video_file)

@router.get("/", response_model=dict)
async def get_videos(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=50),
    category: Optional[str] = Query(None),
    sort_by: str = Query("created_at"),
    order: str = Query("desc"),
    current_user: Optional[UserInDB] = Depends(get_current_user_optional)
):
    """Get videos with pagination and filtering."""
    return await video_service.get_videos(
        page=page,
        page_size=page_size,
        category=category,
        sort_by=sort_by,
        order=order
    )

@router.get("/search", response_model=dict)
async def search_videos(
    q: str = Query(..., min_length=1),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=50),
    current_user: Optional[UserInDB] = Depends(get_current_user_optional)
):
    """Search videos."""
    return await video_service.search_videos(q, page, page_size)

@router.get("/{video_id}", response_model=VideoDetail)
async def get_video(
    video_id: str,
    current_user: Optional[UserInDB] = Depends(get_current_user_optional)
):
    """Get video by ID."""
    current_user_id = str(current_user.id) if current_user else None
    return await video_service.get_video_by_id(video_id, current_user_id)

@router.put("/{video_id}", response_model=VideoDetail)
async def update_video(
    video_id: str,
    update_data: VideoUpdate,
    current_user: UserInDB = Depends(get_current_user)
):
    """Update video details."""
    return await video_service.update_video(video_id, update_data, str(current_user.id))

@router.post("/{video_id}/like", response_model=VideoDetail)
async def like_video(
    video_id: str,
    current_user: UserInDB = Depends(get_current_user)
):
    """Like a video."""
    return await video_service.like_video(video_id, str(current_user.id))

@router.delete("/{video_id}/like", response_model=VideoDetail)
async def unlike_video(
    video_id: str,
    current_user: UserInDB = Depends(get_current_user)
):
    """Unlike a video."""
    return await video_service.unlike_video(video_id, str(current_user.id))