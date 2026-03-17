from fastapi import APIRouter
from app.models.dashboard import DashboardConfig
from app.services.dashboard_service import save_dashboard, get_dashboard

router = APIRouter(prefix="/api/dashboards", tags=["dashboards"])


@router.get("")
async def get_dashboard_config():
    config = await get_dashboard()
    return config


@router.post("")
async def save_dashboard_config(config: DashboardConfig):
    result = await save_dashboard(config)
    return {"message": "Dashboard saved successfully", "dashboard": result}
