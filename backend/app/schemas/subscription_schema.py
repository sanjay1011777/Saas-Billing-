from pydantic import BaseModel

class SubscribeSchema(BaseModel):

    customer_id: int
    plan_id: int