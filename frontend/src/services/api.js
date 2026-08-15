const API_BASE_URL = "http://127.0.0.1:8000";

export async function checkHealth() {
    const response = await fetch(`${API_BASE_URL}/api/health`);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return await response.json();
}

export async function predictFraud(transaction) {
    const response = await fetch(`${API_BASE_URL}/api/predict`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(transaction),
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(error || "Prediction request failed");
    }

    return await response.json();
}
export async function demoPredict() {
    const response = await fetch(`${API_BASE_URL}/api/demo-predict`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error("Demo prediction failed");
    }

    return await response.json();
}

export default API_BASE_URL;