import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Card, Container, Alert, Badge, InputGroup } from "react-bootstrap";
import { KEYS, seedInitialData } from "../utils/paradigmaStore";

function generateCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 5; i += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    captchaInput: "",
  });
  const [captchaCode, setCaptchaCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    seedInitialData();
    setCaptchaCode(generateCaptcha());
  }, []);

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setForm((prev) => ({ ...prev, captchaInput: "" }));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password.trim() || !form.captchaInput.trim()) {
      setError("Email, password, dan kode captcha wajib diisi.");
      return;
    }

    if (form.captchaInput.trim().toUpperCase() !== captchaCode.toUpperCase()) {
      setError("Kode captcha tidak sesuai. Silakan coba lagi.");
      refreshCaptcha();
      return;
    }

    const users = JSON.parse(localStorage.getItem(KEYS.USERS) || "[]");
    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === form.email.trim().toLowerCase()
    );

    if (!matchedUser || matchedUser.password !== form.password) {
      setError("Email atau password tidak valid.");
      refreshCaptcha();
      return;
    }

    if (matchedUser.statusAcc !== "Disetujui") {
      setError(
        `Akun Anda berstatus "${matchedUser.statusAcc}". Menunggu persetujuan (ACC) dari Admin.`
      );
      refreshCaptcha();
      return;
    }

    localStorage.setItem(KEYS.TOKEN, "paradigma-session-active");
    localStorage.setItem(
      KEYS.CURRENT_USER,
      JSON.stringify({
        id: matchedUser.id,
        nama: matchedUser.nama,
        email: matchedUser.email,
        role: matchedUser.role,
        statusAcc: matchedUser.statusAcc,
      })
    );

    navigate("/dashboard");
  };

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center py-4">
      <Container className="d-flex justify-content-center">
        <Card style={{ maxWidth: "430px", width: "100%" }} className="border-0 shadow-sm p-4">
          <div className="text-center mb-4">
            <Badge bg="success" className="mb-2 px-3 py-2 rounded-pill">
              PARADIGMA • Posyandu
            </Badge>
            <h4 className="fw-bold mb-1">Masuk ke Sistem</h4>
            <p className="text-muted small mb-0">
              Pelayanan, Pemantauan & Rekam Data Posyandu
            </p>
          </div>

          {error && (
            <Alert variant="danger" className="py-2 small">
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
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
              <Form.Label className="fw-medium">Password</Form.Label>
              <Form.Control
                name="password"
                type="password"
                placeholder="Masukkan password"
                value={form.password}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-medium">Kode Captcha</Form.Label>
              <div className="d-flex align-items-center gap-2 mb-2">
                <div
                  className="px-3 py-2 bg-dark text-white fw-bold rounded user-select-none"
                  style={{ letterSpacing: "4px", fontSize: "1.05rem" }}
                >
                  {captchaCode}
                </div>
                <Button
                  type="button"
                  variant="outline-secondary"
                  size="sm"
                  onClick={refreshCaptcha}
                >
                  Ganti Kode
                </Button>
              </div>
              <InputGroup>
                <Form.Control
                  name="captchaInput"
                  placeholder="Ketik ulang kode captcha di atas"
                  value={form.captchaInput}
                  onChange={handleChange}
                />
              </InputGroup>
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100 py-2 fw-semibold">
              Masuk
            </Button>
          </Form>

          <div className="text-center mt-3 small text-muted">
            Belum punya akun?{" "}
            <Link to="/register" className="text-decoration-none fw-medium">
              Daftar akun baru
            </Link>
          </div>

          <div className="mt-3 pt-3 border-top small text-muted">
            <div className="fw-semibold mb-1">Akun simulasi awal:</div>
            <div>Admin: <code>admin@paradigma.id</code> / <code>admin123</code></div>
            <div>Petugas: <code>petugas@paradigma.id</code> / <code>123</code></div>
            <div>Kader: <code>kader@paradigma.id</code> / <code>123</code></div>
          </div>
        </Card>
      </Container>
    </div>
  );
}

export default Login;