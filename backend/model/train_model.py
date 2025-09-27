import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report
import joblib
import os

# Base directory is where THIS script is located
BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

def load_and_preprocess_data(csv_path):
    df = pd.read_csv(csv_path)

    # Select relevant features and target
    X = df[["transaction_amount", "balance_before", "balance_after"]]
    y = df["is_fraud"]

    return X, y

def train_and_save_model(X, y):
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X, y)
    y_pred = model.predict(X)

    # Save the model
    model_dir = os.path.join(BASE_DIR, 'model')
    os.makedirs(model_dir, exist_ok=True)
    model_path = os.path.join(model_dir, 'fraud_model.pkl')
    joblib.dump(model, model_path)

    report = classification_report(y, y_pred, output_dict=True)
    return report

if __name__ == "__main__":
    csv_path = os.path.join(BASE_DIR, 'data', 'transactions.csv')

    if not os.path.exists(csv_path):
        print(f"Error: CSV file not found at {csv_path}")
        exit()

    X, y = load_and_preprocess_data(csv_path)
    report = train_and_save_model(X, y)

    print("Model trained and saved successfully.")
    print("Classification Report:")
    print(report) 
