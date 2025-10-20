from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List, Optional
from models import Tutorial, TutorialCreate

router = APIRouter(prefix="/tutorials", tags=["Tutorials"])

async def get_db():
    """Dependency to get database"""
    pass

@router.get("", response_model=List[Tutorial])
async def get_tutorials(
    category: Optional[str] = None,
    is_free: Optional[bool] = None,
    skip: int = 0,
    limit: int = 100,
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get all tutorials with optional filtering"""
    query = {}
    
    if category:
        query["category"] = category
    
    if is_free is not None:
        query["is_free"] = is_free
    
    tutorials = await db.tutorials.find(query).skip(skip).limit(limit).to_list(limit)
    return [Tutorial(**tutorial) for tutorial in tutorials]

@router.get("/{tutorial_id}", response_model=Tutorial)
async def get_tutorial(tutorial_id: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Get a specific tutorial by ID"""
    tutorial = await db.tutorials.find_one({"id": tutorial_id})
    if not tutorial:
        raise HTTPException(status_code=404, detail="Tutorial not found")
    return Tutorial(**tutorial)

@router.post("", response_model=Tutorial, status_code=201)
async def create_tutorial(tutorial: TutorialCreate, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Create a new tutorial"""
    new_tutorial = Tutorial(**tutorial.dict())
    await db.tutorials.insert_one(new_tutorial.dict())
    return new_tutorial

@router.put("/{tutorial_id}", response_model=Tutorial)
async def update_tutorial(tutorial_id: str, tutorial: TutorialCreate, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Update an existing tutorial"""
    existing_tutorial = await db.tutorials.find_one({"id": tutorial_id})
    if not existing_tutorial:
        raise HTTPException(status_code=404, detail="Tutorial not found")
    
    updated_data = tutorial.dict()
    await db.tutorials.update_one({"id": tutorial_id}, {"$set": updated_data})
    
    updated_tutorial = await db.tutorials.find_one({"id": tutorial_id})
    return Tutorial(**updated_tutorial)

@router.delete("/{tutorial_id}")
async def delete_tutorial(tutorial_id: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Delete a tutorial"""
    result = await db.tutorials.delete_one({"id": tutorial_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Tutorial not found")
    return {"message": "Tutorial deleted successfully"}
