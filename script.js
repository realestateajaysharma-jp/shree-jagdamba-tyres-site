const WHATSAPP_NUMBER = "919649475537";
const CRM_LEAD_ENDPOINT = "https://shree-jagdamba-tyres-crm.onrender.com/api/public/lead";

const menuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function sendLeadToCrm(payload) {
  fetch(CRM_LEAD_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    body: JSON.stringify(payload),
  }).catch(() => {});
}

const quoteForm = document.getElementById("quoteForm");
if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const vehicle = document.getElementById("vehicleType").value.trim();
    const service = document.getElementById("serviceNeeded").value.trim();
    const tyreSize = document.getElementById("tyreSize").value.trim();
    const customerName = document.getElementById("customerName").value.trim();

    sendLeadToCrm({
      customer_name: customerName || "Website Visitor",
      vehicle_model: tyreSize ? `${vehicle} (${tyreSize})` : vehicle,
      service_type: service,
      slot_time: "Website Quote",
    });

    const lines = [
      "Namaste Shree Jagdamba Tyres & Repairs,",
      customerName ? `Name: ${customerName}` : null,
      `Vehicle: ${vehicle}`,
      `Requirement: ${service}`,
      tyreSize ? `Tyre Size / Model: ${tyreSize}` : null,
      "Please share availability & details."
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

const gpsPunctureBtn = document.getElementById("gpsPunctureBtn");
const gpsStatus = document.getElementById("gpsStatus");

if (gpsPunctureBtn) {
  gpsPunctureBtn.addEventListener("click", () => {
    const vehicleEl = document.getElementById("punctureVehicle");
    const vehicle = vehicleEl ? vehicleEl.value : "Car / Bike";

    const openWhatsAppWithLocation = (mapsUrl) => {
      sendLeadToCrm({
        customer_name: "Home/Roadside Puncture Request",
        vehicle_model: vehicle,
        service_type: "Home / Roadside Puncture Help",
        slot_time: "Urgent Puncture",
        gps_link: mapsUrl || "",
      });

      const lines = [
        "Namaste Shree Jagdamba Tyres & Repairs,",
        `Need *Home / Roadside Puncture Help* for: ${vehicle}`,
        mapsUrl ? `My Google Location: ${mapsUrl}` : "I will share my live location in the next message.",
      ];
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener,noreferrer");
    };

    if (!navigator.geolocation) {
      if (gpsStatus) gpsStatus.textContent = "Opening WhatsApp — please tap Attach → Location in WhatsApp.";
      openWhatsAppWithLocation("");
      return;
    }

    if (gpsStatus) gpsStatus.textContent = "Detecting your Google Maps location...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
        if (gpsStatus) gpsStatus.textContent = "Location captured! Opening WhatsApp...";
        openWhatsAppWithLocation(mapsUrl);
      },
      () => {
        if (gpsStatus) gpsStatus.textContent = "Could not auto-detect GPS — opening WhatsApp so you can share your Live Location.";
        openWhatsAppWithLocation("");
      },
      { enableHighAccuracy: true, timeout: 7000 }
    );
  });
}
