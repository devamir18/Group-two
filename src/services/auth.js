// Detect API URL (use localhost in dev, your deployed URL in production)
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Helper: handle API responses
async function handleResponse(res) {
  try {
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Request failed");
    }
    return data;
  } catch (err) { 
    throw new Error(err.message || "Invalid server response");
  }
}

// LOGIN
export async function login(credentials) {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });
    return await handleResponse(res);
  } catch (err) {
    throw new Error("Failed to connect to server: " + err.message);
  }
}

// SIGNUP
export async function signup(data) {
  try {
    const res = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        password: data.password,
      }),
    });
    return await handleResponse(res);
  } catch (err) { 
    throw new Error("Failed to connect to server: " + err.message);
  }
}
