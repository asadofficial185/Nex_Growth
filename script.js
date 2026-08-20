
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".menu");
  const links = document.querySelector(".nav-links");
  if(menu) menu.addEventListener("click", () => links.classList.toggle("open"));

  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if(href === page || (page === "" && href === "index.html")) a.classList.add("active");
    a.addEventListener("click", () => links?.classList.remove("open"));
  });

  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add("show"); observer.unobserve(entry.target); }});
  }, {threshold:.12});
  items.forEach(item => observer.observe(item));

  const form = document.querySelector("#leadForm");
  if(form) form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const service = document.querySelector("#service").value;
    const message = document.querySelector("#message").value.trim();
    const text = `Hello NexGrowth!%0A%0AName: ${encodeURIComponent(name)}%0AService: ${encodeURIComponent(service)}%0AMessage: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/923245085185?text=${text}`, "_blank");
  });
});


/* Subtle desktop pointer glow */
if (window.matchMedia("(pointer:fine)").matches) {
  const glow = document.createElement("div");
  glow.className = "pointer-glow";
  document.body.appendChild(glow);
  document.addEventListener("pointermove", e => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}
