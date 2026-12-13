import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Table, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import { KEYS, ROLES, SIKLUS_HIDUP, getPermissions } from "../utils/paradigmaStore";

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
  const totalMenunggu = pesertaList.filter((p) => p.status === "Menunggu").length;
  const totalSkrining = pesertaList.filter((p) => p.status === "Skrining").length;
  const totalSelesai = pesertaList.filter((p) => p.status === "Selesai").length;
  const perluRujukan = skriningList.filter((s) =>
    (s.tindakLanjut || "").toLowerCase().includes("rujukan")
  ).length;

  const badgeVariant = (status) => {
    if (status === "Selesai") return "success";
    if (status === "Skrining") return "warning";
    if (status === "Menunggu") return "info";
    return "secondary";
  };

  return (
    <div className="bg-light min-vh-100">
      <AppNavbar />

      <Container className="py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1">Dashboard Kegiatan Posyandu</h4>
            <p className="text-muted small mb-0">
              Pemantauan layanan siklus hidup, skrining, dan tindak lanjut • Peran:{" "}
              <strong>{role}</strong> ({perms.badge})
            </p>
          </div>

          <div className="d-flex flex-wrap gap-2">
            {perms.canInputPeserta && (
              <Button as={Link} to="/peserta" variant="primary" size="sm">
                + Registrasi Peserta
              </Button>
            )}
            {perms.canInputSkrining && (
              <Button as={Link} to="/skrining" variant="outline-primary" size="sm">
                Input Skrining
              </Button>
            )}
            {perms.canViewRekapExport && (
              <Button as={Link} to="/rekap" variant="success" size="sm">
                Rekap & Ekspor
              </Button>
            )}
          </div>
        </div>

        {/* Kartu Ringkasan Kegiatan */}
        <Row className="g-3 mb-4">
          <Col sm={6} lg={3}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="text-muted small">Peserta Terdaftar</div>
                <h3 className="fw-bold mt-1 mb-0">{totalPeserta}</h3>
                <div className="small text-muted mt-1">
                  Menunggu: {totalMenunggu} • Skrining: {totalSkrining}
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col sm={6} lg={3}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="text-muted small">Pelayanan Selesai</div>
                <h3 className="fw-bold mt-1 mb-0 text-success">{totalSelesai}</h3>
                <div className="small text-muted mt-1">Dari {totalPeserta} peserta</div>
              </Card.Body>
            </Card>
          </Col>

          <Col sm={6} lg={3}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="text-muted small">Total Skrining Tercatat</div>
                <h3 className="fw-bold mt-1 mb-0">{skriningList.length}</h3>
                <div className="small text-muted mt-1">Riwayat pemeriksaan aktif</div>
              </Card.Body>
            </Card>
          </Col>

          <Col sm={6} lg={3}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="text-muted small">Perlu Rujukan Faskes</div>
                <h3 className="fw-bold mt-1 mb-0 text-danger">{perluRujukan}</h3>
                <div className="small text-muted mt-1">Berdasarkan tindak lanjut</div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="g-4">
          {/* Rekap per Siklus Hidup */}
          <Col lg={5}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <h6 className="fw-bold mb-3">Sebaran Peserta per Siklus Hidup</h6>
                <Table responsive size="sm" className="mb-0 align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Kategori Siklus Hidup</th>
                      <th className="text-end">Jumlah</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIKLUS_HIDUP.map((kat) => {
                      const count = pesertaList.filter((p) => p.kategori === kat).length;
                      return (
                        <tr key={kat}>
                          <td>{kat}</td>
                          <td className="text-end fw-semibold">{count}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          {/* Status Tahapan Peserta Terbaru */}
          <Col lg={7}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold mb-0">Status Tahapan Peserta Terbaru</h6>
                  {perms.canInputPeserta && (
                    <Link to="/peserta" className="small text-decoration-none">
                      Kelola peserta →
                    </Link>
                  )}
                </div>

                <Table responsive hover className="mb-0 align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Nama</th>
                      <th>Siklus Hidup</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pesertaList.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center text-muted py-4">
                          Belum ada data peserta.
                        </td>
                      </tr>
                    ) : (
                      pesertaList
                        .slice(-5)
                        .reverse()
                        .map((item, idx) => (
                          <tr key={item.id}>
                            <td>{idx + 1}</td>
                            <td className="fw-medium">{item.nama}</td>
                            <td>{item.kategori}</td>
                            <td>
                              <Badge
                                bg={badgeVariant(item.status)}
                                text={
                                  badgeVariant(item.status) === "warning" ||
                                  badgeVariant(item.status) === "info"
                                    ? "dark"
                                    : "light"
                                }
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
    </div>
  );
}

export default Dashboard;