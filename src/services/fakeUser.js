// fakeUsers.js

// Load from localStorage or fallback to defaults
const defaultUsers = [
  { email: "admin@example.com", password: "admin123", role: "admin" },
  { email: "user@example.com", password: "user123", role: "user" }
];

export function getUsers() {
  const users = JSON.parse(localStorage.getItem("users"));
  return users || defaultUsers;
}

export function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}
