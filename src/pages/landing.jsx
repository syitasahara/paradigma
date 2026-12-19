import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import logoIcon from "../assets/logo-icon.png";
import paradigmaText from "../assets/paradigma-text.png";
import heroLaptopMockup from "../assets/hero-laptop-mockup.png";

const FITUR_UTAMA = [
  {
    kode: "REG",
    judul: "Registrasi Peserta",
    deskripsi: "Pencatatan data dasar & riwayat keluarga dengan cepat dan rapi.",
    icon: "reg",
  },
  {
    kode: "ALUR",
    judul: "Status Pelayanan",
    deskripsi: "Pemantauan tahapan pelayanan peserta secara teratur dan jelas.",
    icon: "alur",
  },
  {
    kode: "SKR",
    judul: "Skrining Siklus Hidup",
    deskripsi: "Form skrining digital untuk ibu hamil, bayi, balita hingga lansia.",
    icon: "skr",
  },
  {
    kode: "EXP",
    judul: "Rekap & Ekspor Data",
    deskripsi: "Rekapitulasi kunjungan dan ekspor laporan siap pakai (CSV / PDF).",
    icon: "exp",
  },
];

const ALUR_PELAYANAN = [
  {
    tahap: "01",
    judul: "Registrasi",
    deskripsi: "Peserta didaftarkan atau dicari datanya sesuai kategori siklus hidup (ILP).",
  },
  {
    tahap: "02",
    judul: "Menunggu",
    deskripsi: "Status peserta terpantau rapi sebelum memasuki meja pemeriksaan.",
  },
  {
    tahap: "03",
    judul: "Skrining Digital",
    deskripsi: "Petugas mengisi hasil skrining serta catatan status tindak lanjut.",
  },
  {
    tahap: "04",
    judul: "Selesai & Rekap",
    deskripsi: "Riwayat kunjungan tersimpan otomatis dan siap direkap atau diekspor.",
  },
];

const TIM_PARADIGMA = [
  { peran: "Project Manager", nama: "Ahmad Daffa Fachriansyah" },
  { peran: "System Analyst", nama: "Nafila Arinda" },
  { peran: "UI/UX Design", nama: "M. Agus Avi Rianto" },
  { peran: "Frontend Dev", nama: "Masyita Ika Sahara" },
  { peran: "Backend Dev", nama: "Dinara Aulia S. & Surya Hanjaya" },
  { peran: "Quality Assurance", nama: "Yanti Aisyah" },
];

function BrandAssets({ light = false }) {
  return (
    <div className="d-flex align-items-center gap-2">
      <img
        src={logoIcon}
        alt="Logo PARADIGMA"
        height="45"
        className={light ? "paradigma-logo-light" : ""}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
      <img
        src={paradigmaText}
        alt="PARADIGMA"
        height="45"
        className={light ? "paradigma-logo-light" : ""}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    </div>
  );
}

function FeatureIcon({ type }) {
  switch (type) {
    case "reg":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <circle cx="10" cy="13" r="1.5" />
          <path d="M8 17c.5-1 1.5-1.5 2-1.5s1.5.5 2 1.5" />
        </svg>
      );
    case "alur":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M8.5 11l7-3.5M8.5 13l7 4" />
        </svg>
      );
    case "skr":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4.8 2.3A2 2 0 0 0 3 4.3V9a6 6 0 0 0 12 0V4.3a2 2 0 0 0-1.8-2" />
          <path d="M9 15v2a5 5 0 0 0 10 0v-2" />
          <circle cx="19" cy="13" r="1.5" />
        </svg>
      );
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 3v18h18" />
          <path d="M7 15v3M12 11v7M17 7v11" />
        </svg>
      );
  }
}

