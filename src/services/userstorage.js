// src/services/userStorage.js

// Get all users from localStorage
export function getUsers() {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [];
}

// Save users to localStorage
export function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}
