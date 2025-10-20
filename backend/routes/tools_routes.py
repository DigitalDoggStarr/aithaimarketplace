from fastapi import APIRouter, HTTPException, Depends, Query
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List, Optional
from models import AITool, AIToolCreate

router = APIRouter(prefix="/tools", tags=["AI Tools"])

async def get_db():
    """Dependency to get database"""
    pass

@router.get("", response_model=List[AITool])
async def get_tools(
    category: Optional[str] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 100,
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get all AI tools with optional filtering"""
    query = {}
    
    if category:
        query["category"] = category
    
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}},
            {"tags": {"$regex": search, "$options": "i"}}
        ]
    
    tools = await db.ai_tools.find(query).skip(skip).limit(limit).to_list(limit)
    return [AITool(**tool) for tool in tools]

@router.get("/{tool_id}", response_model=AITool)
async def get_tool(tool_id: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Get a specific AI tool by ID"""
    tool = await db.ai_tools.find_one({"id": tool_id})
    if not tool:
        raise HTTPException(status_code=404, detail="Tool not found")
    return AITool(**tool)

@router.post("", response_model=AITool, status_code=201)
async def create_tool(tool: AIToolCreate, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Create a new AI tool"""
    new_tool = AITool(**tool.dict())
    await db.ai_tools.insert_one(new_tool.dict())
    return new_tool

@router.put("/{tool_id}", response_model=AITool)
async def update_tool(tool_id: str, tool: AIToolCreate, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Update an existing AI tool"""
    existing_tool = await db.ai_tools.find_one({"id": tool_id})
    if not existing_tool:
        raise HTTPException(status_code=404, detail="Tool not found")
    
    updated_data = tool.dict()
    await db.ai_tools.update_one({"id": tool_id}, {"$set": updated_data})
    
    updated_tool = await db.ai_tools.find_one({"id": tool_id})
    return AITool(**updated_tool)

@router.delete("/{tool_id}")
async def delete_tool(tool_id: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Delete an AI tool"""
    result = await db.ai_tools.delete_one({"id": tool_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Tool not found")
    return {"message": "Tool deleted successfully"}

@router.get("/categories/list")
async def get_categories(db: AsyncIOMotorDatabase = Depends(get_db)):
    """Get all unique categories with counts"""
    pipeline = [
        {"$group": {"_id": "$category", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}}
    ]
    categories = await db.ai_tools.aggregate(pipeline).to_list(100)
    return [{"name": cat["_id"], "count": cat["count"]} for cat in categories]
