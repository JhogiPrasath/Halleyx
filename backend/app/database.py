import os
from urllib.parse import quote_plus
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

# Build MongoDB URI with properly escaped credentials
MONGODB_USERNAME = os.getenv("MONGODB_USERNAME", "")
MONGODB_PASSWORD = os.getenv("MONGODB_PASSWORD", "")
MONGODB_HOST = os.getenv("MONGODB_HOST", "localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "halleyx_dashboard")

if MONGODB_USERNAME and MONGODB_PASSWORD:
    # MongoDB Atlas (SRV) - URL-encode username and password
    escaped_user = quote_plus(MONGODB_USERNAME)
    escaped_pass = quote_plus(MONGODB_PASSWORD)
    MONGODB_URL = f"mongodb+srv://{escaped_user}:{escaped_pass}@{MONGODB_HOST}/?retryWrites=true&w=majority"
else:
    # Local MongoDB
    MONGODB_URL = f"mongodb://{MONGODB_HOST}"

client = AsyncIOMotorClient(MONGODB_URL)
database = client[DATABASE_NAME]

orders_collection = database.get_collection("orders")
dashboards_collection = database.get_collection("dashboards")
counters_collection = database.get_collection("counters")


async def get_next_sequence(name: str) -> int:
    """Auto-increment counter for order IDs and customer IDs."""
    counter = await counters_collection.find_one_and_update(
        {"_id": name},
        {"$inc": {"seq": 1}},
        upsert=True,
        return_document=True,
    )
    return counter["seq"]
