(() => {
  const header = document.querySelector("[data-header]");
  const nav = document.querySelector("[data-nav]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const dropdown = document.querySelector("[data-dropdown]");
  const form = document.querySelector("[data-contact-form]");

  const overlay = document.createElement("div");
  overlay.className = "nav-overlay";
  document.body.appendChild(overlay);

  nav?.querySelectorAll("[data-nav-cta]").forEach((el) => el.remove());

  const setScrolled = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  setScrolled();
  window.addEventListener("scroll", setScrolled, { passive: true });

  const dropdownTrigger = dropdown?.querySelector("[data-dropdown-trigger]");
  dropdownTrigger?.setAttribute("aria-haspopup", "true");
  dropdownTrigger?.setAttribute("aria-expanded", "false");

  const closeNav = () => {
    nav?.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    document.body.classList.remove("is-locked");
    toggle?.setAttribute("aria-expanded", "false");
  };

  const setDropdown = (open) => {
    dropdown?.classList.toggle("is-open", open);
    dropdownTrigger?.setAttribute("aria-expanded", String(open));
  };

  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    overlay.classList.toggle("is-visible", open);
    document.body.classList.toggle("is-locked", open);
    if (!open) setDropdown(false);
  });

  overlay.addEventListener("click", closeNav);

  dropdownTrigger?.addEventListener("click", (event) => {
    event.stopPropagation();
    setDropdown(!dropdown.classList.contains("is-open"));
  });

  document.addEventListener("click", (event) => {
    if (dropdown && !dropdown.contains(event.target)) {
      setDropdown(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeNav();
    setDropdown(false);
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) closeNav();
  });

  const page = document.body.dataset.page;
  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    if (link.dataset.navLink === page) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  if (page === "servicios") {
    dropdownTrigger?.classList.add("is-active");
  }

  document.querySelectorAll(".process-list li").forEach((item) => {
    item.addEventListener("click", () => {
      item.parentElement.querySelectorAll("li").forEach((el) => el.classList.remove("is-active"));
      item.classList.add("is-active");
    });
  });

  const revealItems = document.querySelectorAll(
    ".card, .steps article, .cta-banner, .trust__item, .faq details, .video-card, .contact-card, .value-card, .quote, .media-frame, .team-card, .news-card"
  );
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((item, index) => {
      item.classList.add("reveal");
      item.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
      observer.observe(item);
    });
  }

  const phone = "573134257744";

  const buildWhatsAppUrl = (payload) => {
    const lines = [
      "Hola, deseo iniciar una consulta con TAX & LAW Consulting.",
      payload.nombre ? `Nombre: ${payload.nombre}` : "",
      payload.correo ? `Correo: ${payload.correo}` : "",
      payload.telefono ? `Teléfono: ${payload.telefono}` : "",
      payload.servicio ? `Servicio: ${payload.servicio}` : "",
      payload.mensaje ? `Mensaje: ${payload.mensaje}` : "",
    ].filter(Boolean);

    return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = form.querySelector("[data-form-error]");
    const success = form.querySelector("[data-form-success]");
    error.classList.remove("is-visible");
    success.classList.remove("is-visible");

    const data = Object.fromEntries(new FormData(form).entries());
    const required = ["nombre", "correo", "telefono", "servicio", "mensaje"];
    const missing = required.some((key) => !String(data[key] || "").trim());
    const invalidEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo || "");

    if (missing || invalidEmail) {
      error.textContent = missing
        ? "Complete todos los campos para continuar."
        : "Ingrese un correo electrónico válido.";
      error.classList.add("is-visible");
      return;
    }

    success.classList.add("is-visible");
    window.open(buildWhatsAppUrl(data), "_blank", "noopener");
    form.reset();
  });
})();
