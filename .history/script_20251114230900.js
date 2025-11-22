// Accordion
function toggleAccordion(element) {
  const content = element.nextElementSibling;
  const arrow = element.querySelector(".arrow-icon");

  content.classList.toggle("active");
  arrow.classList.toggle("rotated");
}


// Gérer l'affichage des étoiles en fonction de la difficulté
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".niveau").forEach(niveau => {
    const difficulty = niveau.dataset.difficulty;
    const stars = niveau.querySelectorAll("i");
    const texte = niveau.querySelector(".niveau-texte");

    // Réinitialise les icônes
    stars.forEach((star, i) => {
      if (
        (difficulty === "facile" && i === 0) ||
        (difficulty === "intermediaire" && i < 2) ||
        (difficulty === "difficile")
      ) {
        star.classList.add("fa-solid");
        star.classList.remove("fa-regular");
      } else {
        star.classList.add("fa-regular");
        star.classList.remove("fa-solid");
      }
    });

    // Affiche le texte correspondant
    if (texte) {
      if (difficulty === "facile") texte.textContent = "Niveau facile";
      else if (difficulty === "intermediaire") texte.textContent = "Niveau intermédiaire";
      else if (difficulty === "difficile") texte.textContent = "Niveau difficile";
    }
  });
});

// Ajouter Favoris
document.addEventListener("DOMContentLoaded", () => {
    const favorisButtons = document.querySelectorAll(".favori-btn");

    favorisButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const nom = btn.dataset.nom;
            const page = btn.dataset.page; // Ajout de la page pour la redirection
            const image = btn.dataset.image;

            // Récupère les favoris existants ou tableau vide
            let favoris = JSON.parse(localStorage.getItem("favoris")) || [];

            // Vérifie si déjà ajouté
            const existe = favoris.find(ex => ex.id === id);

            if (!existe) {
                favoris.push({ id, nom, page, image });
                localStorage.setItem("favoris", JSON.stringify(favoris));
                alert("Ajouté aux favoris !");
            } else {
                alert("Cet exercice est déjà dans tes favoris.");
            }
        });
    });
});



document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("favoris-container");
    const favoris = JSON.parse(localStorage.getItem("favoris")) || [];

    if (favoris.length === 0) {
        container.innerHTML = "<p>Aucun favori pour l’instant.</p>";
        return;
    }

    favoris.forEach(ex => {
        const card = document.createElement("div");
        card.classList.add("favori-card");
        card.innerHTML = `
            <img src="${ex.image}" alt="${ex.nom}" class="favori-img">
            <h3>${ex.nom}</h3>
            <a href="${ex.page}" class="favori-link">Voir l'exercice</a>
            <button class="remove-btn" data-id="${ex.id}">Supprimer des favoris</button>
        `;
        container.appendChild(card);
    });

    // Supprimer un favori
    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const nouveauxFavoris = favoris.filter(f => f.id !== id);
            localStorage.setItem("favoris", JSON.stringify(nouveauxFavoris));
            location.reload(); // Recharge la page pour mise à jour
        });
    });
});



/* Mobile Menu Toggle */
(() => {
    const btn = document.querySelector('.hamburger');
    const menu = document.querySelector('.navbar ul');
    const backdrop = document.querySelector('.menu-backdrop');

    if (!btn || !menu || !backdrop) return;

    if (!menu.id) menu.id = 'main-menu';

    const setOpen = (open) => {
        btn.classList.toggle('active', open);
        menu.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('no-scroll', open);
        backdrop.hidden = !open;
    };

    btn.addEventListener('click', () => setOpen(!btn.classList.contains('active')));
    backdrop.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
    });

    // Reset on resize to desktop
    const mq = window.matchMedia('(min-width: 801px)');
    mq.addEventListener('change', (e) => { if (e.matches) setOpen(false); });
})();




// Filtrage et tri des exercices par équipement
(() => {
    function normalize(str) {
        return (str || "").toString().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
    }

    document.addEventListener('DOMContentLoaded', () => {
        const container = document.getElementById('grille-barre') || document.getElementById('grille-halteres') || document.getElementById('grille-poulie') 
        || document.getElementById('grille-machine') || document.getElementById('grille-poids-corps');
        const cards = Array.from(container.querySelectorAll('.carte-exo-haut'));

        const search = document.getElementById('search-exo');
        const btnsDiff = document.querySelectorAll('#filtres-barre .btn-filtre-haut');
        const selGroupe = document.getElementById('filtre-groupe');
        const selTri = document.getElementById('tri-select');
        const btnReset = document.getElementById('btn-reset-filtres');

        // Touch + clavier pour accessibilité sur les boutons
        btnsDiff.forEach(btn => {
            btn.addEventListener('touchstart', e => { e.preventDefault(); btn.click(); }, { passive: false });
            btn.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
            });
            btn.addEventListener('click', () => {
                btnsDiff.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                applyFiltersAndSort();
            });
        });

        search.addEventListener('input', applyFiltersAndSort);
        selGroupe.addEventListener('change', applyFiltersAndSort);
        selTri.addEventListener('change', sortCards);
        btnReset.addEventListener('click', () => {
            search.value = '';
            selGroupe.value = 'tous';
            selTri.value = 'az';
            btnsDiff.forEach(b => b.classList.remove('active'));
            const allBtn = document.querySelector('#filtres-barre .btn-filtre-haut[data-filtre="tous"]');
            if (allBtn) allBtn.classList.add('active');
            applyFiltersAndSort();
        });

        function getActiveDifficulty() {
            const active = document.querySelector('#filtres-barre .btn-filtre-haut.active');
            return active ? active.dataset.filtre : 'tous';
        }

function applyFiltersAndSort() {
    const query = normalize(search.value);
    const diff = getActiveDifficulty();
    const grp = selGroupe.value;

    let visibleCount = 0;

    cards.forEach(card => {
        const name = normalize(card.dataset.nom || '');
        const groupe = card.dataset.groupe || '';
        const difficulte = card.dataset.difficulte || '';

        const okDiff = (diff === 'tous') || (difficulte === diff);
        const okGroupe = (grp === 'tous') || (groupe === grp);
        const okSearch = !query || name.includes(query) || normalize(groupe).includes(query);

        const show = okDiff && okGroupe && okSearch;
        card.style.display = show ? '' : 'none';
        if (show) visibleCount++;
    });

    // maj du compteur
    const counter = document.getElementById('exo-count');
    if (counter) {
        counter.textContent = visibleCount + ' ' + (visibleCount > 1 ? 'exercices' : 'exercice');
    }

    sortCards();
}


function sortCards() {
    const mode = selTri.value;
    const visible = cards.filter(c => c.style.display !== 'none');

    const collator = new Intl.Collator('fr', { sensitivity: 'base' });

    visible.sort((a, b) => {
        const an = a.dataset.nom || '';
        const bn = b.dataset.nom || '';
        const ag = a.dataset.groupe || '';
        const bg = b.dataset.groupe || '';

        if (mode === 'za') {
            return collator.compare(bn, an);
        }
        if (mode === 'groupe') {
            const g = collator.compare(ag, bg);
            if (g !== 0) return g;
            return collator.compare(an, bn);
        }
        // 'az'
        return collator.compare(an, bn);
    });

    visible.forEach(node => container.appendChild(node));
}

    // Init
    applyFiltersAndSort();
    });
})();




