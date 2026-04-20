import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Booking from "./pages/Booking";
import Login from "./pages/Login";

export default function App() {
  const [auth, setAuth] = useState(localStorage.getItem("auth"));

  const PrivateRoute = ({ children }) => {
    return auth ? children : <Navigate to="/login" />;
  };

  return (
    <BrowserRouter>
      {auth && <Navbar />}

      <Routes>
        {/* 🔓 Public */}
        <Route path="/login" element={<Login setAuth={setAuth} />} />

        {/* 🔒 Privé */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />

        <Route
          path="/details/:id"
          element={
            <PrivateRoute>
              <Details />
            </PrivateRoute>
          }
        />

        <Route
          path="/booking"
          element={
            <PrivateRoute>
              <Booking />
            </PrivateRoute>
          }
        />

        {/* Redirection */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}