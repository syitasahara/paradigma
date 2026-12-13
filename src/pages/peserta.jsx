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
  Alert,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import {
  KEYS,
  ROLES,
  STATUS_ALUR,
  SIKLUS_HIDUP,
  getPermissions,
} from "../utils/paradigmaStore";

function PesertaPage() {
  const [peserta, setPeserta] = useState([]);
  const [search, setSearch] = useState("");
  const [filterSiklus, setFilterSiklus] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    nama: "",
    nik: "",
    usia: "",
    kategori: "Balita",
    status: "Registrasi",
  });

  const currentUser = JSON.parse(localStorage.getItem(KEYS.CURRENT_USER) || "null");
  const role = currentUser?.role || ROLES.KADER;
  const perms = getPermissions(role);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(KEYS.PESERTA) || "[]");
    setPeserta(Array.isArray(saved) ? saved : []);
  }, []);

  const syncPeserta = (nextData) => {
    setPeserta(nextData);
    localStorage.setItem(KEYS.PESERTA, JSON.stringify(nextData));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!perms.canInputPeserta || !form.nama.trim()) return;

    const baru = {
      id: `pst-${Date.now()}`,
      nama: form.nama.trim(),
      nik: form.nik.trim(),
      usia: form.usia.trim(),
      kategori: form.kategori,
      status: form.status,
      terdaftarPada: new Date().toLocaleDateString("id-ID"),
    };

    syncPeserta([...peserta, baru]);
    setForm({
      nama: "",
      nik: "",
      usia: "",
      kategori: "Balita",
      status: "Registrasi",
    });
    setShow(false);
  };

  const handleStatusChange = (id, nextStatus) => {
    if (!perms.canInputPeserta) return;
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
      (p.nik || "").includes(search);
    const matchSiklus =
      filterSiklus === "Semua" || p.kategori === filterSiklus;
    const matchStatus =
      filterStatus === "Semua" || p.status === filterStatus;
    return matchText && matchSiklus && matchStatus;
  });

  return (
    <div className="bg-light min-vh-100">
      <AppNavbar />

      <Container className="py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1">Data & Alur Pelayanan Peserta</h4>
            <p className="text-muted small mb-0">
              Pencarian, filter siklus hidup, dan pemantauan tahapan pelayanan
            </p>
          </div>

          {perms.canInputPeserta && (
            <Button onClick={() => setShow(true)} variant="primary">
              + Daftar Peserta
            </Button>
          )}
        </div>

        {!perms.canInputPeserta && (
          <Alert variant="warning" className="small">
            Peran <strong>{role}</strong> hanya memiliki akses lihat rekap & ekspor data.
          </Alert>
        )}

        <Card className="border-0 shadow-sm">
          <Card.Body>
            {/* Filter Pencarian + Siklus Hidup + Status */}
            <Row className="g-2 mb-3">
              <Col md={5}>
                <Form.Control
                  placeholder="Cari nama atau NIK peserta..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </Col>
              <Col md={4}>
                <Form.Select
                  value={filterSiklus}
                  onChange={(e) => setFilterSiklus(e.target.value)}
                >
                  <option value="Semua">Semua Kategori Siklus Hidup</option>
                  {SIKLUS_HIDUP.map((kat) => (
                    <option key={kat} value={kat}>
                      {kat}
                    </option>
                  ))}
                </Form.Select>
              </Col>
              <Col md={3}>
                <Form.Select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="Semua">Semua Tahapan</option>
                  {STATUS_ALUR.map((st) => (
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
                  <th>Usia</th>
                  <th>Siklus Hidup</th>
                  <th>Status</th>
                  {perms.canInputPeserta && <th style={{ minWidth: "150px" }}>Ubah Tahapan</th>}
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredPeserta.length === 0 ? (
                  <tr>
                    <td colSpan={perms.canInputPeserta ? 8 : 7} className="text-center text-muted py-4">
                      Tidak ada data peserta yang sesuai dengan filter.
                    </td>
                  </tr>
                ) : (
                  filteredPeserta.map((item, idx) => (
                    <tr key={item.id}>
                      <td>{idx + 1}</td>
                      <td className="fw-medium">{item.nama}</td>
                      <td>{item.nik || "-"}</td>
                      <td>{item.usia || "-"}</td>
                      <td>
                        <Badge bg="light" text="dark" className="border">
                          {item.kategori}
                        </Badge>
                      </td>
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
                      {perms.canInputPeserta && (
                        <td>
                          <Form.Select
                            size="sm"
                            value={item.status}
                            onChange={(e) =>
                              handleStatusChange(item.id, e.target.value)
                            }
                          >
                            {STATUS_ALUR.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </Form.Select>
                        </td>
                      )}
                      <td>
                        <div className="d-flex gap-1">
                          {perms.canInputSkrining && (
                            <Button
                              as={Link}
                              to={`/skrining?pesertaId=${item.id}`}
                              size="sm"
                              variant="outline-primary"
                            >
                              Skrining
                            </Button>
                          )}
                          <Button
                            as={Link}
                            to={`/riwayat?pesertaId=${item.id}`}
                            size="sm"
                            variant="outline-secondary"
                          >
                            Riwayat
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

        <Modal show={show} onHide={() => setShow(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title className="fs-6 fw-bold">Registrasi Peserta Baru</Modal.Title>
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

              <Row className="g-2 mb-3">
                <Col sm={7}>
                  <Form.Group>
                    <Form.Label>NIK (Opsional)</Form.Label>
                    <Form.Control
                      placeholder="16 digit NIK"
                      value={form.nik}
                      onChange={(e) => setForm({ ...form, nik: e.target.value })}
                    />
                  </Form.Group>
                </Col>
                <Col sm={5}>
                  <Form.Group>
                    <Form.Label>Usia</Form.Label>
                    <Form.Control
                      placeholder="Contoh: 2 th / 65 th"
                      value={form.usia}
                      onChange={(e) => setForm({ ...form, usia: e.target.value })}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Kategori Siklus Hidup</Form.Label>
                <Form.Select
                  value={form.kategori}
                  onChange={(e) => setForm({ ...form, kategori: e.target.value })}
                >
                  {SIKLUS_HIDUP.map((kat) => (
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
                  {STATUS_ALUR.map((st) => (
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