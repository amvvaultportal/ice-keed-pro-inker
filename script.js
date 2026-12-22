// Ice Keed Pro Inker — booking form and mobile navigation
const WHATSAPP_NUMBER = "27765323062";
const STUDIO_NAME = "Ice Keed Rsa";

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const message =
`Hello ${STUDIO_NAME}, I'd like to book a tattoo session.
Name: ${data.get("name")}
Email: ${data.get("email")}
Tattoo style: ${data.get("style")}
Body placement: ${data.get("placement") || "Not specified"}

Tattoo idea:
${data.get("idea")}

Sent from the Ice Keed Pro Inker website.`;

  document.getElementById("formStatus").textContent = "Opening WhatsApp to Ice Keed Rsa…";
  window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
});
