import numpy as np
import pandas as pd

def preprocess_data(df):
    # Drop columns not useful for model training
    df = df.copy()
    df = df.drop(columns=["transaction_id", "timestamp", "user_id", "location"])

    # Encode categorical features
    df = pd.get_dummies(df, columns=["transaction_type", "device_type"], drop_first=True)

    # Separate features and target
    X = df.drop("is_fraud", axis=1)
    y = df["is_fraud"]

    return X, y


def preprocess_input(data):
    # For single prediction use (from JSON input)
    return np.array([
        data.get("transaction_amount", 0),
        data.get("time_since_last_transaction_sec", 0),
        data.get("balance_before", 0),
        data.get("balance_after", 0),
        # You can also manually add encoded transaction_type and device_type if needed
    ])
