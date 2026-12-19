import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Card, Alert, InputGroup } from "react-bootstrap";
import { KEYS, seedInitialData } from "../utils/paradigmaStore";
import logoIcon from "../assets/logo-icon.png";
import paradigmaText from "../assets/paradigma-text.png";
import loginBgAsset from "../assets/login-bg.png";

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
    <div className="paradigma-login-page min-vh-100 d-flex flex-column flex-lg-row">
      <style>{`
        .paradigma-login-left {
          background-color: #E7FAF9;
          color: #004D56;
        }
        .paradigma-login-right {
          background-color: #f6f4f5;
          background-image: url(${loginBgAsset});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }
        .paradigma-login-btn {
          background-color: #004D56;
          border-color: #004D56;
          color: #ffffff;
        }
        .paradigma-login-btn:hover,
        .paradigma-login-btn:focus {
          background-color: #00383F;
          border-color: #00383F;
          color: #ffffff;
        }
        .paradigma-login-card {
          max-width: 440px;
          width: 100%;
          border-radius: 22px;
          background-color: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(6px);
        }
      `}</style>

      {/* Panel Kiri: Brand PARADIGMA */}
      <div className="paradigma-login-left col-lg-6 d-flex flex-column align-items-center justify-content-center p-5 text-center">
        <Link to="/" className="text-decoration-none d-flex flex-column align-items-center gap-3">
          <img
            src={logoIcon}
            alt="Logo PARADIGMA"
            height="250"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <img
            src={paradigmaText}
            alt="PARADIGMA"
            height="100"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </Link>
        <p className="small mt-3 mb-0 opacity-75">
          Sistem Manajemen Data Posyandu • Desa Punggul, Sidoarjo
        </p>
      </div>

      {/* Panel Kanan: Background Aset + Card Form Login */}
      <div className="paradigma-login-right col-lg-6 d-flex align-items-center justify-content-center p-4 p-md-5">
        <Card className="paradigma-login-card border-0 shadow-lg p-4 p-sm-5">
          <div className="mb-4">
            <h4 className="fw-bold mb-1" style={{ color: "#004D56" }}>
              Selamat Datang
            </h4>
            <p className="text-muted small mb-0">
              Silakan masuk menggunakan akun Anda untuk mengakses sistem.
            </p>
          </div>

          {error && (
            <Alert variant="danger" className="py-2 small">
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="fw-medium small">Email</Form.Label>
              <Form.Control
                name="email"
                type="email"
                placeholder="nama@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-medium small">Password</Form.Label>
              <Form.Control
                name="password"
                type="password"
                placeholder="Masukkan password"
                value={form.password}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-medium small">Kode Captcha</Form.Label>
              <div className="d-flex align-items-center gap-2 mb-2">
                <div
                  className="px-3 py-2 text-white fw-bold rounded user-select-none"
                  style={{
                    backgroundColor: "#004D56",
                    letterSpacing: "4px",
                    fontSize: "1.05rem",
                  }}
                >
                  {captchaCode}
                </div>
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

            <Button
              type="submit"
              className="paradigma-login-btn w-100 py-2 fw-semibold rounded-3"
            >
              Masuk
            </Button>
          </Form>

          <div className="text-center mt-3 small text-muted">
            Belum punya akun?{" "}
            <Link
              to="/register"
              className="text-decoration-none fw-semibold"
              style={{ color: "#004D56" }}
            >
              Daftar akun baru
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Login;