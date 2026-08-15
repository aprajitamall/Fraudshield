# 🛡️ FraudShield

### AI-Powered Financial Fraud Detection & Intelligence Platform

FraudShield is an AI-powered financial fraud detection platform designed to help identify suspicious transactions, assess fraud risk, and support faster security decisions.

The platform combines a modern React dashboard with a FastAPI backend and a machine-learning fraud detection model to provide an end-to-end fraud analysis workflow.

---

## 🚀 Features

### 📊 Intelligent Dashboard
- Real-time fraud monitoring interface
- Total transaction statistics
- Fraud detection statistics
- Fraud rate monitoring
- Amount-at-risk overview
- Fraud activity visualization
- Risk distribution chart
- Recent transactions
- Active security alerts

### 💳 Transaction Monitoring
- Search transactions
- Filter by risk level
- Filter by transaction status
- View transaction details
- Risk score visualization
- Transaction export to CSV
- AI-powered fraud assessment

### 🤖 AI Fraud Detection
- Machine-learning based transaction analysis
- Fraud probability calculation
- Risk classification
- Automated decision support
- High-risk transactions can be marked as **Blocked**
- Medium-risk transactions can be marked for **Review**
- Low-risk transactions can be **Approved**

### 🚨 Security Alerts
- Suspicious transaction alerts
- Failed transaction monitoring
- Unusual location detection
- Transaction velocity alerts
- Severity classification

### 🕸️ Fraud Network Analysis
- Fraud relationship visualization
- Identification of connected suspicious activity
- Network-based fraud investigation interface

### 👨‍💻 Analyst Review
- Review suspicious transactions
- AI-assisted assessment
- Support for analyst decision-making

---

## 🏗️ System Architecture

```text
                    ┌──────────────────────┐
                    │    React Frontend    │
                    │                      │
                    │  Dashboard           │
                    │  Transactions        │
                    │  Alerts              │
                    │  Fraud Network       │
                    │  Analyst Review      │
                    └──────────┬───────────┘
                               │
                               │ HTTP / REST API
                               ▼
                    ┌──────────────────────┐
                    │    FastAPI Backend   │
                    │                      │
                    │  /api/health        │
                    │  /api/predict        │
                    │  /api/demo-predict   │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Machine Learning      │
                    │ Model                │
                    │                      │
                    │ Logistic Regression  │
                    │ StandardScaler       │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Credit Card Fraud    │
                    │ Dataset              │
                    └──────────────────────┘