from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    ForeignKey,
    DateTime
)

from datetime import datetime

from app.database import Base

class Invoice(Base):

    __tablename__ = "invoices"

    id = Column(Integer, primary_key=True, index=True)

    tenant_id = Column(
        Integer,
        ForeignKey("tenants.id")
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    subscription_id = Column(
        Integer,
        ForeignKey("subscriptions.id")
    )

    amount = Column(Float)

    usage_charge = Column(Float)

    status = Column(
        String,
        default="UNPAID"
    )

    generated_at = Column(
        DateTime,
        default=datetime.utcnow
    )