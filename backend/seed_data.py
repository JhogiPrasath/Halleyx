"""Seed script to populate the database with sample orders."""
import asyncio
import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from app.database import orders_collection, get_next_sequence


SAMPLE_ORDERS = [
    {
        "customer": {
            "first_name": "John",
            "last_name": "Doe",
            "email": "john.doe@example.com",
            "phone_number": "+1-555-0101",
            "street_address": "123 Main Street",
            "city": "New York",
            "state_province": "New York",
            "postal_code": "10001",
            "country": "United States",
        },
        "order": {
            "product": "Fiber Internet 1 Gbps",
            "quantity": 2,
            "unit_price": 79.99,
            "total_amount": 159.98,
            "status": "Completed",
            "created_by": "Ms. Olivia Carter",
        },
    },
    {
        "customer": {
            "first_name": "Jane",
            "last_name": "Smith",
            "email": "jane.smith@example.com",
            "phone_number": "+1-555-0202",
            "street_address": "456 Oak Avenue",
            "city": "Los Angeles",
            "state_province": "California",
            "postal_code": "90001",
            "country": "United States",
        },
        "order": {
            "product": "Cloud Storage 500 GB",
            "quantity": 1,
            "unit_price": 29.99,
            "total_amount": 29.99,
            "status": "Pending",
            "created_by": "Mr. Ethan Brooks",
        },
    },
    {
        "customer": {
            "first_name": "Michael",
            "last_name": "Johnson",
            "email": "michael.j@example.com",
            "phone_number": "+44-7700-900123",
            "street_address": "10 Downing Street",
            "city": "London",
            "state_province": "England",
            "postal_code": "SW1A 2AA",
            "country": "United Kingdom",
        },
        "order": {
            "product": "VPN Premium Annual",
            "quantity": 3,
            "unit_price": 49.99,
            "total_amount": 149.97,
            "status": "In progress",
            "created_by": "Ms. Olivia Carter",
        },
    },
    {
        "customer": {
            "first_name": "Emily",
            "last_name": "Davis",
            "email": "emily.davis@example.com",
            "phone_number": "+1-555-0303",
            "street_address": "789 Pine Road",
            "city": "Chicago",
            "state_province": "Illinois",
            "postal_code": "60601",
            "country": "United States",
        },
        "order": {
            "product": "Fiber Internet 1 Gbps",
            "quantity": 1,
            "unit_price": 79.99,
            "total_amount": 79.99,
            "status": "Completed",
            "created_by": "Mr. Ethan Brooks",
        },
    },
    {
        "customer": {
            "first_name": "Robert",
            "last_name": "Wilson",
            "email": "robert.w@example.com",
            "phone_number": "+61-4-1234-5678",
            "street_address": "42 Wallaby Way",
            "city": "Sydney",
            "state_province": "New South Wales",
            "postal_code": "2000",
            "country": "Australia",
        },
        "order": {
            "product": "Managed Hosting Pro",
            "quantity": 1,
            "unit_price": 199.99,
            "total_amount": 199.99,
            "status": "Pending",
            "created_by": "Ms. Olivia Carter",
        },
    },
    {
        "customer": {
            "first_name": "Sarah",
            "last_name": "Brown",
            "email": "sarah.b@example.com",
            "phone_number": "+1-555-0404",
            "street_address": "321 Elm Street",
            "city": "Houston",
            "state_province": "Texas",
            "postal_code": "77001",
            "country": "United States",
        },
        "order": {
            "product": "Cloud Storage 500 GB",
            "quantity": 5,
            "unit_price": 29.99,
            "total_amount": 149.95,
            "status": "Completed",
            "created_by": "Mr. Ethan Brooks",
        },
    },
    {
        "customer": {
            "first_name": "David",
            "last_name": "Martinez",
            "email": "david.m@example.com",
            "phone_number": "+91-98765-43210",
            "street_address": "12 MG Road",
            "city": "Mumbai",
            "state_province": "Maharashtra",
            "postal_code": "400001",
            "country": "India",
        },
        "order": {
            "product": "VPN Premium Annual",
            "quantity": 2,
            "unit_price": 49.99,
            "total_amount": 99.98,
            "status": "In progress",
            "created_by": "Ms. Olivia Carter",
        },
    },
    {
        "customer": {
            "first_name": "Lisa",
            "last_name": "Anderson",
            "email": "lisa.a@example.com",
            "phone_number": "+1-555-0505",
            "street_address": "555 Cedar Lane",
            "city": "San Francisco",
            "state_province": "California",
            "postal_code": "94102",
            "country": "United States",
        },
        "order": {
            "product": "Managed Hosting Pro",
            "quantity": 1,
            "unit_price": 199.99,
            "total_amount": 199.99,
            "status": "Completed",
            "created_by": "Mr. Ethan Brooks",
        },
    },
    {
        "customer": {
            "first_name": "James",
            "last_name": "Taylor",
            "email": "james.t@example.com",
            "phone_number": "+49-1512-3456789",
            "street_address": "7 Friedrichstraße",
            "city": "Berlin",
            "state_province": "Berlin",
            "postal_code": "10117",
            "country": "Germany",
        },
        "order": {
            "product": "Fiber Internet 1 Gbps",
            "quantity": 1,
            "unit_price": 79.99,
            "total_amount": 79.99,
            "status": "Pending",
            "created_by": "Ms. Olivia Carter",
        },
    },
    {
        "customer": {
            "first_name": "Jennifer",
            "last_name": "Thomas",
            "email": "jennifer.t@example.com",
            "phone_number": "+1-555-0606",
            "street_address": "888 Birch Drive",
            "city": "Miami",
            "state_province": "Florida",
            "postal_code": "33101",
            "country": "United States",
        },
        "order": {
            "product": "Cloud Storage 500 GB",
            "quantity": 2,
            "unit_price": 29.99,
            "total_amount": 59.98,
            "status": "In progress",
            "created_by": "Mr. Ethan Brooks",
        },
    },
]


