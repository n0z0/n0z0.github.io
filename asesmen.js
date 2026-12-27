// Halaman ini memakai varian .js, bukan .min.js: jsDelivr menyajikan storage.min.js 0.0.43 yang
// isinya berbeda dari hash resmi rilisnya, sehingga ditolak SRI (diperiksa 27 Desember 2026).
import { container, onClick, setInner, setInnerText } from "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/element.js";
import { getLocal, setLocalWithExpireDay, deleteLocal } from "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/storage.js";

const KUNCI = "audit-privasi-asesmen";
const MASA_SIMPAN_HARI = 90;
const PILIHAN = { ya: "Ada, terbukti", sebagian: "Sebagian", belum: "Belum ada", na: "Tidak berlaku" };
const POIN = { ya: 2, sebagian: 1, belum: 0 };

// wajib: butir yang bersumber langsung dari kewajiban di UU 27/2022, bukan dari standar sukarela.
const BIDANG = [
    { kode: "A", nama: "Tata kelola", soal: [
        { tanya: "Kebijakan privasi dan keamanan disetujui direksi dan ditinjau dalam 12 bulan terakhir.", bukti: "Dokumen kebijakan bertanda tangan, notulen tinjauan.", acuan: "ISO/IEC 27001 klausul 5.2" },
        { tanya: "Pejabat Pelindungan Data Pribadi sudah ditunjuk, atau ada analisis tertulis mengapa tidak wajib.", bukti: "Surat penunjukan atau memo analisis.", acuan: "UU PDP Pasal 53", wajib: true },
        { tanya: "Karyawan yang menangani data pribadi mengikuti pelatihan dan kehadirannya tercatat.", bukti: "Materi, daftar hadir, hasil tes.", acuan: "ISO/IEC 27001 Annex A 6.3" },
    ] },
    { kode: "B", nama: "Inventaris data", soal: [
        { tanya: "Semua kegiatan pemrosesan data pribadi terekam dan rekamannya mutakhir.", bukti: "Rekaman pemrosesan (RoPA) dengan tanggal pembaruan.", acuan: "UU PDP Pasal 31", wajib: true },
        { tanya: "Setiap kegiatan pemrosesan punya dasar hukum yang tertulis.", bukti: "Kolom dasar pemrosesan di RoPA, contoh formulir persetujuan.", acuan: "UU PDP Pasal 20", wajib: true },
        { tanya: "Data dihapus atau dimusnahkan saat masa retensinya berakhir.", bukti: "Jadwal retensi, berita acara pemusnahan, log penghapusan.", acuan: "UU PDP Pasal 42–45", wajib: true },
    ] },
    { kode: "C", nama: "Hak subjek data", soal: [
        { tanya: "Ada kanal resmi untuk permintaan subjek data dan setiap permintaan tercatat.", bukti: "Halaman atau formulir permintaan, buku register.", acuan: "UU PDP Pasal 14", wajib: true },
        { tanya: "Permintaan akses, perbaikan, dan pembatasan diselesaikan dalam 3×24 jam.", bukti: "Sampel tiket dengan waktu masuk dan waktu selesai.", acuan: "UU PDP Pasal 30, 32, 41", wajib: true },
        { tanya: "Penarikan persetujuan menghentikan pemrosesan di semua sistem, termasuk milik vendor.", bukti: "Uji satu penarikan dari kanal sampai sistem hilir.", acuan: "UU PDP Pasal 40", wajib: true },
    ] },
    { kode: "D", nama: "Risiko", soal: [
        { tanya: "Register risiko mencakup risiko terhadap subjek data, bukan hanya terhadap perusahaan.", bukti: "Register risiko dengan pemilik dan tanggal tinjauan.", acuan: "ISO/IEC 27001 klausul 6.1" },
        { tanya: "Penilaian dampak (DPIA) dibuat untuk pemrosesan berisiko tinggi.", bukti: "Daftar pemicu, DPIA yang disetujui.", acuan: "UU PDP Pasal 34", wajib: true },
        { tanya: "Sistem baru dinilai dari sisi privasi dan keamanan sebelum dipakai.", bukti: "Daftar periksa proyek, catatan persetujuan rilis.", acuan: "ISO/IEC 27001 Annex A 5.8" },
    ] },
    { kode: "E", nama: "Kendali akses", soal: [
        { tanya: "Akun admin dan akses jarak jauh memakai autentikasi multifaktor.", bukti: "Tangkapan konfigurasi, daftar pengecualian.", acuan: "ISO/IEC 27001 Annex A 8.5" },
        { tanya: "Hak akses ditinjau berkala oleh pemilik sistem.", bukti: "Hasil tinjauan terakhir dan akses yang dicabut.", acuan: "ISO/IEC 27001 Annex A 5.18" },
        { tanya: "Akses karyawan yang keluar atau pindah dicabut tepat waktu.", bukti: "Bandingkan daftar karyawan keluar dari HR dengan akun aktif.", acuan: "ISO/IEC 27001 Annex A 5.18" },
    ] },
    { kode: "F", nama: "Kendali teknis", soal: [
        { tanya: "Data pribadi dienkripsi saat dikirim dan saat disimpan sesuai tingkat risikonya.", bukti: "Konfigurasi TLS, basis data, dan pengelolaan kunci.", acuan: "UU PDP Pasal 35; Annex A 8.24", wajib: true },
        { tanya: "Kerentanan dipindai dan ditambal sesuai tenggat yang ditetapkan.", bukti: "Laporan pemindaian, umur kerentanan terbuka.", acuan: "ISO/IEC 27001 Annex A 8.8" },
        { tanya: "Akses ke data pribadi tercatat di log dan log itu dipantau.", bukti: "Contoh log, aturan peringatan, tindak lanjutnya.", acuan: "ISO/IEC 27001 Annex A 8.15 dan 8.16" },
    ] },
    { kode: "G", nama: "Pihak ketiga", soal: [
        { tanya: "Setiap prosesor data bekerja berdasarkan perjanjian yang memuat instruksi pengendali.", bukti: "Daftar prosesor dan perjanjian pemrosesan data.", acuan: "UU PDP Pasal 51", wajib: true },
        { tanya: "Vendor yang memegang data pribadi diawasi dan dinilai berkala.", bukti: "Kuesioner vendor, laporan audit, tindak lanjut.", acuan: "UU PDP Pasal 37; Annex A 5.19", wajib: true },
        { tanya: "Transfer data ke luar negeri dipetakan dan punya dasar yang sah.", bukti: "Daftar lokasi server dan penerima, penilaian negara tujuan.", acuan: "UU PDP Pasal 56", wajib: true },
    ] },
    { kode: "H", nama: "Insiden", soal: [
        { tanya: "Ada prosedur untuk memberi tahu subjek data dan lembaga dalam 3×24 jam.", bukti: "Prosedur, templat pemberitahuan, daftar kontak.", acuan: "UU PDP Pasal 46", wajib: true },
        { tanya: "Penanganan insiden dilatih dalam 12 bulan terakhir.", bukti: "Skenario, daftar peserta, pelajaran yang dicatat.", acuan: "ISO/IEC 27001 Annex A 5.24" },
        { tanya: "Pemulihan dari cadangan data pernah diuji dan berhasil.", bukti: "Laporan uji pemulihan dengan durasi.", acuan: "ISO/IEC 27001 Annex A 8.13" },
    ] },
];
const SEMUA = BIDANG.flatMap(b => b.soal.map((s, i) => ({ ...s, id: b.kode + (i + 1), bidang: b.nama })));

