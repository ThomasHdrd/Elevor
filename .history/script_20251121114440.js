 // Utilitaires DOM
    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

    // Année dynamique dans le footer
    $('#year').textContent = new Date().getFullYear();

    // Gestion des onglets (Par muscle / Par équipement)
    const tabs = $$('.tab');
    const views = $$('.view');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.dataset.target;

        tabs.forEach(t => t.classList.remove('tab--active'));
        tab.classList.add('tab--active');

        views.forEach(view => {
          const isTarget = view.id === targetId;
          view.hidden = !isTarget;
          view.classList.toggle('view--active', isTarget);
        });
      });
    });


// Recherche filtrante sur toutes les cartes visibles
const searchInput = $('#search-input');

if (searchInput) {
  const filterCards = () => {
    const query = searchInput.value.trim().toLowerCase();
    const activeView = $('.view--active') || $('#by-muscle');
    const cards = $$('.card', activeView);

    cards.forEach(card => {
      const tags = (card.dataset.tags || '').toLowerCase();
      const titleEl = $('.card-title', card);
      const title = titleEl ? titleEl.textContent.toLowerCase() : '';
      const match = !query || tags.includes(query) || title.includes(query);
      card.style.display = match ? '' : 'none';
    });
  };

  searchInput.addEventListener('input', filterCards);

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      setTimeout(filterCards, 0);
    });
  });
}




/* PAGE MUSCLES DETAILS JS - PEC + DOS */
// Année footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/**
 * Affiche une zone (pec OU dos selon la page)
 * zone = "haut", "milieu", "bas" (pec)
 *      = "trapeze", "grand-dorsal", "rond", "lombaire" (dos)
 */
function showZone(zone) {
  const imgPec = document.getElementById("img-pec");
  const imgDos = document.getElementById("img-dos");

  // Mise à jour de l’image PEC si on est sur la page pectoraux
  if (imgPec) {
    imgPec.src = `img/Muscle/Faisceau/pec/${zone}.png`;
  }

  // Mise à jour de l’image DOS si on est sur la page dos
  if (imgDos) {
    imgDos.src = `img/Muscle/Faisceau/dos/${zone}.png`;
  }

  // Légendes : on grise tout
  document.querySelectorAll(".zone-legend .legend-item").forEach(item => {
    item.classList.remove("active");
    item.style.opacity = "0.4";
  });

  // Légende active
  const activeLegend = document.querySelector(`.zone-legend .legend-item[data-zone="${zone}"]`);
  if (activeLegend) {
    activeLegend.classList.add("active");
    activeLegend.style.opacity = "1";
  }

  // Sections texte : on cache tout
  document.querySelectorAll(".zone-detail").forEach(sec => {
    sec.classList.remove("active");
  });

  // On affiche uniquement la zone cliquée
  const activeSection = document.getElementById(`zone-${zone}`);
  if (activeSection) {
    activeSection.classList.add("active");
  }
}

/**
 * Alias pour la page dos : les <area> appellent showZoneDos('trapeze', etc.)
 * -> on route tout vers showZone()
 */
function showZoneDos(zone) {
  showZone(zone);
}

// Rendre les légendes cliquables (pec ET dos)
document.querySelectorAll('.zone-legend .legend-item').forEach(item => {
  const zone = item.dataset.zone;
  if (!zone) return;
  item.addEventListener('click', () => showZone(zone));
});


 


(() => {
    const normalize = s =>
        (s || "")
            .toString()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

function applyFilter(zone) {
    const grid = document.querySelector(`.ex-grid[data-grid="${zone}"]`);
    if (!grid) return;

    const chips = document.querySelector(`.chips[data-zone="${zone}"]`);
    const activeDiff = chips?.querySelector("button.active")?.dataset.diff || "all";

    const qRaw = document.querySelector(`input[type="search"][data-search="${zone}"]`)?.value || "";
    const q = normalize(qRaw);

    let visibleCount = 0;

    grid.querySelectorAll(".card").forEach(card => {
        const diff = (card.dataset.diff || "").toLowerCase();
        const title = card.querySelector(".card-title-2")?.textContent || "";
        const tags = card.dataset.tags || "";
        const tokens = normalize(`${title} ${tags}`)
            .split(/[^a-z0-9]+/)
            .filter(Boolean);

        const matchDiff = activeDiff === "all" || diff === activeDiff;
        const matchQuery = !q || tokens.some(t => t.startsWith(q));

        const show = matchDiff && matchQuery;
        card.style.display = show ? "" : "none";
        if (show) visibleCount++;
    });

    // ✅ Ajout / retrait de la classe selon le nombre de cartes visibles
    grid.classList.toggle("single", visibleCount === 1);
}


    // Click on difficulty chips
    document.querySelectorAll(".chips[data-zone]").forEach(container => {
        container.addEventListener("click", e => {
            const btn = e.target.closest("button[data-diff]");
            if (!btn) return;

            container.querySelectorAll("button[data-diff]").forEach(b => {
                const isActive = b === btn;
                b.classList.toggle("active", isActive);
                b.setAttribute("aria-pressed", isActive ? "true" : "false");
            });

            applyFilter(container.dataset.zone);
        });
    });

    // Live search
    document.querySelectorAll('input[type="search"][data-search]').forEach(input => {
        input.addEventListener("input", () => applyFilter(input.dataset.search));
    });

    // Initial render
    ["haut", "milieu", "bas"].forEach(applyFilter);
})();


/* menu hamburger */
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
})();


/* PAGE FAQ JS - SPECIFIQUE A CHAQUE PAGE */
  // année auto
  document.getElementById('year').textContent = new Date().getFullYear();

  // menu mobile
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('is-open');
      nav.classList.toggle('is-open');
    });
  }

  // FAQ : ouverture/fermeture
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');

      // Si tu veux fermer les autres quand une s'ouvre :
      faqQuestions.forEach((otherBtn) => {
        const otherItem = otherBtn.closest('.faq-item');
        if (otherItem !== item) {
          otherItem.classList.remove('is-open');
        }
      });

      // Toggle de l’item cliqué
      item.classList.toggle('is-open');
    });
  });