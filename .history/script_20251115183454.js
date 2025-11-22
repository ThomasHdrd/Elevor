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
// Recherche filtrante sur toutes les cartes visibles (page musculation seulement)
const searchInput = $('#search-input');

if (searchInput) {
  const filterCards = () => {
    const query = searchInput.value.trim().toLowerCase();
    const activeView = $('.view--active') || $('#by-muscle');
    const cards = $$('.card', activeView);

    cards.forEach(card => {
      const tags = (card.dataset.tags || '').toLowerCase();
      const titleEl = $('.card-title', card) || $('.card-title-2', card);
      const title = titleEl ? titleEl.textContent.toLowerCase() : '';
      const match = !query || tags.includes(query) || title.includes(query);
      card.style.display = match ? '' : 'none';
    });
  };

  searchInput.addEventListener('input', filterCards);

  // Au changement d’onglet on relance le filtre pour la nouvelle vue
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      setTimeout(filterCards, 0);
    });
  });
}




/* PAGE MUSCLES DETAILS JS - SPECIFIQUE A CHAQUE PAGE */
  // Année footer (si tu l'as)
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const ZONES = ['haut', 'milieu', 'bas'];

  function clearZones() {
    // Reset overlays
    ZONES.forEach(z => {
      const ov = document.getElementById('overlay-' + z);
      if (ov) ov.classList.remove('dim');
    });

    // Reset sections
    document.querySelectorAll('.zone-detail').forEach(s => s.classList.remove('active'));

    // Reset légendes
    document.querySelectorAll('.legend-item').forEach(l => l.classList.remove('active'));
  }

function showZone(zone) {
    const img = document.getElementById("img-pec");

    // Mise à jour de l’image selon la zone
    img.src = `img/Muscle/Faisceau/pec/${zone}.png`;

    // Gestion des légendes actives/inactives
    document.querySelectorAll(".legend-item").forEach(item => {
        item.classList.remove("active");
        item.style.opacity = "0.4"; // gris
    });

    const activeLegend = document.querySelector(`.legend-item[data-zone="${zone}"]`);
    if (activeLegend) {
        activeLegend.classList.add("active");
        activeLegend.style.opacity = "1";
    }

    // Gestion des sections (haut, milieu, bas)
    document.querySelectorAll(".zone-detail").forEach(sec =>
        sec.classList.remove("active")
    );

    const activeSection = document.getElementById(`zone-${zone}`);
    if (activeSection) activeSection.classList.add("active");
}



  // Rendre les légendes cliquables
  document.querySelectorAll('.legend-item').forEach(item => {
    const zone = item.dataset.zone;
    item.addEventListener('click', () => showZone(zone));
  });

  // IMPORTANT : ne pas appeler showZone('milieu');
  // Ainsi aucune zone n'est ouverte au chargement.
  
/* ----- Filtres difficulté + recherche ----- */
/* ----- Filtres difficulté + recherche (par zone) ----- */
function setupFilters(zone) {
  const chips = document.querySelectorAll('.chips[data-zone="' + zone + '"] .chip');
  const searchInput = document.querySelector('input[data-search="' + zone + '"]');
  const grid = document.querySelector('.ex-grid[data-grid="' + zone + '"]');

  if (!chips.length || !grid) return;

  // Normalisation texte : minuscules + suppression des accents
  const normalize = (str) =>
    str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  function applyFilters() {
    const activeChip = document.querySelector('.chips[data-zone="' + zone + '"] .chip.active');
    const diff = activeChip ? activeChip.getAttribute('data-diff') : 'all';
    const queryRaw = searchInput ? searchInput.value.trim() : '';
    const query = normalize(queryRaw);

    const cards = grid.querySelectorAll('.card');

    cards.forEach(card => {
      const cardDiff = (card.getAttribute('data-diff') || 'all').toLowerCase();

      const tags = normalize(card.getAttribute('data-tags') || '');
      const titleEl = card.querySelector('.card-title-2, .card-title');
      const title = titleEl ? normalize(titleEl.textContent) : '';

      const matchDiff = (diff === 'all') || (cardDiff === diff);
      const matchText = !query || tags.includes(query) || title.includes(query);

      card.style.display = (matchDiff && matchText) ? '' : 'none';
    });
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  // état initial
  applyFilters();
}

['haut', 'milieu', 'bas'].forEach(setupFilters);

