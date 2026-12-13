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

  return (
    <div className="bg-light min-vh-100">
      {/* CSS khusus agar hasil Ekspor/Cetak PDF bersih tanpa navbar/tombol */}
      <style>{`
        @media print {
          .no-print, nav.navbar {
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

      <AppNavbar />

      <Container className="py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1">Rekap & Ekspor Data Pelayanan</h4>
            <p className="text-muted small mb-0">
              Posyandu PARADIGMA • Dicetak/diakses oleh: <strong>{currentUser?.nama || role}</strong> ({role})
            </p>
          </div>

          <div className="d-flex gap-2 no-print">
            <Button
              variant="success"
              onClick={() => exportSkriningToCsv(filteredRekap)}
              disabled={filteredRekap.length === 0}
            >
              Ekspor CSV Rapi
            </Button>
            <Button
              variant="outline-dark"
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
            className="no-print"
            dismissible
            onClose={() => setPesan("")}
          >
            {pesan}
          </Alert>
        )}

        <Row className="g-3 mb-4">
          <Col sm={6} md={4}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="text-muted small">Total Data Keseluruhan</div>
                <h3 className="fw-bold mt-1 mb-0">{dataRekap.length}</h3>
              </Card.Body>
            </Card>
          </Col>
          <Col sm={6} md={4}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="text-muted small">Data Tampil / Siap Ekspor</div>
                <h3 className="fw-bold mt-1 mb-0">{filteredRekap.length}</h3>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Card className="border-0 shadow-sm">
          <Card.Body>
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

            <Table responsive bordered hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Tanggal</th>
                  <th>Nama Peserta</th>
                  <th>Siklus Hidup</th>
                  <th>Hasil Pengukuran</th>
                  <th>Tindak Lanjut</th>
                  <th>Catatan</th>
                  {perms.canEditDeleteData && <th className="no-print">CRUD</th>}
                </tr>
              </thead>
              <tbody>
                {filteredRekap.length === 0 ? (
                  <tr>
                    <td
                      colSpan={perms.canEditDeleteData ? 8 : 7}
                      className="text-center text-muted py-4"
                    >
                      Belum ada data skrining yang sesuai filter.
                    </td>
                  </tr>
                ) : (
                  filteredRekap.map((row, idx) => (
                    <tr key={row.id}>
                      <td>{idx + 1}</td>
                      <td>{row.tanggal}</td>
                      <td className="fw-medium">{row.namaPeserta}</td>
                      <td>{row.kategori || "-"}</td>
                      <td className="small">
                        BB: {row.beratBadan || "-"} kg | TB: {row.tinggiBadan || "-"} cm
                        {row.lingkarLengan ? ` | LILA/LK: ${row.lingkarLengan} cm` : ""}
                        {row.tekananDarah ? ` | TD: ${row.tekananDarah}` : ""}
                        {row.gulaDarah ? ` | GDS: ${row.gulaDarah}` : ""}
                      </td>
                      <td>
                        <Badge bg="light" text="dark" className="border">
                          {row.tindakLanjut || "-"}
                        </Badge>
                      </td>
                      <td className="small">{row.catatan || "-"}</td>
                      {perms.canEditDeleteData && (
                        <td className="no-print">
                          <div className="d-flex gap-1">
                            <Button
                              size="sm"
                              variant="outline-warning"
                              onClick={() => setEditItem({ ...row })}
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline-danger"
                              onClick={() => handleDelete(row.id, row.namaPeserta)}
                            >
                              Hapus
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
            <Modal.Title className="fs-6 fw-bold">
              Edit Data Skrining • {editItem?.namaPeserta}
            </Modal.Title>
          </Modal.Header>
          {editItem && (
            <Form onSubmit={handleSaveEdit}>
              <Modal.Body>
                <Row className="g-2 mb-3">
                  <Col sm={6}>
                    <Form.Label>Berat Badan (kg)</Form.Label>
                    <Form.Control
                      value={editItem.beratBadan}
                      onChange={(e) =>
                        setEditItem({ ...editItem, beratBadan: e.target.value })
                      }
                    />
                  </Col>
                  <Col sm={6}>
                    <Form.Label>Tinggi Badan (cm)</Form.Label>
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
                    <Form.Label>Tekanan Darah</Form.Label>
                    <Form.Control
                      value={editItem.tekananDarah || ""}
                      onChange={(e) =>
                        setEditItem({ ...editItem, tekananDarah: e.target.value })
                      }
                    />
                  </Col>
                  <Col sm={6}>
                    <Form.Label>LILA / Lingkar Kepala</Form.Label>
                    <Form.Control
                      value={editItem.lingkarLengan || ""}
                      onChange={(e) =>
                        setEditItem({ ...editItem, lingkarLengan: e.target.value })
                      }
                    />
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Status Tindak Lanjut</Form.Label>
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
                  <Form.Label>Catatan</Form.Label>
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
                <Button variant="secondary" onClick={() => setEditItem(null)}>
                  Batal
                </Button>
                <Button type="submit" variant="primary">
                  Simpan Perubahan
                </Button>
              </Modal.Footer>
            </Form>
          )}
        </Modal>
      </Container>
    </div>
  );
}

export default RekapPage;