import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Table, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";

const PESERTA_KEY = "paradigma_peserta";
const SKRINING_KEY = "paradigma_skrining";

function Dashboard() {
  const [pesertaList, setPesertaList] = useState([]);
  const [skriningList, setSkriningList] = useState([]);

  const userRole = localStorage.getItem("paradigma_user_role") || "Kader Posyandu";

  useEffect(() => {
    const savedPeserta = JSON.parse(localStorage.getItem(PESERTA_KEY) || "[]");
    const savedSkrining = JSON.parse(localStorage.getItem(SKRINING_KEY) || "[]");
    setPesertaList(Array.isArray(savedPeserta) ? savedPeserta : []);
    setSkriningList(Array.isArray(savedSkrining) ? savedSkrining : []);
  }, []);

  const totalPeserta = pesertaList.length;
  const totalMenunggu = pesertaList.filter((p) => p.status === "Menunggu").length;
  const totalSkrining = pesertaList.filter((p) => p.status === "Skrining").length;
  const totalSelesai = pesertaList.filter((p) => p.status === "Selesai").length;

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
              Ringkasan pemantauan tahapan pelayanan dan skrining • Peran aktif: <strong>{userRole}</strong>
            </p>
          </div>

          <div className="d-flex gap-2">
            <Button as={Link} to="/peserta" variant="primary" size="sm">
              + Registrasi Peserta
            </Button>
            <Button as={Link} to="/skrining" variant="outline-primary" size="sm">
              Isi Skrining
            </Button>
          </div>
        </div>

        {/* Kartu Ringkasan Tahapan */}
        <Row className="g-3 mb-4">
          <Col sm={6} lg={3}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="text-muted small">Total Peserta Terdaftar</div>
                <h3 className="fw-bold mt-1 mb-0">{totalPeserta}</h3>
              </Card.Body>
            </Card>
          </Col>

          <Col sm={6} lg={3}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="text-muted small">Menunggu / Proses Skrining</div>
                <h3 className="fw-bold mt-1 mb-0">{totalMenunggu + totalSkrining}</h3>
              </Card.Body>
            </Card>
          </Col>

          <Col sm={6} lg={3}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="text-muted small">Pelayanan Selesai</div>
                <h3 className="fw-bold mt-1 mb-0">{totalSelesai}</h3>
              </Card.Body>
            </Card>
          </Col>

          <Col sm={6} lg={3}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="text-muted small">Hasil Skrining Tercatat</div>
                <h3 className="fw-bold mt-1 mb-0">{skriningList.length}</h3>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Ringkasan Status Peserta Terbaru */}
        <Card className="border-0 shadow-sm">
          <Card.Body>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold mb-0">Pemantauan Status Peserta Terbaru</h6>
              <Link to="/peserta" className="small text-decoration-none">
                Lihat semua →
              </Link>
            </div>

            <Table responsive hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Nama Peserta</th>
                  <th>Siklus Hidup</th>
                  <th>Status Tahapan</th>
                </tr>
              </thead>
              <tbody>
                {pesertaList.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center text-muted py-4">
                      Belum ada data peserta. Silakan tambah peserta di menu Peserta.
                    </td>
                  </tr>
                ) : (
                  pesertaList.slice(-5).reverse().map((item, idx) => (
                    <tr key={item.id}>
                      <td>{idx + 1}</td>
                      <td className="fw-medium">{item.nama}</td>
                      <td>{item.kategori}</td>
                      <td>
                        <Badge bg={badgeVariant(item.status)} text={badgeVariant(item.status) === "warning" || badgeVariant(item.status) === "info" ? "dark" : "light"}>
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
      </Container>
    </div>
  );
}

export default Dashboard;