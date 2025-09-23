import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Landing from "./pages/landing";
import Auth from "./pages/auth";
import Dashboard from "./pages/dashboard";
import Favourite from "./pages/favorite";
import FavoriteDetails from "./pages/favoriteDetail";
import Recentlyviewed from "./pages/recentlyviewed";
import Details from "./pages/details";
import Admin from "./pages/admin"
import Layout from "./components/layout";
import AdminDashboard from "./pages/admin";

function App() {
  // 🌙 Dark Mode state
  const [darkMode, setDarkMode] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  // 📚 Books data
            
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [username, setUsername] = useState("");

  // Filter books by selected category

              
    
  return (
     
   <BrowserRouter>
  <Routes  >
    <Route path="/" element={<Landing />} />
    <Route path="/auth" element={<Auth />} />

    {/* All pages with sidebar */}
    <Route 
      path="/dashboard"
      element={
        <Layout
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          username={username}
          setUsername={setUsername}
        >
          <Dashboard darkMode={darkMode} setDarkMode={setDarkMode}  />
        </Layout>
      }
    />

    <Route
      path="/favourite"
      element={
        <Layout
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          username={username}
          setUsername={setUsername}
        >
          <Favourite darkMode={darkMode} setDarkMode={setDarkMode} />
        </Layout>
      }
    />

    <Route
      path="/recentlyviewed"
      element={
        <Layout
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          username={username}
          setUsername={setUsername}
        >
          <Recentlyviewed darkMode={darkMode} setDarkMode={setDarkMode} />
        </Layout>
      }
    />

    <Route
      path="/book/:id"
      element={
           <Layout
            selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          username={username}
          setUsername={setUsername}
           >
          <Details darkMode={darkMode} setDarkMode={setDarkMode} />           </Layout>
      }/>


    {/* Other routes without sidebar */}
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/auth" element={<Auth />} />
  </Routes>
</BrowserRouter>

  );
}

export default App;
