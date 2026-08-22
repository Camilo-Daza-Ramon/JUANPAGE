(() => {
  const NEWS = [
    {
      id: "c079-2026",
      categoria: "Tributario",
      fecha: "2026-04-10",
      titulo: "La Corte declaró inexequible el Decreto 1474 de 2025",
      resumen: "El alto tribunal tumbó las medidas tributarias de emergencia sobre juegos de azar y licores. Ordenó no declarar ni cobrar esos impuestos y devolver lo pagado anticipadamente, según los términos de la sentencia.",
      fuente: "Corte Constitucional / DIAN",
      url: "https://www.pulzo.com/economia/dian-analiza-impacto-de-la-sentencia-c-079-de-2026-de-la-corte-constitucional-sobre-administracion-tributaria-en-colombia-PP5141724A",
    },
    {
      id: "c020-2026",
      categoria: "Tributario",
      fecha: "2026-02-05",
      titulo: "Exequible la base gravable del impuesto a ultraprocesados",
      resumen: "Con la Sentencia C-020 de 2026, la Corte Constitucional declaró exequibles las reglas de base gravable del impuesto a comestibles ultraprocesados en importaciones y zona franca, previstas en el Estatuto Tributario.",
      fuente: "Corte Constitucional",
      url: "https://www.corteconstitucional.gov.co/",
    },
    {
      id: "reforma-laboral-2466",
      categoria: "Laboral",
      fecha: "2026-05-09",
      titulo: "UGPP avanza en la reglamentación de la Reforma Laboral",
      resumen: "La Ley 2466 de 2025 sigue en reglamentación. La UGPP participa en las mesas sobre contratación, cotización al Sistema de Protección Social y tipos de cotizante. Empleadores deben revisar contratos y aportes.",
      fuente: "UGPP",
      url: "https://www.ugpp.gov.co/enterate-con-la-ugpp/",
    },
    {
      id: "decreto-0379-2026",
      categoria: "Laboral",
      fecha: "2026-04-07",
      titulo: "Decreto 0379 de 2026: soportes de costos ante la UGPP",
      resumen: "La norma modifica reglas del sector salud y protección social. La UGPP podrá exigir soportes de costos de la actividad económica; si no existen, aplicará el coeficiente de la resolución vigente según la actividad en renta.",
      fuente: "UGPP",
      url: "https://www.ugpp.gov.co/enterate-con-la-ugpp/",
    },
    {
      id: "sociedades-2026",
      categoria: "Comercial",
      fecha: "2026-03-31",
      titulo: "Obligaciones societarias: asamblea y matrícula mercantil",
      resumen: "Las sociedades debían celebrar asamblea ordinaria y renovar la matrícula mercantil a más tardar el 31 de marzo de 2026. Quienes estén en mora aún pueden regularizar ante Cámara de Comercio y Superintendencia de Sociedades.",
      fuente: "Superintendencia de Sociedades",
      url: "https://www.supersociedades.gov.co/",
    },
    {
      id: "sagrilaft-2026",
      categoria: "Comercial",
      fecha: "2026-07-15",
      titulo: "Informes SAGRILAFT y PTEE: ventana de julio",
      resumen: "Las sociedades vigiladas deben presentar los informes de prevención de lavado de activos y de transparencia empresarial en las fechas fijadas por la Superintendencia. El incumplimiento genera sanciones de alto valor.",
      fuente: "Superintendencia de Sociedades",
      url: "https://www.supersociedades.gov.co/",
    },
    {
      id: "dian-devoluciones",
      categoria: "Tributario",
      fecha: "2026-04-15",
      titulo: "DIAN debe aplicar devoluciones por el decreto de emergencia",
      resumen: "Tras el fallo de inexequibilidad, la DIAN debe usar los mecanismos legales de devolución de impuestos indirectos pagados mientras el Decreto 1474 produjo efectos, y no liquidar los impuestos directos modificados por esa norma.",
      fuente: "DIAN",
      url: "https://www.dian.gov.co/",
    },
    {
      id: "recargos-dominicales",
      categoria: "Laboral",
      fecha: "2026-07-01",
      titulo: "Recargos dominicales y festivos: aplicación gradual",
      resumen: "La Reforma Laboral contempla un incremento gradual del recargo por trabajo en dominicales y festivos. Empresas deben ajustar nómina, turnos y presupuestos para no generar contingencias ante el Ministerio del Trabajo.",
      fuente: "Ministerio del Trabajo",
      url: "https://www.mintrabajo.gov.co/",
    },
  ];

  const formatDate = (value) => {
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat("es-CO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  };

  const card = (item) => `
    <article class="news-card">
      <div class="news-card__top">
        <span class="news-card__tag">${item.categoria}</span>
        <time datetime="${item.fecha}">${formatDate(item.fecha)}</time>
      </div>
      <h3>${item.titulo}</h3>
      <p>${item.resumen}</p>
      <div class="news-card__foot">
        <span>${item.fuente}</span>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer">Leer fuente</a>
      </div>
    </article>
  `;

  const mount = (root, items) => {
    if (!root) return;
    root.innerHTML = items.map(card).join("");
  };

  const home = document.querySelector("[data-news-home]");
  const list = document.querySelector("[data-news-list]");
  const filters = document.querySelector("[data-news-filters]");
  const stamp = document.querySelector("[data-news-today]");

  if (stamp) {
    stamp.textContent = new Intl.DateTimeFormat("es-CO", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());
  }

  const sorted = [...NEWS].sort((a, b) => b.fecha.localeCompare(a.fecha));
  mount(home, sorted.slice(0, 3));
  mount(list, sorted);

  filters?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    filters.querySelectorAll("[data-filter]").forEach((el) => el.classList.remove("is-active"));
    button.classList.add("is-active");
    const value = button.dataset.filter;
    const items = value === "todas" ? sorted : sorted.filter((item) => item.categoria === value);
    mount(list, items);
  });
})();
