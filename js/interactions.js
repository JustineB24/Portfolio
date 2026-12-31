// ==============================
// interactions.js
// Temps de lecture de la veille, titre h1 révélé lettre par lettre, bandeau des technologies
// ==============================

// ----- Temps de lecture (page veille) -----

(function () {
    const main = document.querySelector('main');
    const h1 = main ? main.querySelector('h1') : null;
    if (!h1 || !document.querySelector('.timeline-group')) return; // Seulement sur la page veille

    const texte = main.textContent || '';
    const mots = texte.trim().split(/\s+/).length;
    const minutes = Math.ceil(mots / 200);

    const meta = document.querySelector('.veille-meta');
    if (!meta) return;
    const eleTemps = document.createElement('span');
    eleTemps.innerHTML = '<i class="fas fa-clock"></i> ~' + minutes + ' min de lecture';
    meta.prepend(eleTemps);
})();


// ----- Titre h1 révélé lettre par lettre -----

(function () {
    const h1 = document.querySelector('main h1');
    if (!h1) return;

    const icone = h1.querySelector('i');

    let texte = '';
    h1.childNodes.forEach(function (node) {
        if (node.nodeType === Node.TEXT_NODE) {
            texte += node.textContent;
        }
    });
    texte = texte.trim();

    h1.textContent = '';
    if (icone) {
        h1.appendChild(icone);
    }

    // Un seul conteneur, sinon le `gap` flex du h1 s'appliquerait entre chaque mot
    // Lettres cachées aux lecteurs d'écran, qui liraient sinon le titre lettre par lettre
    const conteneurTitre = document.createElement('span');
    conteneurTitre.classList.add('titre-anime');
    conteneurTitre.setAttribute('aria-hidden', 'true');
    h1.appendChild(conteneurTitre);

    const titreLu = document.createElement('span');
    titreLu.classList.add('sr-only');
    titreLu.textContent = texte;
    h1.appendChild(titreLu);

    const mots = texte.split(' ');
    let index = 0;
    mots.forEach((mot, m) => {
        const wordSpan = document.createElement('span');
        wordSpan.classList.add('word-wrap');
        for (let i = 0; i < mot.length; i++) {
            const span = document.createElement('span');
            span.textContent = mot[i];
            span.classList.add('letter-reveal');
            span.style.animationDelay = (index * 0.03) + 's';
            wordSpan.appendChild(span);
            index++;
        }
        conteneurTitre.appendChild(wordSpan);
        if (m < mots.length - 1) {
            const space = document.createElement('span');
            space.textContent = ' ';
            space.classList.add('letter-reveal', 'letter-space');
            space.style.animationDelay = (index * 0.03) + 's';
            conteneurTitre.appendChild(space);
            index++;
        }
    });
})();

// ----- Bandeau des technologies (accueil) -----

(function () {
    const bandeau = document.querySelector('.marquee');
    const piste = document.querySelector('.marquee-track');
    if (!bandeau || !piste) return;

    // Chaque logo est enveloppé pour afficher son nom au survol
    piste.querySelectorAll('img').forEach(function (img) {
        const item = document.createElement('span');
        item.className = 'techno-item';
        item.dataset.nom = img.alt;
        img.before(item);
        item.appendChild(img);
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Seconde série pour boucler sans trou, muette pour les lecteurs d'écran
    [...piste.children].forEach(function (item) {
        const copie = item.cloneNode(true);
        copie.setAttribute('aria-hidden', 'true');
        piste.appendChild(copie);
    });
    bandeau.classList.add('defile');

    // Un contenu qui bouge en continu doit pouvoir s'arrêter autrement qu'au survol (WCAG 2.2.2)
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'marquee-pause';
    bandeau.after(bouton);

    function majBouton() {
        const enPause = bandeau.classList.contains('en-pause');
        const libelle = enPause ? 'Relancer le défilement des logos' : 'Arrêter le défilement des logos';
        bouton.innerHTML = '<i class="fas ' + (enPause ? 'fa-play' : 'fa-pause') + '" aria-hidden="true"></i>';
        bouton.setAttribute('aria-label', libelle);
        bouton.title = libelle;
    }

    function basculer() {
        bandeau.classList.toggle('en-pause');
        majBouton();
    }

    bouton.addEventListener('click', basculer);
    // Sans souris, pas de survol : toucher le bandeau l'arrête ou le relance
    bandeau.addEventListener('click', function () {
        if (window.matchMedia('(hover: none)').matches) basculer();
    });
    majBouton();
})();

// ===== Dessins animés des bandeaux =====
(function () {
    const objet = document.querySelector('.bandeau-objet');
    if (!objet || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // La classe reste jusqu'au bout : quitter le dessin ne coupe pas l'animation
    const jouer = () => objet.classList.add('joue');
    objet.addEventListener('animationend', () => objet.classList.remove('joue'));
    objet.addEventListener('mouseenter', jouer);
    setTimeout(jouer, 600);
})();
