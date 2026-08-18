// GANTI URL DI BAWAH DENGAN URL WEB APP GOOGLE APPS SCRIPT ANDA.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxSYFZK9-ZaGFwYhgP5V_jniznevhdKAk-5Yy2aAueqCWdRJyQPp3tWd7Q_CQdZ_uAylQ/exec";

const form = document.getElementById("guestForm");
const button = document.getElementById("submitBtn");
const statusBox = document.getElementById("status");
const timestamp = document.getElementById("timestamp");

function setTimestamp() {
  const now = new Date();
  timestamp.value = now.toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}
setTimestamp();

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (GOOGLE_SCRIPT_URL === "https://script.google.com/macros/s/AKfycbxSYFZK9-ZaGFwYhgP5V_jniznevhdKAk-5Yy2aAueqCWdRJyQPp3tWd7Q_CQdZ_uAylQ/exec") {
    statusBox.textContent = "URL Google Apps Script belum dipasang.";
    statusBox.className = "status error";
    return;
  }

  setTimestamp();
  button.disabled = true;
  button.textContent = "MENGIRIM...";
  statusBox.textContent = "";

  const data = Object.fromEntries(new FormData(form).entries());

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"},
      body: new URLSearchParams(data).toString()
    });

    statusBox.textContent = "Terima kasih. Data buku tamu berhasil dikirim.";
    statusBox.className = "status success";
    form.reset();
    setTimestamp();
  } catch (error) {
    console.error(error);
    statusBox.textContent = "Data gagal dikirim. Silakan coba lagi.";
    statusBox.className = "status error";
  } finally {
    button.disabled = false;
    button.textContent = "KIRIM BUKU TAMU";
  }
});
