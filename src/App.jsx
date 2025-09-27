import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
// import Register from "./pages/Register";
import Dashboard from "./pages/DashBoard";
import Customers from "./pages/Customers";
import Cases from "./pages/Cases";
import "./index.css";

function App() {
  // Protected route wrapper
  const ProtectedLayout = ({ children }) => {
    const token = localStorage.getItem("token");
    if (!token) return <Navigate to="/login" replace />;
    return <>{children}</>;
  };

  // Public route wrapper (for login/register)
  const PublicRoute = ({ children }) => {
    const token = localStorage.getItem("token");
    if (token) return <Navigate to="/dashboard" replace />;
    return <>{children}</>;
  };

  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));

  return (
      <Routes>
        {/* Public routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login setIsAuthenticated={setIsAuthenticated} />
            </PublicRoute>
          }
        />
        {/* <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        /> */}

        {/* Root path redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedLayout>
              <Dashboard />
            </ProtectedLayout>
          }
        />
        <Route
          path="/customers"
          element={
            <ProtectedLayout>
              <Customers />
            </ProtectedLayout>
          }
        />
        <Route
          path="/cases"
          element={
            <ProtectedLayout>
              <Cases />
            </ProtectedLayout>
          }
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  );
}

export default App;
