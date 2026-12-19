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

const EMPTY_FORM = {
  nama: "",
  nik: "",
  usia: "",
  kategori: "Balita",
  status: "Registrasi",
};

function ActionIcon({ type }) {
  switch (type) {
    case "skrining":
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    case "riwayat":
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "edit":
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    default:
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M3 6h18" />
          <path d="M8 6V4h8v2" />
          <path d="M19 6l-1 14H6L5 6" />
          <path d="M10 11v6M14 11v6" />
        </svg>
      );
  }
}

function PesertaPage() {
  const [peserta, setPeserta] = useState([]);
  const [search, setSearch] = useState("");
  const [filterSiklus, setFilterSiklus] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [show, setShow] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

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

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShow(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      nama: item.nama || "",
      nik: item.nik || "",
      usia: item.usia || "",
      kategori: item.kategori || "Balita",
      status: item.status || "Registrasi",
    });
    setShow(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!perms.canInputPeserta || !form.nama.trim()) return;

    if (editingId) {
      const updated = peserta.map((p) =>
        p.id === editingId
          ? {
              ...p,
              nama: form.nama.trim(),
              nik: form.nik.trim(),
              usia: form.usia.trim(),
              kategori: form.kategori,
              status: form.status,
            }
          : p
      );
      syncPeserta(updated);
    } else {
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
    }

    setEditingId(null);
    setForm(EMPTY_FORM);
    setShow(false);
  };

  const handleStatusChange = (id, nextStatus) => {
    if (!perms.canInputPeserta) return;
    const updated = peserta.map((p) =>
      p.id === id ? { ...p, status: nextStatus } : p
    );
    syncPeserta(updated);
  };

  const handleDelete = (id, nama) => {
    if (!perms.canInputPeserta) return;
    if (!window.confirm(`Hapus data peserta "${nama}"?`)) return;
    syncPeserta(peserta.filter((p) => p.id !== id));
  };

  const getStatusClass = (status) => {
    if (status === "Selesai") return "is-selesai";
    if (status === "Skrining") return "is-skrining";
    if (status === "Menunggu") return "is-menunggu";
    return "is-default";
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
    <AppNavbar>
      <style>{`
        .paradigma-panel-card {
          border-radius: 16px;
          border: 1px solid rgba(0, 77, 86, 0.08);
        }
        .paradigma-primary-btn {
          background-color: #004D56 !important;
          background-image: none !important;
          border-color: #004D56 !important;
          color: #ffffff !important;
        }
        .paradigma-primary-btn:hover,
        .paradigma-primary-btn:focus {
          background-color: #00383F !important;
          background-image: none !important;
          border-color: #00383F !important;
          color: #ffffff !important;
        }
        .paradigma-panel-card .btn.paradigma-icon-btn {
          width: 32px;
          height: 32px;
          padding: 0 !important;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background-image: none !important;
          box-shadow: none !important;
          border-radius: 9px !important;
          transition: transform 0.14s ease, opacity 0.14s ease;
        }
        .paradigma-panel-card .btn.paradigma-icon-btn:hover {
          transform: translateY(-1px);
        }
        .paradigma-panel-card .btn.paradigma-icon-skrining {
          background-color: #004D56 !important;
          border: 1px solid #004D56 !important;
          color: #ffffff !important;
        }
        .paradigma-panel-card .btn.paradigma-icon-riwayat {
          background-color: #E7FAF9 !important;
          border: 1px solid rgba(0, 77, 86, 0.26) !important;
          color: #004D56 !important;
        }
        .paradigma-panel-card .btn.paradigma-icon-edit {
          background-color: #FFFFFF !important;
          border: 1px solid rgba(0, 77, 86, 0.26) !important;
          color: #004D56 !important;
        }
        .paradigma-panel-card .btn.paradigma-icon-delete {
          background-color: #FFF5F5 !important;
          border: 1px solid rgba(220, 53, 69, 0.35) !important;
          color: #DC3545 !important;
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
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1" style={{ color: "#004D56" }}>
              Data &amp; Alur Pelayanan Peserta
            </h4>
            <p className="text-muted small mb-0">
              Pencarian, filter siklus hidup, dan pemantauan tahapan pelayanan
            </p>
          </div>

          {perms.canInputPeserta && (
            <Button
              onClick={openCreateModal}
              size="sm"
              className="paradigma-primary-btn px-4 py-2 fw-semibold rounded-pill"
            >
              + Daftar Peserta
            </Button>
          )}
        </div>

        {!perms.canInputPeserta && (
          <Alert variant="warning" className="small rounded-3">
            Peran <strong>{role}</strong> hanya memiliki akses lihat rekap &amp; ekspor data.
          </Alert>
        )}

        <Card className="paradigma-panel-card bg-white shadow-sm">
          <Card.Body className="p-3 p-sm-4">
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

            <Table responsive className="paradigma-table mb-0 align-middle">
              <thead>
                <tr>
                  <th style={{ width: "52px" }}>No</th>
                  <th>Nama Peserta</th>
                  <th>NIK</th>
                  <th>Usia</th>
                  <th>Siklus Hidup</th>
                  <th>Status</th>
                  {perms.canInputPeserta && (
                    <th style={{ minWidth: "150px" }}>Ubah Tahapan</th>
                  )}
                  <th className="text-end" style={{ width: "1%" }}>
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredPeserta.length === 0 ? (
                  <tr>
                    <td
                      colSpan={perms.canInputPeserta ? 8 : 7}
                      className="text-center text-muted py-5"
                    >
                      Tidak ada data peserta yang sesuai dengan filter.
                    </td>
                  </tr>
                ) : (
                  filteredPeserta.map((item, idx) => (
                    <tr key={item.id}>
                      <td className="text-muted small">{idx + 1}</td>
                      <td className="fw-semibold" style={{ color: "#004D56" }}>
                        {item.nama}
                      </td>
                      <td className="small">{item.nik || "-"}</td>
                      <td className="small">{item.usia || "-"}</td>
                      <td>
                        <Badge pill bg="" className="paradigma-pill-kat">
                          {item.kategori}
                        </Badge>
                      </td>
                      <td>
                        <Badge
                          pill
                          bg=""
                          className={`paradigma-pill-status ${getStatusClass(item.status)}`}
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
                        <div className="d-flex flex-nowrap justify-content-end align-items-center gap-1">
                          {perms.canInputSkrining && (
                            <Button
                              as={Link}
                              to={`/skrining?pesertaId=${item.id}`}
                              size="sm"
                              variant="light"
                              title="Input Skrining"
                              aria-label="Input Skrining"
                              className="paradigma-icon-btn paradigma-icon-skrining"
                            >
                              <ActionIcon type="skrining" />
                            </Button>
                          )}
                          <Button
                            as={Link}
                            to={`/riwayat?pesertaId=${item.id}`}
                            size="sm"
                            variant="light"
                            title="Riwayat Kunjungan"
                            aria-label="Riwayat Kunjungan"
                            className="paradigma-icon-btn paradigma-icon-riwayat"
                          >
                            <ActionIcon type="riwayat" />
                          </Button>
                          {perms.canInputPeserta && (
                            <>
                              <Button
                                size="sm"
                                variant="light"
                                title="Edit Peserta"
                                aria-label="Edit Peserta"
                                className="paradigma-icon-btn paradigma-icon-edit"
                                onClick={() => openEditModal(item)}
                              >
                                <ActionIcon type="edit" />
                              </Button>
                              <Button
                                size="sm"
                                variant="light"
                                title="Hapus Peserta"
                                aria-label="Hapus Peserta"
                                className="paradigma-icon-btn paradigma-icon-delete"
                                onClick={() => handleDelete(item.id, item.nama)}
                              >
                                <ActionIcon type="delete" />
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </Card.Body>
        </Card>

        <Modal
          show={show}
          onHide={() => {
            setShow(false);
            setEditingId(null);
          }}
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title className="fs-6 fw-bold" style={{ color: "#004D56" }}>
              {editingId ? "Edit Data Peserta" : "Registrasi Peserta Baru"}
            </Modal.Title>
          </Modal.Header>
          <Form onSubmit={handleSave}>
            <Modal.Body>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-medium">Nama Lengkap</Form.Label>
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
                    <Form.Label className="small fw-medium">NIK (Opsional)</Form.Label>
                    <Form.Control
                      placeholder="16 digit NIK"
                      value={form.nik}
                      onChange={(e) => setForm({ ...form, nik: e.target.value })}
                    />
                  </Form.Group>
                </Col>
                <Col sm={5}>
                  <Form.Group>
                    <Form.Label className="small fw-medium">Usia</Form.Label>
                    <Form.Control
                      placeholder="Contoh: 2 th / 65 th"
                      value={form.usia}
                      onChange={(e) => setForm({ ...form, usia: e.target.value })}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-medium">Kategori Siklus Hidup</Form.Label>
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
                <Form.Label className="small fw-medium">Status Awal</Form.Label>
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
              <Button
                variant="outline-secondary"
                onClick={() => {
                  setShow(false);
                  setEditingId(null);
                }}
              >
                Batal
              </Button>
              <Button type="submit" className="paradigma-primary-btn">
                {editingId ? "Simpan Perubahan" : "Simpan Peserta"}
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      </Container>
    </AppNavbar>
  );
}

export default PesertaPage;