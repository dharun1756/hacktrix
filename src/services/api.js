// src/services/api.js
const API_URL = "http://127.0.0.1:8000";

export async function predictDropout(data) {
  const res = await fetch(`${API_URL}/predict_dropout/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function uploadFile(endpoint, file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_URL}/${endpoint}/`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}
