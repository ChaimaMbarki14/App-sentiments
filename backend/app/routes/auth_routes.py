from fastapi import APIRouter
from database import db
from auth import create_token

router = APIRouter()
users = db.users

@router.post("/register")
def register(user: dict):
    # Vérifier si username existe déjà
    existing = users.find_one({"username": user["username"]})
    if existing:
        return {"error": "Username déjà utilisé"}
    users.insert_one(user)
    return {"msg": "User created"}

@router.post("/login")
def login(user: dict):
    db_user = users.find_one({"username": user["username"]})
    if db_user and db_user["password"] == user["password"]:
        token = create_token(user["username"])
        return {"token": token}
    return {"error": "Invalid credentials"}
