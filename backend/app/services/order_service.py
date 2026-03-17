from datetime import datetime
from app.database import orders_collection, get_next_sequence
from app.models.order import OrderCreate, OrderUpdate


async def create_order(data: OrderCreate) -> dict:
    order_seq = await get_next_sequence("order_id")
    customer_seq = await get_next_sequence("customer_id")

    order_doc = {
        "order_id": f"ORD-{order_seq:04d}",
        "customer_id": f"CUST-{customer_seq:04d}",
        "first_name": data.customer.first_name,
        "last_name": data.customer.last_name,
        "email": data.customer.email,
        "phone_number": data.customer.phone_number,
        "street_address": data.customer.street_address,
        "city": data.customer.city,
        "state_province": data.customer.state_province,
        "postal_code": data.customer.postal_code,
        "country": data.customer.country,
        "product": data.order.product,
        "quantity": data.order.quantity,
        "unit_price": data.order.unit_price,
        "total_amount": data.order.total_amount,
        "status": data.order.status.value,
        "created_by": data.order.created_by,
        "order_date": datetime.now().strftime("%b %d, %Y %I:%M %p"),
    }

    result = await orders_collection.insert_one(order_doc)
    order_doc["_id"] = str(result.inserted_id)
    return order_doc


async def get_all_orders(search: str = None) -> list:
    query = {}
    if search:
        query = {
            "$or": [
                {"order_id": {"$regex": search, "$options": "i"}},
                {"first_name": {"$regex": search, "$options": "i"}},
                {"last_name": {"$regex": search, "$options": "i"}},
                {"product": {"$regex": search, "$options": "i"}},
                {"email": {"$regex": search, "$options": "i"}},
                {"customer_id": {"$regex": search, "$options": "i"}},
            ]
        }

    orders = []
    async for order in orders_collection.find(query).sort("_id", -1):
        order["_id"] = str(order["_id"])
        orders.append(order)
    return orders


async def get_order_by_id(order_id: str) -> dict:
    from bson import ObjectId

    order = await orders_collection.find_one({"_id": ObjectId(order_id)})
    if order:
        order["_id"] = str(order["_id"])
    return order


async def update_order(order_id: str, data: OrderUpdate) -> dict:
    from bson import ObjectId

    update_data = {}
    if data.customer:
        update_data.update(data.customer.model_dump())
    if data.order:
        order_dict = data.order.model_dump()
        if "status" in order_dict and order_dict["status"]:
            order_dict["status"] = order_dict["status"].value if hasattr(order_dict["status"], "value") else order_dict["status"]
        update_data.update(order_dict)

    if update_data:
        await orders_collection.update_one(
            {"_id": ObjectId(order_id)}, {"$set": update_data}
        )

    return await get_order_by_id(order_id)


async def delete_order(order_id: str) -> bool:
    from bson import ObjectId

    result = await orders_collection.delete_one({"_id": ObjectId(order_id)})
    return result.deleted_count > 0


async def get_order_stats(show_data_for: str = "All time") -> dict:
    """Get aggregated statistics from orders for KPIs and charts."""
    pipeline = []

    # Time filter
    if show_data_for == "Last 30 days":
        from datetime import timedelta
        cutoff = datetime.now() - timedelta(days=30)
        # Since we store date as string, we filter differently
        # For production, store as datetime

    # Basic stats
    stats_pipeline = [
        {
            "$group": {
                "_id": None,
                "total_orders": {"$sum": 1},
                "total_revenue": {"$sum": "$total_amount"},
                "total_quantity": {"$sum": "$quantity"},
                "unique_customers": {"$addToSet": "$customer_id"},
            }
        }
    ]

    stats = await orders_collection.aggregate(stats_pipeline).to_list(1)

    if stats:
        s = stats[0]
        result = {
            "total_orders": s.get("total_orders", 0),
            "total_revenue": s.get("total_revenue", 0),
            "total_sold_quantity": s.get("total_quantity", 0),
            "total_customers": len(s.get("unique_customers", [])),
        }
    else:
        result = {
            "total_orders": 0,
            "total_revenue": 0,
            "total_sold_quantity": 0,
            "total_customers": 0,
        }

    # Status distribution for pie chart
    status_pipeline = [
        {"$group": {"_id": "$status", "count": {"$sum": 1}}}
    ]
    status_data = await orders_collection.aggregate(status_pipeline).to_list(10)
    result["status_distribution"] = [
        {"name": s["_id"], "value": s["count"]} for s in status_data
    ]

    # Product distribution
    product_pipeline = [
        {"$group": {"_id": "$product", "count": {"$sum": 1}, "revenue": {"$sum": "$total_amount"}}}
    ]
    product_data = await orders_collection.aggregate(product_pipeline).to_list(50)
    result["product_distribution"] = [
        {"name": p["_id"], "count": p["count"], "revenue": p["revenue"]}
        for p in product_data
    ]

    # Monthly revenue
    monthly_pipeline = [
        {
            "$group": {
                "_id": {"$substr": ["$order_date", 0, 3]},
                "revenue": {"$sum": "$total_amount"},
                "orders": {"$sum": 1},
            }
        },
        {"$sort": {"_id": 1}},
    ]
    monthly_data = await orders_collection.aggregate(monthly_pipeline).to_list(12)
    result["monthly_revenue"] = [
        {"name": m["_id"], "revenue": m["revenue"], "orders": m["orders"]}
        for m in monthly_data
    ]

    return result


