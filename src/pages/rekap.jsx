import React, { useEffect, useState } from "react";
import {
  Container,
  Table,
  Button,
  Row,
  Col,
  Card,
  Form,
  Badge,
  Modal,
  Alert,
} from "react-bootstrap";
import AppNavbar from "../components/AppNavbar";
import {
  KEYS,
  ROLES,
  SIKLUS_HIDUP,
  STATUS_TINDAK_LANJUT,
  getPermissions,
  exportSkriningToCsv,
} from "../utils/paradigmaStore";

function RekapIcon({ type }) {
  switch (type) {
    case "total":
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M3 3v18h18" />
          <path d="M7 15v3" />
          <path d="M12 10v8" />
          <path d="M17 6v12" />
        </svg>
      );
    case "filtered":
      return (
        <svg
          width="20"
          height="20"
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

function RekapPage() {
  const [dataRekap, setDataRekap] = useState([]);
  const [search, setSearch] = useState("");
  const [filterKategori, setFilterKategori] = useState("Semua");
  const [filterTindakLanjut, setFilterTindakLanjut] = useState("Semua");
  const [pesan, setPesan] = useState("");

  // State Modal Edit per Orang
  const [editItem, setEditItem] = useState(null);

  const currentUser = JSON.parse(localStorage.getItem(KEYS.CURRENT_USER) || "null");
  const role = currentUser?.role || ROLES.KADER;
  const perms = getPermissions(role);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(KEYS.SKRINING) || "[]");
    setDataRekap(Array.isArray(saved) ? saved : []);
  }, []);

  const syncData = (nextData) => {
    setDataRekap(nextData);
    localStorage.setItem(KEYS.SKRINING, JSON.stringify(nextData));
  };

  const filteredRekap = dataRekap.filter((item) => {
    const matchName = (item.namaPeserta || "")
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchKategori =
      filterKategori === "Semua" || item.kategori === filterKategori;
    const matchTindakLanjut =
      filterTindakLanjut === "Semua" ||
      item.tindakLanjut === filterTindakLanjut;
    return matchName && matchKategori && matchTindakLanjut;
  });

  const handleDelete = (id, namaPeserta) => {
    if (!perms.canEditDeleteData) return;
    if (!window.confirm(`Hapus data hasil skrining milik ${namaPeserta}?`)) return;
    const nextData = dataRekap.filter((item) => item.id !== id);
    syncData(nextData);
    setPesan(`Data skrining ${namaPeserta} berhasil dihapus.`);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editItem || !perms.canEditDeleteData) return;
    const nextData = dataRekap.map((item) =>
      item.id === editItem.id ? editItem : item
    );
    syncData(nextData);
    setEditItem(null);
    setPesan(`Data skrining ${editItem.namaPeserta} berhasil diperbarui.`);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const getTindakLanjutClass = (status) => {
    const lower = (status || "").toLowerCase();
    if (lower.includes("rujukan")) return "is-rujukan";
    if (lower.includes("pemantauan ulang")) return "is-pantau";
    if (lower.includes("normal") || lower.includes("selesai")) return "is-normal";
    return "is-default";
  };

  return (
    <AppNavbar>
      <style>{`
        .paradigma-stat-card {
          border-radius: 16px;
          border: 1px solid rgba(0, 77, 86, 0.08);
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
        .paradigma-csv-btn {
          background-color: #157347 !important;
          background-image: none !important;
          border-color: #157347 !important;
          color: #ffffff !important;
        }
        .paradigma-csv-btn:hover,
        .paradigma-csv-btn:focus {
          background-color: #115C38 !important;
          background-image: none !important;
          border-color: #115C38 !important;
          color: #ffffff !important;
        }
        .paradigma-outline-teal {
          background-color: #FFFFFF !important;
          background-image: none !important;
          border: 1px solid #004D56 !important;
          color: #004D56 !important;
        }
        .paradigma-outline-teal:hover,
        .paradigma-outline-teal:focus {
          background-color: #E7FAF9 !important;
          color: #004D56 !important;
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
        }
        .paradigma-panel-card .btn.paradigma-icon-edit {
          background-color: #FDF4E3 !important;
          border: 1px solid #F3D999 !important;
          color: #9A6700 !important;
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
          vertical-align: top;
        }
        .paradigma-table tbody tr:last-child td {
          border-bottom: none;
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
        .paradigma-panel-card .badge.paradigma-pill-tl {
          background-image: none !important;
          font-weight: 600;
          padding: 5px 10px;
        }
        .paradigma-panel-card .badge.paradigma-pill-tl.is-normal {
          background-color: #E8F7EE !important;
          color: #157347 !important;
          border: 1px solid #BDE5CC !important;
        }
        .paradigma-panel-card .badge.paradigma-pill-tl.is-pantau {
          background-color: #FDF4E3 !important;
          color: #9A6700 !important;
          border: 1px solid #F3D999 !important;
        }
        .paradigma-panel-card .badge.paradigma-pill-tl.is-rujukan {
          background-color: #FDECEC !important;
          color: #B02A37 !important;
          border: 1px solid #F5C2C7 !important;
        }
        .paradigma-panel-card .badge.paradigma-pill-tl.is-default {
          background-color: #F4FBF9 !important;
          color: #004D56 !important;
          border: 1px solid rgba(0, 77, 86, 0.16) !important;
        }
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: #ffffff !important;
          }
          .card {
            box-shadow: none !important;
            border: 1px solid #dee2e6 !important;
          }
        }
      `}</style>

      <Container fluid className="px-0">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1" style={{ color: "#004D56" }}>
              Rekap &amp; Ekspor Data Pelayanan
            </h4>
            <p className="text-muted small mb-0">
              Posyandu PARADIGMA • Dicetak/diakses oleh:{" "}
              <strong>{currentUser?.nama || role}</strong> ({role})
            </p>
          </div>

          <div className="d-flex flex-wrap gap-2 no-print">
            <Button
              size="sm"
              className="paradigma-csv-btn rounded-pill px-3 py-2 fw-semibold"
              onClick={() => exportSkriningToCsv(filteredRekap)}
              disabled={filteredRekap.length === 0}
            >
              Ekspor CSV Rapi
            </Button>
            <Button
              size="sm"
              className="paradigma-outline-teal rounded-pill px-3 py-2 fw-semibold"
              onClick={handlePrintPdf}
              disabled={filteredRekap.length === 0}
            >
              Ekspor / Cetak PDF
            </Button>
          </div>
        </div>

        {pesan && (
          <Alert
            variant="success"
            className="no-print rounded-3"
            dismissible
            onClose={() => setPesan("")}
          >
            {pesan}
          </Alert>
        )}

        <Row className="g-3 mb-4">
          <Col sm={6} md={4}>
            <Card className="paradigma-stat-card bg-white shadow-sm h-100">
              <Card.Body className="p-3 p-sm-4 d-flex align-items-center gap-3">
                <div
                  className="paradigma-stat-icon"
                  style={{ backgroundColor: "#E7FAF9", color: "#004D56" }}
                >
                  <RekapIcon type="total" />
                </div>
                <div>
                  <div className="text-muted small fw-medium">
                    Total Data Keseluruhan
                  </div>
                  <h3 className="fw-bold mt-1 mb-0" style={{ color: "#004D56" }}>
                    {dataRekap.length}
                  </h3>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col sm={6} md={4}>
            <Card className="paradigma-stat-card bg-white shadow-sm h-100">
              <Card.Body className="p-3 p-sm-4 d-flex align-items-center gap-3">
                <div
                  className="paradigma-stat-icon"
                  style={{ backgroundColor: "#E8F7EE", color: "#157347" }}
                >
                  <RekapIcon type="filtered" />
                </div>
                <div>
                  <div className="text-muted small fw-medium">
                    Data Tampil / Siap Ekspor
                  </div>
                  <h3 className="fw-bold mt-1 mb-0" style={{ color: "#157347" }}>
                    {filteredRekap.length}
                  </h3>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Card className="paradigma-panel-card bg-white shadow-sm">
          <Card.Body className="p-3 p-sm-4">
            <Row className="g-2 mb-3 no-print">
              <Col md={4}>
                <Form.Control
                  placeholder="Cari nama peserta..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </Col>
              <Col md={4}>
                <Form.Select
                  value={filterKategori}
                  onChange={(e) => setFilterKategori(e.target.value)}
                >
                  <option value="Semua">Semua Kategori Siklus Hidup</option>
                  {SIKLUS_HIDUP.map((kat) => (
                    <option key={kat} value={kat}>
                      {kat}
                    </option>
                  ))}
                </Form.Select>
              </Col>
              <Col md={4}>
                <Form.Select
                  value={filterTindakLanjut}
                  onChange={(e) => setFilterTindakLanjut(e.target.value)}
                >
                  <option value="Semua">Semua Status Tindak Lanjut</option>
                  {STATUS_TINDAK_LANJUT.map((tl) => (
                    <option key={tl} value={tl}>
                      {tl}
                    </option>
                  ))}
                </Form.Select>
              </Col>
            </Row>

            <Table responsive hover className="paradigma-table mb-0 align-middle">
              <thead>
                <tr>
                  <th style={{ width: "52px" }}>No</th>
                  <th>Tanggal</th>
                  <th>Nama Peserta</th>
                  <th>Siklus Hidup</th>
                  <th>Hasil Pengukuran</th>
                  <th>Tindak Lanjut</th>
                  <th>Catatan</th>
                  {perms.canEditDeleteData && (
                    <th className="no-print text-end" style={{ width: "1%" }}>
                      Aksi
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredRekap.length === 0 ? (
                  <tr>
                    <td
                      colSpan={perms.canEditDeleteData ? 8 : 7}
                      className="text-center text-muted py-5"
                    >
                      Belum ada data skrining yang sesuai filter.
                    </td>
                  </tr>
                ) : (
                  filteredRekap.map((row, idx) => (
                    <tr key={row.id}>
                      <td className="text-muted small">{idx + 1}</td>
                      <td className="small text-nowrap">{row.tanggal}</td>
                      <td className="fw-semibold" style={{ color: "#004D56" }}>
                        {row.namaPeserta}
                      </td>
                      <td>
                        <Badge pill bg="" className="paradigma-pill-kat">
                          {row.kategori || "-"}
                        </Badge>
                      </td>
                      <td className="small">
                        BB: {row.beratBadan || "-"} kg | TB: {row.tinggiBadan || "-"} cm
                        {row.lingkarLengan ? ` | LILA/LK: ${row.lingkarLengan} cm` : ""}
                        {row.tekananDarah ? ` | TD: ${row.tekananDarah}` : ""}
                        {row.gulaDarah ? ` | GDS: ${row.gulaDarah}` : ""}
                      </td>
                      <td>
                        <Badge
                          pill
                          bg=""
                          className={`paradigma-pill-tl ${getTindakLanjutClass(row.tindakLanjut)}`}
                        >
                          {row.tindakLanjut || "-"}
                        </Badge>
                      </td>
                      <td className="small">{row.catatan || "-"}</td>
                      {perms.canEditDeleteData && (
                        <td className="no-print">
                          <div className="d-flex flex-nowrap justify-content-end align-items-center gap-1">
                            <Button
                              size="sm"
                              variant="light"
                              title="Edit Data Skrining"
                              aria-label="Edit Data Skrining"
                              className="paradigma-icon-btn paradigma-icon-edit"
                              onClick={() => setEditItem({ ...row })}
                            >
                              <RekapIcon type="edit" />
                            </Button>
                            <Button
                              size="sm"
                              variant="light"
                              title="Hapus Data Skrining"
                              aria-label="Hapus Data Skrining"
                              className="paradigma-icon-btn paradigma-icon-delete"
                              onClick={() => handleDelete(row.id, row.namaPeserta)}
                            >
                              <RekapIcon type="delete" />
                            </Button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </Card.Body>
        </Card>

        {/* Modal Edit Data Skrining per Orang */}
        <Modal show={Boolean(editItem)} onHide={() => setEditItem(null)} centered>
          <Modal.Header closeButton>
            <Modal.Title className="fs-6 fw-bold" style={{ color: "#004D56" }}>
              Edit Data Skrining • {editItem?.namaPeserta}
            </Modal.Title>
          </Modal.Header>
          {editItem && (
            <Form onSubmit={handleSaveEdit}>
              <Modal.Body>
                <Row className="g-2 mb-3">
                  <Col sm={6}>
                    <Form.Label className="small fw-medium">Berat Badan (kg)</Form.Label>
                    <Form.Control
                      value={editItem.beratBadan}
                      onChange={(e) =>
                        setEditItem({ ...editItem, beratBadan: e.target.value })
                      }
                    />
                  </Col>
                  <Col sm={6}>
                    <Form.Label className="small fw-medium">Tinggi Badan (cm)</Form.Label>
                    <Form.Control
                      value={editItem.tinggiBadan}
                      onChange={(e) =>
                        setEditItem({ ...editItem, tinggiBadan: e.target.value })
                      }
                    />
                  </Col>
                </Row>

                <Row className="g-2 mb-3">
                  <Col sm={6}>
                    <Form.Label className="small fw-medium">Tekanan Darah</Form.Label>
                    <Form.Control
                      value={editItem.tekananDarah || ""}
                      onChange={(e) =>
                        setEditItem({ ...editItem, tekananDarah: e.target.value })
                      }
                    />
                  </Col>
                  <Col sm={6}>
                    <Form.Label className="small fw-medium">
                      LILA / Lingkar Kepala
                    </Form.Label>
                    <Form.Control
                      value={editItem.lingkarLengan || ""}
                      onChange={(e) =>
                        setEditItem({ ...editItem, lingkarLengan: e.target.value })
                      }
                    />
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-medium">
                    Status Tindak Lanjut
                  </Form.Label>
                  <Form.Select
                    value={editItem.tindakLanjut}
                    onChange={(e) =>
                      setEditItem({ ...editItem, tindakLanjut: e.target.value })
                    }
                  >
                    {STATUS_TINDAK_LANJUT.map((tl) => (
                      <option key={tl} value={tl}>
                        {tl}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group>
                  <Form.Label className="small fw-medium">Catatan</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={editItem.catatan || ""}
                    onChange={(e) =>
                      setEditItem({ ...editItem, catatan: e.target.value })
                    }
                  />
                </Form.Group>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="outline-secondary" onClick={() => setEditItem(null)}>
                  Batal
                </Button>
                <Button type="submit" className="paradigma-primary-btn">
                  Simpan Perubahan
                </Button>
              </Modal.Footer>
            </Form>
          )}
        </Modal>
      </Container>
    </AppNavbar>
  );
}

export default RekapPage;