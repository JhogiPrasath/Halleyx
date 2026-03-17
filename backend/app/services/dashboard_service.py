from app.database import dashboards_collection
from app.models.dashboard import DashboardConfig


async def save_dashboard(config: DashboardConfig) -> dict:
    """Save or update the dashboard configuration."""
    doc = config.model_dump()
    
    # Upsert - we keep a single dashboard config
    existing = await dashboards_collection.find_one({})
    if existing:
        await dashboards_collection.update_one(
            {"_id": existing["_id"]}, {"$set": doc}
        )
        doc["id"] = str(existing["_id"])
    else:
        result = await dashboards_collection.insert_one(doc)
        doc["id"] = str(result.inserted_id)

    return doc


async def get_dashboard() -> dict:
    """Get the saved dashboard configuration."""
    config = await dashboards_collection.find_one({})
    if config:
        config["id"] = str(config["_id"])
        del config["_id"]
        return config
    return {"show_data_for": "All time", "widgets": []}
