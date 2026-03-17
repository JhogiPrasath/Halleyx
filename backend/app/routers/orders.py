from fastapi import APIRouter, HTTPException, Query
from app.models.order import OrderCreate, OrderUpdate
from app.services.order_service import (
    create_order,
    get_all_orders,
    get_order_by_id,
    update_order,
    delete_order,
    get_order_stats,
    get_widget_data,
)

router = APIRouter(prefix="/api/orders", tags=["orders"])


@router.get("")
async def list_orders(search: str = Query(None)):
    orders = await get_all_orders(search)
    return {"orders": orders, "total": len(orders)}


@router.get("/stats")
async def order_stats(show_data_for: str = Query("All time")):
    stats = await get_order_stats(show_data_for)
    return stats


@router.get("/widget-data")
async def widget_data(
    widget_type: str = Query(...),
    x_axis: str = Query(None),
    y_axis: str = Query(None),
    chart_data: str = Query(None),
    metric: str = Query(None),
    aggregation: str = Query(None),
    columns: str = Query(None),
    sort_by: str = Query(None),
    sort_order: str = Query("Ascending"),
    pagination: int = Query(5),
    apply_filter: bool = Query(False),
    filter_attribute: str = Query(None),
    filter_operator: str = Query(None),
    filter_value: str = Query(None),
):
    data_settings = {
        "x_axis": x_axis,
        "y_axis": y_axis,
        "chart_data": chart_data,
        "metric": metric,
        "aggregation": aggregation,
        "columns": columns.split(",") if columns else [],
        "sort_by": sort_by,
        "sort_order": sort_order,
        "pagination": pagination,
        "apply_filter": apply_filter,
        "filter_attribute": filter_attribute,
        "filter_operator": filter_operator,
        "filter_value": filter_value,
    }
    result = await get_widget_data(widget_type, data_settings)
    return result


@router.get("/{order_id}")
async def get_order(order_id: str):
    order = await get_order_by_id(order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order


@router.post("")
async def create_new_order(data: OrderCreate):
    order = await create_order(data)
    return {"message": "Order created successfully", "order": order}


@router.put("/{order_id}")
async def update_existing_order(order_id: str, data: OrderUpdate):
    order = await update_order(order_id, data)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return {"message": "Order updated successfully", "order": order}


@router.delete("/{order_id}")
async def delete_existing_order(order_id: str):
    success = await delete_order(order_id)
    if not success:
        raise HTTPException(status_code=404, detail="Order not found")
    return {"message": f"Order deleted successfully"}
