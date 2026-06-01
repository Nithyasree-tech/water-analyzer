from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Load model and encoder
model = joblib.load('water_model.pkl')
le = joblib.load('label_encoder.pkl')

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        'message': '🤖 AI Water Analysis Model is Running!'
    })

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        print('📩 Prediction Request:', data)

        company_size = data['companySize']
        total_water = float(data['totalWaterConsumed'])
        water_reused = float(data['waterReused'])
        discharge = float(data['wastewaterDischarge'])
        reuse_pct = (water_reused / total_water) * 100

        # Encode company size
        company_encoded = le.transform([company_size])[0]

        # Make prediction
        features = [[
            company_encoded,
            total_water,
            water_reused,
            discharge,
            reuse_pct
        ]]

        prediction = model.predict(features)[0]
        probability = model.predict_proba(features)[0]

        # Risk level
        risk_map = {0: 'SAFE', 1: 'WARNING', 2: 'DANGER'}
        risk_level = risk_map[prediction]

        # Confidence
        confidence = round(max(probability) * 100, 2)

        # AI Message
        if risk_level == 'SAFE':
            ai_message = f'✅ AI Prediction: Water usage is healthy and sustainable! Confidence: {confidence}%'
            suggestion = 'Keep maintaining current water management practices!'
        elif risk_level == 'WARNING':
            ai_message = f'⚠️ AI Prediction: Unusual water usage pattern detected! Confidence: {confidence}%'
            suggestion = f'Try to increase water reuse to at least {reuse_pct + 10:.1f}% to avoid violations!'
        else:
            ai_message = f'🚨 AI Prediction: Critical water misuse detected! Confidence: {confidence}%'
            suggestion = 'Immediate action required! Reduce water consumption and increase reuse percentage!'

        return jsonify({
            'riskLevel': risk_level,
            'aiMessage': ai_message,
            'suggestion': suggestion,
            'confidence': confidence,
            'reusePercentage': round(reuse_pct, 2)
        })

    except Exception as e:
        print('❌ Error:', str(e))
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print('🚀 AI Model Server running on port 8000')
    app.run(port=8000, debug=True)