const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle?.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
};

document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.querySelector("img")?.alt || "Imagem da Master Truck Transportes";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

document.getElementById("year").textContent = new Date().getFullYear();


// Formulário: transforma os dados em uma mensagem pronta no WhatsApp.
document.getElementById("quoteForm")?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("qName").value.trim();
  const type = document.getElementById("qType").value;
  const origin = document.getElementById("qOrigin").value.trim();
  const destination = document.getElementById("qDestination").value.trim();
  const message = document.getElementById("qMessage").value.trim();

  const text = [
    "Olá, Master Truck Transportes! Vim pelo site e gostaria de solicitar um orçamento.",
    "",
    `Nome: ${name}`,
    `Tipo de transporte: ${type}`,
    `Origem: ${origin}`,
    `Destino: ${destination}`,
    message ? `Observações: ${message}` : ""
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/5527992894291?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
