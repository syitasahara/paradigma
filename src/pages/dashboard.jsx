import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Table, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import { KEYS, ROLES, SIKLUS_HIDUP, getPermissions } from "../utils/paradigmaStore";

function StatIcon({ type }) {
  switch (type) {
    case "peserta":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "selesai":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    case "skrining":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8M8 17h5" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
  }
}

function Dashboard() {
  const [pesertaList, setPesertaList] = useState([]);
  const [skriningList, setSkriningList] = useState([]);

  const currentUser = JSON.parse(localStorage.getItem(KEYS.CURRENT_USER) || "null");
  const role = currentUser?.role || ROLES.KADER;
  const perms = getPermissions(role);

  useEffect(() => {
    const savedPeserta = JSON.parse(localStorage.getItem(KEYS.PESERTA) || "[]");
    const savedSkrining = JSON.parse(localStorage.getItem(KEYS.SKRINING) || "[]");
    setPesertaList(Array.isArray(savedPeserta) ? savedPeserta : []);
    setSkriningList(Array.isArray(savedSkrining) ? savedSkrining : []);
  }, []);

  const totalPeserta = pesertaList.length;
  const totalSelesai = pesertaList.filter((p) => p.status === "Selesai").length;
  const perluRujukan = skriningList.filter((s) =>
    (s.tindakLanjut || "").toLowerCase().includes("rujukan")
  ).length;

  const statCards = [
    {
      key: "peserta",
      label: "Peserta Terdaftar",
      value: totalPeserta,
      bgIcon: "#FDECEF",
      colorIcon: "#004D56",
      valueColor: "#004D56",
    },
    {
      key: "selesai",
      label: "Pelayanan Selesai",
      value: totalSelesai,
      bgIcon: "#E7F4F6",
      colorIcon: "#004D56",
      valueColor: "#157347",
    },
    {
      key: "skrining",
      label: "Total Skrining Tercatat",
      value: skriningList.length,
      bgIcon: "#FDF4E3",
      colorIcon: "#9A6700",
      valueColor: "#004D56",
    },
    {
      key: "rujukan",
      label: "Perlu Rujukan Faskes",
      value: perluRujukan,
      bgIcon: "#E8F7EE",
      colorIcon: "#157347",
      valueColor: "#B02A37",
    },
  ];

  const getStatusClass = (status) => {
    if (status === "Selesai") return "is-selesai";
    if (status === "Skrining") return "is-skrining";
    if (status === "Menunggu") return "is-menunggu";
    return "is-default";
  };

  return (
    <AppNavbar>
      <style>{`
        .paradigma-stat-card {
          border-radius: 16px;
          border: 1px solid rgba(0, 77, 86, 0.08);
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        .paradigma-stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(0, 77, 86, 0.08) !important;
        }
        .paradigma-stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .paradigma-panel-card {
          border-radius: 16px;
          border: 1px solid rgba(0, 77, 86, 0.08);
        }
        .paradigma-table {
          border-collapse: separate;
          border-spacing: 0;
        }
        .paradigma-table thead th {
          background-color: #F4FBF9 !important;
          color: #004D56;
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.45px;
          border-top: 1px solid rgba(0, 77, 86, 0.1);
          border-bottom: 1px solid rgba(0, 77, 86, 0.14) !important;
          padding: 11px 14px;
          white-space: nowrap;
        }
        .paradigma-table thead th:first-child {
          border-top-left-radius: 10px;
        }
        .paradigma-table thead th:last-child {
          border-top-right-radius: 10px;
        }
        .paradigma-table tbody td {
          padding: 12px 14px;
          border-bottom: 1px solid rgba(0, 77, 86, 0.07);
        }
        .paradigma-table tbody tr:last-child td {
          border-bottom: none;
        }
        .paradigma-table tbody tr {
          transition: background-color 0.15s ease;
        }
        .paradigma-table tbody tr:hover {
          background-color: #F7FCFB;
        }
        .paradigma-progress-track {
          height: 7px;
          border-radius: 999px;
          background-color: #E7FAF9;
          overflow: hidden;
          width: 88px;
          flex-shrink: 0;
        }
        .paradigma-progress-fill {
          height: 100%;
          border-radius: 999px;
          background-color: #004D56;
          transition: width 0.25s ease;
        }
        .paradigma-panel-card .badge.paradigma-pill-total {
          background-color: #E7FAF9 !important;
          background-image: none !important;
          color: #004D56 !important;
          border: 1px solid rgba(0, 77, 86, 0.14) !important;
          font-weight: 600;
          padding: 5px 10px;
        }
        .paradigma-panel-card .badge.paradigma-pill-kat {
          background-color: #F4FBF9 !important;
          background-image: none !important;
          color: #004D56 !important;
          border: 1px solid rgba(0, 77, 86, 0.16) !important;
          font-weight: 500;
          padding: 5px 10px;
        }
        .paradigma-panel-card .badge.paradigma-pill-status {
          background-image: none !important;
          font-weight: 600;
          padding: 5px 10px;
        }
        .paradigma-panel-card .badge.paradigma-pill-status.is-selesai {
          background-color: #E8F7EE !important;
          color: #157347 !important;
          border: 1px solid #BDE5CC !important;
        }
        .paradigma-panel-card .badge.paradigma-pill-status.is-skrining {
          background-color: #FDF4E3 !important;
          color: #9A6700 !important;
          border: 1px solid #F3D999 !important;
        }
        .paradigma-panel-card .badge.paradigma-pill-status.is-menunggu {
          background-color: #E7FAF9 !important;
          color: #004D56 !important;
          border: 1px solid #B7E7E4 !important;
        }
        .paradigma-panel-card .badge.paradigma-pill-status.is-default {
          background-color: #F1F3F5 !important;
          color: #495057 !important;
          border: 1px solid #DEE2E6 !important;
        }
      `}</style>

      <Container fluid className="px-0">
        {/* Header */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1" style={{ color: "#004D56" }}>
              Dashboard Kegiatan Posyandu
            </h4>
            <p className="text-muted small mb-0">
              Pemantauan layanan siklus hidup, skrining, dan tindak lanjut
            </p>
          </div>

          {perms.canInputPeserta && (
            <Button
              as={Link}
              to="/peserta"
              size="sm"
              className="border-0 px-4 py-2 fw-semibold rounded-pill"
              style={{ backgroundColor: "#004D56" }}
            >
              + Registrasi Peserta
            </Button>
          )}
        </div>

        {/* Kartu Ringkasan */}
        <Row className="g-3 mb-4">
          {statCards.map((card) => (
            <Col sm={6} xl={3} key={card.key}>
              <Card className="paradigma-stat-card bg-white shadow-sm h-100">
                <Card.Body className="p-3 p-sm-4 d-flex align-items-center">
                  <div className="d-flex align-items-center gap-3 w-100">
                    <div
                      className="paradigma-stat-icon"
                      style={{ backgroundColor: card.bgIcon, color: card.colorIcon }}
                    >
                      <StatIcon type={card.key} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-muted small fw-medium text-truncate">
                        {card.label}
                      </div>
                      <h3 className="fw-bold mt-1 mb-0" style={{ color: card.valueColor }}>
                        {card.value}
                      </h3>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Tabel Ringkasan */}
        <Row className="g-4">
          <Col lg={5}>
            <Card className="paradigma-panel-card bg-white shadow-sm h-100">
              <Card.Body className="p-3 p-sm-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold mb-0" style={{ color: "#004D56" }}>
                    Sebaran Peserta per Siklus Hidup
                  </h6>
                  <Badge pill bg="" className="paradigma-pill-total">
                    {totalPeserta} total
                  </Badge>
                </div>

                <Table responsive className="paradigma-table mb-0 align-middle">
                  <thead>
                    <tr>
                      <th>Kategori</th>
                      <th>Proporsi</th>
                      <th className="text-end">Jumlah</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIKLUS_HIDUP.map((kat) => {
                      const count = pesertaList.filter((p) => p.kategori === kat).length;
                      const pct =
                        totalPeserta > 0 ? Math.round((count / totalPeserta) * 100) : 0;

                      return (
                        <tr key={kat}>
                          <td className="fw-medium" style={{ color: "#004D56" }}>
                            {kat}
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <div className="paradigma-progress-track">
                                <div
                                  className="paradigma-progress-fill"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span className="text-muted small" style={{ minWidth: "34px" }}>
                                {pct}%
                              </span>
                            </div>
                          </td>
                          <td className="text-end fw-bold" style={{ color: "#004D56" }}>
                            {count}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={7}>
            <Card className="paradigma-panel-card bg-white shadow-sm h-100">
              <Card.Body className="p-3 p-sm-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold mb-0" style={{ color: "#004D56" }}>
                    Status Tahapan Peserta Terbaru
                  </h6>
                  {perms.canInputPeserta && (
                    <Link
                      to="/peserta"
                      className="small fw-semibold text-decoration-none"
                      style={{ color: "#004D56" }}
                    >
                      Lihat Semua Peserta →
                    </Link>
                  )}
                </div>

                <Table responsive className="paradigma-table mb-0 align-middle">
                  <thead>
                    <tr>
                      <th style={{ width: "56px" }}>No</th>
                      <th>Nama Peserta</th>
                      <th>Siklus Hidup</th>
                      <th className="text-end">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pesertaList.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center text-muted py-5">
                          Belum ada data peserta terdaftar.
                        </td>
                      </tr>
                    ) : (
                      pesertaList
                        .slice(-5)
                        .reverse()
                        .map((item, idx) => (
                          <tr key={item.id}>
                            <td className="text-muted small">{idx + 1}</td>
                            <td className="fw-semibold" style={{ color: "#004D56" }}>
                              {item.nama}
                            </td>
                            <td>
                              <Badge pill bg="" className="paradigma-pill-kat">
                                {item.kategori}
                              </Badge>
                            </td>
                            <td className="text-end">
                              <Badge
                                pill
                                bg=""
                                className={`paradigma-pill-status ${getStatusClass(item.status)}`}
                              >
                                {item.status}
                              </Badge>
                            </td>
                          </tr>
                        ))
                    )}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </AppNavbar>
  );
}

export default Dashboard;