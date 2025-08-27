// Tombol scroll ke form laporan
document.getElementById("reportBtn").addEventListener("click", () => {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

// Validasi form & alert
document.getElementById("report-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Terima kasih! Laporan Anda sudah terkirim.");
  document.getElementById("reportForm").reset();
});
