from fastapi import (
    APIRouter,
    Depends
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.usage_log import UsageLog

from app.schemas.usage_schema import (
    UsageCreate
)

from app.auth.auth_handler import (
    get_current_user
)

router = APIRouter(
    prefix="/usage",
    tags=["Usage"]
)

@router.post("/")
def create_usage(
    data: UsageCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    usage = UsageLog(
        tenant_id=current_user.tenant_id,
        user_id=current_user.id,
        metric=data.metric,
        count=data.count
    )

    db.add(usage)
    db.commit()
    db.refresh(usage)

    return {
        "message": "Usage logged",
        "usage": usage
    }

@router.get("/")
def get_usage(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    usage_logs = db.query(
        UsageLog
    ).filter(
        UsageLog.tenant_id == current_user.tenant_id
    ).all()

    return usage_logs