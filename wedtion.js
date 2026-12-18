function myFunction() {
            const el = document.getElementById("Berhasil");
            const modal = bootstrap.Modal.getOrCreateInstance(el);

            el.addEventListener("hidden.bs.modal", function () {
                document.getElementById("formMyContact").reset();
                window.location.href = "#kontak";
            }, { once: true });

            modal.hide();
        }

const tanggal = new Date("2027-02-26T08:00:00").getTime();

const hari = document.getElementById("days");
const jam = document.getElementById("hours");
const menit = document.getElementById("minutes");
const detik = document.getElementById("seconds");

function updateCountdown() {
  if (!hari || !jam || !menit || !detik) return;

  const now = new Date().getTime();
  const distance = tanggal - now;

  if (distance <= 0) {
    hari.textContent = "00";
    jam.textContent = "00";
    menit.textContent = "00";
    detik.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  hari.textContent = String(days).padStart(2, "0");
  jam.textContent = String(hours).padStart(2, "0");
  menit.textContent = String(minutes).padStart(2, "0");
  detik.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

