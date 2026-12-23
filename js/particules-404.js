// ==============================
// particules-404.js
// Page 404 : fragments de jeu qui flottent en fond d'écran
// ==============================

(function () {
    const conteneur = document.querySelector('.erreur-404');
    if (!conteneur || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fragments = ['1UP', 'XP', 'HP', 'LV 99', 'GG', 'PAUSE', 'START', 'SAVE', 'AFK', 'COMBO'];
    for (let i = 0; i < 18; i++) {
        const el = document.createElement('span');
        el.className = 'particule-404';
        // Décor : sans ça, un lecteur d'écran lit « GG », « AFK »… en fin de page
        el.setAttribute('aria-hidden', 'true');
        el.textContent = fragments[Math.floor(Math.random() * fragments.length)];
        el.style.left = Math.random() * 100 + '%';
        el.style.top = (60 + Math.random() * 50) + '%';
        el.style.animationDelay = (Math.random() * 20) + 's';
        el.style.animationDuration = (15 + Math.random() * 15) + 's';
        el.style.fontSize = (0.7 + Math.random() * 0.6) + 'rem';
        conteneur.appendChild(el);
    }
})();
