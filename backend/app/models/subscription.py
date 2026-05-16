from sqlalchemy import (
    Column,
    Integer,
    String,
    ForeignKey,
    DateTime
)

from datetime import (
    datetime,
    timedelta
)

from app.database import Base

class Subscription(Base):

    __tablename__ = "subscriptions"

    id = Column(Integer, primary_key=True)

    tenant_id = Column(
        Integer,
        ForeignKey("tenants.id")
    )

    customer_id = Column(
        Integer,
        ForeignKey("customers.id")
    )

    plan_id = Column(
        Integer,
        ForeignKey("plans.id")
    )

    status = Column(
        String,
        default="ACTIVE"
    )

    renewal_date = Column(
        DateTime,
        default=lambda:
        datetime.utcnow() +
        timedelta(days=30)
    )