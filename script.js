const WHATSAPP_NUMBER = "919351320497";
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

const quoteForm = document.getElementById("quoteForm");
if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const vehicle = document.getElementById("vehicleType").value.trim();
    const service = document.getElementById("serviceNeeded").value.trim();
    const tyreSize = document.getElementById("tyreSize").value.trim();
    const customerName = document.getElementById("customerName").value.trim();

    // Log lead into Shree Jagdamba Tyres CRM (non-blocking)
    fetch(CRM_LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        customer_name: customerName || "Website Visitor",
        vehicle_model: tyreSize ? `${vehicle} (${tyreSize})` : vehicle,
        service_type: service,
        slot_time: "Website Quote",
      }),
    }).catch(() => {});

    const lines = [
      "Namaste Shree Jagdamba Tyres & Repairs,",
      customerName ? `Name: ${customerName}` : null,
      `Vehicle: ${vehicle}`,
      `Requirement: ${service}`,
      tyreSize ? `Tyre Size / Model: ${tyreSize}` : null,
      "Please share availability & best price."
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