function LandingPage() {
  return (
    <div className="paradigma-landing min-vh-100 d-flex flex-column">
      <style>{`
        .paradigma-landing {
          background-color: #E7FAF9;
          color: #004D56;
          font-family: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
        }
        .paradigma-teal-text {
          color: #004D56;
        }
        .paradigma-navbar {
          background-color: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid rgba(0, 77, 86, 0.1);
        }
        .paradigma-nav-link {
          color: #004D56;
          font-weight: 600;
          font-size: 0.9rem;
          text-decoration: none;
          transition: opacity 0.2s ease;
        }
        .paradigma-nav-link:hover {
          opacity: 0.72;
        }
        .paradigma-btn-primary {
          background-color: #004D56;
          border: 1.5px solid #004D56;
          color: #ffffff;
          transition: all 0.2s ease;
        }
        .paradigma-btn-primary:hover,
        .paradigma-btn-primary:focus {
          background-color: #00383F;
          border-color: #00383F;
          color: #ffffff;
          transform: translateY(-1px);
          box-shadow: 0 8px 18px rgba(0, 77, 86, 0.22);
        }
        .paradigma-btn-outline {
          background-color: transparent;
          border: 1.5px solid #004D56;
          color: #004D56;
          transition: all 0.2s ease;
        }
        .paradigma-btn-outline:hover,
        .paradigma-btn-outline:focus {
          background-color: #004D56;
          border-color: #004D56;
          color: #ffffff;
        }
        .paradigma-hero {
          background: linear-gradient(180deg, #E7FAF9 0%, #DFF5F3 100%);
        }
        .paradigma-badge {
          background-color: #ffffff;
          color: #004D56;
          border: 1px solid rgba(0, 77, 86, 0.15);
          box-shadow: 0 2px 10px rgba(0, 77, 86, 0.05);
        }
        .paradigma-mockup-frame {
          border: 1px solid rgba(0, 77, 86, 0.1);
          border-radius: 24px;
          padding: 16px;
        }
        .paradigma-card {
          background-color: #ffffff;
          border: 1px solid rgba(0, 77, 86, 0.1);
          border-radius: 18px;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .paradigma-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 28px rgba(0, 77, 86, 0.1) !important;
        }
        .paradigma-icon-box {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background-color: #004D56;
          color: #E7FAF9;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .paradigma-step-card {
          position: relative;
          background-color: #ffffff;
          border: 1px solid rgba(0, 77, 86, 0.1);
          border-radius: 18px;
          height: 100%;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .paradigma-step-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 28px rgba(0, 77, 86, 0.1) !important;
        }
        .paradigma-step-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background-color: #E7FAF9;
          color: #004D56;
          font-weight: 800;
          font-size: 0.95rem;
          border: 1px solid rgba(0, 77, 86, 0.15);
          margin-bottom: 14px;
        }
        .paradigma-section-label {
          color: #004D56;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }
        .paradigma-logo-light {
          filter: brightness(0) invert(1);
        }
        .paradigma-footer {
          background-color: #004D56;
          color: #E7FAF9;
        }
        .paradigma-gold-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(212, 180, 106, 0.75), transparent);
        }
      `}</style>

      {/* Navbar */}
      <header className="paradigma-navbar sticky-top">
        <Container className="py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
          <Link to="/" className="text-decoration-none">
            <BrandAssets />
          </Link>

          <nav className="d-flex align-items-center gap-4">
            <a href="#fitur" className="paradigma-nav-link">
              Fitur
            </a>
            <a href="#alur-layanan" className="paradigma-nav-link">
              Alur Layanan
            </a>
            <Button
              as={Link}
              to="/login"
              className="paradigma-btn-primary rounded-pill px-4 py-2 small fw-semibold"
            >
              Masuk
            </Button>
          </nav>
        </Container>
      </header>

      {/* Hero Section */}
      <section className="paradigma-hero py-5">
        <Container className="py-lg-4">
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="paradigma-badge d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 small fw-semibold mb-3">
                <span
                  className="rounded-circle d-inline-block"
                  style={{ width: 8, height: 8, backgroundColor: "#003940" }}
                />
                Posyandu Pos 1 • Desa Punggul, Sidoarjo
              </span>

              <h1
                className="fw-bold paradigma-teal-text mb-3"
                style={{lineHeight: 1 }}
              >
                Pelayanan, Pemantauan &amp; Rekam Data Posyandu Terintegrasi
              </h1>

              <p className="fs-6 paradigma-teal-text opacity-75 mb-4" style={{ lineHeight: 1.7 }}>
                PARADIGMA membantu kader dan petugas kesehatan mengelola data peserta siklus
                hidup, skrining digital, serta rekapitulasi laporan secara lebih cepat, rapi,
                dan mudah digunakan.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Button
                  as={Link}
                  to="/login"
                  className="paradigma-btn-primary rounded-pill px-4 py-2 fw-semibold"
                >
                  Mulai Layanan
                </Button>
              </div>
            </Col>

            <Col lg={6} className="text-center">
              <div className="paradigma-mockup-frame w-100">
                <img
                  src={heroLaptopMockup}
                  alt="Tampilan Aplikasi PARADIGMA"
                  className="img-fluid rounded-3"
                  style={{ maxHeight: "360px", objectFit: "contain" }}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Fitur Utama */}
      <section id="fitur" className="bg-white py-5" style={{ scrollMarginTop: "80px" }}>
        <Container>
          <div className="text-center mb-5">
            <div className="paradigma-section-label mb-1">Fitur Utama</div>
            <h2 className="fw-bold paradigma-teal-text mb-2">
              Solusi Digital untuk Layanan Posyandu
            </h2>
            <p className="text-muted small mx-auto mb-0" style={{ maxWidth: "560px" }}>
              Dirancang agar pencatatan peserta, skrining, dan pembuatan laporan berjalan lebih
              terstruktur tanpa pencatatan berulang.
            </p>
          </div>

          <Row className="g-4">
            {FITUR_UTAMA.map((item) => (
              <Col sm={6} lg={3} key={item.kode}>
                <Card className="paradigma-card h-100 shadow-sm">
                  <Card.Body className="p-4">
                    <div className="paradigma-icon-box mb-3">
                      <FeatureIcon type={item.icon} />
                    </div>
                    <h6 className="fw-bold mb-2 paradigma-teal-text">{item.judul}</h6>
                    <p className="text-muted small mb-0" style={{ lineHeight: 1.6 }}>
                      {item.deskripsi}
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Alur Pelayanan Posyandu */}
      <section
        id="alur-layanan"
        className="py-5 bg-white border-top border-bottom"
        style={{ scrollMarginTop: "80px", borderColor: "rgba(0, 77, 86, 0.08)" }}
      >
        <Container>
          <div className="text-center mb-5">
            <div className="paradigma-section-label mb-1">Alur Pelayanan</div>
            <h2 className="fw-bold paradigma-teal-text mb-2">
              Empat Tahapan Layanan Posyandu
            </h2>
            <p className="text-muted small mx-auto mb-0" style={{ maxWidth: "560px" }}>
              Mulai dari kedatangan peserta hingga penyimpanan riwayat dan rekap data bulanan.
            </p>
          </div>

          <Row className="g-4">
            {ALUR_PELAYANAN.map((item) => (
              <Col sm={6} lg={3} key={item.tahap}>
                <div className="paradigma-step-card p-4 shadow-sm">
                  <div className="paradigma-step-number">{item.tahap}</div>
                  <h6 className="fw-bold paradigma-teal-text mb-2">{item.judul}</h6>
                  <p className="text-muted small mb-0" style={{ lineHeight: 1.6 }}>
                    {item.deskripsi}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer className="paradigma-footer mt-auto pt-5 pb-3">
        <Container>
          <Row className="g-4 pb-4">
            <Col md={5}>
              <div className="mb-3">
                <BrandAssets light />
              </div>
              <p className="small mb-2 opacity-90">
                Pelayanan, Pemantauan &amp; Rekam Data Posyandu Terintegrasi
              </p>
              <div className="small opacity-75">
                Desa Punggul, Kec. Gedangan, Kab. Sidoarjo
              </div>
            </Col>

            <Col md={7}>
              <h6
                className="fw-bold text-uppercase mb-3"
                style={{ letterSpacing: "0.8px", color: "#D4B46A" }}
              >
                PARADIGMA Team
              </h6>
              <Row className="g-2 small">
                {TIM_PARADIGMA.map((anggota) => (
                  <Col sm={6} key={anggota.peran}>
                    <div className="d-flex justify-content-between gap-2 border-bottom border-light border-opacity-10 pb-1">
                      <span className="opacity-75">{anggota.peran}</span>
                      <span className="fw-semibold text-end">{anggota.nama}</span>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>

          <div className="paradigma-gold-line my-2" />

          <div className="pt-2 d-flex flex-wrap justify-content-between align-items-center small opacity-75">
            <span>Universitas Negeri Surabaya - Fakultas Teknik</span>
            <span>PARADIGMA © 2026</span>
          </div>
        </Container>
      </footer>
    </div>
  );
}

export default LandingPage;