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

  const getTindakLanjutClass = (status) => {
    const lower = (status || "").toLowerCase();
    if (lower.includes("rujukan")) return "is-rujukan";
    if (lower.includes("pemantauan ulang")) return "is-pantau";
    return "is-normal";
  };

  return (
    <AppNavbar>
      <style>{`
        .paradigma-panel-card {
          border-radius: 16px;
          border: 1px solid rgba(0, 77, 86, 0.08);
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
        .paradigma-table tbody tr {
          transition: background-color 0.15s ease;
        }
        .paradigma-table tbody tr:hover {
          background-color: #F7FCFB;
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
      `}</style>

      <Container fluid className="px-0">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1" style={{ color: "#004D56" }}>
              Riwayat Kunjungan &amp; Hasil Pelayanan
            </h4>
            <p className="text-muted small mb-0">
              Penelusuran histori kunjungan peserta, hasil pengukuran, dan status tindak lanjut
            </p>
          </div>
          <span className="small text-muted fw-medium">
            {filteredRiwayat.length} catatan
          </span>
        </div>

        <Card className="paradigma-panel-card bg-white shadow-sm">
          <Card.Body className="p-3 p-sm-4">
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

            <Table responsive className="paradigma-table mb-0 align-middle">
              <thead>
                <tr>
                  <th style={{ width: "52px" }}>No</th>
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
                    <td colSpan="7" className="text-center text-muted py-5">
                      Belum ada riwayat kunjungan untuk filter yang dipilih.
                    </td>
                  </tr>
                ) : (
                  filteredRiwayat.map((r, idx) => (
                    <tr key={r.id}>
                      <td className="text-muted small">{idx + 1}</td>
                      <td className="small text-nowrap">{r.tanggal}</td>
                      <td>
                        <div className="fw-semibold" style={{ color: "#004D56" }}>
                          {r.namaPeserta}
                        </div>
                        <small className="text-muted">{r.kategori}</small>
                      </td>
                      <td className="small">
                        <div>
                          BB: {r.beratBadan || "-"} kg • TB: {r.tinggiBadan || "-"} cm
                        </div>
                        {r.lingkarLengan && <div>LILA/LK: {r.lingkarLengan} cm</div>}
                        {r.tekananDarah && <div>TD: {r.tekananDarah}</div>}
                        {r.gulaDarah && <div>GDS: {r.gulaDarah}</div>}
                      </td>
                      <td className="small">
                        <div className="fw-medium">{r.indikatorKhusus || "-"}</div>
                        {r.keluhanUtama && (
                          <div className="text-muted">{r.keluhanUtama}</div>
                        )}
                      </td>
                      <td>
                        <Badge
                          pill
                          bg=""
                          className={`paradigma-pill-tl ${getTindakLanjutClass(r.tindakLanjut)}`}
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
    </AppNavbar>
  );
}

export default RiwayatPage;