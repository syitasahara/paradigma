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
} from "react-bootstrap";
import AppNavbar from "../components/AppNavbar";

const SKRINING_KEY = "paradigma_skrining";
const KATEGORI_LIST = [
  "Semua",
  "Ibu Hamil",
  "Bayi",
  "Balita",
  "Anak / Remaja",
  "Dewasa",
  "Lansia",
];

function RekapPage() {
  const [dataRekap, setDataRekap] = useState([]);
  const [filterKategori, setFilterKategori] = useState("Semua");
  const [filterTindakLanjut, setFilterTindakLanjut] = useState("Semua");

  const userRole = localStorage.getItem("paradigma_user_role") || "Kader Posyandu";

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(SKRINING_KEY) || "[]");
    setDataRekap(Array.isArray(saved) ? saved : []);
  }, []);

  const tindakLanjutOptions = [
    "Semua",
    ...Array.from(
      new Set(dataRekap.map((item) => item.tindakLanjut).filter(Boolean))
    ),
  ];

  const filteredRekap = dataRekap.filter((item) => {
    const matchKategori =
      filterKategori === "Semua" || item.kategori === filterKategori;
    const matchTindakLanjut =
      filterTindakLanjut === "Semua" ||
      item.tindakLanjut === filterTindakLanjut;
    return matchKategori && matchTindakLanjut;
  });

  const escapeCsvCell = (val) => {
    const str = String(val ?? "");
    return `"${str.replace(/"/g, '""')}"`;
  };

  const handleExportCsv = () => {
    if (filteredRekap.length === 0) return;

    const headers = [
      "Tanggal",
      "Nama Peserta",
      "Kategori Siklus Hidup",
      "BB (kg)",
      "TB (cm)",
      "Tekanan Darah",
      "Tindak Lanjut",
      "Catatan",
    ];

    const rows = filteredRekap.map((item) =>
      [
        item.tanggal,
        item.namaPeserta,
        item.kategori || "-",
        item.beratBadan || "-",
        item.tinggiBadan || "-",
        item.tekananDarah || "-",
        item.tindakLanjut || "-",
        item.catatan || "-",
      ]
        .map(escapeCsvCell)
        .join(",")
    );

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.map(escapeCsvCell).join(","), ...rows].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "rekap-skrining-paradigma.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-light min-vh-100">
      <AppNavbar />

      <Container className="py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1">Rekap & Ekspor Data Pelayanan</h4>
            <p className="text-muted small mb-0">
              Rekapitulasi hasil skrining & tindak lanjut • Peran aktif: <strong>{userRole}</strong>
            </p>
          </div>

          <Button
            variant="success"
            onClick={handleExportCsv}
            disabled={filteredRekap.length === 0}
          >
            Ekspor CSV
          </Button>
        </div>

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
                <div className="text-muted small">Data Sesuai Filter Aktif</div>
                <h3 className="fw-bold mt-1 mb-0">{filteredRekap.length}</h3>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Card className="border-0 shadow-sm">
          <Card.Body>
            <Row className="g-2 mb-3">
              <Col md={6}>
                <Form.Select
                  value={filterKategori}
                  onChange={(e) => setFilterKategori(e.target.value)}
                >
                  {KATEGORI_LIST.map((kat) => (
                    <option key={kat} value={kat}>
                      {kat === "Semua" ? "Semua Kategori Siklus Hidup" : kat}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col md={6}>
                <Form.Select
                  value={filterTindakLanjut}
                  onChange={(e) => setFilterTindakLanjut(e.target.value)}
                >
                  {tindakLanjutOptions.map((tl) => (
                    <option key={tl} value={tl}>
                      {tl === "Semua" ? "Semua Status Tindak Lanjut" : tl}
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
                  <th>Nama Peserta</th>
                  <th>Siklus Hidup</th>
                  <th>BB / TB</th>
                  <th>Tekanan Darah</th>
                  <th>Tindak Lanjut</th>
                  <th>Catatan</th>
                </tr>
              </thead>
              <tbody>
                {filteredRekap.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center text-muted py-4">
                      Belum ada data skrining yang sesuai dengan filter.
                    </td>
                  </tr>
                ) : (
                  filteredRekap.map((row, idx) => (
                    <tr key={row.id}>
                      <td>{idx + 1}</td>
                      <td>{row.tanggal}</td>
                      <td className="fw-medium">{row.namaPeserta}</td>
                      <td>{row.kategori || "-"}</td>
                      <td>
                        {row.beratBadan || "-"} kg / {row.tinggiBadan || "-"} cm
                      </td>
                      <td>{row.tekananDarah || "-"}</td>
                      <td>
                        <Badge bg="light" text="dark" className="border">
                          {row.tindakLanjut || "-"}
                        </Badge>
                      </td>
                      <td>{row.catatan || "-"}</td>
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

export default RekapPage;