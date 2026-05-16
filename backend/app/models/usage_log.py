from sqlalchemy import (
    Column,
    Integer,
    String,
    ForeignKey,
    DateTime
)

from datetime import datetime

from app.database import Base

class UsageLog(Base):

    __tablename__ = "usage_logs"

    id = Column(Integer, primary_key=True, index=True)

    tenant_id = Column(
        Integer,
        ForeignKey("tenants.id")
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    metric = Column(String)

    count = Column(Integer)

    timestamp = Column(
        DateTime,
        default=datetime.utcnow
    )