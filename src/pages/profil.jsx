import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  Row,
  Col,
  Table,
  Button,
  Badge,
  Alert,
} from "react-bootstrap";
import AppNavbar from "../components/AppNavbar";
import { KEYS, ROLES, getPermissions } from "../utils/paradigmaStore";

const STATUS_DISetujui = "Disetujui";
const STATUS_DITOLAK = "Ditolak";
const STATUS_PENDING = "Menunggu Persetujuan";

function ProfilPage() {
  const [users, setUsers] = useState([]);
  const [info, setInfo] = useState("");

  const currentUser = JSON.parse(localStorage.getItem(KEYS.CURRENT_USER) || "null");
  const role = currentUser?.role || ROLES.KADER;
  const perms = getPermissions(role);
  const isAdmin = role === ROLES.ADMIN;

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem(KEYS.USERS) || "[]");
    setUsers(Array.isArray(savedUsers) ? savedUsers : []);
  }, []);

  const handleUpdateAcc = (userId, nextStatus) => {
    const updated = users.map((u) =>
      String(u.id) === String(userId) ? { ...u, statusAcc: nextStatus } : u
    );
    setUsers(updated);
    localStorage.setItem(KEYS.USERS, JSON.stringify(updated));
    setInfo(`Status akun berhasil diubah menjadi "${nextStatus}".`);
  };

  const getAccBadgeClass = (status) => {
    if (status === STATUS_DISetujui) return "is-disetujui";
    if (status === STATUS_DITOLAK) return "is-ditolak";
    return "is-pending";
  };

  const daftarPengguna = users.filter((u) => u.role !== ROLES.ADMIN);

  return (
    <AppNavbar>
      <style>{`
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
        .paradigma-table tbody tr:hover {
          background-color: #F7FCFB;
        }
        .paradigma-panel-card .badge.paradigma-pill-role {
          background-color: #E7FAF9 !important;
          background-image: none !important;
          color: #004D56 !important;
          border: 1px solid rgba(0, 77, 86, 0.18) !important;
          font-weight: 600;
          padding: 5px 11px;
        }
        .paradigma-panel-card .badge.paradigma-pill-acc {
          background-image: none !important;
          font-weight: 600;
          padding: 5px 11px;
        }
        .paradigma-panel-card .badge.paradigma-pill-acc.is-disetujui {
          background-color: #E8F7EE !important;
          color: #157347 !important;
          border: 1px solid #BDE5CC !important;
        }
        .paradigma-panel-card .badge.paradigma-pill-acc.is-pending {
          background-color: #FDF4E3 !important;
          color: #9A6700 !important;
          border: 1px solid #F3D999 !important;
        }
        .paradigma-panel-card .badge.paradigma-pill-acc.is-ditolak {
          background-color: #FDECEC !important;
          color: #B02A37 !important;
          border: 1px solid #F5C2C7 !important;
        }
        .paradigma-panel-card .btn.paradigma-acc-btn {
          background-color: #004D56 !important;
          background-image: none !important;
          border: 1px solid #004D56 !important;
          color: #ffffff !important;
          font-weight: 600;
        }
        .paradigma-panel-card .btn.paradigma-acc-btn:hover,
        .paradigma-panel-card .btn.paradigma-acc-btn:focus {
          background-color: #00383F !important;
          border-color: #00383F !important;
          color: #ffffff !important;
        }
        .paradigma-panel-card .btn.paradigma-tolak-btn {
          background-color: #FFF5F5 !important;
          background-image: none !important;
          border: 1px solid rgba(220, 53, 69, 0.38) !important;
          color: #DC3545 !important;
          font-weight: 600;
        }
        .paradigma-panel-card .btn.paradigma-tolak-btn:hover,
        .paradigma-panel-card .btn.paradigma-tolak-btn:focus {
          background-color: #FDECEC !important;
          color: #B02A37 !important;
        }
        .paradigma-avatar-circle {
          width: 48px;
          height: 48px;
          border-radius: 999px;
          background-color: #E7FAF9;
          color: #004D56;
          font-weight: 700;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
      `}</style>

      <Container fluid className="px-0">
        <div className="mb-4">
          <h4 className="fw-bold mb-1" style={{ color: "#004D56" }}>
            {isAdmin ? "Persetujuan Akun Pengguna" : "Profil Pengguna"}
          </h4>
          <p className="text-muted small mb-0">
            {isAdmin
              ? "Kelola persetujuan pendaftaran akun Kader Posyandu dan Petugas Pelayanan"
              : "Informasi akun dan hak akses peran aktif"}
          </p>
        </div>

        {info && (
          <Alert
            variant="success"
            dismissible
            onClose={() => setInfo("")}
            className="rounded-3"
          >
            {info}
          </Alert>
        )}

        {isAdmin && perms.canApproveUsers ? (
          <Card className="paradigma-panel-card bg-white shadow-sm">
            <Card.Body className="p-3 p-sm-4">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <h6 className="fw-bold mb-0" style={{ color: "#004D56" }}>
                  Daftar Akun Pengguna
                </h6>
                <small className="text-muted">
                  Login sebagai: <strong>{currentUser?.email || "-"}</strong>
                </small>
              </div>

              <Table responsive hover className="paradigma-table mb-0 align-middle">
                <thead>
                  <tr>
                    <th style={{ width: "52px" }}>No</th>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>Peran</th>
                    <th>Tanggal Daftar</th>
                    <th>Status ACC</th>
                    <th className="text-end" style={{ width: "1%" }}>
                      Aksi ACC
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {daftarPengguna.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center text-muted py-5">
                        Belum ada akun pengguna yang terdaftar.
                      </td>
                    </tr>
                  ) : (
                    daftarPengguna.map((u, idx) => (
                      <tr key={u.id}>
                        <td className="text-muted small">{idx + 1}</td>
                        <td className="fw-semibold" style={{ color: "#004D56" }}>
                          {u.nama}
                        </td>
                        <td className="small">{u.email}</td>
                        <td>
                          <Badge pill bg="" className="paradigma-pill-role">
                            {u.role}
                          </Badge>
                        </td>
                        <td className="small text-nowrap">{u.terdaftarPada || "-"}</td>
                        <td>
                          <Badge
                            pill
                            bg=""
                            className={`paradigma-pill-acc ${getAccBadgeClass(u.statusAcc)}`}
                          >
                            {u.statusAcc || STATUS_PENDING}
                          </Badge>
                        </td>
                        <td>
                          <div className="d-flex flex-nowrap justify-content-end gap-1">
                            <Button
                              size="sm"
                              className="paradigma-acc-btn rounded-pill px-3"
                              onClick={() => handleUpdateAcc(u.id, STATUS_DISetujui)}
                            >
                              ACC
                            </Button>
                            <Button
                              size="sm"
                              className="paradigma-tolak-btn rounded-pill px-3"
                              onClick={() => handleUpdateAcc(u.id, STATUS_DITOLAK)}
                            >
                              Tolak
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        ) : (
          <Row className="g-4">
            <Col md={6}>
              <Card className="paradigma-panel-card bg-white shadow-sm h-100">
                <Card.Body className="p-3 p-sm-4">
                  <div className="d-flex align-items-center gap-3 mb-4">
                    <div className="paradigma-avatar-circle">
                      {(currentUser?.nama || role).charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1" style={{ color: "#004D56" }}>
                        {currentUser?.nama || "-"}
                      </h6>
                      <Badge pill bg="" className="paradigma-pill-role">
                        {role}
                      </Badge>
                    </div>
                  </div>

                  <div className="mb-3">
                    <small className="text-muted d-block">Nama Lengkap</small>
                    <span className="fw-semibold" style={{ color: "#004D56" }}>
                      {currentUser?.nama || "-"}
                    </span>
                  </div>
                  <div>
                    <small className="text-muted d-block">Email</small>
                    <span className="small">{currentUser?.email || "-"}</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="paradigma-panel-card bg-white shadow-sm h-100">
                <Card.Body className="p-3 p-sm-4">
                  <h6 className="fw-bold mb-3" style={{ color: "#004D56" }}>
                    Hak Akses Peran
                  </h6>
                  <div className="d-flex flex-column gap-2 small">
                    <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
                      <span>Input &amp; Kelola Peserta</span>
                      <Badge
                        pill
                        bg=""
                        className={`paradigma-pill-acc ${
                          perms.canInputPeserta ? "is-disetujui" : "is-ditolak"
                        }`}
                      >
                        {perms.canInputPeserta ? "Diizinkan" : "Tidak"}
                      </Badge>
                    </div>
                    <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
                      <span>Input Skrining &amp; Riwayat</span>
                      <Badge
                        pill
                        bg=""
                        className={`paradigma-pill-acc ${
                          perms.canInputSkrining ? "is-disetujui" : "is-ditolak"
                        }`}
                      >
                        {perms.canInputSkrining ? "Diizinkan" : "Tidak"}
                      </Badge>
                    </div>
                    <div className="d-flex justify-content-between align-items-center py-2">
                      <span>Lihat Rekap &amp; Ekspor</span>
                      <Badge
                        pill
                        bg=""
                        className={`paradigma-pill-acc ${
                          perms.canViewRekapExport ? "is-disetujui" : "is-ditolak"
                        }`}
                      >
                        {perms.canViewRekapExport ? "Diizinkan" : "Tidak"}
                      </Badge>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </AppNavbar>
  );
}

export default ProfilPage;