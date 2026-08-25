import os
import json
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, f1_score
import joblib

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def train_crop_model(
    dataset_path: str = os.path.join(BASE_DIR, "datasets", "crop_recommendation.csv"),
    model_dir: str = os.path.join(BASE_DIR, "models")
):
    print("Loading crop dataset from:", dataset_path)
    df = pd.read_csv(dataset_path)

    features = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
    target = "label"

    X = df[features]
    y = df[target]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    print(f"Training RandomForestClassifier on {len(X_train)} samples across {y.nunique()} crops...")
    model = RandomForestClassifier(n_estimators=120, max_depth=16, random_state=42, n_jobs=-1)
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred, average="weighted")
    print(f"Model Evaluation -> Accuracy: {acc*100:.2f}%, Weighted F1: {f1*100:.2f}%")

    os.makedirs(model_dir, exist_ok=True)
    model_path = os.path.join(model_dir, "crop_recommendation_rf.joblib")
    joblib.dump(model, model_path)
    print(f"Saved trained crop recommendation model to {model_path}")

    # Feature importances
    importances = {
        feat: round(float(imp), 4)
        for feat, imp in zip(features, model.feature_importances_)
    }

    metadata = {
        "model_name": "AgroSathi Crop Suitability Classifier",
        "algorithm": "RandomForestClassifier(n_estimators=120)",
        "features": features,
        "classes": sorted(list(model.classes_)),
        "metrics": {
            "accuracy": round(float(acc), 4),
            "f1_weighted": round(float(f1), 4),
            "test_samples": len(y_test),
            "train_samples": len(y_train)
        },
        "feature_importances": importances,
        "version": "1.0.0",
        "reference_standard": "ICAR Agro-ecological Zones Matrix"
    }

    meta_path = os.path.join(model_dir, "crop_metadata.json")
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2)
    print(f"Saved metadata to {meta_path}")

if __name__ == "__main__":
    train_crop_model()
