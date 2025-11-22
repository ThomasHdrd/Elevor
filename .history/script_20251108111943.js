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


// Enable mobile-friendly toggles for pec sections (haut / milieu / bas)
(() => {
  const triggers = document.querySelectorAll('[data-pec]');
  if (!triggers.length) return;

  const activate = (el, target) => {
    target.classList.toggle('active');
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  triggers.forEach(trigger => {
    const id = trigger.getAttribute('data-pec');
    const target = document.getElementById(id);
    if (!id || !target) return;

    const handler = (e) => {
      e.preventDefault();
      activate(trigger, target);
    };

    trigger.addEventListener('click', handler);
    trigger.addEventListener('touchstart', handler, { passive: false });
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        handler(e);
      }
    });

    trigger.setAttribute('role', 'button');
    trigger.setAttribute('tabindex', '0');
    trigger.style.cursor = 'pointer';
  });
})();
