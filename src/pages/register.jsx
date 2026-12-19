import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Form, Button, Card, Alert, Row, Col } from "react-bootstrap";
import { KEYS, ROLES, seedInitialData } from "../utils/paradigmaStore";
import logoIcon from "../assets/logo-icon.png";
import paradigmaText from "../assets/paradigma-text.png";
import loginBgAsset from "../assets/login-bg.png";

function Register() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    password: "",
    konfirmasiPassword: "",
    role: ROLES.KADER,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    seedInitialData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.nama.trim() || !form.email.trim() || !form.password || !form.konfirmasiPassword) {
      setError("Semua kolom pendaftaran wajib diisi.");
      return;
    }

    if (form.password.length < 4) {
      setError("Password minimal 4 karakter.");
      return;
    }

    if (form.password !== form.konfirmasiPassword) {
      setError("Konfirmasi password tidak cocok dengan password.");
      return;
    }

    const users = JSON.parse(localStorage.getItem(KEYS.USERS) || "[]");
    const isDuplicate = users.some(
      (u) => u.email.toLowerCase() === form.email.trim().toLowerCase()
    );

    if (isDuplicate) {
      setError("Email sudah terdaftar. Gunakan email lain atau silakan masuk.");
      return;
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      nama: form.nama.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      role: form.role,
      statusAcc: "Menunggu Persetujuan",
      terdaftarPada: new Date().toLocaleDateString("id-ID"),
    };

    localStorage.setItem(KEYS.USERS, JSON.stringify([...users, newUser]));

    setForm({
      nama: "",
      email: "",
      password: "",
      konfirmasiPassword: "",
      role: ROLES.KADER,
    });
    setSuccess(
      "Pendaftaran berhasil! Akun Anda berstatus 'Menunggu Persetujuan' dan akan aktif setelah disetujui Admin."
    );
  };

  return (
    <div className="paradigma-register-page min-vh-100 d-flex flex-column flex-lg-row">
      <style>{`
        .paradigma-register-left {
          background-color: #E7FAF9;
          color: #004D56;
        }
        .paradigma-register-right {
          background-color: #f6f4f5;
          background-image: url(${loginBgAsset});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }
        .paradigma-register-btn {
          background-color: #004D56;
          border-color: #004D56;
          color: #ffffff;
        }
        .paradigma-register-btn:hover,
        .paradigma-register-btn:focus {
          background-color: #00383F;
          border-color: #00383F;
          color: #ffffff;
        }
        .paradigma-register-card {
          max-width: 780px;
          width: 100%;
          border-radius: 10px;
          background-color: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(0, 77, 86, 0.14);
        }
        .paradigma-register-card .form-control,
        .paradigma-register-card .form-select,
        .paradigma-register-card .btn {
          border-radius: 8px;
        }
      `}</style>

      {/* Panel Kiri: Brand ringkas */}
      <div className="paradigma-register-left col-lg-4 d-flex flex-column align-items-center justify-content-center p-4 p-xl-5 text-center">
        <Link to="/" className="text-decoration-none d-flex flex-column align-items-center gap-2">
          <img
            src={logoIcon}
            alt="Logo PARADIGMA"
            height="100"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <img
            src={paradigmaText}
            alt="PARADIGMA"
            height="50"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </Link>
        <p className="small mt-3 mb-2 opacity-75" style={{ maxWidth: "200px" }}>
          Registrasi akun Kader Posyandu &amp; Petugas Pelayanan
        </p>
      </div>

      {/* Panel Kanan: Background Aset + Card Persegi Panjang */}
      <div className="paradigma-register-right col-lg-8 d-flex align-items-center justify-content-center p-3 p-sm-4 p-md-5">
        <Card className="paradigma-register-card shadow-lg p-4 p-md-5">
          <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-4 pb-3 border-bottom">
            <div>
              <h4 className="fw-bold mb-1" style={{ color: "#004D56" }}>
                Buat Akun Pengguna
              </h4>
              <p className="text-muted small mb-0">
                Akun baru memerlukan persetujuan Admin sebelum digunakan
              </p>
            </div>
          </div>

          {error && (
            <Alert variant="danger" className="py-2 small">
              {error}
            </Alert>
          )}

          {success && (
            <Alert variant="success" className="py-2 small">
              {success}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-medium small">Nama Lengkap</Form.Label>
                  <Form.Control
                    name="nama"
                    placeholder="Masukkan nama lengkap"
                    value={form.nama}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-medium small">Email</Form.Label>
                  <Form.Control
                    name="email"
                    type="email"
                    placeholder="nama@email.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group>
                  <Form.Label className="fw-medium small">Peran</Form.Label>
                  <Form.Select name="role" value={form.role} onChange={handleChange}>
                    <option value={ROLES.KADER}>{ROLES.KADER} (Lihat Rekap &amp; Ekspor)</option>
                    <option value={ROLES.PETUGAS}>{ROLES.PETUGAS} (Input &amp; Kelola Data)</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-medium small">Password</Form.Label>
                  <Form.Control
                    name="password"
                    type="password"
                    placeholder="Buat password"
                    value={form.password}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-medium small">Konfirmasi Password</Form.Label>
                  <Form.Control
                    name="konfirmasiPassword"
                    type="password"
                    placeholder="Ulangi password"
                    value={form.konfirmasiPassword}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mt-4 pt-2">
              <div className="small text-muted">
                Sudah punya akun?{" "}
                <Link
                  to="/login"
                  className="text-decoration-none fw-semibold"
                  style={{ color: "#004D56" }}
                >
                  Masuk di sini
                </Link>
              </div>

              <Button
                type="submit"
                className="paradigma-register-btn px-5 py-2 fw-semibold"
              >
                Daftar Akun
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}

export default Register;