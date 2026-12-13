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
      u.id === userId ? { ...u, statusAcc: nextStatus } : u
    );
    setUsers(updated);
    localStorage.setItem(KEYS.USERS, JSON.stringify(updated));
    setInfo(`Status akun berhasil diubah menjadi "${nextStatus}".`);
  };

  const accBadge = (status) => {
    if (status === "Disetujui") return "success";
    if (status === "Ditolak") return "danger";
    return "warning";
  };

  return (
    <div className="bg-light min-vh-100">
      <AppNavbar />

      <Container className="py-4">
        <div className="mb-4">
          <h4 className="fw-bold mb-1">
            {isAdmin ? "Persetujuan (ACC) Akun Pengguna" : "Profil Pengguna"}
          </h4>
          <p className="text-muted small mb-0">
            {isAdmin
              ? "Kelola persetujuan pendaftaran akun Kader Posyandu dan Petugas Pelayanan"
              : "Informasi akun dan hak akses peran aktif"}
          </p>
        </div>

        {info && (
          <Alert variant="success" dismissible onClose={() => setInfo("")}>
            {info}
          </Alert>
        )}

        {isAdmin && perms.canApproveUsers ? (
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0">Daftar Akun Pengguna</h6>
                <small className="text-muted">Login sebagai: {currentUser?.email}</small>
              </div>

              <Table responsive hover className="mb-0 align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>Peran</th>
                    <th>Tanggal Daftar</th>
                    <th>Status ACC</th>
                    <th>Aksi ACC</th>
                  </tr>
                </thead>
                <tbody>
                  {users.filter((u) => u.role !== ROLES.ADMIN).length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center text-muted py-4">
                        Belum ada akun pengguna yang terdaftar.
                      </td>
                    </tr>
                  ) : (
                    users
                      .filter((u) => u.role !== ROLES.ADMIN)
                      .map((u, idx) => (
                        <tr key={u.id}>
                          <td>{idx + 1}</td>
                          <td className="fw-medium">{u.nama}</td>
                          <td>{u.email}</td>
                          <td>{u.role}</td>
                          <td>{u.terdaftarPada || "-"}</td>
                          <td>
                            <Badge
                              bg={accBadge(u.statusAcc)}
                              text={accBadge(u.statusAcc) === "warning" ? "dark" : "light"}
                            >
                              {u.statusAcc}
                            </Badge>
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <Button
                                size="sm"
                                variant="success"
                                onClick={() => handleUpdateAcc(u.id, "Disetujui")}
                              >
                                ACC
                              </Button>
                              <Button
                                size="sm"
                                variant="outline-danger"
                                onClick={() => handleUpdateAcc(u.id, "Ditolak")}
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
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <h6 className="fw-bold mb-3">Informasi Akun</h6>
                  <div className="mb-2">
                    <small className="text-muted d-block">Nama Lengkap</small>
                    <span className="fw-semibold">{currentUser?.nama || "-"}</span>
                  </div>
                  <div className="mb-2">
                    <small className="text-muted d-block">Email</small>
                    <span>{currentUser?.email || "-"}</span>
                  </div>
                  <div>
                    <small className="text-muted d-block">Peran</small>
                    <Badge bg="primary">{role}</Badge>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <h6 className="fw-bold mb-3">Hak Akses Peran</h6>
                  <ul className="mb-0 small ps-3">
                    <li className="mb-1">
                      <strong>Input & Kelola Peserta:</strong>{" "}
                      {perms.canInputPeserta ? "Diizinkan" : "Tidak diizinkan"}
                    </li>
                    <li className="mb-1">
                      <strong>Input Skrining & Riwayat:</strong>{" "}
                      {perms.canInputSkrining ? "Diizinkan" : "Tidak diizinkan"}
                    </li>
                    <li>
                      <strong>Lihat Rekap & Ekspor:</strong>{" "}
                      {perms.canViewRekapExport ? "Diizinkan" : "Tidak diizinkan"}
                    </li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
}

export default ProfilPage;