import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminTools from "./pages/AdminTools";
import AdminTutorials from "./pages/AdminTutorials";
import AdminEducation from "./pages/AdminEducation";
import AdminProducts from "./pages/AdminProducts";
import { LanguageProvider } from "./context/LanguageContext";
import { AdminProvider } from "./context/AdminContext";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="App">
      <AdminProvider>
        <LanguageProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              
              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/tools" element={<ProtectedRoute><AdminTools /></ProtectedRoute>} />
              <Route path="/admin/tutorials" element={<ProtectedRoute><AdminTutorials /></ProtectedRoute>} />
              <Route path="/admin/education" element={<ProtectedRoute><AdminEducation /></ProtectedRoute>} />
              <Route path="/admin/products" element={<ProtectedRoute><AdminProducts /></ProtectedRoute>} />
            </Routes>
          </BrowserRouter>
        </LanguageProvider>
      </AdminProvider>
    </div>
  );
}

export default App;
