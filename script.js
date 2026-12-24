// IMPORTANT: Replace this with your WhatsApp number in international format.
 // Kenya example: 2547XXXXXXXX (do not include +, spaces or dashes).
const WHATSAPP_NUMBER = "254799255112";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

function whatsappReady() {
  return /^\d{10,15}$/.test(WHATSAPP_NUMBER) && !WHATSAPP_NUMBER.includes("X");
}

function openWhatsApp(message) {
  if (!whatsappReady()) {
    alert("Add your WhatsApp number in script.js first. Use country code format, e.g. 2547XXXXXXXX.");
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const service = link.dataset.service;
    const select = document.getElementById("service");
    const matching = [...select.options].find(option => option.text.toLowerCase() === service.toLowerCase());
    if (matching) select.value = matching.value;
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name") || "").trim();
  const business = String(form.get("business") || "").trim();
  const service = String(form.get("service") || "").trim();
  const message = String(form.get("message") || "").trim();

  const enquiry = [
    "Hello Dolla Digital Studio! I'd like to make an enquiry.",
    `Name: ${name}`,
    business ? `Business: ${business}` : "",
    `Service: ${service}`,
    message ? `Details: ${message}` : ""
  ].filter(Boolean).join("\n");

  openWhatsApp(enquiry);
});

document.getElementById("floatingWhatsApp").addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp("Hello Dolla Digital Studio! I'd like to ask about your services.");
});