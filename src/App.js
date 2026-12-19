import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/landing";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import PesertaPage from "./pages/peserta";
import SkriningPage from "./pages/skrining";
import RiwayatPage from "./pages/riwayat";
import RekapPage from "./pages/rekap";
import ProfilPage from "./pages/profil";
import PrivateRoute from "./components/PrivateRoute";
import { seedInitialData } from "./utils/paradigmaStore";

function App() {
  useEffect(() => {
    seedInitialData();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page di root */}
        <Route path="/" element={<LandingPage />} />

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
          path="/riwayat"
          element={
            <PrivateRoute>
              <RiwayatPage />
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
          path="/profil"
          element={
            <PrivateRoute>
              <ProfilPage />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;