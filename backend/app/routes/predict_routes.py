from fastapi import APIRouter
from transformers import pipeline
from database import collection

router = APIRouter()

# Modèle multiclasse : POSITIVE, NEGATIVE, NEUTRAL
classifier = pipeline(
    "text-classification",
    model="cardiffnlp/twitter-roberta-base-sentiment-latest"
)

@router.post("/predict")
def predict(text: dict):
    result = classifier(text["text"])[0]
    
    # Ce modèle retourne : positive, negative, neutral
    raw_label = result["label"].upper()
    score = round(float(result["score"]) * 100)
    
    # Mapper neutral → MIXTE
    if raw_label == "NEUTRAL":
        label = "MIXTE"
    elif raw_label == "POSITIVE":
        label = "POSITIVE"
    else:
        label = "NEGATIVE"

    collection.insert_one({
        "text": text["text"],
        "label": label,
        "score": float(result["score"])
    })

    return {"label": label, "score": round(float(result["score"]), 4)}