function gambarSoal(soal) {
    const pilihan = Object.entries(PILIHAN)
        .map(([nilai, teks]) => `<label><input type="radio" name="${soal.id}" value="${nilai}"> ${teks}</label>`).join("");
    return `<fieldset class="soal"><legend>${soal.id}. ${soal.tanya}</legend>
        <p><b>Bukti:</b> ${soal.bukti}</p>
        <p><b>Acuan:</b> ${soal.acuan}</p>
        <div>${pilihan}</div></fieldset>`;
}

function persen(daftar, jawaban) {
    const dinilai = daftar.filter(s => jawaban[s.id] in POIN);
    if (!dinilai.length) return null;
    return Math.round(dinilai.reduce((jumlah, s) => jumlah + POIN[jawaban[s.id]], 0) / (dinilai.length * 2) * 100);
}

function bacaJawaban() {
    return Object.fromEntries(new FormData(container("form-asesmen")));
}

function perbarui() {
    const jawaban = bacaJawaban();
    const terjawab = Object.keys(jawaban).length;
    const total = persen(SEMUA, jawaban);
    setInnerText("nilai-total", total === null ? "Belum dinilai" : `${total}%`);
    container("nilai-total").classList.toggle("kosong", total === null);
    setInnerText("progres-teks", `${terjawab} dari ${SEMUA.length} terjawab`);
    container("progres-batang").value = terjawab;
    setInnerText("jumlah-terjawab", `${terjawab} dari ${SEMUA.length} butir terjawab`);
    setInner("per-bidang", BIDANG.map(b => {
        const nilai = persen(SEMUA.filter(s => s.id[0] === b.kode), jawaban);
        return `<li><span><b>${b.nama}</b> ${nilai === null ? "belum dinilai" : nilai + "%"}</span>
            <progress max="100" value="${nilai ?? 0}" aria-label="${b.nama}"></progress></li>`;
    }).join(""));

    const urutan = s => (s.wajib ? 0 : 2) + (jawaban[s.id] === "belum" ? 0 : 1);
    const celah = SEMUA.filter(s => ["belum", "sebagian"].includes(jawaban[s.id])).sort((a, b) => urutan(a) - urutan(b));
    setInner("celah", celah.length
        ? celah.map(s => `<li><b>${s.id}, ${s.bidang}:</b> ${s.tanya}<br><span class="catatan">${PILIHAN[jawaban[s.id]]}. ${s.acuan}.</span>${s.wajib ? ' <span class="prioritas">Kewajiban undang-undang</span>' : ""}</li>`).join("")
        : `<li>${terjawab ? "Tidak ada celah pada butir yang sudah dijawab." : "Jawab butir di atas untuk melihat celahnya."}</li>`);
    return jawaban;
}

