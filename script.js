const inputUser = document.querySelector('#input-teks');
const tombolAksi = document.querySelector('#btn-klik');
const displayPesan = document.querySelector('#pesan-utama');
const logTombol = document.querySelector('#info-keyboard');
const boxHover = document.querySelector('#box-interaktif');

tombolAksi.addEventListener('click', () => {
    displayPesan.innerText = "Sistem Aktif: Halo Lisbet!";
    displayPesan.style.color = "#4f46e5";
});

inputUser.addEventListener('input', (e) => {
    if(e.target.value.length > 0) {
        displayPesan.innerText = `Mengetik: ${e.target.value}`;
    } else {
        displayPesan.innerText = "Menunggu input...";
    }
});

boxHover.addEventListener('mouseenter', () => {
    boxHover.style.backgroundColor = "white";
    boxHover.style.borderColor = "#6366f1";
    boxHover.style.color = "#6366f1";
    boxHover.innerText = "Mouse Terdeteksi!";
});

boxHover.addEventListener('mouseleave', () => {
    boxHover.style.backgroundColor = "transparent";
    boxHover.style.borderColor = "#cbd5e1";
    boxHover.style.color = "#64748b";
    boxHover.innerText = "Arahkan Mouse ke Sini";
});

document.addEventListener('keydown', (e) => {
    logTombol.innerHTML = `Key Terakhir: <span style="color: #f43f5e; font-weight: bold;">${e.key}</span>`;
});