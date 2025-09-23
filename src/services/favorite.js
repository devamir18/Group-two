// src/services/favorite.js

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/**
 * Helper function to handle fetch responses
 */
async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

/**
 * Add a book to favorites for a user
 * @param {string} userId 
 * @param {string} bookId 
 */
export async function addToFavorites(userId, bookId) {
  if (!userId || !bookId) throw new Error("User ID or Book ID missing");

  const res = await fetch(`${API_URL}/favorites/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, bookId }),
  });

  return handleResponse(res);
}

/**
 * Get a user's favorite books
 * @param {string} userId 
 */
export async function getFavorites(userId) {
  if (!userId) throw new Error("User ID missing");

  const res = await fetch(`${API_URL}/favorites/${userId}`);
  return handleResponse(res);
}