// Filtrage et tri des exercices par muscle
(() => {
    function normalize(str) {
        return (str || "").toString().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
    }

    document.addEventListener('DOMContentLoaded', () => {
        const container = document.getElementById('grille-barre');
        if (!container) return; // page sans grille -> on sort

        const cards = Array.from(container.querySelectorAll('.carte-exo-haut'));

        const search    = document.getElementById('search-exo');
        const btnsDiff  = document.querySelectorAll('#filtres-barre .btn-filtre-haut');
        const selGroupe = document.getElementById('filtre-groupe');     // peut être null
        const selTri    = document.getElementById('tri-select');        // peut être null
        const btnReset  = document.getElementById('btn-reset-filtres'); // peut être null

        // Touch + clavier pour accessibilité sur les boutons
        btnsDiff.forEach(btn => {
            btn.addEventListener('touchstart', e => { e.preventDefault(); btn.click(); }, { passive: false });
            btn.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
            });
            btn.addEventListener('click', () => {
                btnsDiff.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                applyFiltersAndSort();
            });
        });

        if (search) {
            search.addEventListener('input', applyFiltersAndSort);
        }

        if (selGroupe) {
            selGroupe.addEventListener('change', applyFiltersAndSort);
        }

        if (selTri) {
            selTri.addEventListener('change', sortCards);
        }

        if (btnReset) {
            btnReset.addEventListener('click', () => {
                if (search) search.value = '';
                if (selGroupe) selGroupe.value = 'tous';
                if (selTri) selTri.value = 'az';
                btnsDiff.forEach(b => b.classList.remove('active'));
                const allBtn = document.querySelector('#filtres-barre .btn-filtre-haut[data-filtre="tous"]');
                if (allBtn) allBtn.classList.add('active');
                applyFiltersAndSort();
            });
        }

        function getActiveDifficulty() {
            const active = document.querySelector('#filtres-barre .btn-filtre-haut.active');
            return active ? active.dataset.filtre : 'tous';
        }

        function applyFiltersAndSort() {
            const query = normalize(search ? search.value : '');
            const diff  = getActiveDifficulty();
            const grp   = selGroupe ? selGroupe.value : 'tous';

            let visibleCount = 0;

            cards.forEach(card => {
                const name       = normalize(card.dataset.nom || '');
                const groupe     = card.dataset.groupe || '';
                const difficulte = card.dataset.difficulte || '';

                const okDiff   = (diff === 'tous') || (difficulte === diff);
                const okGroupe = (grp === 'tous') || (groupe === grp);
                const okSearch =
                    !query ||
                    name.includes(query) ||
                    normalize(groupe).includes(query);

                const show = okDiff && okGroupe && okSearch;
                card.style.display = show ? '' : 'none';
                if (show) visibleCount++;
            });

            const counter = document.getElementById('exo-count');
            if (counter) {
                counter.textContent = visibleCount + ' ' + (visibleCount > 1 ? 'exercices' : 'exercice');
            }

            sortCards();
        }

        function sortCards() {
            const mode = selTri ? selTri.value : 'az';
            const visible = cards.filter(c => c.style.display !== 'none');

            const collator = new Intl.Collator('fr', { sensitivity: 'base' });

            visible.sort((a, b) => {
                const an = a.dataset.nom || '';
                const bn = b.dataset.nom || '';
                const ag = a.dataset.groupe || '';
                const bg = b.dataset.groupe || '';

                if (mode === 'za') {
                    return collator.compare(bn, an);
                }
                if (mode === 'groupe') {
                    const g = collator.compare(ag, bg);
                    if (g !== 0) return g;
                    return collator.compare(an, bn);
                }
                // 'az'
                return collator.compare(an, bn);
            });

            visible.forEach(node => container.appendChild(node));
        }

        // Init au chargement
        applyFiltersAndSort();
    });
})();