async def seed():
    from datetime import datetime, timedelta
    import random

    # Check existing count
    existing = await orders_collection.count_documents({})
    if existing > 0:
        print(f"Database already has {existing} orders. Skipping seed.")
        return

    print("Seeding database with sample orders...")
    months = ["Jan", "Feb", "Mar"]
    for i, sample in enumerate(SAMPLE_ORDERS):
        order_seq = await get_next_sequence("order_id")
        customer_seq = await get_next_sequence("customer_id")

        # Generate a realistic date spread across last 3 months
        month = months[i % 3]
        day = random.randint(1, 28)
        hour = random.randint(8, 17)
        minute = random.randint(0, 59)
        am_pm = "AM" if hour < 12 else "PM"
        display_hour = hour if hour <= 12 else hour - 12
        if display_hour == 0:
            display_hour = 12

        order_doc = {
            "order_id": f"ORD-{order_seq:04d}",
            "customer_id": f"CUST-{customer_seq:04d}",
            "first_name": sample["customer"]["first_name"],
            "last_name": sample["customer"]["last_name"],
            "email": sample["customer"]["email"],
            "phone_number": sample["customer"]["phone_number"],
            "street_address": sample["customer"]["street_address"],
            "city": sample["customer"]["city"],
            "state_province": sample["customer"]["state_province"],
            "postal_code": sample["customer"]["postal_code"],
            "country": sample["customer"]["country"],
            "product": sample["order"]["product"],
            "quantity": sample["order"]["quantity"],
            "unit_price": sample["order"]["unit_price"],
            "total_amount": sample["order"]["total_amount"],
            "status": sample["order"]["status"],
            "created_by": sample["order"]["created_by"],
            "order_date": f"{month} {day:02d}, 2026 {display_hour:02d}:{minute:02d} {am_pm}",
        }

        result = await orders_collection.insert_one(order_doc)
        print(f"  Created {order_doc['order_id']} - {sample['customer']['first_name']} {sample['customer']['last_name']} - {sample['order']['product']}")

    final_count = await orders_collection.count_documents({})
    print(f"\nDone! Total orders in database: {final_count}")


if __name__ == "__main__":
    asyncio.run(seed())
