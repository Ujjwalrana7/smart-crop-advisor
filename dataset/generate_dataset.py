import numpy as np
import pandas as pd

np.random.seed(42)
n = 500

crop_types = ['Rice', 'Wheat', 'Corn', 'Sugarcane', 'Cotton']
crop_params = {
    'Rice':      {'base_yield': 4.5, 'rain_factor': 0.012, 'temp_opt': 28, 'price': 18000},
    'Wheat':     {'base_yield': 3.2, 'rain_factor': 0.008, 'temp_opt': 22, 'price': 22000},
    'Corn':      {'base_yield': 5.0, 'rain_factor': 0.010, 'temp_opt': 26, 'price': 15000},
    'Sugarcane': {'base_yield': 7.8, 'rain_factor': 0.015, 'temp_opt': 30, 'price': 3500},
    'Cotton':    {'base_yield': 2.1, 'rain_factor': 0.006, 'temp_opt': 32, 'price': 55000},
}

rows = []
for _ in range(n):
    crop = np.random.choice(crop_types)
    p = crop_params[crop]

    rainfall    = np.random.uniform(300, 1500)
    temperature = np.random.uniform(15, 42)
    N           = np.random.uniform(20, 120)
    P           = np.random.uniform(10, 80)
    K           = np.random.uniform(10, 100)
    fertilizer  = np.random.uniform(50, 300)
    market_price = p['price'] * np.random.uniform(0.9, 1.1)

    # Yield formula (deterministic core + noise)
    temp_penalty = -0.03 * abs(temperature - p['temp_opt'])
    nutrient_boost = 0.005 * (N + P + K)
    fert_boost = 0.006 * fertilizer
    yield_val = (
        p['base_yield']
        + p['rain_factor'] * rainfall
        + temp_penalty
        + nutrient_boost
        + fert_boost
        + np.random.normal(0, 0.3)
    )
    yield_val = max(0.5, yield_val)

    rows.append({
        'crop_type': crop,
        'rainfall': round(rainfall, 2),
        'temperature': round(temperature, 2),
        'N': round(N, 2),
        'P': round(P, 2),
        'K': round(K, 2),
        'fertilizer': round(fertilizer, 2),
        'market_price': round(market_price, 2),
        'yield': round(yield_val, 3),
    })

df = pd.DataFrame(rows)
df.to_csv('crop_data.csv', index=False)
print(f"Dataset saved: {len(df)} rows")
print(df.head())
print(df.describe())
