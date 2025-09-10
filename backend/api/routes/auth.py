from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer

from models.user import UserCreate, UserPublic, LoginRequest, TokenResponse, UserProfile, UserUpdate
from services.auth_service import AuthService
from api.dependencies import get_current_user

router = APIRouter(prefix="/auth", tags=["Authentication"])
auth_service = AuthService()
security = HTTPBearer()

@router.post("/register", response_model=TokenResponse)
async def register(user_data: UserCreate):
    """Register a new user."""
    user = await auth_service.create_user(user_data)
    
    # Get full user for token creation
    user_in_db = await auth_service.get_current_user(str(user.id))
    access_token = await auth_service.create_access_token_for_user(user_in_db)
    
    return TokenResponse(
        access_token=access_token,
        user=user
    )

@router.post("/login", response_model=TokenResponse)
async def login(login_data: LoginRequest):
    """Login user and return access token."""
    user = await auth_service.authenticate_user(login_data)
    access_token = await auth_service.create_access_token_for_user(user)
    
    user_public = UserPublic(
        id=str(user.id),
        username=user.username,
        first_name=user.first_name,
        last_name=user.last_name,
        bio=user.bio,
        avatar_url=user.avatar_url,
        banner_url=user.banner_url,
        is_verified=user.is_verified,
        subscriber_count=user.subscriber_count,
        created_at=user.created_at
    )
    
    return TokenResponse(
        access_token=access_token,
        user=user_public
    )

@router.get("/verify", response_model=UserPublic)
async def verify_token(current_user: UserProfile = Depends(get_current_user)):
    """Verify token and return user info."""
    return UserPublic(
        id=str(current_user.id),
        username=current_user.username,
        first_name=current_user.first_name,
        last_name=current_user.last_name,
        bio=current_user.bio,
        avatar_url=current_user.avatar_url,
        banner_url=current_user.banner_url,
        is_verified=current_user.is_verified,
        subscriber_count=current_user.subscriber_count,
        created_at=current_user.created_at
    )

@router.get("/profile", response_model=UserProfile)
async def get_profile(current_user: UserProfile = Depends(get_current_user)):
    """Get current user profile."""
    return UserProfile(
        id=str(current_user.id),
        username=current_user.username,
        first_name=current_user.first_name,
        last_name=current_user.last_name,
        email=current_user.email,
        bio=current_user.bio,
        avatar_url=current_user.avatar_url,
        banner_url=current_user.banner_url,
        is_verified=current_user.is_verified,
        subscriber_count=current_user.subscriber_count,
        created_at=current_user.created_at
    )

@router.put("/profile", response_model=UserPublic)
async def update_profile(
    update_data: UserUpdate,
    current_user: UserProfile = Depends(get_current_user)
):
    """Update user profile."""
    updated_user = await auth_service.update_user_profile(
        str(current_user.id), 
        update_data.dict(exclude_unset=True)
    )
    return updated_user