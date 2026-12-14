
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  menuToggle.textContent = navMenu.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a navigation link
document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// IMPORTANT: Replace this with Lakshmi Transport's WhatsApp number.
// Use country code + number, without + or spaces. Example: 919876543210
const whatsappNumber = "919677782977";

// Floating WhatsApp button
const whatsappLink = document.getElementById("whatsappLink");
whatsappLink.href = `https://wa.me/${whatsappNumber}`;

// Contact form: open WhatsApp with enquiry details
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const material = document.getElementById("material").value;
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("formStatus");

  if (!name || !phone || !material) {
    status.textContent = "Please fill in all required fields.";
    return;
  }

  if (whatsappNumber.includes("X")) {
    status.textContent = "Please add your business WhatsApp number in script.js first.";
    return;
  }

  const enquiry =
    `Hello Lakshmi Transport,\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Requirement: ${material}\n` +
    `Message: ${message || "No additional message"}\n\n` +
    `I would like to enquire about your service.`;

  const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiry)}`;

  window.open(whatsappURL, "_blank");
  status.textContent = "Your WhatsApp enquiry is ready to send.";
});
