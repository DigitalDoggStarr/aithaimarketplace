import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()

# Mock data matching frontend mockData.js
ai_tools_data = [
    {
        "id": "1",
        "name": "ChatGPT",
        "description": "Research, create, and automate tasks with the leader in AI.",
        "category": "AI Chatbots",
        "tags": ["chatbots", "research", "writing"],
        "rating": 4.8,
        "reviews": 5835,
        "verified": True,
        "icon": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=100&fit=crop",
        "link": "https://chat.openai.com"
    },
    {
        "id": "2",
        "name": "Claude AI",
        "description": "Create, analyze, and debug content and code faster.",
        "category": "AI Chatbots",
        "tags": ["chatbots", "code assistant", "research"],
        "rating": 4.7,
        "reviews": 469,
        "verified": True,
        "icon": "https://images.unsplash.com/photo-1655635949384-f737c5133dfe?w=100&h=100&fit=crop",
        "link": "https://claude.ai"
    },
    {
        "id": "3",
        "name": "Midjourney",
        "description": "Unlock true digital artistry with AI-powered image generation.",
        "category": "Image Generation",
        "tags": ["text to image", "image editing", "art"],
        "rating": 4.9,
        "reviews": 3638,
        "verified": True,
        "icon": "https://images.unsplash.com/photo-1686191128892-34fb36c55bd9?w=100&h=100&fit=crop",
        "link": "https://midjourney.com"
    },
    {
        "id": "4",
        "name": "Perplexity AI",
        "description": "Find and summarize trusted web information instantly.",
        "category": "Research",
        "tags": ["research", "search", "summarizer"],
        "rating": 4.6,
        "reviews": 1080,
        "verified": True,
        "icon": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=100&h=100&fit=crop",
        "link": "https://perplexity.ai"
    },
    {
        "id": "5",
        "name": "Runway ML",
        "description": "Create stunning videos with AI-powered video generation.",
        "category": "Video Generation",
        "tags": ["video generators", "editing", "ai video"],
        "rating": 4.5,
        "reviews": 892,
        "verified": True,
        "icon": "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=100&h=100&fit=crop",
        "link": "https://runwayml.com"
    },
    {
        "id": "6",
        "name": "Notion AI",
        "description": "AI-powered workspace for notes, docs, and collaboration.",
        "category": "Productivity",
        "tags": ["productivity", "writing", "organization"],
        "rating": 4.7,
        "reviews": 2341,
        "verified": True,
        "icon": "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=100&h=100&fit=crop",
        "link": "https://notion.so"
    }
]

tutorials_data = [
    {
        "id": "1",
        "title": "Getting Started with ChatGPT for Business",
        "description": "Learn how to leverage ChatGPT to streamline your business operations and increase productivity.",
        "duration": "15:30",
        "views": "12.5K",
        "thumbnail": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop",
        "video_id": "dQw4w9WgXcQ",
        "is_free": True,
        "category": "Beginner"
    },
    {
        "id": "2",
        "title": "AI Image Generation Masterclass",
        "description": "Master the art of creating stunning visuals with Midjourney and other AI image tools.",
        "duration": "28:45",
        "views": "8.3K",
        "thumbnail": "https://images.unsplash.com/photo-1686191128892-34fb36c55bd9?w=400&h=225&fit=crop",
        "video_id": "dQw4w9WgXcQ",
        "is_free": False,
        "category": "Advanced"
    },
    {
        "id": "3",
        "title": "Building Your First AI-Powered Website",
        "description": "Step-by-step guide to creating websites enhanced with AI capabilities.",
        "duration": "35:20",
        "views": "15.2K",
        "thumbnail": "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=225&fit=crop",
        "video_id": "dQw4w9WgXcQ",
        "is_free": True,
        "category": "Intermediate"
    },
    {
        "id": "4",
        "title": "AI for Digital Marketing: Complete Guide",
        "description": "Discover how AI tools can revolutionize your digital marketing strategy.",
        "duration": "42:15",
        "views": "9.8K",
        "thumbnail": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop",
        "video_id": "dQw4w9WgXcQ",
        "is_free": False,
        "category": "Advanced"
    }
]

async def seed_database():
    """Seed the database with initial data"""
    mongo_url = os.environ.get('MONGO_URL')
    db_name = os.environ.get('DB_NAME')
    
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    print("🌱 Seeding database...")
    
    # Clear existing data
    await db.ai_tools.delete_many({})
    await db.tutorials.delete_many({})
    
    # Insert AI tools
    if ai_tools_data:
        await db.ai_tools.insert_many(ai_tools_data)
        print(f"✅ Inserted {len(ai_tools_data)} AI tools")
    
    # Insert tutorials
    if tutorials_data:
        await db.tutorials.insert_many(tutorials_data)
        print(f"✅ Inserted {len(tutorials_data)} tutorials")
    
    print("🎉 Database seeded successfully!")
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
