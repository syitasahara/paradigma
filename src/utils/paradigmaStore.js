export const KEYS = {
  TOKEN: "token",
  CURRENT_USER: "paradigma_current_user",
  USERS: "paradigma_users",
  PESERTA: "paradigma_peserta",
  SKRINING: "paradigma_skrining",
};

export const ROLES = {
  KADER: "Kader Posyandu",
  PETUGAS: "Petugas Pelayanan",
  ADMIN: "Admin",
};

export const STATUS_ALUR = ["Registrasi", "Menunggu", "Skrining", "Selesai"];

export const SIKLUS_HIDUP = [
  "Ibu Hamil",
  "Bayi",
  "Balita",
  "Anak / Remaja",
  "Dewasa",
  "Lansia",
];

// Revisi status tindak lanjut (jelas & terstruktur)
export const STATUS_TINDAK_LANJUT = [
  "Normal / Pemantauan Rutin",
  "Edukasi Gizi & Perilaku Hidup Sehat",
  "Pemantauan Ulang Kunjungan Berikutnya",
  "Kunjungan Rumah Kader",
  "Perlu Rujukan Faskes / Puskesmas",
];

export const ROLE_PERMISSIONS = {
  [ROLES.KADER]: {
    canInputPeserta: false,
    canInputSkrining: false,
    canEditDeleteData: false,
    canViewRekapExport: true,
    canApproveUsers: false,
    badge: "Lihat Rekap & Ekspor",
  },
  [ROLES.PETUGAS]: {
    canInputPeserta: true,
    canInputSkrining: true,
    canEditDeleteData: true,
    canViewRekapExport: true,
    canApproveUsers: false,
    badge: "Input & Kelola Data",
  },
  [ROLES.ADMIN]: {
    canInputPeserta: false,
    canInputSkrining: false,
    canEditDeleteData: false,
    canViewRekapExport: false,
    canApproveUsers: true,
    badge: "Konfirmasi Akun Pengguna",
  },
};

export function getPermissions(role) {
  return ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS[ROLES.KADER];
}

export function seedInitialData() {
  const existingUsers = JSON.parse(localStorage.getItem(KEYS.USERS) || "null");
  if (!Array.isArray(existingUsers) || existingUsers.length === 0) {
    const defaultUsers = [
      {
        id: "usr-admin-1",
        nama: "Admin Posyandu Punggul",
        email: "admin@paradigma.id",
        password: "admin123",
        role: ROLES.ADMIN,
        statusAcc: "Disetujui",
        terdaftarPada: "01/09/2026",
      },
      {
        id: "usr-petugas-1",
        nama: "Petugas Pelayanan 1",
        email: "petugas@paradigma.id",
        password: "123",
        role: ROLES.PETUGAS,
        statusAcc: "Disetujui",
        terdaftarPada: "01/09/2026",
      },
      {
        id: "usr-kader-1",
        nama: "Kader Posyandu 1",
        email: "kader@paradigma.id",
        password: "123",
        role: ROLES.KADER,
        statusAcc: "Disetujui",
        terdaftarPada: "01/09/2026",
      },
    ];
    localStorage.setItem(KEYS.USERS, JSON.stringify(defaultUsers));
  }

  const existingPeserta = JSON.parse(localStorage.getItem(KEYS.PESERTA) || "null");
  if (!Array.isArray(existingPeserta)) {
    const samplePeserta = [
      {
        id: "pst-101",
        nama: "Siti Aminah",
        nik: "3515014501920001",
        usia: "28 th",
        kategori: "Ibu Hamil",
        status: "Menunggu",
        terdaftarPada: "13/12/2026",
      },
      {
        id: "pst-102",
        nama: "Raka Pratama",
        nik: "3515011205240002",
        usia: "18 bln",
        kategori: "Balita",
        status: "Skrining",
        terdaftarPada: "13/12/2026",
      },
      {
        id: "pst-103",
        nama: "Mbah Karsono",
        nik: "3515010101580003",
        usia: "68 th",
        kategori: "Lansia",
        status: "Selesai",
        terdaftarPada: "13/12/2026",
      },
    ];
    localStorage.setItem(KEYS.PESERTA, JSON.stringify(samplePeserta));
  }

  const existingSkrining = JSON.parse(localStorage.getItem(KEYS.SKRINING) || "null");
  if (!Array.isArray(existingSkrining)) {
    const sampleSkrining = [
      {
        id: "skr-201",
        tanggal: "13/12/2026",
        pesertaId: "pst-103",
        namaPeserta: "Mbah Karsono",
        kategori: "Lansia",
        beratBadan: "58.0",
        tinggiBadan: "162.0",
        lingkarLengan: "",
        tekananDarah: "135/85 mmHg",
        gulaDarah: "110 mg/dL",
        keluhanUtama: "Kontrol tekanan darah rutin",
        tindakLanjut: "Pemantauan Ulang Kunjungan Berikutnya",
        catatan: "Disarankan kurangi garam dan kontrol bulan depan.",
      },
    ];
    localStorage.setItem(KEYS.SKRINING, JSON.stringify(sampleSkrining));
  }
}

// Ekspor CSV rapi (UTF-8 BOM agar aman dibuka di Excel Indonesia & delimiter koma/titik koma konsisten)
export function exportSkriningToCsv(rows, filename = "rekap-skrining-paradigma.csv") {
  if (!Array.isArray(rows) || rows.length === 0) return;

  const headers = [
    "No",
    "Tanggal",
    "Nama Peserta",
    "Kategori Siklus Hidup",
    "BB (kg)",
    "TB (cm)",
    "LILA (cm)",
    "Tekanan Darah",
    "Gula Darah",
    "Keluhan / Temuan",
    "Status Tindak Lanjut",
    "Catatan",
  ];

  const cleanCell = (val) => {
    const text = String(val ?? "-").replace(/\r?\n/g, " ").trim();
    return `"${text.replace(/"/g, '""')}"`;
  };

  const lines = [
    headers.map(cleanCell).join(","),
    ...rows.map((item, index) =>
      [
        index + 1,
        item.tanggal,
        item.namaPeserta,
        item.kategori,
        item.beratBadan || "-",
        item.tinggiBadan || "-",
        item.lingkarLengan || "-",
        item.tekananDarah || "-",
        item.gulaDarah || "-",
        item.keluhanUtama || "-",
        item.tindakLanjut || "-",
        item.catatan || "-",
      ]
        .map(cleanCell)
        .join(",")
    ),
  ];

  const bom = "\uFEFF";
  const blob = new Blob([bom + lines.join("\r\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}