from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.subscription import (
    Subscription
)

from app.models.plan import Plan

from app.models.customer import (
    Customer
)

from app.schemas.subscription_schema import (
    SubscribeSchema
)

from app.auth.auth_handler import (
    get_current_user
)

router = APIRouter(
    prefix="/subscriptions",
    tags=["Subscriptions"]
)

@router.post("/")
def subscribe_customer(
    data: SubscribeSchema,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    customer = db.query(Customer).filter(
        Customer.id == data.customer_id,
        Customer.tenant_id ==
        current_user.tenant_id
    ).first()

    if not customer:
        raise HTTPException(
            status_code=404,
            detail="Customer not found"
        )

    plan = db.query(Plan).filter(
        Plan.id == data.plan_id,
        Plan.tenant_id ==
        current_user.tenant_id
    ).first()

    if not plan:
        raise HTTPException(
            status_code=404,
            detail="Plan not found"
        )

    subscription = Subscription(
        tenant_id=current_user.tenant_id,
        customer_id=customer.id,
        plan_id=plan.id,
        status="ACTIVE"
    )

    db.add(subscription)
    db.commit()
    db.refresh(subscription)

    return {
        "message":
        "Customer subscribed successfully",
        "subscription": subscription
    }

@router.get("/")
def get_subscriptions(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    subscriptions = db.query(
        Subscription
    ).filter(
        Subscription.tenant_id ==
        current_user.tenant_id
    ).all()

    return subscriptions