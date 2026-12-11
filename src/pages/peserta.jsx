import React, { useEffect, useState } from "react";
import {
  Container,
  Table,
  Button,
  Modal,
  Form,
  Badge,
  Row,
  Col,
  Card,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";

const PESERTA_KEY = "paradigma_peserta";
const STATUS_LIST = ["Registrasi", "Menunggu", "Skrining", "Selesai"];
const KATEGORI_LIST = [
  "Ibu Hamil",
  "Bayi",
  "Balita",
  "Anak / Remaja",
  "Dewasa",
  "Lansia",
];

function PesertaPage() {
  const [peserta, setPeserta] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    nama: "",
    nik: "",
    kategori: "Balita",
    status: "Registrasi",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(PESERTA_KEY) || "[]");
    setPeserta(Array.isArray(saved) ? saved : []);
  }, []);

  const syncPeserta = (nextData) => {
    setPeserta(nextData);
    localStorage.setItem(PESERTA_KEY, JSON.stringify(nextData));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.nama.trim()) return;

    const baru = {
      id: Date.now(),
      nama: form.nama.trim(),
      nik: form.nik.trim(),
      kategori: form.kategori,
      status: form.status,
      terdaftarPada: new Date().toLocaleDateString("id-ID"),
    };

    syncPeserta([...peserta, baru]);
    setForm({ nama: "", nik: "", kategori: "Balita", status: "Registrasi" });
    setShow(false);
  };

  const handleStatusChange = (id, nextStatus) => {
    const updated = peserta.map((p) =>
      p.id === id ? { ...p, status: nextStatus } : p
    );
    syncPeserta(updated);
  };

  const badgeVariant = (status) => {
    if (status === "Selesai") return "success";
    if (status === "Skrining") return "warning";
    if (status === "Menunggu") return "info";
    return "secondary";
  };

  const filteredPeserta = peserta.filter((p) => {
    const matchText =
      p.nama.toLowerCase().includes(search.toLowerCase()) ||
      (p.nik || "").includes(search) ||
      (p.kategori || "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "Semua" || p.status === filterStatus;
    return matchText && matchStatus;
  });

  return (
    <div className="bg-light min-vh-100">
      <AppNavbar />

      <Container className="py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1">Registrasi & Alur Pelayanan Peserta</h4>
            <p className="text-muted small mb-0">
              Pencatatan peserta siklus hidup dan pemantauan tahapan pelayanan
            </p>
          </div>

          <Button onClick={() => setShow(true)} variant="primary">
            + Daftar Peserta
          </Button>
        </div>

        <Card className="border-0 shadow-sm mb-4">
          <Card.Body>
            <Row className="g-2 mb-3">
              <Col md={7}>
                <Form.Control
                  placeholder="Cari nama, NIK, atau kategori siklus hidup..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </Col>
              <Col md={5}>
                <Form.Select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="Semua">Semua Status Tahapan</option>
                  {STATUS_LIST.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </Form.Select>
              </Col>
            </Row>

            <Table responsive hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Nama Peserta</th>
                  <th>NIK</th>
                  <th>Siklus Hidup</th>
                  <th>Status Pelayanan</th>
                  <th style={{ minWidth: "155px" }}>Ubah Tahapan</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredPeserta.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center text-muted py-4">
                      Belum ada data peserta yang sesuai.
                    </td>
                  </tr>
                ) : (
                  filteredPeserta.map((item, idx) => (
                    <tr key={item.id}>
                      <td>{idx + 1}</td>
                      <td className="fw-medium">{item.nama}</td>
                      <td>{item.nik || "-"}</td>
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
                      <td>
                        <Form.Select
                          size="sm"
                          value={item.status}
                          onChange={(e) =>
                            handleStatusChange(item.id, e.target.value)
                          }
                        >
                          {STATUS_LIST.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </Form.Select>
                      </td>
                      <td>
                        <Button
                          as={Link}
                          to={`/skrining?pesertaId=${item.id}`}
                          size="sm"
                          variant="outline-primary"
                        >
                          Skrining
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </Card.Body>
        </Card>

        <Modal show={show} onHide={() => setShow(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title className="fs-6 fw-bold">
              Registrasi Peserta Baru
            </Modal.Title>
          </Modal.Header>
          <Form onSubmit={handleAdd}>
            <Modal.Body>
              <Form.Group className="mb-3">
                <Form.Label>Nama Lengkap</Form.Label>
                <Form.Control
                  placeholder="Masukkan nama peserta"
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>NIK (Opsional)</Form.Label>
                <Form.Control
                  placeholder="16 digit NIK"
                  value={form.nik}
                  onChange={(e) => setForm({ ...form, nik: e.target.value })}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Kategori Siklus Hidup</Form.Label>
                <Form.Select
                  value={form.kategori}
                  onChange={(e) =>
                    setForm({ ...form, kategori: e.target.value })
                  }
                >
                  {KATEGORI_LIST.map((kat) => (
                    <option key={kat} value={kat}>
                      {kat}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-0">
                <Form.Label>Status Awal</Form.Label>
                <Form.Select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  {STATUS_LIST.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShow(false)}>
                Batal
              </Button>
              <Button type="submit" variant="primary">
                Simpan Peserta
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      </Container>
    </div>
  );
}

export default PesertaPage;