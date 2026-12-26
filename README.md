# n0z0.github.io

Situs n0z0, produk audit privasi dan keamanan. Tayang di https://n0z0.if.co.id/

Halaman statis dengan [CrootJS](https://croot.js.org) 0.0.43 dari jsDelivr, tanpa proses build.

Saat menaikkan versi CrootJS atau mengubah daftar modul di `integrity.js`, perbarui bersamaan:

- hash SRI di `integrity.js`, `<link>`, dan `modulepreload`;
- hash `sha256` di Content-Security-Policy setiap halaman (isi import map, dan gaya yang disisipkan `table.js` di `regulasi.html`).
