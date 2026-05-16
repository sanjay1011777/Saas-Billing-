from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db

from app.models.subscription import Subscription
from app.models.plan import Plan
from app.models.usage_log import UsageLog
from app.models.invoice import Invoice

from app.auth.auth_handler import (
    get_current_user
)

router = APIRouter(
    prefix="/billing",
    tags=["Billing"]
)

EXTRA_API_RATE = 0.05

@router.post("/generate-invoice")
def generate_invoice(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    subscription = db.query(
        Subscription
    ).filter(
        Subscription.user_id == current_user.id,
        Subscription.status == "ACTIVE"
    ).first()

    if not subscription:
        raise HTTPException(
            status_code=404,
            detail="No active subscription"
        )

    plan = db.query(Plan).filter(
        Plan.id == subscription.plan_id
    ).first()

    total_api_usage = db.query(
        func.sum(UsageLog.count)
    ).filter(
        UsageLog.user_id == current_user.id,
        UsageLog.metric == "api_calls"
    ).scalar()

    if not total_api_usage:
        total_api_usage = 0

    extra_usage = max(
        0,
        total_api_usage - plan.api_limit
    )

    usage_charge = (
        extra_usage * EXTRA_API_RATE
    )

    total_amount = (
        plan.price + usage_charge
    )

    invoice = Invoice(
        tenant_id=current_user.tenant_id,
        user_id=current_user.id,
        subscription_id=subscription.id,
        amount=total_amount,
        usage_charge=usage_charge,
        status="UNPAID"
    )

    db.add(invoice)
    db.commit()
    db.refresh(invoice)

    return {
        "message": "Invoice generated",
        "plan_price": plan.price,
        "total_usage": total_api_usage,
        "extra_usage": extra_usage,
        "usage_charge": usage_charge,
        "total_amount": total_amount,
        "invoice": invoice
    }

@router.get("/invoices")
def get_invoices(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    invoices = db.query(
        Invoice
    ).filter(
        Invoice.tenant_id == current_user.tenant_id
    ).all()

    return invoices