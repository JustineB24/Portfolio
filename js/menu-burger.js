// ==============================
// menu-burger.js
// Menu burger mobile : ouverture/fermeture + accessibilité clavier
// ==============================

const menuLateral = document.querySelector('.menu-burger');
const caseMenu = document.getElementById('check-icon');
const html = document.documentElement;

// La checkbox est la source de vérité : le clic sur le label la coche déjà
// et au clavier le focus est sur elle, donc un seul `change` suffit.
if (menuLateral && caseMenu) {
    // Élément à qui rendre le focus à la fermeture
    let dernierFocus = null;

    // La case en tête de la boucle de tabulation : sans elle, seul Échap refermait le menu au clavier
    function liensMenu() {
        return [caseMenu, ...menuLateral.querySelectorAll('a[href]')];
    }

    function appliquerEtat(estOuvert) {
        menuLateral.classList.toggle('open', estOuvert);
        html.classList.toggle('overflow-hidden', estOuvert);
        caseMenu.setAttribute('aria-expanded', String(estOuvert));
        caseMenu.setAttribute('aria-label',
            estOuvert ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation');

        if (estOuvert) {
            dernierFocus = caseMenu;
            // Focus sur le premier lien, la case qui ferme le menu vient juste avant
            const liens = liensMenu();
            if (liens.length > 1) {
                liens[1].focus();
            }
        } else if (dernierFocus) {
            dernierFocus.focus();
            dernierFocus = null;
        }
    }

    caseMenu.setAttribute('aria-expanded', 'false');

    caseMenu.addEventListener('change', function () {
        appliquerEtat(caseMenu.checked);
    });

    function fermerMenu() {
        if (caseMenu.checked) {
            caseMenu.checked = false;
            appliquerEtat(false);
        }
    }

    document.addEventListener('keydown', function (e) {
        if (!menuLateral.classList.contains('open')) return;

        if (e.key === 'Escape') {
            fermerMenu();
            return;
        }

        // Tab reste piégé dans le panneau ouvert, case comprise. Géré ici en entier : la case est
        // hors du panneau, et Safari saute les liens au Tab
        if (e.key === 'Tab') {
            const liens = liensMenu();
            const position = liens.indexOf(document.activeElement);
            const pas = e.shiftKey ? -1 : 1;
            const suivant = position === -1 ? (e.shiftKey ? liens.length - 1 : 0) : position + pas;
            e.preventDefault();
            liens[(suivant + liens.length) % liens.length].focus();
        }
    });
}
