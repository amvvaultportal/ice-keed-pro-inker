// Ice Keed Pro Inker — booking form and mobile navigation
// Replace this address with the studio's real booking email before publishing.
const BOOKING_EMAIL = "your-studio-email@example.com";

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
  const subject = encodeURIComponent("Tattoo booking enquiry — " + data.get("name"));
  const body = encodeURIComponent(
`Name: ${data.get("name")}
Email: ${data.get("email")}
Tattoo style: ${data.get("style")}
Body placement: ${data.get("placement") || "Not specified"}

Tattoo idea:
${data.get("idea")}

Sent from the Ice Keed Pro Inker website.`
  );

  if (BOOKING_EMAIL === "your-studio-email@example.com") {
    document.getElementById("formStatus").textContent =
      "Demo mode: update BOOKING_EMAIL in script.js with your real studio email to receive enquiries.";
    return;
  }

  document.getElementById("formStatus").textContent = "Opening your email app…";
  window.location.href = `mailto:${BOOKING_EMAIL}?subject=${subject}&body=${body}`;
});
