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

    const filterCards = () => {
      const query = searchInput.value.trim().toLowerCase();
      const activeView = $('.view--active') || $('#by-muscle');
      const cards = $$('.card', activeView);

      cards.forEach(card => {
        const tags = (card.dataset.tags || '').toLowerCase();
        const title = $('.card-title', card).textContent.toLowerCase();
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