async def get_widget_data(widget_type: str, data_settings: dict) -> dict:
    """Get data for a specific widget based on its configuration."""
    if widget_type == "kpi":
        metric = data_settings.get("metric") or "order_id"
        aggregation = data_settings.get("aggregation") or "Count"
        
        if aggregation == "Count":
            count = await orders_collection.count_documents({})
            return {"value": count}
        else:
            agg_map = {"Sum": "$sum", "Average": "$avg", "Min": "$min"}
            mongo_agg = agg_map.get(aggregation, "$sum")
            pipeline = [
                {"$group": {"_id": None, "value": {mongo_agg: f"${metric}"}}}
            ]
            result = await orders_collection.aggregate(pipeline).to_list(1)
            return {"value": result[0]["value"] if result else 0}

    elif widget_type in ["bar_chart", "line_chart", "area_chart"]:
        x_axis = data_settings.get("x_axis") or "status"
        y_axis = data_settings.get("y_axis") or "total_amount"
        
        pipeline = [
            {"$group": {"_id": f"${x_axis}", "value": {"$sum": f"${y_axis}"}}},
            {"$sort": {"_id": 1}},
        ]
        data = await orders_collection.aggregate(pipeline).to_list(50)
        return {"data": [{"name": str(d["_id"]) if d["_id"] else "Unknown", "value": d["value"]} for d in data]}

    elif widget_type == "scatter_plot":
        x_axis = data_settings.get("x_axis") or "quantity"
        y_axis = data_settings.get("y_axis") or "total_amount"
        
        orders = []
        async for order in orders_collection.find({}, {x_axis: 1, y_axis: 1}):
            orders.append({"x": order.get(x_axis, 0), "y": order.get(y_axis, 0)})
        return {"data": orders}

    elif widget_type == "pie_chart":
        chart_data = data_settings.get("chart_data") or "product"
        pipeline = [
            {"$group": {"_id": f"${chart_data}", "value": {"$sum": 1}}},
            {"$sort": {"value": -1}},
        ]
        data = await orders_collection.aggregate(pipeline).to_list(50)
        return {"data": [{"name": str(d["_id"]) if d["_id"] else "Unknown", "value": d["value"]} for d in data]}

    elif widget_type == "table":
        columns = data_settings.get("columns") or []
        # Handle columns as string (comma-separated from query params)
        if isinstance(columns, str):
            columns = [c.strip() for c in columns.split(",") if c.strip()]
        sort_by = data_settings.get("sort_by")
        sort_order = data_settings.get("sort_order") or "Ascending"
        pagination = data_settings.get("pagination") or 5
        apply_filter = data_settings.get("apply_filter", False)
        
        query = {}
        if apply_filter:
            attr = data_settings.get("filter_attribute")
            op = data_settings.get("filter_operator")
            val = data_settings.get("filter_value")
            if attr and op and val:
                try:
                    op_map = {
                        "=": val,
                        ">": {"$gt": float(val)},
                        ">=": {"$gte": float(val)},
                        "<": {"$lt": float(val)},
                        "<=": {"$lte": float(val)},
                        "Contains": {"$regex": val, "$options": "i"},
                    }
                    query[attr] = op_map.get(op, val)
                except (ValueError, TypeError):
                    pass

        projection = {col: 1 for col in columns} if columns else None
        sort_dir = 1 if sort_order == "Ascending" else -1
        
        cursor = orders_collection.find(query, projection)
        if sort_by:
            cursor = cursor.sort(sort_by, sort_dir)
        
        orders = []
        async for order in cursor:
            order["_id"] = str(order["_id"])
            orders.append(order)
        
        return {"data": orders, "total": len(orders)}

    return {"data": []}

