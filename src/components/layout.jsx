// src/components/Layout.jsx
import Sidebar from "./sidebar";

export default function Layout({ children, selectedCategory, setSelectedCategory, username, setUsername, darkMode, setDarkMode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        username={username}
        setUsername={setUsername}
        darkMode={darkMode} setDarkMode={setDarkMode} 
      />
      <main className="flex-1 p-4">{children}</main>
    </div>
  );
}
