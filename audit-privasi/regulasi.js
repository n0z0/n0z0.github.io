import { createTable } from "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/table.min.js";

const baris = [
    ["Pasal 4", "Data", "Membagi data pribadi menjadi spesifik (kesehatan, biometrik, genetika, catatan kejahatan, anak, keuangan pribadi) dan umum.", "Klasifikasi data di inventaris"],
    ["Pasal 5–13", "Hak subjek", "Hak atas informasi, perbaikan, akses, penghapusan, penarikan persetujuan, keberatan atas keputusan otomatis, pembatasan, ganti rugi, dan portabilitas.", "Prosedur dan register permintaan"],
    ["Pasal 16", "Prinsip", "Pengumpulan terbatas dan spesifik, sesuai tujuan, akurat, aman, diberitahukan, dihapus setelah retensi, dan dapat dibuktikan.", "Kebijakan dan pemetaan ke kontrol"],
    ["Pasal 20", "Dasar pemrosesan", "Pengendali wajib memiliki dasar: persetujuan, perjanjian, kewajiban hukum, kepentingan vital, kepentingan umum, atau kepentingan sah lainnya.", "Dasar per kegiatan di RoPA"],
    ["Pasal 30", "Hak subjek", "Memperbaiki data yang tidak akurat dalam 3×24 jam sejak permintaan dan memberitahukan hasilnya.", "Tiket dengan cap waktu"],
    ["Pasal 31", "Akuntabilitas", "Merekam seluruh kegiatan pemrosesan data pribadi.", "RoPA yang mutakhir"],
    ["Pasal 32", "Hak subjek", "Memberi akses ke data dan rekam jejak pemrosesannya dalam 3×24 jam.", "Sampel permintaan akses"],
    ["Pasal 34", "Risiko", "Penilaian dampak wajib untuk pemrosesan berisiko tinggi, dengan tujuh pemicu.", "DPIA yang disetujui"],
    ["Pasal 35", "Keamanan", "Menetapkan langkah teknis operasional dan tingkat keamanan sesuai sifat dan risiko data.", "Konfigurasi dan hasil uji kontrol"],
    ["Pasal 36", "Keamanan", "Menjaga kerahasiaan data pribadi.", "Perjanjian kerahasiaan, hak akses"],
    ["Pasal 37", "Pihak ketiga", "Mengawasi setiap pihak yang terlibat dalam pemrosesan di bawah kendali pengendali.", "Penilaian vendor"],
    ["Pasal 39", "Keamanan", "Mencegah akses tidak sah dengan sistem yang andal, aman, dan bertanggung jawab.", "Log akses, konfigurasi autentikasi"],
    ["Pasal 40", "Hak subjek", "Menghentikan pemrosesan dalam 3×24 jam setelah persetujuan ditarik.", "Uji penarikan sampai sistem hilir"],
    ["Pasal 41", "Hak subjek", "Menunda atau membatasi pemrosesan dalam 3×24 jam sejak permintaan, dengan pengecualian.", "Tiket dan pemberitahuan"],
    ["Pasal 42–45", "Retensi", "Mengakhiri pemrosesan, menghapus, atau memusnahkan data, lalu memberi tahu subjek data.", "Jadwal retensi, berita acara"],
    ["Pasal 46", "Insiden", "Pemberitahuan tertulis dalam 3×24 jam kepada subjek data dan lembaga: data yang terungkap, kapan dan bagaimana, serta penanganannya.", "Prosedur, templat, laporan insiden"],
    ["Pasal 51–52", "Pihak ketiga", "Prosesor bekerja atas instruksi pengendali. Prosesor lain hanya boleh dilibatkan dengan persetujuan tertulis pengendali.", "Perjanjian pemrosesan data"],
    ["Pasal 53–54", "Tata kelola", "Kriteria penunjukan dan tugas pejabat pelindungan data. Kata “dan” antarkriteria diuji dalam Putusan MK 151/PUU-XXII/2024.", "Surat penunjukan"],
    ["Pasal 56", "Transfer", "Transfer ke luar negeri: pelindungan setara atau lebih tinggi, pelindungan memadai yang mengikat, atau persetujuan.", "Peta transfer dan perjanjian"],
    ["Pasal 57", "Sanksi", "Peringatan tertulis, penghentian sementara, penghapusan data, dan/atau denda paling tinggi 2% dari pendapatan tahunan terhadap variabel pelanggaran.", "Register kepatuhan"],
    ["Pasal 67–70", "Sanksi", "Pidana untuk memperoleh, mengungkap, memakai, atau memalsukan data pribadi secara melawan hukum. Denda korporasi sampai 10 kali maksimum.", "Pelatihan dan penegakan disiplin"],
].map(([pasal, tema, isi, bukti]) => ({ pasal, tema, isi, bukti }));

createTable("tabel-regulasi", {
    label: "Pasal UU 27/2022 yang relevan untuk audit",
    pageSize: 0,
    pageSizes: [],
    columns: [
        { key: "pasal", label: "Pasal" },
        { key: "tema", label: "Tema" },
        { key: "isi", label: "Isi ringkas", sortable: false },
        { key: "bukti", label: "Bukti yang dicari auditor", sortable: false },
    ],
    rows: baris,
});