function unduhCSV() {
    const jawaban = bacaJawaban();
    const kutip = teks => `"${teks.replaceAll('"', '""')}"`;
    const baris = [["Kode", "Bidang", "Butir", "Jawaban", "Bukti yang dicari", "Acuan"],
        ...SEMUA.map(s => [s.id, s.bidang, s.tanya, PILIHAN[jawaban[s.id]] ?? "Belum dijawab", s.bukti, s.acuan])];
    // BOM supaya Excel membaca berkas ini sebagai UTF-8.
    const berkas = new Blob(["\ufeff" + baris.map(b => b.map(kutip).join(",")).join("\r\n")], { type: "text/csv" });
    const tautan = document.createElement("a");
    tautan.href = URL.createObjectURL(berkas);
    tautan.download = "asesmen-privasi-keamanan.csv";
    tautan.click();
    URL.revokeObjectURL(tautan.href);
}

setInner("daftar-soal", BIDANG.map(b => `<section class="bidang-soal"><h2>${b.kode}. ${b.nama}</h2>
    ${SEMUA.filter(s => s.id[0] === b.kode).map(gambarSoal).join("")}</section>`).join(""));

for (const [id, nilai] of Object.entries(getLocal(KUNCI) ?? {})) {
    const pilihan = container("form-asesmen").querySelector(`input[name="${CSS.escape(id)}"][value="${CSS.escape(nilai)}"]`);
    if (pilihan) pilihan.checked = true;
}
perbarui();

container("form-asesmen").addEventListener("change", () => {
    const tersimpan = setLocalWithExpireDay(KUNCI, perbarui(), MASA_SIMPAN_HARI);
    setInnerText("status-simpan", tersimpan ? "Jawaban tersimpan di browser ini." : "Browser menolak penyimpanan; unduh CSV sebelum menutup halaman.");
});
onClick("unduh", unduhCSV);
onClick("cetak", () => window.print());
onClick("hapus", () => {
    if (!window.confirm("Hapus semua jawaban dari browser ini?")) return;
    container("form-asesmen").reset();
    deleteLocal(KUNCI);
    perbarui();
    setInnerText("status-simpan", "Semua jawaban sudah dihapus dari browser ini.");
});
