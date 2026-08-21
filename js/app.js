const initiatives = [
  {
    name: "West-Eastern Divan Orchestra",
    discipline: "Musica",
    scope: "Internacional",
    initials: "WD",
    color: "#008f8c",
    mission: "Reunir jovenes musicos de comunidades en conflicto para ensayar, dialogar y tocar juntos.",
    founders: "Daniel Barenboim y Edward Said",
    impact: "Promueve escucha, cooperacion y educacion musical como herramientas de convivencia.",
    countries: 12,
    editions: 25,
    beneficiaries: 1200
  },
  {
    name: "Tregua Olimpica",
    discipline: "Deporte",
    scope: "Global",
    initials: "TO",
    color: "#3b6fd8",
    mission: "Usar el deporte olimpico como simbolo de encuentro pacifico entre paises y culturas.",
    founders: "Comite Olimpico Internacional y Naciones Unidas",
    impact: "Instala el deporte como lenguaje comun y promueve cooperacion durante los Juegos.",
    countries: 206,
    editions: 32,
    beneficiaries: 500000
  },
  {
    name: "Peace on Earth Film Festival",
    discipline: "Cine",
    scope: "Local con alcance internacional",
    initials: "PF",
    color: "#e94f64",
    mission: "Difundir peliculas sobre no violencia, derechos humanos, justicia social y cuidado del ambiente.",
    founders: "Activistas culturales de Chicago",
    impact: "Abre conversaciones comunitarias a partir del lenguaje audiovisual.",
    countries: 18,
    editions: 16,
    beneficiaries: 45000
  },
  {
    name: "Conflict Kitchen",
    discipline: "Gastronomia",
    scope: "Comunitario",
    initials: "CK",
    color: "#f4b942",
    mission: "Presentar comidas de paises con conflictos para acercar historias, sabores y conversaciones.",
    founders: "Jon Rubin, Dawn Weleski y artistas colaboradores",
    impact: "Invita a conocer culturas desde una experiencia cotidiana y participativa.",
    countries: 7,
    editions: 10,
    beneficiaries: 90000
  },
  {
    name: "The Peace Studio",
    discipline: "Arte",
    scope: "Internacional",
    initials: "PS",
    color: "#4b9f5e",
    mission: "Acompanhar artistas y narradores que crean proyectos publicos de paz.",
    founders: "Maya Soetoro-Ng y colaboradores",
    impact: "Impulsa relatos creativos que ayudan a imaginar sociedades mas justas.",
    countries: 9,
    editions: 8,
    beneficiaries: 30000
  },
  {
    name: "Playing for Change",
    discipline: "Musica",
    scope: "Global",
    initials: "PC",
    color: "#7b61ff",
    mission: "Conectar musicos callejeros y comunidades del mundo a traves de canciones colaborativas.",
    founders: "Mark Johnson y Whitney Kroenke",
    impact: "Financia educacion musical y celebra la diversidad cultural como puente de paz.",
    countries: 50,
    editions: 20,
    beneficiaries: 40000
  }
];

const slides = [
  {
    title: "Musica como encuentro",
    text: "Una orquesta, una cancion o un ensayo compartido pueden convertir la diferencia en practica de escucha.",
    color: "#008f8c"
  },
  {
    title: "Deporte como tregua",
    text: "Las reglas comunes permiten competir sin dejar de reconocer al otro como parte necesaria del juego.",
    color: "#3b6fd8"
  },
  {
    title: "Cine y arte como memoria",
    text: "Las obras culturales hacen visibles historias que muchas veces no entran en los discursos oficiales.",
    color: "#e94f64"
  }
];

const cardsGrid = document.querySelector("#cardsGrid");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelector("#filterButtons");
const slideContent = document.querySelector("#slideContent");
const savedName = document.querySelector("#savedName");
const nameInput = document.querySelector("#nameInput");
const userDialog = document.querySelector("#userDialog");
const menuToggle = document.querySelector("#menuToggle");
const navMenu = document.querySelector("#navMenu");

