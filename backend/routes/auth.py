from fastapi import APIRouter, HTTPException, status, Depends
from pydantic import BaseModel
from typing import Optional
from datetime import timedelta
from auth.jwt import create_access_token, verify_token
from models import User
from db import get_session
from sqlmodel import Session, select
from passlib.context import CryptContext

# Initialize router
router = APIRouter(prefix="/auth", tags=["auth"])

# Password hashing - using argon2 instead of bcrypt to avoid version detection issues
pwd_context = CryptContext(schemes=["argon2"], deprecated="auto", argon2__rounds=4, argon2__memory_cost=512)

class LoginRequest(BaseModel):
    email: str
    password: str

class SignupRequest(BaseModel):
    email: str
    password: str
    name: Optional[str] = None

class TokenResponse(BaseModel):
    token: str
    user: dict

class UserResponse(BaseModel):
    id: str
    email: str
    name: Optional[str] = None

def verify_password(plain_password: str, hashed_password: str) -> bool:
    # Truncate password to 72 bytes to comply with bcrypt limits
    truncated_password = plain_password[:72]
    return pwd_context.verify(truncated_password, hashed_password)

def get_password_hash(password: str) -> str:
    # Truncate password to 72 bytes to comply with bcrypt limits
    truncated_password = password[:72]
    return pwd_context.hash(truncated_password)

@router.post("/login", response_model=TokenResponse)
def login(login_request: LoginRequest, session: Session = Depends(get_session)):
    """
    Authenticate user and return JWT token
    """
    # Find user by email
    statement = select(User).where(User.email == login_request.email)
    user = session.exec(statement).first()

    if not user or not verify_password(login_request.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Create access token
    access_token_expires = timedelta(minutes=30 * 24 * 60)  # 30 days
    access_token = create_access_token(
        data={"user_id": str(user.id), "email": user.email},
        expires_delta=access_token_expires
    )

    return {
        "token": access_token,
        "user": {
            "id": str(user.id),
            "email": user.email,
            "name": user.name
        }
    }

@router.post("/signup", response_model=TokenResponse)
def signup(signup_request: SignupRequest, session: Session = Depends(get_session)):
    """
    Create new user account
    """
    # Check if user already exists
    statement = select(User).where(User.email == signup_request.email)
    existing_user = session.exec(statement).first()

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )

    # Hash password
    hashed_password = get_password_hash(signup_request.password)

    # Create new user
    user = User(
        email=signup_request.email,
        hashed_password=hashed_password,
        name=signup_request.name
    )

    session.add(user)
    session.commit()
    session.refresh(user)

    # Create access token
    access_token_expires = timedelta(minutes=30 * 24 * 60)  # 30 days
    access_token = create_access_token(
        data={"user_id": str(user.id), "email": user.email},
        expires_delta=access_token_expires
    )

    return {
        "token": access_token,
        "user": {
            "id": str(user.id),
            "email": user.email,
            "name": user.name
        }
    }

@router.post("/logout")
def logout():
    """
    Logout user (client-side token removal is sufficient)
    """
    return {"message": "Logged out successfully"}

@router.get("/me", response_model=UserResponse)
def get_current_user(current_user_id: str = Depends(verify_token), session: Session = Depends(get_session)):
    """
    Get current user information
    """
    statement = select(User).where(User.id == int(current_user_id))
    user = session.exec(statement).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    return {
        "id": str(user.id),
        "email": user.email,
        "name": user.name
    }