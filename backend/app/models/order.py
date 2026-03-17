from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime
from enum import Enum


class OrderStatus(str, Enum):
    PENDING = "Pending"
    IN_PROGRESS = "In progress"
    COMPLETED = "Completed"


class CustomerInfo(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone_number: str
    street_address: str
    city: str
    state_province: str
    postal_code: str
    country: str


class OrderInfo(BaseModel):
    product: str
    quantity: int = 1
    unit_price: float
    total_amount: float
    status: OrderStatus = OrderStatus.PENDING
    created_by: str


class OrderCreate(BaseModel):
    customer: CustomerInfo
    order: OrderInfo


class OrderUpdate(BaseModel):
    customer: Optional[CustomerInfo] = None
    order: Optional[OrderInfo] = None


class OrderResponse(BaseModel):
    id: str = Field(alias="_id", default=None)
    order_id: str
    customer_id: str
    first_name: str
    last_name: str
    email: str
    phone_number: str
    street_address: str
    city: str
    state_province: str
    postal_code: str
    country: str
    product: str
    quantity: int
    unit_price: float
    total_amount: float
    status: str
    created_by: str
    order_date: str

    class Config:
        populate_by_name = True
