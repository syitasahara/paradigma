import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  Table,
  Form,
  Row,
  Col,
  Badge,
} from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import { KEYS, SIKLUS_HIDUP } from "../utils/paradigmaStore";

function RiwayatPage() {
  const [searchParams] = useSearchParams();
  const initialPesertaId = searchParams.get("pesertaId") || "Semua";

  const [pesertaList, setPesertaList] = useState([]);
  const [riwayatList, setRiwayatList] = useState([]);
  const [selectedPesertaId, setSelectedPesertaId] = useState(initialPesertaId);
  const [filterSiklus, setFilterSiklus] = useState("Semua");

  useEffect(() => {
    const savedPeserta = JSON.parse(localStorage.getItem(KEYS.PESERTA) || "[]");
    const savedSkrining = JSON.parse(localStorage.getItem(KEYS.SKRINING) || "[]");
    setPesertaList(Array.isArray(savedPeserta) ? savedPeserta : []);
    setRiwayatList(Array.isArray(savedSkrining) ? savedSkrining : []);
  }, []);

  const filteredRiwayat = riwayatList.filter((item) => {
    const matchPeserta =
      selectedPesertaId === "Semua" ||
      String(item.pesertaId) === String(selectedPesertaId);
    const matchSiklus =
      filterSiklus === "Semua" || item.kategori === filterSiklus;
    return matchPeserta && matchSiklus;
  });

  const tindakLanjutBadge = (status) => {
    if ((status || "").toLowerCase().includes("rujukan")) return "danger";
    if ((status || "").toLowerCase().includes("pemantauan ulang")) return "warning";
    return "success";
  };

  return (
    <div className="bg-light min-vh-100">
      <AppNavbar />

      <Container className="py-4">
        <div className="mb-4">
          <h4 className="fw-bold mb-1">Riwayat Kunjungan & Hasil Pelayanan</h4>
          <p className="text-muted small mb-0">
            Penelusuran histori kunjungan peserta, hasil pengukuran, dan status tindak lanjut
          </p>
        </div>

        <Card className="border-0 shadow-sm">
          <Card.Body>
            <Row className="g-2 mb-3">
              <Col md={6}>
                <Form.Select
                  value={selectedPesertaId}
                  onChange={(e) => setSelectedPesertaId(e.target.value)}
                >
                  <option value="Semua">Semua Peserta</option>
                  {pesertaList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nama} ({p.kategori})
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col md={6}>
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
            </Row>

            <Table responsive hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Tanggal</th>
                  <th>Peserta</th>
                  <th>Pengukuran</th>
                  <th>Indikator / Keluhan</th>
                  <th>Status Tindak Lanjut</th>
                  <th>Catatan</th>
                </tr>
              </thead>
              <tbody>
                {filteredRiwayat.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center text-muted py-4">
                      Belum ada riwayat kunjungan untuk filter yang dipilih.
                    </td>
                  </tr>
                ) : (
                  filteredRiwayat.map((r, idx) => (
                    <tr key={r.id}>
                      <td>{idx + 1}</td>
                      <td>{r.tanggal}</td>
                      <td>
                        <div className="fw-medium">{r.namaPeserta}</div>
                        <small className="text-muted">{r.kategori}</small>
                      </td>
                      <td className="small">
                        <div>BB: {r.beratBadan || "-"} kg • TB: {r.tinggiBadan || "-"} cm</div>
                        {r.lingkarLengan && <div>LILA/LK: {r.lingkarLengan} cm</div>}
                        {r.tekananDarah && <div>TD: {r.tekananDarah}</div>}
                        {r.gulaDarah && <div>GDS: {r.gulaDarah}</div>}
                      </td>
                      <td className="small">
                        <div>{r.indikatorKhusus || "-"}</div>
                        <div className="text-muted">{r.keluhanUtama || ""}</div>
                      </td>
                      <td>
                        <Badge
                          bg={tindakLanjutBadge(r.tindakLanjut)}
                          text={
                            tindakLanjutBadge(r.tindakLanjut) === "warning"
                              ? "dark"
                              : "light"
                          }
                        >
                          {r.tindakLanjut}
                        </Badge>
                      </td>
                      <td className="small">{r.catatan || "-"}</td>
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

export default RiwayatPage;