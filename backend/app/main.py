from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import orders, dashboards

app = FastAPI(
    title="Halleyx Dashboard API",
    description="Backend API for Customer Orders Dashboard Builder",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(orders.router)
app.include_router(dashboards.router)


@app.get("/")
async def root():
    return {"message": "Halleyx Dashboard API is running", "version": "1.0.0"}


@app.get("/health")
async def health():
    """Health check endpoint"""
    return {"status": "healthy"}


@app.get("/db-status")
async def db_status():
    """Database connection status"""
    try:
        from app.database import client, database, orders_collection
        # Ping MongoDB
        await database.client.admin.command('ping')
        orders_count = await orders_collection.count_documents({})
        return {
            "status": "connected",
            "database": "halleyx_dashboard",
            "orders": orders_count,
            "mongodb_version": "8.2.5"
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}
