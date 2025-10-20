from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime
import uuid

# User Models
class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    is_member: bool = False

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        from_attributes = True

# AI Tool Models
class AIToolBase(BaseModel):
    name: str
    description: str
    category: str
    tags: List[str] = []
    rating: float = 0.0
    reviews: int = 0
    verified: bool = False
    icon: str
    link: str

class AIToolCreate(AIToolBase):
    pass

class AITool(AIToolBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        from_attributes = True

# Tutorial Models
class TutorialBase(BaseModel):
    title: str
    description: str
    duration: str
    views: str
    thumbnail: str
    video_id: str
    is_free: bool = True
    category: str

class TutorialCreate(TutorialBase):
    pass

class Tutorial(TutorialBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        from_attributes = True

# Educational Center Models
class EducationalCenterBase(BaseModel):
    name: str
    description: str
    logo: str
    link: str
    courses: int
    students: str

class EducationalCenterCreate(EducationalCenterBase):
    pass

class EducationalCenter(EducationalCenterBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        from_attributes = True

# Digital Product Models
class DigitalProductBase(BaseModel):
    name: str
    description: str
    price: str
    original_price: str
    image: str
    category: str
    downloads: int = 0

class DigitalProductCreate(DigitalProductBase):
    pass

class DigitalProduct(DigitalProductBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        from_attributes = True

# Category Model
class Category(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    count: int
    icon: str = "Robot"

# Newsletter Subscription Model
class NewsletterSubscription(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    subscribed_at: datetime = Field(default_factory=datetime.utcnow)
    is_active: bool = True

# Token Models
class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    email: Optional[str] = None
