import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/landing"
import Sidebar from "./components/sidebar";
import Dashboard  from "./pages/dashboard";


function App() {
  return (
    <BrowserRouter>
     
      {/* Sidebar always visible */}
      {/* <Sidebar /> */}
      <Routes>
        {/* <Route path="/" element={<Dashboard />} /> */}
          <Route path="/" element={<Landing/>} />
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;