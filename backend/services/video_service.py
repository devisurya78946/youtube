from datetime import datetime
from typing import List, Optional, Dict, Any
from fastapi import HTTPException, status, UploadFile
from bson import ObjectId
import os
import aiofiles
from uuid import uuid4

from core.database import get_database
from models.video import VideoCreate, VideoInDB, VideoPublic, VideoDetail, VideoUpdate, VideoStatus
from models.user import UserPublic


class VideoService:
    def __init__(self):
        self._db = None
        self.upload_dir = "uploads/videos"
        self.thumbnail_dir = "uploads/thumbnails"
        os.makedirs(self.upload_dir, exist_ok=True)
        os.makedirs(self.thumbnail_dir, exist_ok=True)
    
    @property
    def db(self):
        if self._db is None:
            self._db = get_database()
        return self._db
    
    async def create_video(self, video_data: VideoCreate, owner_id: str, video_file: UploadFile) -> VideoPublic:
        """Create a new video."""
        try:
            # Save video file
            video_filename = f"{uuid4()}.{video_file.filename.split('.')[-1]}"
            video_path = os.path.join(self.upload_dir, video_filename)
            
            async with aiofiles.open(video_path, 'wb') as f:
                content = await video_file.read()
                await f.write(content)
            
            # Create video document
            video_in_db = VideoInDB(
                **video_data.dict(),
                owner_id=ObjectId(owner_id),
                video_url=f"/uploads/videos/{video_filename}",
                file_size=len(content),
                created_at=datetime.utcnow(),
                updated_at=datetime.utcnow()
            )
            
            result = await self.db.videos.insert_one(video_in_db.dict(by_alias=True))
            
            # Get created video with owner info
            return await self.get_video_by_id(str(result.inserted_id), include_owner=True)
            
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Failed to create video: {str(e)}"
            )
    
    async def get_video_by_id(self, video_id: str, current_user_id: Optional[str] = None, include_owner: bool = True) -> VideoDetail:
        """Get video by ID with detailed information."""
        try:
            # Get video document
            video_doc = await self.db.videos.find_one({"_id": ObjectId(video_id)})
            if not video_doc:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Video not found"
                )
            
            # Get owner information
            owner_info = {}
            if include_owner:
                owner_doc = await self.db.users.find_one({"_id": video_doc["owner_id"]})
                if owner_doc:
                    owner_info = {
                        "id": str(owner_doc["_id"]),
                        "username": owner_doc["username"],
                        "first_name": owner_doc["first_name"],
                        "last_name": owner_doc["last_name"],
                        "avatar_url": owner_doc.get("avatar_url"),
                        "is_verified": owner_doc.get("is_verified", False),
                        "subscriber_count": owner_doc.get("subscriber_count", 0)
                    }
            
            # Check if current user liked the video
            is_liked = None
            is_subscribed = None
            if current_user_id:
                like_doc = await self.db.likes.find_one({
                    "user_id": ObjectId(current_user_id),
                    "video_id": ObjectId(video_id)
                })
                is_liked = bool(like_doc)
                
                # Check if subscribed to channel
                subscription_doc = await self.db.subscriptions.find_one({
                    "subscriber_id": ObjectId(current_user_id),
                    "channel_id": video_doc["owner_id"]
                })
                is_subscribed = bool(subscription_doc)
            
            # Increment view count
            await self.db.videos.update_one(
                {"_id": ObjectId(video_id)},
                {"$inc": {"view_count": 1}}
            )
            
            # Add to user's watch history if logged in
            if current_user_id:
                await self.db.views.replace_one(
                    {
                        "user_id": ObjectId(current_user_id),
                        "video_id": ObjectId(video_id)
                    },
                    {
                        "user_id": ObjectId(current_user_id),
                        "video_id": ObjectId(video_id),
                        "viewed_at": datetime.utcnow()
                    },
                    upsert=True
                )
            
            return VideoDetail(
                **video_doc,
                id=str(video_doc["_id"]),
                owner_id=str(video_doc["owner_id"]),
                owner=owner_info,
                is_liked=is_liked,
                is_subscribed=is_subscribed
            )
            
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to get video: {str(e)}"
            )
    
    async def get_videos(
        self, 
        page: int = 1, 
        page_size: int = 20, 
        category: Optional[str] = None,
        sort_by: str = "created_at",
        order: str = "desc",
        status: str = "published"
    ) -> Dict[str, Any]:
        """Get videos with pagination and filtering."""
        try:
            skip = (page - 1) * page_size
            
            # Build filter
            filter_dict = {"status": status}
            if category and category != "All":
                filter_dict["category"] = category
            
            # Build sort
            sort_field = sort_by
            sort_order = -1 if order == "desc" else 1
            
            # Get videos
            cursor = self.db.videos.find(filter_dict).sort(sort_field, sort_order).skip(skip).limit(page_size)
            videos = await cursor.to_list(length=page_size)
            
            # Get total count
            total = await self.db.videos.count_documents(filter_dict)
            
            # Get owner info for each video
            video_list = []
            for video_doc in videos:
                owner_doc = await self.db.users.find_one({"_id": video_doc["owner_id"]})
                owner_info = {}
                if owner_doc:
                    owner_info = {
                        "id": str(owner_doc["_id"]),
                        "username": owner_doc["username"],
                        "first_name": owner_doc["first_name"],
                        "last_name": owner_doc["last_name"],
                        "avatar_url": owner_doc.get("avatar_url"),
                        "is_verified": owner_doc.get("is_verified", False)
                    }
                
                video_list.append(VideoPublic(
                    **video_doc,
                    id=str(video_doc["_id"]),
                    owner=owner_info
                ))
            
            return {
                "videos": video_list,
                "total": total,
                "page": page,
                "page_size": page_size,
                "has_next": (skip + page_size) < total
            }
            
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to get videos: {str(e)}"
            )
    
    async def search_videos(self, query: str, page: int = 1, page_size: int = 20) -> Dict[str, Any]:
        """Search videos by title, description, and tags."""
        try:
            skip = (page - 1) * page_size
            
            # Create text search query
            search_filter = {
                "$text": {"$search": query},
                "status": "published"
            }
            
            # Get videos with text search score
            cursor = self.db.videos.find(
                search_filter,
                {"score": {"$meta": "textScore"}}
            ).sort([("score", {"$meta": "textScore"})]).skip(skip).limit(page_size)
            
            videos = await cursor.to_list(length=page_size)
            total = await self.db.videos.count_documents(search_filter)
            
            # Get owner info for each video
            video_list = []
            for video_doc in videos:
                owner_doc = await self.db.users.find_one({"_id": video_doc["owner_id"]})
                owner_info = {}
                if owner_doc:
                    owner_info = {
                        "id": str(owner_doc["_id"]),
                        "username": owner_doc["username"],
                        "first_name": owner_doc["first_name"],
                        "last_name": owner_doc["last_name"],
                        "avatar_url": owner_doc.get("avatar_url"),
                        "is_verified": owner_doc.get("is_verified", False)
                    }
                
                video_list.append(VideoPublic(
                    **video_doc,
                    id=str(video_doc["_id"]),
                    owner=owner_info
                ))
            
            return {
                "videos": video_list,
                "total": total,
                "page": page,
                "page_size": page_size,
                "has_next": (skip + page_size) < total
            }
            
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to search videos: {str(e)}"
            )
    
    async def like_video(self, video_id: str, user_id: str) -> VideoDetail:
        """Like a video."""
        try:
            # Check if already liked
            existing_like = await self.db.likes.find_one({
                "user_id": ObjectId(user_id),
                "video_id": ObjectId(video_id)
            })
            
            if existing_like:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Video already liked"
                )
            
            # Add like
            await self.db.likes.insert_one({
                "user_id": ObjectId(user_id),
                "video_id": ObjectId(video_id),
                "created_at": datetime.utcnow()
            })
            
            # Update video like count
            await self.db.videos.update_one(
                {"_id": ObjectId(video_id)},
                {"$inc": {"like_count": 1}}
            )
            
            return await self.get_video_by_id(video_id, current_user_id=user_id)
            
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to like video: {str(e)}"
            )
    
    async def unlike_video(self, video_id: str, user_id: str) -> VideoDetail:
        """Unlike a video."""
        try:
            # Remove like
            result = await self.db.likes.delete_one({
                "user_id": ObjectId(user_id),
                "video_id": ObjectId(video_id)
            })
            
            if result.deleted_count == 0:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Video not liked"
                )
            
            # Update video like count
            await self.db.videos.update_one(
                {"_id": ObjectId(video_id)},
                {"$inc": {"like_count": -1}}
            )
            
            return await self.get_video_by_id(video_id, current_user_id=user_id)
            
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to unlike video: {str(e)}"
            )
    
    async def update_video(self, video_id: str, update_data: VideoUpdate, user_id: str) -> VideoDetail:
        """Update video details."""
        try:
            # Check if user owns the video
            video_doc = await self.db.videos.find_one({"_id": ObjectId(video_id)})
            if not video_doc:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Video not found"
                )
            
            if str(video_doc["owner_id"]) != user_id:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Not authorized to update this video"
                )
            
            # Update video
            update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
            update_dict["updated_at"] = datetime.utcnow()
            
            await self.db.videos.update_one(
                {"_id": ObjectId(video_id)},
                {"$set": update_dict}
            )
            
            return await self.get_video_by_id(video_id, current_user_id=user_id)
            
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to update video: {str(e)}"
            )