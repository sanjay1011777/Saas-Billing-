from fastapi import FastAPI
from app.database import engine, Base
from fastapi.middleware.cors import CORSMiddleware
from app.models import tenant, user, plan,subscription,usage_log,invoice
from app.routes import (
    auth,
    user as user_route,
    plan,
    subscription,
    usage,
    billing
)
from app.routes import analytics
from app.models import customer
from app.routes import customer

app = FastAPI()

app.include_router(billing.router)
app.include_router(customer.router)
app.include_router(subscription.router)
app.include_router(plan.router)
Base.metadata.create_all(bind=engine)
app.include_router(usage.router)
app.include_router(auth.router)
app.include_router(user_route.router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(analytics.router)

@app.get("/")
def root():
    return {
        "message": "Backend Running"
    }