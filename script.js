/* =========================================================
   PENGATURAN BISNIS — edit bagian ini sesuai data resmi.
   Nomor WhatsApp gunakan format internasional tanpa +, spasi,
   atau tanda hubung. Contoh: 6281234567890
   ========================================================= */
const BUSINESS = {
  whatsapp: "6281234567890", // GANTI dengan nomor WhatsApp resmi
  address: "Galaxy, Bekasi, Jawa Barat", // GANTI dengan alamat lengkap
  instagram: "https://www.instagram.com/nominomi_delight/",
  // Jam contoh: Minggu-Sabtu pukul 10.00 sampai 22.00 WIB.
  // Format jam 24 jam. Untuk hari libur, isi null pada hari tersebut.
  hours: {
    0: ["10:00", "22:00"], // Minggu
    1: ["10:00", "22:00"], // Senin
    2: ["10:00", "22:00"], // Selasa
    3: ["10:00", "22:00"], // Rabu
    4: ["10:00", "22:00"], // Kamis
    5: ["10:00", "22:00"], // Jumat
    6: ["10:00", "22:00"]  // Sabtu
  }
};

/* MENU CONTOH — ganti nama, deskripsi, harga, dan warna sesuai menu resmi. */
const MENU = [
  { name: "Nomi Ramen", desc: "Kuah hangat dengan topping pilihan.", price: "Rp28.000", tag: "Favorit", type: "ramen", color: "#FFF9E9" },
  { name: "Udon Delight", desc: "Udon kenyal dengan rasa gurih.", price: "Rp25.000", tag: "Hangat", type: "udon", color: "#F1D7E9" },
  { name: "Rice Bowl", desc: "Nasi hangat dengan lauk pilihan.", price: "Rp27.000", tag: "Mengenyangkan", type: "rice", color: "#E7EBCB" },
  { name: "Sushi Roll", desc: "Gulungan sushi untuk teman santai.", price: "Rp30.000", tag: "Pilihan", type: "sushi", color: "#E7B5A8" },
  { name: "Sweet Dessert", desc: "Penutup manis untuk harimu.", price: "Rp18.000", tag: "Manis", type: "dessert", color: "#FFF9E9" }
];

const menuGrid = document.querySelector("#menuGrid");

/* Foto asli dari Unsplash (lisensi bebas pakai). Ganti src dengan foto menu resmi bila sudah ada. */
const FOOD_PHOTOS = {
  ramen: "https://images.unsplash.com/photo-1709201759685-459d11d53d93?q=80&w=700&auto=format&fit=crop",
  udon: "https://images.unsplash.com/photo-1653697469316-955d5ebe5994?q=80&w=700&auto=format&fit=crop",
  rice: "https://images.unsplash.com/photo-1562158074-d16650a22f83?q=80&w=700&auto=format&fit=crop",
  sushi: "https://images.unsplash.com/photo-1712725214706-e564b8dd1bbe?q=80&w=700&auto=format&fit=crop",
  dessert: "https://images.unsplash.com/photo-1658607644854-ae66902a70b9?q=80&w=700&auto=format&fit=crop"
};

function foodPhoto(type, name) {
  const src = FOOD_PHOTOS[type] || FOOD_PHOTOS.ramen;
  return `<img class="menu-illustration" src="${src}" alt="${name}" loading="lazy">`;
}

MENU.forEach((item, index) => {
  const card = document.createElement("article");
  card.className = "menu-item";
  card.innerHTML = `
    <div class="menu-item-top"><span class="menu-number">0${index + 1} / MENU</span><span class="menu-tag">${item.tag}</span></div>
    ${foodPhoto(item.type, item.name)}
    <div class="menu-item-bottom"><div><h3>${item.name}</h3><p>${item.desc}</p></div><strong class="menu-price">${item.price}</strong></div>`;
  menuGrid.appendChild(card);
});

/* Status buka/tutup otomatis mengikuti waktu WIB perangkat. */
const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}
function updateOpenStatus() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(now);
  const part = Object.fromEntries(parts.map(p => [p.type, p.value]));
  const dayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(part.weekday);
  const current = Number(part.hour) * 60 + Number(part.minute);
  const todayHours = BUSINESS.hours[dayIndex];
  const status = document.querySelector("#openStatus");
  const detail = document.querySelector("#openDetail");
  const dot = document.querySelector(".status-dot");

  if (!todayHours) {
    status.textContent = "Tutup hari ini";
    detail.textContent = `${dayNames[dayIndex]} · Silakan kembali di hari lain`;
    dot.classList.add("closed");
    return;
  }
  const [open, close] = todayHours;
  const isOpen = current >= toMinutes(open) && current < toMinutes(close);
  status.textContent = isOpen ? "Sedang Buka" : "Sedang Tutup";
  detail.textContent = `${dayNames[dayIndex]} · ${open}–${close} WIB`;
  dot.classList.toggle("closed", !isOpen);
}
updateOpenStatus();
setInterval(updateOpenStatus, 60000);

document.querySelector("#addressText").textContent = BUSINESS.address;
document.querySelector("#hoursText").textContent = "Jam operasional mengikuti jadwal harian di atas";
document.querySelector("#mapLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("NoMiNoMi Delight " + BUSINESS.address)}`;
document.querySelector("#mapFrame").src = `https://www.google.com/maps?q=${encodeURIComponent("NoMiNoMi Delight " + BUSINESS.address)}&output=embed`;
document.querySelector("#footerAddress").textContent = BUSINESS.address;
const waMessage = encodeURIComponent("Halo NoMiNoMi Delight! Saya ingin bertanya tentang menu dan melakukan pemesanan.");
const waUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${waMessage}`;
document.querySelector("#whatsappLink").href = waUrl;
document.querySelector("#footerWhatsapp").href = waUrl;
document.querySelector("#instagramLink").href = BUSINESS.instagram;
document.querySelector("#year").textContent = new Date().getFullYear();

/* Navigasi seluler dengan dukungan keyboard. */
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");
  });
});