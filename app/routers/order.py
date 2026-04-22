from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class OrderCreate(BaseModel):
    user_id: str
    amount: int  # in cents (Stripe format)
    currency: str = "usd"

class Order(BaseModel):
    id: str
    user_id: str
    amount: int
    currency: str
    status: str
    payment_intent_id: Optional[str]
    created_at: datetime