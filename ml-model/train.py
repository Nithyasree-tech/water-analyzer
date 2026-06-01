import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
import joblib
import os

# Generate training data
def generate_training_data():
    np.random.seed(42)
    data = []
    
    for _ in range(1000):
        company_size = np.random.choice(['Small', 'Medium', 'Large'])
        
        # Set limits based on company size
        if company_size == 'Small':
            water_limit = 500
            min_reuse = 20
            discharge_limit = 100
            total = np.random.randint(100, 600)
        elif company_size == 'Medium':
            water_limit = 2000
            min_reuse = 30
            discharge_limit = 400
            total = np.random.randint(500, 2500)
        else:
            water_limit = 10000
            min_reuse = 40
            discharge_limit = 1000
            total = np.random.randint(2000, 12000)

        reused = np.random.randint(int(total * 0.1), int(total * 0.8))
        discharge = np.random.randint(int(total * 0.05), int(total * 0.5))
        reuse_pct = (reused / total) * 100

        # Calculate violations
        violations = 0
        if total > water_limit:
            violations += 1
        if reuse_pct < min_reuse:
            violations += 1
        if discharge > discharge_limit:
            violations += 1

        # Risk level
        if violations == 0:
            risk = 0  # SAFE
        elif violations == 1:
            risk = 1  # WARNING
        else:
            risk = 2  # DANGER

        data.append({
            'company_size': company_size,
            'total_water_consumed': total,
            'water_reused': reused,
            'wastewater_discharge': discharge,
            'reuse_percentage': round(reuse_pct, 2),
            'risk_level': risk
        })

    return pd.DataFrame(data)

# Train model
def train_model():
    print('🤖 Generating training data...')
    df = generate_training_data()

    # Encode company size
    le = LabelEncoder()
    df['company_size_encoded'] = le.fit_transform(df['company_size'])

    # Features and target
    X = df[[
        'company_size_encoded',
        'total_water_consumed',
        'water_reused',
        'wastewater_discharge',
        'reuse_percentage'
    ]]
    y = df['risk_level']

    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    # Train Random Forest model
    print('🌲 Training Random Forest model...')
    model = RandomForestClassifier(
        n_estimators=100,
        random_state=42
    )
    model.fit(X_train, y_train)

    # Check accuracy
    accuracy = model.score(X_test, y_test)
    print(f'✅ Model Accuracy: {accuracy * 100:.2f}%')

    # Save model and encoder
    joblib.dump(model, 'water_model.pkl')
    joblib.dump(le, 'label_encoder.pkl')
    print('💾 Model saved as water_model.pkl')
    print('💾 Encoder saved as label_encoder.pkl')

if __name__ == '__main__':
    train_model()