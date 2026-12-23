document.querySelectorAll("[data-portal]").forEach(a => {
  if (STUDIO.portale) { a.href = STUDIO.portale; a.target = "_blank"; a.rel = "noopener"; }
  else a.textContent = "Portale EUMED";
});
document.querySelectorAll("[data-address]").forEach(e => e.textContent = STUDIO.indirizzo || "[indirizzo da inserire]");
document.querySelectorAll(`[data-day="${new Date().getDay()}"]`).forEach(li => li.classList.add("today"));
