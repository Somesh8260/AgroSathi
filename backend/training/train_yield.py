import os
import json
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error
import joblib

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def train_yield_model(
    dataset_path: str = os.path.join(BASE_DIR, "datasets", "crop_yield_india.csv"),
    model_dir: str = os.path.join(BASE_DIR, "models")
):
    print("Loading crop yield dataset from:", dataset_path)
    df = pd.read_csv(dataset_path)

    categorical_features = ["crop", "state", "season", "soil_type"]
    numerical_features = [
        "area_ha", "annual_rainfall_mm", "mean_temperature_c",
        "fertilizer_n_kg_ha", "fertilizer_p_kg_ha", "fertilizer_k_kg_ha",
        "irrigation_percent"
    ]
    target = "yield_tons_per_ha"

    X = df[categorical_features + numerical_features]
    y = df[target]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore", sparse_output=False), categorical_features),
            ("num", "passthrough", numerical_features)
        ]
    )

    pipeline = Pipeline(steps=[
        ("preprocessor", preprocessor),
        ("regressor", RandomForestRegressor(n_estimators=100, max_depth=16, random_state=42, n_jobs=-1))
    ])

    print(f"Training RandomForestRegressor on {len(X_train)} historical records...")
    pipeline.fit(X_train, y_train)

    y_pred = pipeline.predict(X_test)
    r2 = r2_score(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    mae = mean_absolute_error(y_test, y_pred)

    print(f"Yield Model Evaluation -> R²: {r2:.4f}, RMSE: {rmse:.3f} t/ha, MAE: {mae:.3f} t/ha")

    os.makedirs(model_dir, exist_ok=True)
    model_path = os.path.join(model_dir, "crop_yield_regressor.joblib")
    joblib.dump(pipeline, model_path)
    print(f"Saved yield regressor pipeline to {model_path}")

    metadata = {
        "model_name": "AgroSathi Indian Crop Yield Estimator",
        "algorithm": "RandomForestRegressor(n_estimators=100) with OneHot Pipeline",
        "categorical_features": categorical_features,
        "numerical_features": numerical_features,
        "metrics": {
            "r2_score": round(float(r2), 4),
            "rmse_tons_per_ha": round(float(rmse), 4),
            "mae_tons_per_ha": round(float(mae), 4),
            "test_records": len(y_test),
            "train_records": len(y_train)
        },
        "crops_covered": sorted(df["crop"].unique().tolist()),
        "states_covered": sorted(df["state"].unique().tolist()),
        "version": "1.0.0"
    }

    meta_path = os.path.join(model_dir, "yield_metadata.json")
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2)
    print(f"Saved yield metadata to {meta_path}")

if __name__ == "__main__":
    train_yield_model()
