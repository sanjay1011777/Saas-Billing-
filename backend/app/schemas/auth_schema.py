from pydantic import BaseModel

class SignupSchema(BaseModel):
    company_name: str
    email: str
    password: str

class LoginSchema(BaseModel):
    email: str
    password: str