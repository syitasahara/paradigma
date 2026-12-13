import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Form, Button, Card, Container, Alert, Badge } from "react-bootstrap";
import { KEYS, ROLES, seedInitialData } from "../utils/paradigmaStore";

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
      statusAcc: "Menunggu ACC",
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
      "Pendaftaran berhasil! Akun Anda berstatus 'Menunggu ACC' dan akan aktif setelah disetujui Admin."
    );
  };

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center py-4">
      <Container className="d-flex justify-content-center">
        <Card style={{ maxWidth: "450px", width: "100%" }} className="border-0 shadow-sm p-4">
          <div className="text-center mb-4">
            <Badge bg="success" className="mb-2 px-3 py-2 rounded-pill">
              PARADIGMA • Registrasi Akun
            </Badge>
            <h4 className="fw-bold mb-1">Buat Akun Pengguna</h4>
            <p className="text-muted small mb-0">
              Akun baru memerlukan persetujuan (ACC) Admin sebelum digunakan
            </p>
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
            <Form.Group className="mb-3">
              <Form.Label className="fw-medium">Nama Lengkap</Form.Label>
              <Form.Control
                name="nama"
                placeholder="Masukkan nama lengkap"
                value={form.nama}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-medium">Email</Form.Label>
              <Form.Control
                name="email"
                type="email"
                placeholder="nama@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-medium">Peran</Form.Label>
              <Form.Select name="role" value={form.role} onChange={handleChange}>
                <option value={ROLES.KADER}>{ROLES.KADER} (Lihat Rekap & Ekspor)</option>
                <option value={ROLES.PETUGAS}>{ROLES.PETUGAS} (Input & Kelola Data)</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-medium">Password</Form.Label>
              <Form.Control
                name="password"
                type="password"
                placeholder="Buat password"
                value={form.password}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-medium">Konfirmasi Password</Form.Label>
              <Form.Control
                name="konfirmasiPassword"
                type="password"
                placeholder="Ulangi password"
                value={form.konfirmasiPassword}
                onChange={handleChange}
              />
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100 py-2 fw-semibold">
              Daftar Akun
            </Button>
          </Form>

          <div className="text-center mt-3 small text-muted">
            Sudah punya akun?{" "}
            <Link to="/login" className="text-decoration-none fw-medium">
              Masuk di sini
            </Link>
          </div>
        </Card>
      </Container>
    </div>
  );
}

export default Register;