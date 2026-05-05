from fastapi import APIRouter
from database import collection
from bson import ObjectId

router = APIRouter()

@router.get("/stats")
def stats():
    data = list(collection.find())

    return {
        "total": len(data),
        "positive": len([d for d in data if d["label"] == "POSITIVE"]),
        "negative": len([d for d in data if d["label"] == "NEGATIVE"]),
        "mixte": len([d for d in data if d["label"] == "MIXTE"])

    }

