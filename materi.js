import { container, onClick, onChange, getValueSelect, setInner, setInnerText } from "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/element.min.js";
import { initTabs } from "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/tabs.min.js";

const SKALA = [1, 2, 3, 4, 5];
const TINDAKAN = {
    Rendah: "Terima dan pantau pada tinjauan berkala.",
    Sedang: "Tetapkan pemilik risiko dan rencana perbaikan.",
    Tinggi: "Perbaiki dengan tenggat, laporkan ke manajemen.",
    Kritis: "Tangani segera; pertimbangkan menghentikan pemrosesan sampai risiko turun.",
};

function tingkat(nilai) {
    if (nilai >= 16) return "Kritis";
    if (nilai >= 10) return "Tinggi";
    if (nilai >= 5) return "Sedang";
    return "Rendah";
}

function gambarMatriks() {
    const kemungkinan = Number(getValueSelect("kemungkinan"));
    const dampak = Number(getValueSelect("dampak"));
    const baris = [...SKALA].reverse().map(k => {
        const sel = SKALA.map(d => {
            const nama = tingkat(k * d);
            const terpilih = k === kemungkinan && d === dampak ? " terpilih" : "";
            return `<td class="${nama.toLowerCase()}${terpilih}">${k * d} ${nama}</td>`;
        }).join("");
        return `<tr><th scope="row">${k}</th>${sel}</tr>`;
    }).join("");
    setInner("isi-matriks", baris);
    const nilai = kemungkinan * dampak;
    const nama = tingkat(nilai);
    setInnerText("hasil-risiko", `${kemungkinan} × ${dampak} = ${nilai}, risiko ${nama.toLowerCase()}. ${TINDAKAN[nama]}`);
}

const topik = [...document.querySelectorAll(".topik")];
let posisi = 0;

function tampilkan(nomor) {
    topik[posisi].classList.remove("tampil");
    posisi = Math.min(Math.max(nomor, 0), topik.length - 1);
    topik[posisi].classList.add("tampil");
    const modul = topik[posisi].closest(".modul").querySelector("h2").textContent;
    setInnerText("posisi-slide", `${modul} (${posisi + 1} dari ${topik.length})`);
    container("slide-sebelum").disabled = posisi === 0;
    container("slide-berikut").disabled = posisi === topik.length - 1;
    window.scrollTo(0, 0);
}

function mulaiPresentasi() {
    // Mulai dari topik yang sedang dibaca, bukan selalu dari awal.
    const terdekat = topik.findIndex(t => t.getBoundingClientRect().bottom > 120);
    document.body.classList.add("presentasi");
    tampilkan(Math.max(terdekat, 0));
    container("slide-berikut").focus();
}

function selesaiPresentasi() {
    document.body.classList.remove("presentasi");
    topik[posisi].classList.remove("tampil");
    topik[posisi].scrollIntoView();
    container("mulai-presentasi").focus({ preventScroll: true });
}

onChange("kemungkinan", gambarMatriks);
onChange("dampak", gambarMatriks);
gambarMatriks();
initTabs("tab-peran");

onClick("mulai-presentasi", mulaiPresentasi);
onClick("slide-sebelum", () => tampilkan(posisi - 1));
onClick("slide-berikut", () => tampilkan(posisi + 1));
onClick("slide-selesai", selesaiPresentasi);
document.addEventListener("keydown", event => {
    if (!document.body.classList.contains("presentasi")) return;
    if (event.key === "Escape") selesaiPresentasi();
    // Panah tetap milik <select> dan tab ketika fokus ada di sana.
    if (event.target.closest("select, [role='tab']")) return;
    if (["ArrowRight", "PageDown"].includes(event.key)) tampilkan(posisi + 1);
    if (["ArrowLeft", "PageUp"].includes(event.key)) tampilkan(posisi - 1);
});
