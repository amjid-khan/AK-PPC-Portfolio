import axios from "axios";

const configuredBaseURL = import.meta.env.VITE_API_BASE_URL?.trim();

const baseURL = configuredBaseURL
  ? configuredBaseURL
      .replace(/\/+$/, "")
      .replace(/^(https?:\/\/[^/]+)$/, "$1/api")
  : import.meta.env.DEV
    ? "http://localhost:5000/api"
    : "https://ak-ppc-portfolio.vercel.app/api";

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
  timeout: 20000,
});

export async function submitContact(payload) {
  const { data } = await api.post("/contact", payload);
  return data;
}

export async function submitAudit(payload) {
  const { data } = await api.post("/audit", payload);
  return data;
}

export async function submitReview(payload) {
  const { data } = await api.post("/reviews", payload);
  return data;
}

export async function getReviews() {
  const { data } = await api.get("/reviews");
  return data.data;
}

const withToken = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

export async function getReviewForApproval(id, token) {
  const { data } = await api.get(`/reviews/${encodeURIComponent(id)}`, withToken(token));
  return data.data;
}

export async function setReviewStatus(id, token, status) {
  const { data } = await api.post(
    `/reviews/${encodeURIComponent(id)}/status`,
    { status },
    withToken(token)
  );
  return data.data;
}
