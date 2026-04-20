import pickle, os
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS

# ── App setup ─────────────────────────────────────────────────────────────────
app = Flask(__name__)
CORS(app)

# ── Load model artifacts ──────────────────────────────────────────────────────
BASE = os.path.join(os.path.dirname(__file__), '..', 'model')

with open(os.path.join(BASE, 'lr_model.pkl'),    'rb') as f: lr_model  = pickle.load(f)
with open(os.path.join(BASE, 'rf_model.pkl'),    'rb') as f: rf_model  = pickle.load(f)
with open(os.path.join(BASE, 'scaler.pkl'),      'rb') as f: scaler    = pickle.load(f)
with open(os.path.join(BASE, 'encoder.pkl'),     'rb') as f: encoder   = pickle.load(f)
with open(os.path.join(BASE, 'model_meta.pkl'),  'rb') as f: meta      = pickle.load(f)

FEATURE_COLS = meta['feature_cols']
CROP_CLASSES = meta['crop_classes']

# ── Helpers ───────────────────────────────────────────────────────────────────
def build_feature_vector(data):
    crop_enc = int(encoder.transform([data['crop_type']])[0])
    raw = np.array([[
        float(data['rainfall']),
        float(data['temperature']),
        float(data['N']),
        float(data['P']),
        float(data['K']),
        float(data['fertilizer']),
        crop_enc
    ]])
    return scaler.transform(raw)

def risk_level(rainfall, temperature):
    score = 0
    if rainfall < 500:   score += 2
    elif rainfall < 800: score += 1
    if temperature > 38: score += 2
    elif temperature > 34: score += 1
    if score >= 3: return 'high'
    if score >= 1: return 'medium'
    return 'low'

def sowing_advice(crop, rainfall, temperature):
    advice_map = {
        'Rice':      {'min_rain': 800, 'temp_range': (24, 32)},
        'Wheat':     {'min_rain': 400, 'temp_range': (18, 26)},
        'Corn':      {'min_rain': 500, 'temp_range': (22, 30)},
        'Sugarcane': {'min_rain': 900, 'temp_range': (26, 34)},
        'Cotton':    {'min_rain': 600, 'temp_range': (28, 36)},
    }
    params  = advice_map.get(crop, {'min_rain': 600, 'temp_range': (20, 30)})
    issues  = []
    tips    = []
    if rainfall < params['min_rain']:
        issues.append(f"Rainfall ({rainfall} mm) below optimal ({params['min_rain']} mm)")
        tips.append("Consider irrigation supplementation or drought-resistant varieties.")
    tlo, thi = params['temp_range']
    if temperature < tlo:
        issues.append(f"Temperature ({temperature}C) below optimal range ({tlo}-{thi}C)")
        tips.append("Delay sowing until temperatures rise or use protective covers.")
    elif temperature > thi:
        issues.append(f"Temperature ({temperature}C) above optimal range ({tlo}-{thi}C)")
        tips.append("Sow in early morning hours; use mulching to retain soil moisture.")
    if not issues:
        tips.append(f"Conditions are optimal for {crop}. Sow now for best results.")
    return {'issues': issues, 'tips': tips}

def fertilizer_recommendation(data, model):
    best_yield = -1
    best_fert  = float(data['fertilizer'])
    fert_range = np.arange(50, 301, 10)
    results    = []
    for fert in fert_range:
        d = dict(data)
        d['fertilizer'] = fert
        fv  = build_feature_vector(d)
        yld = float(model.predict(fv)[0])
        results.append({'fertilizer': float(fert), 'yield': round(max(0, yld), 3)})
        if yld > best_yield:
            best_yield = yld
            best_fert  = fert
    profit_kg    = float(data.get('market_price', 15000))
    fert_cost_kg = 25.0
    best_profit  = best_yield * profit_kg - best_fert * fert_cost_kg
    return {
        'optimal_fertilizer': float(best_fert),
        'expected_yield':     round(max(0, best_yield), 3),
        'expected_profit':    round(best_profit, 2),
        'whatif_data':        results,
    }

# ── Routes ────────────────────────────────────────────────────────────────────
@app.route('/health')
def health():
    return jsonify({'status': 'ok', 'crops': CROP_CLASSES})

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    required = ['crop_type','rainfall','temperature','N','P','K','fertilizer','market_price']
    for key in required:
        if key not in data:
            return jsonify({'error': f'Missing field: {key}'}), 400

    use_rf   = data.get('use_rf', False)
    model    = rf_model if use_rf else lr_model
    fv       = build_feature_vector(data)
    yld      = float(model.predict(fv)[0])
    yld      = max(0, yld)
    income   = yld * float(data['market_price'])

    importance = meta['rf_importance'] if use_rf else meta['lr_importance']
    model_name = 'Random Forest' if use_rf else 'Linear Regression'

    return jsonify({
        'predicted_yield':  round(yld, 3),
        'income_estimate':  round(income, 2),
        'model_used':       model_name,
        'model_metrics': {
            'rmse': meta['rf_rmse'] if use_rf else meta['lr_rmse'],
            'r2':   meta['rf_r2']   if use_rf else meta['lr_r2'],
        },
        'feature_importance': importance,
        'risk_level': risk_level(float(data['rainfall']), float(data['temperature'])),
    })

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.json
    use_rf = data.get('use_rf', True)
    model  = rf_model if use_rf else lr_model

    fert_rec = fertilizer_recommendation(data, model)
    sowing   = sowing_advice(
        data['crop_type'],
        float(data['rainfall']),
        float(data['temperature'])
    )
    risk = risk_level(float(data['rainfall']), float(data['temperature']))

    why = []
    if fert_rec['optimal_fertilizer'] > float(data['fertilizer']) + 10:
        why.append(f"Increasing fertilizer from {data['fertilizer']} to {fert_rec['optimal_fertilizer']} kg/ha raises simulated yield by maximising nutrient uptake.")
    elif fert_rec['optimal_fertilizer'] < float(data['fertilizer']) - 10:
        why.append(f"Reducing fertilizer to {fert_rec['optimal_fertilizer']} kg/ha saves cost while maintaining yield — diminishing returns detected above this level.")
    else:
        why.append("Your current fertilizer level is near-optimal for the given conditions.")
    if risk == 'high':
        why.append("High environmental risk detected — prioritise irrigation and heat-tolerant varieties.")
    elif risk == 'medium':
        why.append("Moderate risk — monitor rainfall forecasts and adjust irrigation accordingly.")

    return jsonify({
        'fertilizer_recommendation': fert_rec,
        'sowing_advice':             sowing,
        'risk_level':                risk,
        'explanation':               why,
    })

@app.route('/whatif', methods=['POST'])
def whatif():
    data   = request.json
    use_rf = data.get('use_rf', True)
    model  = rf_model if use_rf else lr_model
    fert_range = np.arange(50, 301, 5)
    results = []
    for fert in fert_range:
        d = dict(data)
        d['fertilizer'] = fert
        fv  = build_feature_vector(d)
        yld = float(model.predict(fv)[0])
        results.append({'fertilizer': float(fert), 'yield': round(max(0, yld), 3)})
    return jsonify({'whatif_data': results})

if __name__ == '__main__':
    print("Smart Crop Advisor API running on http://localhost:5000")
    app.run(debug=True, port=5000)
