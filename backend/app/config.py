import os

class Settings:
    APP_NAME = "Sentiment Analysis API"
  
    MODEL_NAME = os.getenv("MODEL_NAME","distilbert/distilbert-base-uncased-finetuned-sst-2-english")
    HOST = os.getenv("HOST", "0.0.0.0")
    PORT = int(os.getenv("PORT", 8000))

settings = Settings()
