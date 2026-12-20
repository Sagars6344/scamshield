"""
ScamShield ML service.

Run:  uvicorn app:app --port 8000
"""
import json
from pathlib import Path

import joblib
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from text_utils import clean_text

BASE = Path(__file__).parent
MODEL_PATH = BASE / "model" / "model.joblib"
METRICS_PATH = BASE / "reports" / "metrics.json"

app = FastAPI(title="ScamShield ML Service", version="1.0.0")

_model = None


def get_model():
    global _model
    if _model is None:
        if not MODEL_PATH.exists():
            raise HTTPException(status_code=503, detail="Model not trained yet. Run: python train.py")
        _model = joblib.load(MODEL_PATH)
    return _model


class PredictIn(BaseModel):
    text: str = Field(..., min_length=10, max_length=20000)


@app.get("/health")
def health():
    return {"status": "ok", "model_loaded": MODEL_PATH.exists()}


@app.post("/predict")
def predict(body: PredictIn):
    model = get_model()
    cleaned = clean_text(body.text)
    if len(cleaned) < 10:
        raise HTTPException(status_code=422, detail="Text has no readable content.")
    probability = float(model.predict_proba([cleaned])[0][1])
    return {"probability": round(probability, 4), "label": "scam" if probability >= 0.5 else "legit"}


@app.get("/model-info")
def model_info():
    if not METRICS_PATH.exists():
        raise HTTPException(status_code=404, detail="No metrics found. Run: python train.py")
    return json.loads(METRICS_PATH.read_text())
