// ==============================
// easter-egg.js
// Easter eggs du portfolio (Konami, terminal, snake, rainbow, matrix, 90's…)
// ==============================

(function () {
    // Un seul easter egg à la fois : sa fonction d'arrêt, ou null
    let arreterEnCours = null;

    const mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Feuille chargée à la demande, chemin déduit de celui de global.css
    const globalCssLink = document.querySelector('link[href*="global.css"]');
    const basePath = globalCssLink ? globalCssLink.getAttribute('href').replace('css/global.css', '') : '';
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = basePath + 'css/easter-egg.css';
    document.head.appendChild(link);

    // ----- Utilitaires -----

    function creer(balise, classe, texte) {
        const el = document.createElement(balise);
        if (classe) el.className = classe;
        if (texte) el.textContent = texte;
        return el;
    }

    function estDansChamp() {
        const el = document.activeElement;
        return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
    }

    // Lance un effet : `nettoyer` remet la page en état, à la fin de `duree` (ms) ou sur Échap
    function demarrer(nettoyer, duree) {
        let minuterie = null;

        function arreter() {
            if (arreterEnCours !== arreter) return;
            arreterEnCours = null;
            clearTimeout(minuterie);
            nettoyer();
        }

        arreterEnCours = arreter;
        if (duree) minuterie = setTimeout(arreter, duree);
        return arreter;
    }

    // Ajoute une classe au body le temps de l'effet
    function habiller(classe, duree, ...elements) {
        document.body.classList.add(classe);
        document.body.append(...elements);
        return demarrer(function () {
            document.body.classList.remove(classe);
            elements.forEach(el => el.remove());
        }, duree);
    }

    // Fenêtre au style « écran de jeu », avec le focus gardé à l'intérieur
    function ouvrirFenetre(titre, nettoyer) {
        const focusAvant = document.activeElement;
        const voile = creer('div', 'ee-voile');
        voile.setAttribute('role', 'dialog');
        voile.setAttribute('aria-modal', 'true');
        voile.setAttribute('aria-labelledby', 'ee-titre');

        const fenetre = creer('div', 'ee-fenetre');
        const h2 = creer('h2', '', titre);
        h2.id = 'ee-titre';
        fenetre.appendChild(h2);
        voile.appendChild(fenetre);
        document.body.appendChild(voile);

        const fermer = demarrer(function () {
            voile.remove();
            document.removeEventListener('keydown', garderFocus);
            if (nettoyer) nettoyer();
            // Le clic sur l'année n'a pas donné le focus à un élément : rien à rendre
            if (focusAvant && focusAvant !== document.body) focusAvant.focus();
        });

        function garderFocus(e) {
            if (e.key !== 'Tab') return;
            const boutons = [...fenetre.querySelectorAll('button')].filter(b => b.offsetParent);
            if (!boutons.length) return;
            e.preventDefault();
            const i = boutons.indexOf(document.activeElement);
            boutons[(i + (e.shiftKey ? -1 : 1) + boutons.length) % boutons.length].focus();
        }

        document.addEventListener('keydown', garderFocus);
        voile.addEventListener('click', function (e) {
            if (e.target === voile) fermer();
        });

        return {fenetre, fermer};
    }

    function creerBouton(texte, variante, action) {
        const bouton = creer('button', 'btn ' + variante, texte);
        bouton.type = 'button';
        bouton.addEventListener('click', action);
        return bouton;
    }

    // ----- Mots tapés au clavier -----

    let motsTapes = '';
    const motsCles = {
        'terminal': lancerTerminal,
        'snake': lancerSnake,
        'rainbow': lancerRainbow,
        'matrix': lancerMatrix,
        '90s': lancer90s
    };

    const sequenceKonami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let positionKonami = 0;

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && arreterEnCours) {
            arreterEnCours();
            return;
        }
        if (arreterEnCours || estDansChamp()) return;

        // Konami Code
        if (e.key === sequenceKonami[positionKonami]) {
            positionKonami++;
            if (positionKonami === sequenceKonami.length) {
                positionKonami = 0;
                lancerKonami();
            }
        } else if (sequenceKonami.indexOf(e.key) !== -1) {
            positionKonami = (e.key === sequenceKonami[0]) ? 1 : 0;
        }

        // Mots-clés
        if (e.key.length === 1) {
            motsTapes = (motsTapes + e.key.toLowerCase()).slice(-20);
            const mot = Object.keys(motsCles).find(m => motsTapes.endsWith(m));
            if (mot) {
                motsTapes = '';
                motsCles[mot]();
            }
        }
    });

    // ----- Konami Code -----

    function lancerKonami() {
        const succes = creer('div', 'ee-succes');
        succes.setAttribute('role', 'status');

        const trophee = creer('img', 'ee-succes-icone');
        trophee.src = basePath + 'assets/pixel/trophee.svg';
        trophee.alt = '';
        trophee.width = 54;
        trophee.height = 48;

        const textes = creer('div', 'ee-succes-textes');
        textes.append(
            creer('strong', '', 'Succès débloqué'),
            creer('span', '', '+30 vies. Pas mal, tu connais tes classiques !')
        );
        succes.append(trophee, textes);

        habiller('ee-secousse', 5000, succes);
    }

    // ----- Mode terminal -----

    function lancerTerminal() {
        const lignes = [
            ['$ whoami', 'justine, développeuse web'],
            ['$ ls projets', 'yabt  panada-food  flouflix  grimoire  speedcubing'],
            ['$ cat secret.txt', 'Bien vu. Il en reste d\'autres à trouver.'],
            ['$ exit', '']
        ];
        const ecran = creer('div', 'ee-console');
        ecran.setAttribute('aria-hidden', 'true');
        const texte = lignes.map(l => l.filter(Boolean).join('\n')).join('\n');
        const sortie = creer('pre', '');
        ecran.appendChild(sortie);

        habiller('ee-terminal', 12000, ecran);

        if (mouvementReduit) {
            sortie.textContent = texte;
            return;
        }
        // Les commandes se tapent lettre à lettre, les réponses arrivent d'un bloc
        let position = 0;
        (function taper() {
            if (!ecran.isConnected || position >= texte.length) return;
            const debutLigne = texte.lastIndexOf('\n', position - 1) + 1;
            const finLigne = (texte.indexOf('\n', position) + 1) || texte.length;
            const commande = texte[debutLigne] === '$';
            position = commande ? position + 1 : finLigne;
            sortie.textContent = texte.slice(0, position);
            setTimeout(taper, commande ? 70 : 500);
        })();
    }

    // ----- Retour vers le futur (clic sur l'année du copyright) -----

    document.addEventListener('click', function (e) {
        const annee = document.getElementById('year');
        if (!annee || e.target !== annee || arreterEnCours) return;

        const anneeActuelle = new Date().getFullYear();
        const DESCENTE = 2600, PAUSE = 900, REMONTEE = 1100;
        const debut = performance.now();
        let explose = false;
        let image = 0;

        const arreter = demarrer(function () {
            cancelAnimationFrame(image);
            annee.textContent = String(anneeActuelle);
            annee.classList.remove('ee-annee');
        });
        annee.classList.add('ee-annee');

        (function avancer() {
            const t = performance.now() - debut;
            if (t < DESCENTE) {
                // Départ lent puis chute vers l'an 0
                annee.textContent = String(Math.round(anneeActuelle * (1 - Math.pow(t / DESCENTE, 3))));
            } else if (t < DESCENTE + PAUSE) {
                annee.textContent = '0';
                if (!explose) {
                    explose = true;
                    if (!mouvementReduit) exploser(annee);
                }
            } else if (t < DESCENTE + PAUSE + REMONTEE) {
                const p = (t - DESCENTE - PAUSE) / REMONTEE;
                annee.textContent = String(Math.round(anneeActuelle * (1 - Math.pow(1 - p, 3))));
            } else {
                arreter();
                const {fenetre, fermer} = ouvrirFenetre('Big Bang temporel');
                const bouton = creerBouton('Revenir en ' + anneeActuelle, 'btn-primaire', fermer);
                fenetre.append(
                    creer('p', '', 'Tu as remonté le temps jusqu\'à l\'an 0 et tout a explosé. L\'espace-temps est réparé, personne n\'a rien vu.'),
                    bouton
                );
                bouton.focus();
                return;
            }
            image = requestAnimationFrame(avancer);
        })();
    });

    // Carrés de couleur projetés autour de l'année, comme les confettis de l'accueil
    function exploser(el) {
        const rect = el.getBoundingClientRect();
        const couleurs = ['#f34141', '#0f9d58', '#009aff', '#7c3aed', '#f5b700'];
        for (let i = 0; i < 40; i++) {
            const carre = creer('span', 'ee-eclat');
            const angle = (Math.PI * 2 * i) / 40 + (Math.random() - 0.5) * 0.5;
            const distance = 80 + Math.random() * 260;
            carre.style.left = rect.left + rect.width / 2 + 'px';
            carre.style.top = rect.top + rect.height / 2 + 'px';
            carre.style.background = couleurs[i % couleurs.length];
            carre.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
            carre.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
            document.body.appendChild(carre);
            setTimeout(() => carre.remove(), 1100);
        }
    }

    // ----- Snake -----

    // Gardé le temps de la page seulement : les mentions légales annoncent le thème comme seule donnée stockée
    let recordSnake = 0;

    function lancerSnake() {
        const GRILLE = 20;
        const VITESSE = 150;
        const taille = Math.floor(Math.min(400, window.innerWidth - 80, window.innerHeight - 300) / GRILLE) * GRILLE;
        const cellule = taille / GRILLE;
        const tactile = window.matchMedia('(pointer: coarse)').matches;
        const consigne = tactile ? 'Glisse le doigt pour commencer' : 'Appuie sur une flèche pour commencer';

        let serpent, direction, virages, pomme, score, etat;
        let boucle = null;

        const {fenetre, fermer} = ouvrirFenetre('Snake', function () {
            clearInterval(boucle);
            document.removeEventListener('keydown', gestionnaireClavier);
        });
        fenetre.classList.add('ee-snake');

        const tableau = creer('p', 'ee-snake-score');
        const plateau = creer('div', 'ee-snake-plateau');
        const canvas = document.createElement('canvas');
        const densite = window.devicePixelRatio || 1;
        canvas.width = canvas.height = taille * densite;
        canvas.style.width = canvas.style.height = taille + 'px';
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', 'Plateau de jeu');
        const ctx = canvas.getContext('2d');
        ctx.scale(densite, densite);
        const message = creer('p', 'ee-snake-message');
        message.setAttribute('role', 'status');
        plateau.append(canvas, message);

        const boutons = creer('div', 'ee-snake-boutons');
        const rejouer = creerBouton('Rejouer', 'btn-primaire', nouvellePartie);
        const quitter = creerBouton('Quitter', 'btn-secondaire', fermer);
        boutons.append(rejouer, quitter);
        fenetre.append(tableau, plateau, boutons);

        function nouvellePartie() {
            serpent = [{x: 9, y: 10}, {x: 8, y: 10}, {x: 7, y: 10}];
            direction = {x: 1, y: 0};
            virages = [];
            score = 0;
            etat = 'attente';
            pomme = placerPomme();
            message.textContent = consigne;
            rejouer.hidden = true;
            quitter.focus();
            majScore();
            dessiner();
        }

        function majScore() {
            tableau.textContent = 'Score ' + score + '   Record ' + recordSnake;
        }

        function surSerpent(c) {
            return serpent.some(s => s.x === c.x && s.y === c.y);
        }

        function placerPomme() {
            let c;
            do {
                c = {x: Math.floor(Math.random() * GRILLE), y: Math.floor(Math.random() * GRILLE)};
            } while (surSerpent(c));
            return c;
        }

        function carre(c, couleur) {
            ctx.fillStyle = couleur;
            ctx.fillRect(c.x * cellule + 1, c.y * cellule + 1, cellule - 2, cellule - 2);
        }

        function dessiner() {
            ctx.fillStyle = '#16171d';
            ctx.fillRect(0, 0, taille, taille);
            ctx.fillStyle = 'rgb(255 255 255 / 0.05)';
            for (let i = 1; i < GRILLE; i++) {
                ctx.fillRect(i * cellule, 0, 1, taille);
                ctx.fillRect(0, i * cellule, taille, 1);
            }
            carre(pomme, '#f5b700');
            serpent.forEach((s, i) => carre(s, i === 0 ? '#ff9b9c' : '#e5383b'));
        }

        function tourner(x, y) {
            const derniere = virages[virages.length - 1] || direction;
            // Pas de demi-tour. Deux virages rapides sont gardés dans l'ordre
            if (derniere.x === -x && derniere.y === -y) return;
            if (etat === 'attente') {
                etat = 'jeu';
                message.textContent = '';
                boucle = setInterval(avancer, VITESSE);
            }
            if (etat === 'jeu' && virages.length < 2) virages.push({x, y});
        }

        function avancer() {
            direction = virages.shift() || direction;
            const tete = {x: serpent[0].x + direction.x, y: serpent[0].y + direction.y};
            const mange = tete.x === pomme.x && tete.y === pomme.y;
            // La queue avance en même temps que la tête : sa case se libère, sauf si le serpent grandit
            const queue = mange ? null : serpent.pop();

            if (tete.x < 0 || tete.x >= GRILLE || tete.y < 0 || tete.y >= GRILLE || surSerpent(tete)) {
                if (queue) serpent.push(queue);
                clearInterval(boucle);
                etat = 'fin';
                const nouveauRecord = score > recordSnake;
                recordSnake = Math.max(recordSnake, score);
                majScore();
                message.textContent = nouveauRecord ? 'Perdu, mais nouveau record : ' + score : 'Perdu !';
                rejouer.hidden = false;
                rejouer.focus();
                return;
            }

            serpent.unshift(tete);
            if (mange) {
                score++;
                majScore();
                pomme = placerPomme();
            }
            dessiner();
        }

        const FLECHES = {ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]};

        function gestionnaireClavier(e) {
            if (!FLECHES[e.key]) return;
            e.preventDefault();
            tourner(...FLECHES[e.key]);
        }

        document.addEventListener('keydown', gestionnaireClavier);

        // Au doigt : un virage dès que le geste dépasse 20px, sans attendre qu'il se lève
        let depart = null;
        plateau.addEventListener('pointerdown', e => {
            depart = {x: e.clientX, y: e.clientY};
        });
        plateau.addEventListener('pointermove', function (e) {
            if (!depart) return;
            const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
            if (Math.abs(dx) > Math.abs(dy)) tourner(Math.sign(dx), 0);
            else tourner(0, Math.sign(dy));
            depart = {x: e.clientX, y: e.clientY};
        });
        ['pointerup', 'pointercancel'].forEach(type => plateau.addEventListener(type, () => {
            depart = null;
        }));

        nouvellePartie();
    }

    // ----- Matrix -----

    function lancerMatrix() {
        const canvas = creer('canvas', 'ee-matrix');
        const message = creer('p', 'ee-matrix-message', 'Réveille-toi, visiteur…');
        message.setAttribute('role', 'status');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const ctx = canvas.getContext('2d');
        const PAS = 18;
        const caracteres = 'アイウエオカキクケコサシスセソタチツテト0123456789ABCDEF';
        const auHasard = () => caracteres[Math.floor(Math.random() * caracteres.length)];
        const lignes = Math.ceil(canvas.height / PAS);
        const gouttes = Array.from({length: Math.ceil(canvas.width / PAS)}, () => ({
            y: Math.floor(Math.random() * -lignes),
            precedent: ''
        }));
        ctx.font = '16px monospace';
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        function dessiner() {
            ctx.fillStyle = 'rgb(0 0 0 / 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            gouttes.forEach(function (g, i) {
                // Seule la tête est claire, le caractère qu'elle quitte repasse en vert
                ctx.fillStyle = '#1fc24a';
                ctx.fillText(g.precedent, i * PAS, (g.y - 1) * PAS);
                g.precedent = auHasard();
                ctx.fillStyle = '#d6ffe0';
                ctx.fillText(g.precedent, i * PAS, g.y * PAS);
                g.y = g.y > lignes && Math.random() > 0.96 ? 0 : g.y + 1;
            });
        }

        document.body.append(canvas, message);
        let boucle = null;
        if (mouvementReduit) for (let i = 0; i < lignes; i++) dessiner();
        // Cadence fixe : calée sur l'écran, la pluie allait deux fois plus vite à 120 Hz
        else boucle = setInterval(dessiner, 45);

        demarrer(function () {
            clearInterval(boucle);
            canvas.remove();
            message.remove();
        }, 9000);
    }

    // ----- Mode 90's -----

    function lancer90s() {
        const bandeau = creer('div', 'ee-90s-bandeau');
        bandeau.setAttribute('aria-hidden', 'true');
        bandeau.append(
            creer('span', 'ee-90s-defile', '~ * ~ Bienvenue sur mon super site ~ * ~ Site optimisé pour Netscape en 800 x 600 ~ * ~ N\'oublie pas de signer le livre d\'or ~ * ~'),
            creer('span', 'ee-90s-compteur', '000042')
        );
        habiller('ee-90s', 12000, bandeau);
    }

    // ----- Thème arc-en-ciel -----

    function lancerRainbow() {
        habiller('ee-rainbow', 10000);
    }

    // ----- Secousse du téléphone -----

    // Uniquement sur appareil tactile : inutile (et bloqué par le navigateur) sur desktop
    if (window.matchMedia('(pointer: coarse)').matches && window.DeviceMotionEvent) {
        const SEUIL_SECOUSSE = 25;
        let precedente = null;
        let secousses = 0;
        let derniereSecousse = 0;

        window.addEventListener('devicemotion', function (e) {
            const acc = e.accelerationIncludingGravity;
            if (arreterEnCours || !acc || acc.x === null) return;

            const ecart = precedente
                ? Math.abs(acc.x - precedente.x) + Math.abs(acc.y - precedente.y) + Math.abs(acc.z - precedente.z)
                : 0;
            precedente = {x: acc.x, y: acc.y, z: acc.z};

            const maintenant = Date.now();
            if (ecart <= SEUIL_SECOUSSE || maintenant - derniereSecousse <= 300) return;
            // Trois secousses rapprochées, on repart de zéro après une seconde de calme
            secousses = maintenant - derniereSecousse > 1000 ? 1 : secousses + 1;
            derniereSecousse = maintenant;
            if (secousses >= 3) {
                secousses = 0;
                const effets = [lancerSnake, lancerMatrix, lancerRainbow];
                effets[Math.floor(Math.random() * effets.length)]();
            }
        });
    }

    // ----- Message console -----

    console.log('%c' +
        '\n' +
        '     ██╗██████╗ \n' +
        '     ██║██╔══██╗\n' +
        '     ██║██████╔╝\n' +
        '██   ██║██╔══██╗\n' +
        '╚█████╔╝██████╔╝\n' +
        ' ╚════╝ ╚═════╝ \n',
        'color: #960000; font-size: 14px; font-family: monospace;'
    );
    console.log(
        '%cHey, curieux(se) ! Tu cherches les secrets du code ? 👀\n' +
        '%cTape %ceasterEggs()%c dans la console pour voir la liste complète !',
        'color: #960000; font-size: 16px; font-weight: bold;',
        'color: #666; font-size: 12px;',
        'color: #960000; font-size: 12px; font-weight: bold; background: #f0f0f0; padding: 2px 6px; border-radius: 3px;',
        'color: #666; font-size: 12px;'
    );

    // Fonction globale pour lister les easter eggs depuis la console
    window.easterEggs = function () {
        const liste = [
            {
                declencheur: '⬆ ⬆ ⬇ ⬇ ⬅ ➡ ⬅ ➡ B A',
                nom: 'Konami Code',
                description: 'La page tremble et un succès se débloque, le classique des classiques.'
            },
            {
                declencheur: 'Taper "terminal"',
                nom: 'Mode Terminal',
                description: 'Le site passe en écran de terminal vert et quelques commandes se tapent toutes seules.'
            },
            {
                declencheur: 'Taper "snake"',
                nom: 'Snake',
                description: 'Un jeu de Snake jouable ! Flèches ou doigt pour diriger, Échap pour quitter.'
            },
            {
                declencheur: 'Taper "rainbow"',
                nom: 'Arc-en-ciel',
                description: 'Tout le site passe doucement par toutes les couleurs.'
            },
            {
                declencheur: 'Taper "matrix"',
                nom: 'Matrix',
                description: 'Pluie de caractères verts et un message pour toi.'
            },
            {
                declencheur: 'Taper "90s"',
                nom: 'Mode 90\'s',
                description: 'Le site revient dans les années 90 : ciel étoilé, boutons en relief et bandeau défilant.'
            },
            {
                declencheur: 'Cliquer sur l\'année du copyright',
                nom: 'Big Bang temporel',
                description: 'L\'année recule jusqu\'à 0 avec accélération, explosion de particules, puis retour au présent.'
            },
            {
                declencheur: 'Secouer le téléphone (mobile)',
                nom: 'Shake',
                description: 'Lance Snake, Matrix ou l\'arc-en-ciel au hasard.'
            }
        ];

        console.log('%c🥚 Easter eggs du portfolio : liste complète\n', 'color: #960000; font-size: 18px; font-weight: bold;');
        console.table(liste.map(function (ee) {
            return {'Déclencheur': ee.declencheur, 'Nom': ee.nom, 'Description': ee.description};
        }));
        console.log('%cÉchap arrête l\'effet en cours. Bonne chasse ! 🎯', 'color: #960000; font-size: 14px; font-style: italic;');
    };

})();
