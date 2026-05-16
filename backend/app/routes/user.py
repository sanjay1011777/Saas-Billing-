from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db

from app.auth.auth_handler import (
    get_current_user
)

from app.models.tenant import Tenant

router = APIRouter()

@router.get("/me")
def get_me(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    tenant = db.query(Tenant).filter(
        Tenant.id == current_user.tenant_id
    ).first()

    return {
        "user_id": current_user.id,
        "email": current_user.email,
        "tenant_id": current_user.tenant_id,
        "company_name": tenant.company_name,
        "role": current_user.role
    }