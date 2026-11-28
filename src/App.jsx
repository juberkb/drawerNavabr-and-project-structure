
import { BrowserRouter, Routes, Route } from "react-router";

import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";
import Home from "./pages/userUi/Home";
import Login from "./pages/auth/Login";



function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />

        {/* Register - Coming Soon */}
        <Route
          path="/register"
          element={
            <div style={{ padding: "100px", textAlign: "center" }}>
              Registration page coming soon.
            </div>
          }
        />

        {/* 404 Page */}
        <Route
          path="*"
          element={
            <div style={{ padding: "100px", textAlign: "center" }}>
              <h1>404 - Page Not Found</h1>
              <p>The page you're looking for doesn't exist.</p>
            </div>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
