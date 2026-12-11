import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Card, Container, Alert, Badge } from "react-bootstrap";

const ROLE_OPTIONS = [
  "Kader Posyandu",
  "Petugas Pelayanan",
  "Admin / Desa",
];

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "Kader Posyandu",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password.trim()) {
      setError("Email dan password wajib diisi.");
      return;
    }

    // Jika ada akun dummy di localStorage dari Register, cek kecocokannya
    const savedUsers = JSON.parse(localStorage.getItem("dummy_users") || "[]");
    if (savedUsers.length > 0) {
      const matchedUser = savedUsers.find(
        (u) => u.email.toLowerCase() === form.email.trim().toLowerCase()
      );
      if (matchedUser && matchedUser.password !== form.password) {
        setError("Password tidak sesuai dengan akun terdaftar.");
        return;
      }
    }

    localStorage.setItem("token", "dummy-local-token");
    localStorage.setItem("paradigma_user_role", form.role);
    localStorage.setItem("paradigma_user_email", form.email.trim());

    navigate("/dashboard");
  };

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center py-4">
      <Container className="d-flex justify-content-center">
        <Card style={{ maxWidth: "430px", width: "100%" }} className="border-0 shadow-sm p-4">
          <div className="text-center mb-4">
            <Badge bg="info" text="dark" className="mb-2 px-3 py-2 rounded-pill">
              PARADIGMA • Pos 1 Ds. Punggul
            </Badge>
            <h4 className="fw-bold mb-1">Masuk ke PARADIGMA</h4>
            <p className="text-muted small mb-0">
              Sistem Pelayanan & Rekam Data Posyandu Terintegrasi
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
                placeholder="contoh@posyandu.id"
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
              <Form.Label className="fw-medium">Peran Pengguna (Simulasi)</Form.Label>
              <Form.Select name="role" value={form.role} onChange={handleChange}>
                {ROLE_OPTIONS.map((roleItem) => (
                  <option key={roleItem} value={roleItem}>
                    {roleItem}
                  </option>
                ))}
              </Form.Select>
              <Form.Text className="text-muted">
                Membantu menyesuaikan akses fitur saat pengujian antarmuka.
              </Form.Text>
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100 py-2 fw-semibold">
              Masuk
            </Button>
          </Form>

          <div className="text-center mt-3 small text-muted">
            Belum punya akun simulasi?{" "}
            <Link to="/register" className="text-decoration-none fw-medium">
              Daftar di sini
            </Link>
          </div>
        </Card>
      </Container>
    </div>
  );
}

export default Login;