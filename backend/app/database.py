

import os
from pymongo import MongoClient

MONGO_URI = os.getenv("MONGO_URI", "mongodb://mongodb:27017/sentimentDB")

client = MongoClient(MONGO_URI)
db = client["sentimentDB"]
collection = db["sentiments"]
users = db["users"]
