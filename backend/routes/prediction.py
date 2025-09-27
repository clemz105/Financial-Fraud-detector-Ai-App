from flask import Blueprint, request, jsonify
import joblib
import numpy as np
from utils.preprocess import preprocess_input

prediction_bp = Blueprint('prediction_bp', __name__)
model = joblib.load('model/fraud_model.pkl')

@prediction_bp.route('/', methods=['POST'])
def predict():
    data = request.get_json()
    X = preprocess_input(data)
    prediction = model.predict([X])[0]
    return jsonify({'fraudulent': bool(prediction)})
