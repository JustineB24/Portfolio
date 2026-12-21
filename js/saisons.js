// ==============================
// saisons.js
// Décor de l'écran d'accueil selon la période de l'année
// ==============================

// Chargé avant animation-texte.js : les phrases du dialogue sont modifiées avant son démarrage
(function () {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    // ?saison=noel montre un décor à n'importe quelle date
    const SAISONS = ['noel', 'nouvel-an', 'halloween', 'poisson'];

    function saisonDuJour(date) {
        const mois = date.getMonth() + 1;
        const jour = date.getDate();
        if (mois === 12) return 'noel';
        if (mois === 1 && jour <= 7) return 'nouvel-an';
        if (mois === 10 && jour >= 25) return 'halloween';
        if (mois === 4 && jour === 1) return 'poisson';
        return null;
    }

    // ?saison=aucune retire le décor du moment
    const demandee = new URLSearchParams(location.search).get('saison');
    if (demandee === 'aucune') return;
    const saison = SAISONS.includes(demandee) ? demandee : saisonDuJour(new Date());
    if (!saison) return;

    hero.classList.add('saison-' + saison);

    // Phrases du dialogue : la première remplace l'accueil, le reste est conservé
    const dialogue = hero.querySelector('.txt-rotate[data-rotate]');
    const PHRASES = {
        'nouvel-an': ['Bonne année !'],
        poisson: ['Ce site tient sur une disquette de 1,44 Mo.', "Poisson d'avril !"]
    };
    if (dialogue && PHRASES[saison]) {
        try {
            const phrases = JSON.parse(dialogue.getAttribute('data-rotate'));
            phrases.splice(0, 1, ...PHRASES[saison]);
            dialogue.setAttribute('data-rotate', JSON.stringify(phrases));
        } catch (e) {
            console.error('Phrases du dialogue illisibles :', e);
        }
    }

    // Accessoire en pixel art posé sur une lettre du nom
    const ACCESSOIRES = {
        noel: {lettre: 0, classe: 'saison-bonnet', svg: 'bonnet.svg', l: 7, h: 5},
        halloween: {lettre: 1, classe: 'saison-citrouille', svg: 'citrouille.svg', l: 7, h: 6}
    };
    const accessoire = ACCESSOIRES[saison];
    const images = hero.querySelectorAll('.nom-pixel img');
    if (accessoire && images[accessoire.lettre]) {
        const img = images[accessoire.lettre];
        const ancre = document.createElement('span');
        ancre.className = 'saison-ancre';
        img.before(ancre);
        ancre.appendChild(img);

        const deco = document.createElement('img');
        deco.className = accessoire.classe;
        deco.src = 'assets/pixel/' + accessoire.svg;
        deco.alt = '';
        deco.width = accessoire.l;
        deco.height = accessoire.h;
        ancre.appendChild(deco);
    }

    // Flocons ou confettis : des carrés qui tombent derrière le contenu de l'écran
    const CHUTES = {noel: 28, 'nouvel-an': 36};
    if (CHUTES[saison]) {
        const ciel = document.createElement('div');
        ciel.className = 'saison-ciel';
        ciel.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < CHUTES[saison]; i++) {
            const p = document.createElement('span');
            p.style.setProperty('--x', (Math.random() * 100).toFixed(1) + '%');
            p.style.setProperty('--y', (Math.random() * 100).toFixed(1) + 'cqh');
            p.style.setProperty('--derive', (Math.random() * 40 - 20).toFixed(0) + 'px');
            p.style.setProperty('--taille', (4 + Math.floor(Math.random() * 3) * 2) + 'px');
            p.style.setProperty('--duree', (9 + Math.random() * 9).toFixed(1) + 's');
            // Délai négatif : la chute est déjà en cours à l'ouverture de la page
            p.style.setProperty('--delai', (-Math.random() * 18).toFixed(1) + 's');
            p.dataset.teinte = String(i % 5);
            ciel.appendChild(p);
        }
        hero.prepend(ciel);
    }
})();
