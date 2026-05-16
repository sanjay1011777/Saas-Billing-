from pydantic import BaseModel

class UsageCreate(BaseModel):

    metric: str
    count: int