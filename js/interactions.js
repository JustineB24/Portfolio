// ==============================
// interactions.js
// Temps de lecture de la veille, titre h1 révélé lettre par lettre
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
    // Le nom de l'accueil est fait d'images en pixels : vider le h1 les effacerait
    const h1 = document.querySelector('main h1');
    if (!h1 || h1.classList.contains('sr-only') || h1.querySelector('img')) return;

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
