/* ============================================================
   booking.js — kalkulator paket & pemesanan via WhatsApp
   Konfigurasi per halaman ada di data attribute form
   [data-booking-form]: harga per orang, minimum pax,
   lead days, nomor WA, dan label pesan. Total = harga x pax.
   ============================================================ */
(function () {
  "use strict";

  var form = document.querySelector("[data-booking-form]");
  if (!form) return;

  var pricePerPax = parseInt(form.dataset.pricePerPax, 10) || 0;
  var minPax = parseInt(form.dataset.minPax, 10) || 1;
  var leadDays = parseInt(form.dataset.leadDays, 10) || 1;

  var paxInput = document.getElementById("paxInput");
  var transportSelect = document.getElementById("transportSelect");
  var locationSelect = document.getElementById("locationSelect");

  function rupiah(value) {
    return "Rp " + value.toLocaleString("id-ID");
  }

  function calculateTotal() {
    var pax = parseInt(paxInput.value, 10) || minPax;
    var transportCost = parseInt(transportSelect.value, 10) || 0;
    var subtotal = pax * pricePerPax;
    var discountAlert = document.getElementById("discountAlert");
    var discountRow = document.getElementById("discountRow");
    if (discountAlert) discountAlert.classList.add("d-none");
    if (discountRow) discountRow.style.display = "none";

    document.getElementById("summaryPax").textContent = pax;
    if (pricePerPax > 0) {
      document.getElementById("summarySubtotal").textContent = rupiah(subtotal);
      document.getElementById("summaryTransport").textContent = rupiah(transportCost);
      document.getElementById("totalDisplay").textContent = rupiah(subtotal + transportCost);
    } else {
      /* Mode cek harga: penawaran paket dikonfirmasi tim reservasi */
      document.getElementById("summarySubtotal").textContent = "Dikonfirmasi tim reservasi";
      document.getElementById("summaryTransport").textContent = "Dikonfirmasi tim reservasi";
      document.getElementById("totalDisplay").textContent = "Dikonfirmasi tim reservasi";
    }
    return { pax: pax };
  }

  function adjustPax(delta) {
    var value = (parseInt(paxInput.value, 10) || minPax) + delta;
    paxInput.value = Math.max(value, minPax);
    calculateTotal();
  }

  function sendBookingWA() {
    var result = calculateTotal();
    var transportName =
      transportSelect.options[transportSelect.selectedIndex].getAttribute("data-name");
    var totalDisplay = document.getElementById("totalDisplay").textContent;

    var locationName = locationSelect
      ? locationSelect.options[locationSelect.selectedIndex].getAttribute("data-name") ||
        locationSelect.value
      : "";

    var message =
      form.dataset.messageIntro +
      form.dataset.nameLabel +
      encodeURIComponent(document.getElementById("custName").value) +
      "%0A" +
      form.dataset.dateLabel +
      encodeURIComponent(document.getElementById("tripDate").value) +
      "%0A" +
      "👥 *Jumlah Peserta*: " +
      result.pax +
      " Orang%0A" +
      (locationName ? "📍 *Pilihan Lokasi/Rute*: " + encodeURIComponent(locationName) + "%0A" : "") +
      form.dataset.transportLabel +
      encodeURIComponent(transportName) +
      "%0A";

    message +=
      (pricePerPax > 0
        ? "💰 *Total Estimasi*: " + encodeURIComponent(totalDisplay)
        : "💰 *Harga*: mohon konfirmasi penawaran finalnya") +
      "%0A%0A" +
      form.dataset.messageClosing;

    window.open("https://wa.me/" + form.dataset.waNumber + "?text=" + message, "_blank");
  }

  form.querySelectorAll("[data-adjust-pax]").forEach(function (button) {
    button.addEventListener("click", function () {
      adjustPax(parseInt(button.dataset.adjustPax, 10) || 0);
    });
  });
  form.querySelectorAll("[data-booking-input]").forEach(function (input) {
    input.addEventListener("input", calculateTotal);
    input.addEventListener("change", calculateTotal);
  });
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    sendBookingWA();
  });

  document.addEventListener("DOMContentLoaded", function () {
    var date = new Date();
    date.setDate(date.getDate() + leadDays);
    var minDate = date.toISOString().split("T")[0];
    var tripDateInput = document.getElementById("tripDate");
    if (tripDateInput) {
      tripDateInput.min = minDate;
      tripDateInput.value = minDate;
    }
    calculateTotal();
  });
})();
