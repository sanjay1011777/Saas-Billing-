from pydantic import BaseModel

class PlanCreate(BaseModel):

    name: str
    price: float
    api_limit: int
    storage_limit: int