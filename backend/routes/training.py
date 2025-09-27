from flask import Blueprint, request, jsonify
import pandas as pd
import os
from utils.preprocess import preprocess_data
from utils.logger import log_info, log_error
from model.train_model import train_and_save_model

training_bp = Blueprint('training_bp', __name__)

@training_bp.route('/api/train', methods=['POST'])
def train_model():
    try:
        # Log initiation
        log_info("Training initiated...")

        # Load dataset
        data_path = os.path.join(os.getcwd(), 'data', 'transactions.csv')
        if not os.path.exists(data_path):
            log_error("Dataset not found at 'data/transactions.csv'")
            return jsonify({'status': 'error', 'message': 'Dataset not found'}), 404

        df = pd.read_csv(data_path)
        log_info(f"Loaded dataset with {df.shape[0]} records.")

        # Preprocess data
        X, y = preprocess_data(df)
        log_info("Data preprocessing completed.")

        # Train model
        report = train_and_save_model(X, y)
        log_info("Model training and saving completed.")

        return jsonify({
            'status': 'success',
            'message': 'Model trained and saved successfully',
            'report': report
        }), 200

    except Exception as e:
        log_error(f"Training failed: {str(e)}")
        return jsonify({'status': 'error', 'message': str(e)}), 500
