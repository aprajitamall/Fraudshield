import os
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score


# -----------------------------
# Paths
# -----------------------------
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATASET_PATH = os.path.join(
    BASE_DIR,
    "dataset",
    "creditcard.csv"
)

MODEL_PATH = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "fraud_model.pkl"
)


# -----------------------------
# Load dataset
# -----------------------------
print("Loading dataset...")

df = pd.read_csv(DATASET_PATH)

print("Dataset loaded.")
print("Shape:", df.shape)
print("Fraud cases:", df["Class"].sum())


# -----------------------------
# Features and target
# -----------------------------
X = df.drop("Class", axis=1)
y = df["Class"]


# -----------------------------
# Train / test split
# -----------------------------
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)


# -----------------------------
# Feature scaling
# -----------------------------
scaler = StandardScaler()

X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)


# -----------------------------
# Train model
# -----------------------------
print("Training fraud detection model...")

model = LogisticRegression(
    class_weight="balanced",
    max_iter=1000,
    random_state=42
)

model.fit(X_train_scaled, y_train)


# -----------------------------
# Evaluate model
# -----------------------------
y_pred = model.predict(X_test_scaled)
y_probability = model.predict_proba(X_test_scaled)[:, 1]

print("\nModel Evaluation")
print("----------------")

print(classification_report(
    y_test,
    y_pred,
    digits=4
))

print("Confusion Matrix:")
print(confusion_matrix(y_test, y_pred))

print(
    "ROC-AUC:",
    round(roc_auc_score(y_test, y_probability), 4)
)


# -----------------------------
# Save model + scaler
# -----------------------------
joblib.dump(
    {
        "model": model,
        "scaler": scaler
    },
    MODEL_PATH
)

print("\nModel saved successfully!")
print("Model path:", MODEL_PATH)