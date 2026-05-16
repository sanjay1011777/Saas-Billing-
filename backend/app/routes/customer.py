from fastapi import (
    APIRouter,
    Depends
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.customer import Customer

from app.schemas.customer_schema import (
    CustomerCreate
)

from app.auth.auth_handler import (
    get_current_user
)

router = APIRouter(
    prefix="/customers",
    tags=["Customers"]
)

@router.post("/")
def create_customer(
    data: CustomerCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    customer = Customer(
        tenant_id=current_user.tenant_id,
        name=data.name,
        email=data.email
    )

    db.add(customer)
    db.commit()
    db.refresh(customer)

    return customer

@router.get("/")
def get_customers(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    customers = db.query(Customer).filter(
        Customer.tenant_id == current_user.tenant_id
    ).all()

    return customers