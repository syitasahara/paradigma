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
        .paradigma-outline-teal {
          border-color: #004D56 !important;
          color: #004D56 !important;
          background-color: #FFFFFF !important;
          background-image: none !important;
        }
        .paradigma-outline-teal:hover,
        .paradigma-outline-teal:focus {
          background-color: #E7FAF9 !important;
          color: #004D56 !important;
        }
        .paradigma-kategori-box {
          background-color: #F4FBF9;
          border: 1px solid rgba(0, 77, 86, 0.14);
          border-radius: 12px;
        }
        .paradigma-panel-card .badge.paradigma-pill-aktif {
          background-color: #004D56 !important;
          background-image: none !important;
          color: #ffffff !important;
          font-weight: 600;
          padding: 5px 12px;
        }
        .paradigma-section-divider {
          border-top: 1px dashed rgba(0, 77, 86, 0.16);
          padding-top: 4px;
        }
      `}</style>

      <Container fluid className="px-0">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1" style={{ color: "#004D56" }}>
              Skrining Digital &amp; Rekam Hasil
            </h4>
            <p className="text-muted small mb-0">
              Form pemeriksaan otomatis menyesuaikan kategori siklus hidup peserta
            </p>
          </div>

          <Button
            as={Link}
            to="/riwayat"
            size="sm"
            className="paradigma-outline-teal rounded-pill px-3 py-2 fw-semibold"
          >
            Lihat Riwayat Kunjungan →
          </Button>
        </div>

        {!perms.canInputSkrining ? (
          <Alert variant="warning" className="rounded-3">
            Peran <strong>{role}</strong> tidak memiliki izin input skrining. Silakan buka menu{" "}
            <Alert.Link as={Link} to="/rekap">
              Rekap &amp; Ekspor
            </Alert.Link>
            .
          </Alert>
        ) : (
          <>
            {pesan && (
              <Alert
                variant="success"
                dismissible
                onClose={() => setPesan("")}
                className="rounded-3"
              >
                {pesan}
              </Alert>
            )}

            <Card className="paradigma-panel-card bg-white shadow-sm p-3 p-sm-4">
              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={7}>
                    <Form.Group>
                      <Form.Label className="fw-semibold small" style={{ color: "#004D56" }}>
                        Pilih Peserta
                      </Form.Label>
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
                      <div className="paradigma-kategori-box p-2 px-3 w-100 d-flex align-items-center justify-content-between">
                        <small className="text-muted fw-medium">Form Aktif</small>
                        <Badge pill bg="" className="paradigma-pill-aktif">
                          {kategoriAktif}
                        </Badge>
                      </div>
                    ) : (
                      <div className="paradigma-kategori-box p-2 px-3 w-100 text-muted small">
                        Pilih peserta untuk menampilkan kolom pemeriksaan spesifik.
                      </div>
                    )}
                  </Col>

                  {/* Kolom Dasar Antropometri (Semua Kategori) */}
                  <Col sm={6} md={4}>
                    <Form.Group>
                      <Form.Label className="fw-medium small">Berat Badan (kg)</Form.Label>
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
                      <Form.Label className="fw-medium small">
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
                          <Form.Label className="fw-medium small">LILA (cm)</Form.Label>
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
                          <Form.Label className="fw-medium small">
                            Tekanan Darah Ibu Hamil
                          </Form.Label>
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
                          <Form.Label className="fw-medium small">
                            Usia Kehamilan / ANC
                          </Form.Label>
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
                          <Form.Label className="fw-medium small">
                            Lingkar Kepala / Lengan (cm)
                          </Form.Label>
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
                          <Form.Label className="fw-medium small">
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
                          <Form.Label className="fw-medium small">Tekanan Darah</Form.Label>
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
                          <Form.Label className="fw-medium small">
                            Gula Darah Sewaktu (Opsional)
                          </Form.Label>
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
                          <Form.Label className="fw-medium small">
                            Skrining Faktor Risiko PTM
                          </Form.Label>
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

                  <Col md={6} className="paradigma-section-divider">
                    <Form.Group>
                      <Form.Label className="fw-medium small">
                        Keluhan / Temuan Lapangan
                      </Form.Label>
                      <Form.Control
                        placeholder="Keluhan atau temuan saat pemeriksaan"
                        value={form.keluhanUtama}
                        onChange={(e) =>
                          setForm({ ...form, keluhanUtama: e.target.value })
                        }
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6} className="paradigma-section-divider">
                    <Form.Group>
                      <Form.Label className="fw-medium small">
                        Status Tindak Lanjut
                      </Form.Label>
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
                      <Form.Label className="fw-medium small">Catatan Petugas</Form.Label>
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

                  <Col xs={12} className="pt-1">
                    <Button
                      type="submit"
                      disabled={!form.pesertaId}
                      className="paradigma-primary-btn rounded-pill px-4 py-2 fw-semibold"
                    >
                      Simpan Hasil Skrining
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card>
          </>
        )}
      </Container>
    </AppNavbar>
  );
}

export default SkriningPage;