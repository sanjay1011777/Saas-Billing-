from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.database import Base

class Plan(Base):

    __tablename__ = "plans"

    id = Column(Integer, primary_key=True, index=True)

    tenant_id = Column(
        Integer,
        ForeignKey("tenants.id")
    )

    name = Column(String, nullable=False)

    price = Column(Float, nullable=False)

    api_limit = Column(Integer)

    storage_limit = Column(Integer)