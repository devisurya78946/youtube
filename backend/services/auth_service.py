from datetime import datetime, timedelta
from typing import Optional
from fastapi import HTTPException, status
from pymongo import errors
from bson import ObjectId

from core.security import verify_password, get_password_hash, create_access_token
from core.database import get_database
from models.user import UserCreate, UserInDB, UserPublic, LoginRequest


class AuthService:
    def __init__(self):
        self._db = None
    
    @property
    def db(self):
        if self._db is None:
            self._db = get_database()
        return self._db
    
    async def create_user(self, user_data: UserCreate) -> UserPublic:
        """Create a new user."""
        try:
            # Check if user already exists
            existing_user = await self.db.users.find_one({
                "$or": [
                    {"email": user_data.email},
                    {"username": user_data.username}
                ]
            })
            
            if existing_user:
                if existing_user["email"] == user_data.email:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail="Email already registered"
                    )
                else:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail="Username already taken"
                    )
            
            # Hash password and create user
            password_hash = get_password_hash(user_data.password)
            user_dict = user_data.dict()
            del user_dict["password"]
            
            user_in_db = UserInDB(
                **user_dict,
                password_hash=password_hash,
                created_at=datetime.utcnow(),
                updated_at=datetime.utcnow()
            )
            
            result = await self.db.users.insert_one(user_in_db.dict(by_alias=True))
            
            # Return user public data
            user_doc = await self.db.users.find_one({"_id": result.inserted_id})
            return UserPublic(**user_doc, id=str(user_doc["_id"]))
            
        except errors.DuplicateKeyError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="User already exists"
            )
    
    async def authenticate_user(self, login_data: LoginRequest) -> UserInDB:
        """Authenticate user with email and password."""
        user_doc = await self.db.users.find_one({"email": login_data.email})
        
        if not user_doc:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        user = UserInDB(**user_doc, id=user_doc["_id"])
        
        if not verify_password(login_data.password, user.password_hash):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Account is disabled"
            )
        
        return user
    
    async def get_current_user(self, user_id: str) -> UserInDB:
        """Get current user by ID."""
        try:
            user_doc = await self.db.users.find_one({"_id": ObjectId(user_id)})
            if not user_doc:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="User not found"
                )
            
            return UserInDB(**user_doc, id=user_doc["_id"])
            
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )
    
    async def update_user_profile(self, user_id: str, update_data: dict) -> UserPublic:
        """Update user profile."""
        try:
            # Remove None values
            update_data = {k: v for k, v in update_data.items() if v is not None}
            update_data["updated_at"] = datetime.utcnow()
            
            result = await self.db.users.update_one(
                {"_id": ObjectId(user_id)},
                {"$set": update_data}
            )
            
            if result.matched_count == 0:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="User not found"
                )
            
            # Get updated user
            user_doc = await self.db.users.find_one({"_id": ObjectId(user_id)})
            return UserPublic(**user_doc, id=str(user_doc["_id"]))
            
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Failed to update profile"
            )
    
    async def create_access_token_for_user(self, user: UserInDB) -> str:
        """Create access token for user."""
        access_token_expires = timedelta(minutes=60 * 24 * 30)  # 30 days
        return create_access_token(
            data={"sub": str(user.id)}, 
            expires_delta=access_token_expires
        )
    
    async def get_user_public(self, user_id: str) -> UserPublic:
        """Get public user data."""
        try:
            user_doc = await self.db.users.find_one({"_id": ObjectId(user_id)})
            if not user_doc:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="User not found"
                )
            
            return UserPublic(**user_doc, id=str(user_doc["_id"]))
            
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )