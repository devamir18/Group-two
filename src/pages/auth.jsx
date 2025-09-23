import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Librar from "../assets/images/librar.jpg";
import { getUsers, saveUsers } from "../services/userstorage";

export default function Auth() {
  const [showSignup, setShowSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let users = getUsers();

    if (showSignup) {
      // Check if email already exists
      const exists = users.find((u) => u.email === form.email);
      if (exists) {
        setError("Email already registered!");
        return;
      }

      // Create new user
      const newUser = {
        id: Date.now(), // unique ID
        name: form.name,
        username: form.username,
        email: form.email,
        password: form.password,
        role: "user", // default role
        favorites: [], // initialize favorites array
      };

      users.push(newUser);
      saveUsers(users);

      // Save full user object in localStorage
      localStorage.setItem("user", JSON.stringify(newUser));
      navigate("/dashboard");
    } else {
      // Login
      const user = users.find(
        (u) => u.email === form.email && u.password === form.password
      );

      if (!user) {
        setError("Invalid credentials");
        return;
      }

      // Save full user object in localStorage
      localStorage.setItem("user", JSON.stringify(user));

      // Redirect based on role
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    }
  };

  return (
    <div
      className="w-full h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${Librar})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-lg">
        <h1 className="text-xl font-semibold font-serif text-gray-800 mb-4">
          📚 Core-Library
        </h1>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {showSignup && (
            <>
              <div>
                <p className="text-gray-600 font-semibold">Full Name</p>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full h-10 bg-gray-100 rounded px-3 text-gray-700"
                />
              </div>

              <div>
                <p className="text-gray-600 font-semibold">Username</p>
                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="Create a username"
                  className="w-full h-10 bg-gray-100 rounded px-3 text-gray-700"
                />
              </div>
            </>
          )}

          <div>
            <p className="text-gray-600 font-semibold">Email</p>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full h-10 bg-gray-100 rounded px-3 text-gray-700"
            />
          </div>

          <div>
            <p className="text-gray-600 font-semibold">Password</p>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full h-10 bg-gray-100 rounded px-3 text-gray-700"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {showSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p
          className="mt-4 text-gray-600 text-sm cursor-pointer"
          onClick={() => setShowSignup(!showSignup)}
        >
          {showSignup
            ? "Already have an account? Login"
            : "Don't have an account? Sign up"}
        </p>
      </div>
    </div>
  );
}