let currentFilter = "Todas";
let currentSlide = 0;

function formatNumber(number) {
  return new Intl.NumberFormat("es-AR").format(number);
}

function renderCards() {
  const search = searchInput.value.toLowerCase().trim();
  const filtered = initiatives.filter((item) => {
    const matchesFilter = currentFilter === "Todas" || item.discipline === currentFilter;
    const searchableText = `${item.name} ${item.discipline} ${item.scope} ${item.mission}`.toLowerCase();
    return matchesFilter && searchableText.includes(search);
  });

  cardsGrid.innerHTML = filtered
    .map(
      (item) => `
        <article class="card">
          <div class="card-visual" style="background:${item.color}" aria-hidden="true">${item.initials}</div>
          <div class="card-body">
            <span class="tag">${item.discipline} - ${item.scope}</span>
            <h3>${item.name}</h3>
            <p><strong>Mision:</strong> ${item.mission}</p>
            <p><strong>Fundadores:</strong> ${item.founders}</p>
            <p><strong>Impacto:</strong> ${item.impact}</p>
            <div class="card-metrics" aria-label="Metricas de ${item.name}">
              <div><strong>${item.countries}</strong><span>paises</span></div>
              <div><strong>${item.editions}</strong><span>ediciones</span></div>
              <div><strong>${formatNumber(item.beneficiaries)}</strong><span>benef.</span></div>
            </div>
            <button class="button primary details-button" data-name="${item.name}">Ver destacado</button>
          </div>
        </article>
      `
    )
    .join("");

  emptyState.hidden = filtered.length > 0;
}

function renderSlide() {
  const slide = slides[currentSlide];
  slideContent.style.background = slide.color;
  slideContent.innerHTML = `
    <h3>${slide.title}</h3>
    <p>${slide.text}</p>
  `;
}

function updateGlobalMetrics() {
  const totals = initiatives.reduce(
    (acc, item) => {
      acc.countries += item.countries;
      acc.editions += item.editions;
      acc.beneficiaries += item.beneficiaries;
      return acc;
    },
    { countries: 0, editions: 0, beneficiaries: 0 }
  );

  document.querySelector("#countriesMetric").textContent = formatNumber(totals.countries);
  document.querySelector("#editionsMetric").textContent = formatNumber(totals.editions);
  document.querySelector("#beneficiariesMetric").textContent = formatNumber(totals.beneficiaries);
}

function updateFeatured(name) {
  const item = initiatives.find((initiative) => initiative.name === name);
  if (!item) return;

  document.querySelector("#featuredTitle").textContent = item.name;
  document.querySelector("#featuredText").textContent = `${item.discipline} - ${item.scope}. ${item.impact}`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openUserDialog() {
  const storedName = localStorage.getItem("visitorName") || "visitante";
  savedName.textContent = storedName;
  nameInput.value = storedName === "visitante" ? "" : storedName;
  userDialog.showModal();
}

filterButtons.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  currentFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach((filter) => filter.classList.remove("active"));
  button.classList.add("active");
  renderCards();
});

cardsGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-name]");
  if (button) updateFeatured(button.dataset.name);
});

searchInput.addEventListener("input", renderCards);

document.querySelector("#prevSlide").addEventListener("click", () => {
  currentSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
  renderSlide();
});

document.querySelector("#nextSlide").addEventListener("click", () => {
  currentSlide = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;
  renderSlide();
});

document.querySelector("#openDialog").addEventListener("click", openUserDialog);
document.querySelector("#openDialogBottom").addEventListener("click", openUserDialog);

document.querySelector("#saveName").addEventListener("click", () => {
  const cleanName = nameInput.value.trim();
  if (cleanName) {
    localStorage.setItem("visitorName", cleanName);
    savedName.textContent = cleanName;
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.addEventListener("click", () => {
  navMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
});

renderCards();
renderSlide();
updateGlobalMetrics();
