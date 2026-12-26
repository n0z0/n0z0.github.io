import { container, onClick, setInner, setInnerText } from "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/element.min.js";

const BATAS_LULUS = 8;
const SOAL = [
    { tanya: "Tim SDM menyimpan hasil pemeriksaan kesehatan calon karyawan. Termasuk jenis data apa ini menurut UU PDP?",
        opsi: ["Data umum, karena dikumpulkan saat rekrutmen", "Data pribadi yang bersifat spesifik", "Bukan data pribadi, karena milik perusahaan"], benar: 1,
        alasan: "Data dan informasi kesehatan termasuk data spesifik (Pasal 4). Pemrosesannya juga menjadi salah satu pemicu penilaian dampak (Pasal 34)." },
    { tanya: "Auditor bertanya apakah hak akses ditinjau setiap triwulan. Jawaban mana yang paling kuat sebagai bukti?",
        opsi: ["Pernyataan kepala TI bahwa tinjauan selalu dilakukan", "Prosedur yang menyebut tinjauan triwulanan", "Hasil tinjauan triwulan lalu beserta tiket pencabutan akses"], benar: 2,
        alasan: "Prosedur hanya menunjukkan rancangan kontrol. Hasil tinjauan dan tiketnya menunjukkan kontrol itu benar-benar berjalan." },
    { tanya: "Perusahaan memakai vendor penggajian. Vendor mengolah data hanya atas instruksi perusahaan. Siapa pengendali datanya?",
        opsi: ["Perusahaan", "Vendor", "Karyawan"], benar: 0,
        alasan: "Perusahaan menentukan tujuan pemrosesan, jadi ia pengendali. Vendor adalah prosesor, dan tanggung jawab atas pemrosesan sesuai instruksi tetap pada pengendali (Pasal 51)." },
    { tanya: "Terjadi kegagalan pelindungan data pribadi. Siapa yang wajib diberi tahu secara tertulis dalam 3×24 jam?",
        opsi: ["Hanya direksi", "Subjek data pribadi dan lembaga", "Hanya pelanggan yang mengajukan keluhan"], benar: 1,
        alasan: "Pasal 46 mewajibkan pemberitahuan kepada subjek data dan lembaga. Dalam hal tertentu, masyarakat juga harus diberi tahu." },
    { tanya: "Mana rumusan kondisi yang paling baik untuk sebuah temuan?",
        opsi: ["Pengelolaan akun buruk", "TI kurang peduli pada keamanan", "7 dari 25 akun karyawan yang keluar pada Januari–Juni masih aktif saat diuji"], benar: 2,
        alasan: "Kondisi berisi fakta yang bisa diperiksa ulang: jumlah, populasi, dan periode. Penilaian terhadap orang tidak termasuk temuan." },
    { tanya: "Pelanggan meminta salinan datanya. Berapa lama batas waktu memberi akses menurut Pasal 32?",
        opsi: ["3×24 jam", "14 hari kerja", "30 hari"], benar: 0,
        alasan: "Akses diberikan paling lambat 3×24 jam sejak permintaan diterima." },
    { tanya: "Pemasaran ingin memakai nomor telepon pelanggan untuk melatih model prediksi. Data itu dulu dikumpulkan untuk pengiriman barang. Apa langkah pertama?",
        opsi: ["Langsung pakai, datanya sudah dimiliki", "Periksa tujuan dan dasar pemrosesan, lalu nilai perlunya DPIA", "Hapus nama pelanggan, lalu lanjutkan"], benar: 1,
        alasan: "Pemrosesan harus sesuai dengan tujuannya (Pasal 16). Teknologi baru dan skala besar adalah pemicu DPIA (Pasal 34). Nomor telepon tetap dapat mengarah ke seseorang walau namanya dihapus." },
    { tanya: "Saat audit, Anda menemukan berkas berisi data gaji di folder yang terbuka untuk semua karyawan. Apa yang sebaiknya dilakukan auditor?",
        opsi: ["Menyalin seluruh berkas ke laptop sebagai bukti", "Mencatat lokasi, waktu, dan hak akses, lalu segera melapor ke pemilik data", "Menunggu sampai laporan akhir terbit"], benar: 1,
        alasan: "Bukti cukup menunjukkan paparannya tanpa menggandakan data pribadi. Risiko yang sedang berlangsung dilaporkan saat itu juga." },
    { tanya: "Apa arti ISO/IEC 27701 edisi 2025 berdiri sendiri?",
        opsi: ["Penerapannya tidak lagi bergantung pada ISO/IEC 27001", "Menggantikan kewajiban UU PDP", "Hanya berlaku untuk perusahaan teknologi"], benar: 0,
        alasan: "Edisi 2025 tidak lagi menjadi perluasan ISO/IEC 27001. Standar sukarela tidak menggantikan kewajiban hukum." },
    { tanya: "Kapan sebuah temuan boleh ditutup?",
        opsi: ["Saat pemilik proses berjanji memperbaiki", "Saat tenggatnya lewat", "Saat auditor menguji perbaikannya dan menyimpan buktinya"], benar: 2,
        alasan: "Temuan ditutup berdasarkan bukti perbaikan yang diuji ulang, bukan berdasarkan rencana." },
];

function gambar() {
    setInner("soal-kuis", SOAL.map((s, i) => `<fieldset class="soal"><legend>${i + 1}. ${s.tanya}</legend>
        <div class="pilihan-tegak">${s.opsi.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}" required> ${o}</label>`).join("")}</div>
        <div class="jawaban" id="jawaban-${i}" hidden></div></fieldset>`).join(""));
}

function periksa(event) {
    event.preventDefault();
    const jawaban = new FormData(event.target);
    let benar = 0;
    SOAL.forEach((s, i) => {
        const tepat = Number(jawaban.get(`q${i}`)) === s.benar;
        if (tepat) benar += 1;
        setInner(`jawaban-${i}`, `<p><b>${tepat ? "Benar." : `Belum tepat. Jawabannya: ${s.opsi[s.benar]}.`}</b> ${s.alasan}</p>`);
        container(`jawaban-${i}`).hidden = false;
    });
    setInnerText("skor", `${benar} dari ${SOAL.length} benar. ${benar >= BATAS_LULUS
        ? "Anda memenuhi batas lulus."
        : `Batas lulus ${BATAS_LULUS}. Baca penjelasan di bawah tiap soal, lalu ulangi.`}`);
    container("hasil-kuis").hidden = false;
    container("hasil-kuis").focus();
}

gambar();
container("form-kuis").addEventListener("submit", periksa);
onClick("ulangi", () => {
    container("form-kuis").reset();
    SOAL.forEach((_, i) => { container(`jawaban-${i}`).hidden = true; });
    container("hasil-kuis").hidden = true;
    container("form-kuis").scrollIntoView();
});
