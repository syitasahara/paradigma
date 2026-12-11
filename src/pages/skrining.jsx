import React, { useEffect, useState } from "react";
import {
  Container,
  Form,
  Button,
  Card,
  Table,
  Alert,
  Row,
  Col,
  Badge,
} from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";

const PESERTA_KEY = "paradigma_peserta";
const SKRINING_KEY = "paradigma_skrining";
const TINDAK_LANJUT_LIST = [
  "Pemantauan Rutin Posyandu",
  "Edukasi Gizi / Kesehatan",
  "Kunjungan Rumah / Pemantauan Lanjutan",
  "Rujukan ke Faskes / Puskesmas",
];

function SkriningPage() {
  const [searchParams] = useSearchParams();
  const initialPesertaId = searchParams.get("pesertaId") || "";

  const [pesertaList, setPesertaList] = useState([]);
  const [riwayat, setRiwayat] = useState([]);
  const [pesan, setPesan] = useState("");
  const [tandaiSelesai, setTandaiSelesai] = useState(true);
  const [form, setForm] = useState({
    pesertaId: initialPesertaId,
    beratBadan: "",
    tinggiBadan: "",
    tekananDarah: "",
    tindakLanjut: "Pemantauan Rutin Posyandu",
    catatan: "",
  });

  useEffect(() => {
    const savedPeserta = JSON.parse(localStorage.getItem(PESERTA_KEY) || "[]");
    const savedSkrining = JSON.parse(localStorage.getItem(SKRINING_KEY) || "[]");
    const listPeserta = Array.isArray(savedPeserta) ? savedPeserta : [];

    setPesertaList(listPeserta);
    setRiwayat(Array.isArray(savedSkrining) ? savedSkrining : []);

    if (initialPesertaId) {
      setForm((prev) => ({ ...prev, pesertaId: initialPesertaId }));
    }
  }, [initialPesertaId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.pesertaId) return;

    const target = pesertaList.find(
      (p) => String(p.id) === String(form.pesertaId)
    );

    const dataBaru = {
      id: Date.now(),
      tanggal: new Date().toLocaleDateString("id-ID"),
      pesertaId: form.pesertaId,
      namaPeserta: target ? target.nama : "Peserta",
      kategori: target ? target.kategori : "-",
      beratBadan: form.beratBadan,
      tinggiBadan: form.tinggiBadan,
      tekananDarah: form.tekananDarah,
      tindakLanjut: form.tindakLanjut,
      catatan: form.catatan.trim(),
    };

    const nextRiwayat = [dataBaru, ...riwayat];
    setRiwayat(nextRiwayat);
    localStorage.setItem(SKRINING_KEY, JSON.stringify(nextRiwayat));

    if (tandaiSelesai && target) {
      const nextPeserta = pesertaList.map((p) =>
        String(p.id) === String(form.pesertaId) ? { ...p, status: "Selesai" } : p
      );
      setPesertaList(nextPeserta);
      localStorage.setItem(PESERTA_KEY, JSON.stringify(nextPeserta));
    }

    setForm({
      pesertaId: "",
      beratBadan: "",
      tinggiBadan: "",
      tekananDarah: "",
      tindakLanjut: "Pemantauan Rutin Posyandu",
      catatan: "",
    });
    setPesan(
      tandaiSelesai
        ? "Hasil skrining tersimpan dan status peserta diperbarui menjadi Selesai."
        : "Hasil skrining berhasil disimpan."
    );
  };

  return (
    <div className="bg-light min-vh-100">
      <AppNavbar />

      <Container className="py-4">
        <div className="mb-4">
          <h4 className="fw-bold mb-1">Skrining Digital & Rekam Hasil</h4>
          <p className="text-muted small mb-0">
            Pencatatan hasil pemeriksaan/skrining, tindak lanjut, dan riwayat kunjungan
          </p>
        </div>

        {pesan && (
          <Alert variant="success" dismissible onClose={() => setPesan("")}>
            {pesan}
          </Alert>
        )}

        <Card className="border-0 shadow-sm p-4 mb-4">
          <Form onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-medium">Pilih Peserta</Form.Label>
                  <Form.Select
                    value={form.pesertaId}
                    onChange={(e) =>
                      setForm({ ...form, pesertaId: e.target.value })
                    }
                    required
                  >
                    <option value="">-- Pilih Peserta Terdaftar --</option>
                    {pesertaList.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nama} ({p.kategori} • {p.status})
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-medium">Status Tindak Lanjut</Form.Label>
                  <Form.Select
                    value={form.tindakLanjut}
                    onChange={(e) =>
                      setForm({ ...form, tindakLanjut: e.target.value })
                    }
                  >
                    {TINDAK_LANJUT_LIST.map((tl) => (
                      <option key={tl} value={tl}>
                        {tl}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col sm={4}>
                <Form.Group>
                  <Form.Label className="fw-medium">Berat Badan (kg)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.1"
                    placeholder="Contoh: 12.5"
                    value={form.beratBadan}
                    onChange={(e) =>
                      setForm({ ...form, beratBadan: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>

              <Col sm={4}>
                <Form.Group>
                  <Form.Label className="fw-medium">Tinggi / Panjang Badan (cm)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.1"
                    placeholder="Contoh: 85.0"
                    value={form.tinggiBadan}
                    onChange={(e) =>
                      setForm({ ...form, tinggiBadan: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>

              <Col sm={4}>
                <Form.Group>
                  <Form.Label className="fw-medium">Tekanan Darah</Form.Label>
                  <Form.Control
                    placeholder="Contoh: 120/80 mmHg"
                    value={form.tekananDarah}
                    onChange={(e) =>
                      setForm({ ...form, tekananDarah: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group>
                  <Form.Label className="fw-medium">Catatan Pemeriksaan</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    placeholder="Catatan singkat hasil pemantauan di lapangan..."
                    value={form.catatan}
                    onChange={(e) =>
                      setForm({ ...form, catatan: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Check
                  type="checkbox"
                  id="tandai-selesai"
                  label="Tandai tahapan pelayanan peserta menjadi Selesai setelah disimpan"
                  checked={tandaiSelesai}
                  onChange={(e) => setTandaiSelesai(e.target.checked)}
                />
              </Col>

              <Col xs={12}>
                <Button type="submit" variant="primary">
                  Simpan Hasil Skrining
                </Button>
              </Col>
            </Row>
          </Form>
        </Card>

        <Card className="border-0 shadow-sm">
          <Card.Body>
            <h6 className="fw-bold mb-3">Riwayat Hasil Skrining Tersimpan</h6>
            <Table responsive hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Tanggal</th>
                  <th>Peserta</th>
                  <th>BB / TB</th>
                  <th>Tekanan Darah</th>
                  <th>Tindak Lanjut</th>
                  <th>Catatan</th>
                </tr>
              </thead>
              <tbody>
                {riwayat.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center text-muted py-4">
                      Belum ada hasil skrining tersimpan.
                    </td>
                  </tr>
                ) : (
                  riwayat.map((r, idx) => (
                    <tr key={r.id}>
                      <td>{idx + 1}</td>
                      <td>{r.tanggal}</td>
                      <td>
                        <div className="fw-medium">{r.namaPeserta}</div>
                        <small className="text-muted">{r.kategori || "-"}</small>
                      </td>
                      <td>
                        {r.beratBadan || "-"} kg / {r.tinggiBadan || "-"} cm
                      </td>
                      <td>{r.tekananDarah || "-"}</td>
                      <td>
                        <Badge bg="light" text="dark" className="border">
                          {r.tindakLanjut || "-"}
                        </Badge>
                      </td>
                      <td>{r.catatan || "-"}</td>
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

export default SkriningPage;