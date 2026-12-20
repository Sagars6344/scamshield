# ScamShield ML service

Scikit-learn text classifier for fake job postings, served with FastAPI.

## Setup
```
cd ml-service
python -m venv venv
venv\Scripts\activate        # Windows  (Mac/Linux: source venv/bin/activate)
pip install -r requirements.txt
```

## Train (optional, a trained model is already included)
Download `fake_job_postings.csv` (Kaggle: "Real / Fake Job Posting Prediction")
and put it in `ml-service/data/`.
```
python train.py
```
This trains 4 models, compares them, and writes:
- `model/model.joblib` (best model)
- `reports/model_comparison.csv`
- `reports/metrics.json`
- `reports/confusion_matrix.png`

## Run the API
```
uvicorn app:app --port 8000
```
- `GET  /health`
- `POST /predict`  body `{ "text": "..." }`  returns `{ "probability": 0.0-1.0, "label": "scam|legit" }`
- `GET  /model-info`

## Connect to the Node backend
In `backend/.env`:
```
ML_SERVICE_URL=http://localhost:8000
```
