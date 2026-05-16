from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db

from app.models.plan import Plan

from app.schemas.plan_schema import (
    PlanCreate
)

from app.auth.auth_handler import (
    get_current_user
)

router = APIRouter(
    prefix="/plans",
    tags=["Plans"]
)

@router.post("/")
def create_plan(
    data: PlanCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    plan = Plan(
        tenant_id=current_user.tenant_id,
        name=data.name,
        price=data.price,
        api_limit=data.api_limit,
        storage_limit=data.storage_limit
    )

    db.add(plan)
    db.commit()
    db.refresh(plan)

    return {
        "message": "Plan created",
        "plan": plan
    }

@router.get("/")
def get_plans(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    plans = db.query(Plan).filter(
        Plan.tenant_id == current_user.tenant_id
    ).all()

    return plans