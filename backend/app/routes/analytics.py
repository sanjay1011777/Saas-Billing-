from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db

from app.models.invoice import Invoice
from app.models.subscription import Subscription
from app.models.usage_log import UsageLog

from app.auth.auth_handler import (
    get_current_user
)

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)

@router.get("/dashboard")
def dashboard_analytics(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    total_revenue = db.query(
        func.sum(Invoice.amount)
    ).filter(
        Invoice.tenant_id == current_user.tenant_id
    ).scalar()

    total_invoices = db.query(
        Invoice
    ).filter(
        Invoice.tenant_id == current_user.tenant_id
    ).count()

    total_usage = db.query(
        func.sum(UsageLog.count)
    ).filter(
        UsageLog.tenant_id == current_user.tenant_id
    ).scalar()

    total_subscriptions = db.query(
        Subscription
    ).filter(
        Subscription.tenant_id == current_user.tenant_id
    ).count()

    return {
        "revenue": total_revenue or 0,
        "invoices": total_invoices,
        "usage": total_usage or 0,
        "subscriptions": total_subscriptions
    }