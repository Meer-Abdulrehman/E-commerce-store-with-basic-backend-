const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const buildHeaders = (token, headers = {}) => {
  const baseHeaders = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (token) {
    baseHeaders.token = token;
  }

  return baseHeaders;
};

const httpClient = async (endpoint, { method = "GET", body, token, headers } = {}) => {
  const config = {
    method,
    headers: buildHeaders(token, headers),
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data?.message || "Request failed");
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};

export default httpClient;

