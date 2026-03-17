from pydantic import BaseModel
from typing import Optional, List, Any


class DataSettings(BaseModel):
    # For Charts
    x_axis: Optional[str] = None
    y_axis: Optional[str] = None
    show_data_label: Optional[bool] = False
    # For Pie chart
    chart_data: Optional[str] = None
    show_legend: Optional[bool] = True
    # For KPI
    metric: Optional[str] = None
    aggregation: Optional[str] = None  # Min, Sum, Average, Count
    data_format: Optional[str] = "Number"  # Number, Currency
    decimal_precision: Optional[int] = 0
    # For Table
    columns: Optional[List[str]] = None
    sort_by: Optional[str] = None
    sort_order: Optional[str] = "Ascending"
    pagination: Optional[int] = 5
    apply_filter: Optional[bool] = False
    filter_attribute: Optional[str] = None
    filter_operator: Optional[str] = None
    filter_value: Optional[str] = None


class StyleSettings(BaseModel):
    font_size: Optional[int] = 14
    header_background: Optional[str] = "#D8D8D8"


class WidgetConfig(BaseModel):
    widget_id: str
    widget_title: str = "Untitled"
    widget_type: str  # bar_chart, line_chart, pie_chart, area_chart, scatter_plot, table, kpi
    description: Optional[str] = ""
    width: int = 4
    height: int = 4
    x: int = 0
    y: int = 0
    data_settings: DataSettings = DataSettings()
    style_settings: StyleSettings = StyleSettings()


class DashboardConfig(BaseModel):
    show_data_for: str = "All time"
    widgets: List[WidgetConfig] = []


class DashboardResponse(BaseModel):
    id: Optional[str] = None
    show_data_for: str
    widgets: List[WidgetConfig]
