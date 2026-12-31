// ==============================
// scroll-animations.js
// Animations au scroll (IntersectionObserver) + bouton retour en haut
// ==============================

(function () {
    // ----- Révélation au défilement -----

    const elementsAAnimer = document.querySelectorAll(
        '.scroll-reveal, .timeline-item, .innovations, .comparatif, .btn-cv, .projet-container .card, .bandeau-competences'
    );

    // Sans animation (reduced-motion ou vieux navigateur), tout est visible d'emblée
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        elementsAAnimer.forEach(function (el) {
            el.classList.add('scroll-reveal', 'visible');
        });
    } else {

        // Pas besoin de tester la position au chargement : l'observer se déclenche
        // tout de suite pour les éléments déjà visibles.
        elementsAAnimer.forEach(el => {
            el.classList.add('scroll-reveal');
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        elementsAAnimer.forEach(el => {
            observer.observe(el);
        });

    }

    // ----- Effets lancés une fois, à l'arrivée à l'écran -----

    // Barres de niveau et chiffres clés : sans animation, ils s'affichent déjà remplis
    function compter(el) {
        const fin = Number(el.textContent);
        const debut = performance.now();
        (function avancer(t) {
            const p = Math.min(1, Math.max(0, (t - debut) / 1000));
            el.textContent = String(Math.round(fin * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(avancer);
        })(debut);
    }

    const aLancer = [...document.querySelectorAll('.diplome-barre, .projet-chiffres dd')]
        .filter(el => el.matches('.diplome-barre') || /^\d{2,}$/.test(el.textContent));

    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const observateur = new IntersectionObserver(entrees => entrees.forEach(function (entree) {
            if (!entree.isIntersecting) return;
            observateur.unobserve(entree.target);
            if (entree.target.matches('.diplome-barre')) entree.target.classList.add('remplie');
            else compter(entree.target);
        }), {threshold: 0.5});
        aLancer.forEach(el => observateur.observe(el));
    }

    // ----- Bouton retour en haut -----

    const btnRetourHaut = document.createElement('button');
    btnRetourHaut.classList.add('btn-retour-haut');
    btnRetourHaut.setAttribute('aria-label', 'Retour en haut de la page');
    btnRetourHaut.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(btnRetourHaut);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btnRetourHaut.classList.add('visible');
        } else {
            btnRetourHaut.classList.remove('visible');
        }

        // Remonte le bouton au-dessus du footer, sinon il cache « Mentions légales »
        const footer = document.getElementById('footer');
        const footerVisible = footer ? Math.max(0, window.innerHeight - footer.getBoundingClientRect().top) : 0;
        btnRetourHaut.style.setProperty('--footer-visible', `${footerVisible}px`);
    }, {passive: true});

    btnRetourHaut.addEventListener('click', () => {
        const mvtReduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({top: 0, behavior: mvtReduit ? 'auto' : 'smooth'});
    });
})();
