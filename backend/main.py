from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import joblib
import os


# -----------------------------
# FastAPI App
# -----------------------------
app = FastAPI(
    title="FraudShield API",
    description="AI-powered financial fraud detection backend",
    version="1.0.0"
)


# -----------------------------
# CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5176",
        "http://127.0.0.1:5176"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# -----------------------------
# Load trained model
# -----------------------------
MODEL_PATH = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "fraud_model.pkl"
)

model_data = joblib.load(MODEL_PATH)

model = model_data["model"]
scaler = model_data["scaler"]


# -----------------------------
# Request model
# -----------------------------
class Transaction(BaseModel):
    Time: float
    V1: float
    V2: float
    V3: float
    V4: float
    V5: float
    V6: float
    V7: float
    V8: float
    V9: float
    V10: float
    V11: float
    V12: float
    V13: float
    V14: float
    V15: float
    V16: float
    V17: float
    V18: float
    V19: float
    V20: float
    V21: float
    V22: float
    V23: float
    V24: float
    V25: float
    V26: float
    V27: float
    V28: float
    Amount: float


# -----------------------------
# Root
# -----------------------------
@app.get("/")
def root():
    return {
        "message": "FraudShield API is running"
    }


# -----------------------------
# Health check
# -----------------------------
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "FraudShield Backend"
    }


# -----------------------------
# Fraud prediction
# -----------------------------
@app.post("/api/predict")
def predict_transaction(transaction: Transaction):

    data = pd.DataFrame([transaction.model_dump()])

    scaled_data = scaler.transform(data)

    prediction = model.predict(scaled_data)[0]

    probability = model.predict_proba(scaled_data)[0][1]

    probability_percent = round(probability * 100, 2)

    if probability >= 0.70:
        risk = "High"
        decision = "Blocked"

    elif probability >= 0.30:
        risk = "Medium"
        decision = "Review"

    else:
        risk = "Low"
        decision = "Approved"

    return {
        "fraud": bool(prediction),
        "fraud_probability": probability_percent,
        "risk": risk,
        "decision": decision
    }
@app.post("/api/demo-predict")
def demo_predict():
    sample = pd.DataFrame([{
        "Time": 406.0,
        "V1": -2.3122265423263,
        "V2": 1.95199201064158,
        "V3": -1.60985073229769,
        "V4": 3.99790558754608,
        "V5": -0.522187864667764,
        "V6": -1.42654531954956,
        "V7": -2.53738730624579,
        "V8": 1.39165724829804,
        "V9": -2.77008927719433,
        "V10": -2.77227214465915,
        "V11": 3.20203320709681,
        "V12": -2.8999073884946,
        "V13": -0.595221881324605,
        "V14": -4.28925378244217,
        "V15": 0.389724120274487,
        "V16": -1.14074717980625,
        "V17": -2.83005567432635,
        "V18": -0.0168224681808257,
        "V19": 0.416955705037907,
        "V20": 0.126910559061474,
        "V21": 0.517232370861764,
        "V22": -0.035049368605297,
        "V23": -0.465211076182456,
        "V24": 0.320198198514526,
        "V25": 0.0445191674731724,
        "V26": 0.177839798284,
        "V27": 0.26114500256768,
        "V28": -0.143275874698919,
        "Amount": 0.0
    }])

    scaled_data = scaler.transform(sample)

    prediction = model.predict(scaled_data)[0]
    probability = model.predict_proba(scaled_data)[0][1]

    probability_percent = round(probability * 100, 2)

    if probability >= 0.70:
        risk = "High"
        decision = "Blocked"
    elif probability >= 0.30:
        risk = "Medium"
        decision = "Review"
    else:
        risk = "Low"
        decision = "Approved"

    return {
        "fraud": bool(prediction),
        "fraud_probability": probability_percent,
        "risk": risk,
        "decision": decision
    }