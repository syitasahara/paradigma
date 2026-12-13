import React, { useEffect, useState } from "react";
import {
  Container,
  Form,
  Button,
  Card,
  Alert,
  Row,
  Col,
  Badge,
} from "react-bootstrap";
import { useSearchParams, Link } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import {
  KEYS,
  ROLES,
  STATUS_TINDAK_LANJUT,
  getPermissions,
} from "../utils/paradigmaStore";

function SkriningPage() {
  const [searchParams] = useSearchParams();
  const initialPesertaId = searchParams.get("pesertaId") || "";

  const [pesertaList, setPesertaList] = useState([]);
  const [pesan, setPesan] = useState("");
  const [tandaiSelesai, setTandaiSelesai] = useState(true);
  const [form, setForm] = useState({
    pesertaId: initialPesertaId,
    beratBadan: "",
    tinggiBadan: "",
    lingkarLengan: "",
    tekananDarah: "",
    gulaDarah: "",
    indikatorKhusus: "",
    keluhanUtama: "",
    tindakLanjut: STATUS_TINDAK_LANJUT[0],
    catatan: "",
  });

  const currentUser = JSON.parse(localStorage.getItem(KEYS.CURRENT_USER) || "null");
  const role = currentUser?.role || ROLES.KADER;
  const perms = getPermissions(role);

  useEffect(() => {
    const savedPeserta = JSON.parse(localStorage.getItem(KEYS.PESERTA) || "[]");
    setPesertaList(Array.isArray(savedPeserta) ? savedPeserta : []);
    if (initialPesertaId) {
      setForm((prev) => ({ ...prev, pesertaId: initialPesertaId }));
    }
  }, [initialPesertaId]);

  const selectedPeserta = pesertaList.find(
    (p) => String(p.id) === String(form.pesertaId)
  );
  const kategoriAktif = selectedPeserta?.kategori || "";

  const isIbuHamil = kategoriAktif === "Ibu Hamil";
  const isBayiBalita = kategoriAktif === "Bayi" || kategoriAktif === "Balita";
  const isDewasaLansia =
    kategoriAktif === "Anak / Remaja" ||
    kategoriAktif === "Dewasa" ||
    kategoriAktif === "Lansia";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!perms.canInputSkrining || !form.pesertaId) return;

    const existingSkrining = JSON.parse(
      localStorage.getItem(KEYS.SKRINING) || "[]"
    );

    const dataBaru = {
      id: `skr-${Date.now()}`,
      tanggal: new Date().toLocaleDateString("id-ID"),
      pesertaId: form.pesertaId,
      namaPeserta: selectedPeserta ? selectedPeserta.nama : "Peserta",
      kategori: kategoriAktif || "-",
      beratBadan: form.beratBadan,
      tinggiBadan: form.tinggiBadan,
      lingkarLengan: form.lingkarLengan,
      tekananDarah: form.tekananDarah,
      gulaDarah: form.gulaDarah,
      indikatorKhusus: form.indikatorKhusus.trim(),
      keluhanUtama: form.keluhanUtama.trim(),
      tindakLanjut: form.tindakLanjut,
      catatan: form.catatan.trim(),
    };

    localStorage.setItem(
      KEYS.SKRINING,
      JSON.stringify([dataBaru, ...existingSkrining])
    );

    if (tandaiSelesai && selectedPeserta) {
      const nextPeserta = pesertaList.map((p) =>
        String(p.id) === String(form.pesertaId) ? { ...p, status: "Selesai" } : p
      );
      setPesertaList(nextPeserta);
      localStorage.setItem(KEYS.PESERTA, JSON.stringify(nextPeserta));
    }

    setForm({
      pesertaId: "",
      beratBadan: "",
      tinggiBadan: "",
      lingkarLengan: "",
      tekananDarah: "",
      gulaDarah: "",
      indikatorKhusus: "",
      keluhanUtama: "",
      tindakLanjut: STATUS_TINDAK_LANJUT[0],
      catatan: "",
    });
    setPesan("Hasil skrining berhasil disimpan dan masuk ke riwayat kunjungan.");
  };

  return (
    <div className="bg-light min-vh-100">
      <AppNavbar />

      <Container className="py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1">Skrining Digital & Rekam Hasil</h4>
            <p className="text-muted small mb-0">
              Form pemeriksaan otomatis menyesuaikan kategori siklus hidup peserta
            </p>
          </div>

          <Button as={Link} to="/riwayat" variant="outline-secondary" size="sm">
            Lihat Riwayat Kunjungan →
          </Button>
        </div>

        {!perms.canInputSkrining ? (
          <Alert variant="warning">
            Peran <strong>{role}</strong> tidak memiliki izin input skrining. Silakan buka menu{" "}
            <Alert.Link as={Link} to="/rekap">
              Rekap & Ekspor
            </Alert.Link>
            .
          </Alert>
        ) : (
          <>
            {pesan && (
              <Alert variant="success" dismissible onClose={() => setPesan("")}>
                {pesan}
              </Alert>
            )}

            <Card className="border-0 shadow-sm p-4">
              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={7}>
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

                  <Col md={5} className="d-flex align-items-end">
                    {kategoriAktif ? (
                      <div className="p-2 px-3 bg-light border rounded w-100">
                        <small className="text-muted d-block">Form Aktif:</small>
                        <Badge bg="primary">{kategoriAktif}</Badge>
                      </div>
                    ) : (
                      <div className="p-2 px-3 bg-light border rounded w-100 text-muted small">
                        Pilih peserta untuk menampilkan kolom pemeriksaan spesifik.
                      </div>
                    )}
                  </Col>

                  {/* Kolom Dasar Antropometri (Semua Kategori) */}
                  <Col sm={6} md={4}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Berat Badan (kg)</Form.Label>
                      <Form.Control
                        type="number"
                        step="0.1"
                        placeholder="Contoh: 54.5"
                        value={form.beratBadan}
                        onChange={(e) =>
                          setForm({ ...form, beratBadan: e.target.value })
                        }
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col sm={6} md={4}>
                    <Form.Group>
                      <Form.Label className="fw-medium">
                        {isBayiBalita ? "Panjang / Tinggi Badan (cm)" : "Tinggi Badan (cm)"}
                      </Form.Label>
                      <Form.Control
                        type="number"
                        step="0.1"
                        placeholder="Contoh: 158.0"
                        value={form.tinggiBadan}
                        onChange={(e) =>
                          setForm({ ...form, tinggiBadan: e.target.value })
                        }
                        required
                      />
                    </Form.Group>
                  </Col>

                  {/* Input Khusus Ibu Hamil */}
                  {isIbuHamil && (
                    <>
                      <Col sm={6} md={4}>
                        <Form.Group>
                          <Form.Label className="fw-medium">LILA (cm)</Form.Label>
                          <Form.Control
                            type="number"
                            step="0.1"
                            placeholder="Contoh: 24.5"
                            value={form.lingkarLengan}
                            onChange={(e) =>
                              setForm({ ...form, lingkarLengan: e.target.value })
                            }
                          />
                        </Form.Group>
                      </Col>

                      <Col sm={6} md={6}>
                        <Form.Group>
                          <Form.Label className="fw-medium">Tekanan Darah Ibu Hamil</Form.Label>
                          <Form.Control
                            placeholder="Contoh: 110/70 mmHg"
                            value={form.tekananDarah}
                            onChange={(e) =>
                              setForm({ ...form, tekananDarah: e.target.value })
                            }
                          />
                        </Form.Group>
                      </Col>

                      <Col sm={6} md={6}>
                        <Form.Group>
                          <Form.Label className="fw-medium">Usia Kehamilan / ANC</Form.Label>
                          <Form.Control
                            placeholder="Contoh: Trimester 2 (20 minggu)"
                            value={form.indikatorKhusus}
                            onChange={(e) =>
                              setForm({ ...form, indikatorKhusus: e.target.value })
                            }
                          />
                        </Form.Group>
                      </Col>
                    </>
                  )}

                  {/* Input Khusus Bayi / Balita */}
                  {isBayiBalita && (
                    <>
                      <Col sm={6} md={4}>
                        <Form.Group>
                          <Form.Label className="fw-medium">Lingkar Kepala / Lengan (cm)</Form.Label>
                          <Form.Control
                            type="number"
                            step="0.1"
                            placeholder="Contoh: 46.0"
                            value={form.lingkarLengan}
                            onChange={(e) =>
                              setForm({ ...form, lingkarLengan: e.target.value })
                            }
                          />
                        </Form.Group>
                      </Col>

                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label className="fw-medium">
                            Status Imunisasi / Vitamin A / KMS
                          </Form.Label>
                          <Form.Control
                            placeholder="Contoh: Naik (N), Imunisasi lengkap, Vitamin A diberikan"
                            value={form.indikatorKhusus}
                            onChange={(e) =>
                              setForm({ ...form, indikatorKhusus: e.target.value })
                            }
                          />
                        </Form.Group>
                      </Col>
                    </>
                  )}

                  {/* Input Khusus Anak / Remaja / Dewasa / Lansia */}
                  {isDewasaLansia && (
                    <>
                      <Col sm={6} md={4}>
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

                      <Col sm={6} md={6}>
                        <Form.Group>
                          <Form.Label className="fw-medium">Gula Darah Sewaktu (Opsional)</Form.Label>
                          <Form.Control
                            placeholder="Contoh: 105 mg/dL"
                            value={form.gulaDarah}
                            onChange={(e) =>
                              setForm({ ...form, gulaDarah: e.target.value })
                            }
                          />
                        </Form.Group>
                      </Col>

                      <Col sm={6} md={6}>
                        <Form.Group>
                          <Form.Label className="fw-medium">Skrining Faktor Risiko PTM</Form.Label>
                          <Form.Control
                            placeholder="Contoh: Riwayat hipertensi / aktivitas fisik cukup"
                            value={form.indikatorKhusus}
                            onChange={(e) =>
                              setForm({ ...form, indikatorKhusus: e.target.value })
                            }
                          />
                        </Form.Group>
                      </Col>
                    </>
                  )}

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Keluhan / Temuan Lapangan</Form.Label>
                      <Form.Control
                        placeholder="Keluhan atau temuan saat pemeriksaan"
                        value={form.keluhanUtama}
                        onChange={(e) =>
                          setForm({ ...form, keluhanUtama: e.target.value })
                        }
                      />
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
                        {STATUS_TINDAK_LANJUT.map((tl) => (
                          <option key={tl} value={tl}>
                            {tl}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Catatan Petugas</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="Catatan tambahan atau edukasi yang diberikan..."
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
                      id="cek-selesai"
                      label="Otomatis ubah status pelayanan peserta menjadi Selesai"
                      checked={tandaiSelesai}
                      onChange={(e) => setTandaiSelesai(e.target.checked)}
                    />
                  </Col>

                  <Col xs={12}>
                    <Button type="submit" variant="primary" disabled={!form.pesertaId}>
                      Simpan Hasil Skrining
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card>
          </>
        )}
      </Container>
    </div>
  );
}

export default SkriningPage;