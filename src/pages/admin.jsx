// src/pages/AdminDashboard.jsx
import { useState } from "react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("books");

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-md">
        <div className="p-4 text-2xl font-bold border-b dark:border-gray-700">
          📚 Admin Panel
        </div>
        <nav className="p-4 space-y-3">
          <button
            className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 ${
              activeTab === "books" ? "bg-gray-200 dark:bg-gray-700" : ""
            }`}
            onClick={() => setActiveTab("books")}
          >
            <Book className="mr-2" size={18} /> Manage Books
          </button>
          <button
            className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 ${
              activeTab === "users" ? "bg-gray-200 dark:bg-gray-700" : ""
            }`}
            onClick={() => setActiveTab("users")}
          >
            <Users className="mr-2" size={18} /> Manage Users
          </button>
          <button
            className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 ${
              activeTab === "categories" ? "bg-gray-200 dark:bg-gray-700" : ""
            }`}
            onClick={() => setActiveTab("categories")}
          >
            <Layers className="mr-2" size={18} /> Categories
          </button>
          <button className="flex items-center w-full px-3 py-2 rounded-lg hover:bg-red-200 dark:hover:bg-red-700">
            <LogOut className="mr-2" size={18} /> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {activeTab === "books" && (
          <section>
            <h1 className="text-2xl font-semibold mb-4">📖 Manage Books</h1>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
              <p>Here admin can add, edit, or delete books.</p>
            </div>
          </section>
        )}

        {activeTab === "users" && (
          <section>
            <h1 className="text-2xl font-semibold mb-4">👥 Manage Users</h1>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
              <p>Here admin can view and manage users.</p>
            </div>
          </section>
        )}

        {activeTab === "categories" && (
          <section>
            <h1 className="text-2xl font-semibold mb-4">🏷 Categories</h1>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
              <p>Here admin can create or update book categories.</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
