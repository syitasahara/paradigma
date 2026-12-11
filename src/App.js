import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import PesertaPage from "./pages/peserta";
import SkriningPage from "./pages/skrining";
import RekapPage from "./pages/rekap";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/peserta"
          element={
            <PrivateRoute>
              <PesertaPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/skrining"
          element={
            <PrivateRoute>
              <SkriningPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/rekap"
          element={
            <PrivateRoute>
              <RekapPage />
            </PrivateRoute>
          }
        />

        <Route
          path="*"
          element={<h3 className="text-center mt-5">404 Not Found</h3>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;