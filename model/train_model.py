import numpy as np
import pandas as pd
import pickle
import os
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score

# ── Load data ────────────────────────────────────────────────────────────────
df = pd.read_csv('../dataset/crop_data.csv')
print(f"Loaded {len(df)} rows")

# ── Encode crop type ──────────────────────────────────────────────────────────
le = LabelEncoder()
df['crop_encoded'] = le.fit_transform(df['crop_type'])

feature_cols = ['rainfall', 'temperature', 'N', 'P', 'K', 'fertilizer', 'crop_encoded']
X = df[feature_cols].values
y = df['yield'].values

# ── Scale features ────────────────────────────────────────────────────────────
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# ── Train / Test split ────────────────────────────────────────────────────────
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42
)

# ── Linear Regression ─────────────────────────────────────────────────────────
lr = LinearRegression()
lr.fit(X_train, y_train)
y_pred_lr = lr.predict(X_test)

rmse_lr = np.sqrt(mean_squared_error(y_test, y_pred_lr))
r2_lr   = r2_score(y_test, y_pred_lr)
print(f"\n[Linear Regression]  RMSE: {rmse_lr:.4f}  |  R²: {r2_lr:.4f}")

# Feature importance from LR coefficients
lr_importance = dict(zip(feature_cols, np.abs(lr.coef_)))
print("  Feature importances (abs coeff):", lr_importance)

# ── Random Forest ─────────────────────────────────────────────────────────────
rf = RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1)
rf.fit(X_train, y_train)
y_pred_rf = rf.predict(X_test)

rmse_rf = np.sqrt(mean_squared_error(y_test, y_pred_rf))
r2_rf   = r2_score(y_test, y_pred_rf)
print(f"\n[Random Forest]      RMSE: {rmse_rf:.4f}  |  R²: {r2_rf:.4f}")

rf_importance = dict(zip(feature_cols, rf.feature_importances_))
print("  Feature importances:", rf_importance)

# ── Save artifacts ────────────────────────────────────────────────────────────
os.makedirs('.', exist_ok=True)

with open('lr_model.pkl', 'wb') as f:
    pickle.dump(lr, f)

with open('rf_model.pkl', 'wb') as f:
    pickle.dump(rf, f)

with open('scaler.pkl', 'wb') as f:
    pickle.dump(scaler, f)

with open('encoder.pkl', 'wb') as f:
    pickle.dump(le, f)

# Save metadata for the API
meta = {
    'feature_cols':   feature_cols,
    'crop_classes':   le.classes_.tolist(),
    'lr_rmse':        round(rmse_lr, 4),
    'lr_r2':          round(r2_lr,   4),
    'rf_rmse':        round(rmse_rf, 4),
    'rf_r2':          round(r2_rf,   4),
    'lr_importance':  {k: round(float(v), 4) for k, v in lr_importance.items()},
    'rf_importance':  {k: round(float(v), 4) for k, v in rf_importance.items()},
}
with open('model_meta.pkl', 'wb') as f:
    pickle.dump(meta, f)

print("\nModels saved: lr_model.pkl, rf_model.pkl, scaler.pkl, encoder.pkl, model_meta.pkl")
