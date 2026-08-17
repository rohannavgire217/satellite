from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import jwt
import json
from datetime import datetime, timedelta

router = APIRouter()

# Secret key for JWT (in production, use environment variables)
SECRET_KEY = "your-secret-key-change-in-production"
ALGORITHM = "HS256"

# In-memory user storage (in production, use a database)
USERS_DB = {}

class SignUpRequest(BaseModel):
    full_name: str
    email: str
    password: str
    organization: str = None

class LoginRequest(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    id: str
    full_name: str
    email: str
    organization: str = None

class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

def create_access_token(user_id: str, email: str):
    payload = {
        "user_id": user_id,
        "email": email,
        "exp": datetime.utcnow() + timedelta(days=30)
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

@router.post("/auth/signup")
def signup(request: SignUpRequest):
    """Create a new user account"""
    # Check if user already exists
    if request.email in USERS_DB:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user_id = f"user_{len(USERS_DB) + 1}"
    user = {
        "id": user_id,
        "full_name": request.full_name,
        "email": request.email,
        "password": request.password,  # In production, hash the password
        "organization": request.organization,
        "created_at": datetime.utcnow().isoformat()
    }
    
    USERS_DB[request.email] = user
    
    # Generate token
    token = create_access_token(user_id, request.email)
    
    return TokenResponse(
        access_token=token,
        token_type="bearer",
        user=UserResponse(
            id=user["id"],
            full_name=user["full_name"],
            email=user["email"],
            organization=user["organization"]
        )
    )

@router.post("/auth/login")
def login(request: LoginRequest):
    """Login with email and password"""
    user = USERS_DB.get(request.email)
    
    if not user or user["password"] != request.password:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Generate token
    token = create_access_token(user["id"], user["email"])
    
    return TokenResponse(
        access_token=token,
        token_type="bearer",
        user=UserResponse(
            id=user["id"],
            full_name=user["full_name"],
            email=user["email"],
            organization=user["organization"]
        )
    )

@router.post("/auth/google")
def google_login(request: dict):
    """Google OAuth login (placeholder)"""
    # In production, verify the Google token and create/fetch user
    # For now, create a mock user
    
    email = request.get("email", "user@google.com")
    name = request.get("name", "Google User")
    
    if email not in USERS_DB:
        user_id = f"user_{len(USERS_DB) + 1}"
        USERS_DB[email] = {
            "id": user_id,
            "full_name": name,
            "email": email,
            "password": None,
            "organization": "Google",
            "created_at": datetime.utcnow().isoformat()
        }
    
    user = USERS_DB[email]
    token = create_access_token(user["id"], user["email"])
    
    return TokenResponse(
        access_token=token,
        token_type="bearer",
        user=UserResponse(
            id=user["id"],
            full_name=user["full_name"],
            email=user["email"],
            organization=user["organization"]
        )
    )

@router.get("/auth/user")
def get_current_user(token: str = None):
    """Get current user info (requires token)"""
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email = payload.get("email")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user = USERS_DB.get(email)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return UserResponse(
        id=user["id"],
        full_name=user["full_name"],
        email=user["email"],
        organization=user["organization"]
    )
