// Skrip klasik paling awal di <head>: Firefox mengabaikan import map yang dipasang setelah modul
// mulai diunduh. Isi map ini juga diizinkan lewat hash sha256 di Content-Security-Policy setiap
// halaman, jadi hash itu harus dihitung ulang kalau versi atau daftar modul di sini berubah.
const map = document.createElement("script");
map.type = "importmap";
map.textContent = JSON.stringify({
    integrity: {
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/element.js": "sha384-QdRmS3UfvrnbrG6wLhQKCnzAMhN21ncpN8yTzUVpCpsih5wS546q8mWXAbYINveq",
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/element.min.js": "sha384-6N+HI8HAMAoIP/QFZna5dQ5InvK/mipiijjWEWJIiJOX/simqIO4fLvZSQMbUp9f",
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/storage.js": "sha384-2tZVW6UGqWQn4mAT60sS+MuNDR4wue/Ko7snxYMvbG8npqGu4Nhyq8ayXLzgx3oS",
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/table.min.js": "sha384-mowZ1xCUz1APoH0PFcrp+PUtEl4rxwZIN039wAX1qCKf8qPBI5AgG3172bodWpf5",
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.43/tabs.min.js": "sha384-8UXYE1K35t5Wj7ryZj4bZUR0RF4NfZAe+PboEou44QDZcKSLLAtzvkbVnn1QR6bE"
    }
});
document.currentScript.after(map);
