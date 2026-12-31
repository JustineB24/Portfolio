// ==============================
// projet-details.js
// Détails d'un projet : données, carrousel, modale
// ==============================

// ID du projet dans l'URL, limité aux lettres, chiffres et tirets
const urlParams = new URLSearchParams(window.location.search);
const rawId = urlParams.get("id");
const projetId = rawId && /^[a-z0-9-]+$/.test(rawId) ? rawId : null;

// Une image est un chemin ou un {src, legende}. La légende sert aussi d'alt,
// sans elle chaque image s'annonçait « capture 3 ».
function normaliserImage(image) {
    return typeof image === "string" ? {src: image, legende: ""} : image;
}

// Espace insécable avant « : », « ! », « ? » et dans les guillemets, pour ne pas les isoler en bout de ligne
const insecables = texte => texte.replace(/ (?=[:!?»](?:\s|$|[.,]))/g, "\u00a0").replace(/« /g, "«\u00a0");

// Chaque capture existe aussi en .webp, servie par <picture>
const versWebp = src => src.replace(/\.(png|jpe?g)$/i, ".webp");

const projets = {
    "yabt": {
        titre: "YABT (Yet Another Blind Test)",
        date: "Depuis février 2026",
        images: [
            {src: "../assets/projets/yabt/Capture_liste_parties.jpg", legende: "Liste des parties publiques et privées, vue en invité"},
            {src: "../assets/projets/yabt/Capture_salon.jpg", legende: "Le salon d'attente, avec le QR code pour rejoindre"},
            {src: "../assets/projets/yabt/Capture_partie.jpg", legende: "Une partie en cours, réponse en train d'être tapée"},
            {src: "../assets/projets/yabt/Capture_resultats.jpg", legende: "Le podium de fin de partie"},
            {src: "../assets/projets/yabt/Capture_creation.jpg", legende: "Création d'un blind test, avec la recherche Deezer"},
            {src: "../assets/projets/yabt/Capture_compte.jpg", legende: "La page compte et l'historique des parties"},
            {src: "../assets/projets/yabt/Maquette_accueil.png", legende: "Maquette de l'accueil"},
            {src: "../assets/projets/yabt/Maquette_creation.png", legende: "Maquette de la création d'un blind test"},
            {src: "../assets/projets/yabt/Maquette_lobby.png", legende: "Maquette du salon d'attente"},
            {src: "../assets/projets/yabt/Maquette_en_partie.png", legende: "Maquette d'une partie en cours"},
            {src: "../assets/projets/yabt/Maquette_resultats.png", legende: "Maquette des résultats"},
            {src: "../assets/projets/yabt/Maquette_profil.png", legende: "Maquette du profil"},
            {src: "../assets/projets/yabt/Tests_backend.png", legende: "Les 391 tests du serveur, avec Jest"},
            {src: "../assets/projets/yabt/Tests_frontend.png", legende: "Les 143 tests de l'interface, avec Vitest"},
            {src: "../assets/projets/yabt/Integration_continue.png", legende: "Une exécution de l'intégration continue sur GitHub Actions"},
            {src: "../assets/projets/yabt/Deploiement.png", legende: "Le déploiement conteneurisé, derrière Traefik"},
            {src: "../assets/projets/yabt/Logo.png", legende: "Logo, réalisé par un camarade en webdesign"},
            {src: "../assets/projets/yabt/Nuancier.png", legende: "Nuancier de l'identité visuelle"}
        ],
        description: "Un blind test musical multijoueur en temps réel : on rejoint une partie par un code ou un QR code, on discute dans le salon et on s'affronte sur des extraits de l'API Deezer. C'est le projet fil rouge du Bachelor, mené à quatre.\n\nLe logo a été réalisé par un camarade en webdesign, et les icônes néon ont été générées par IA.",
        chiffres: [
            {valeur: "4", libelle: "dans l'équipe"},
            {valeur: "534", libelle: "tests automatisés"},
            {valeur: "5", libelle: "bugs trouvés par mes tests"}
        ],
        technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Socket.io", "Sequelize", "MySQL", "Looping", "Docker", "Traefik", "Jest", "Vitest", "ESLint", "GitHub Actions", "Figma", "GitHub"],
        statut: "V1 livrée",
        etudeDeCas: {
            contexte: "Les blind tests entre amis se font souvent sur des applications payantes ou sans vrai temps réel. On voulait une alternative gratuite, jouable dans le navigateur.",
            reflexion: "Je me suis d'abord occupée de la création de contenu : l'API des quiz et des blind tests, un proxy vers Deezer et les écrans de création. Mon rôle s'est ensuite étendu à la chaîne musicale, à la sécurité, aux tests et à l'installation du projet. J'y ai aussi appris Figma.",
            defis: [
                "La playlist : un mélange de Fisher-Yates, et les différentes versions d'un même titre regroupées.",
                "La sécurité : plusieurs failles fermées, dont une qui laissait lire n'importe quel fichier du serveur.",
                "L'intégration continue : un job consommait presque tout le quota du mois, à cause d'une connexion jamais fermée.",
                "L'équipe : s'organiser à quatre avec Git et Jira, et réduire la version 1 pour livrer quelque chose qui marche."
            ],
            resultat: "Une partie en mode Classique se joue de bout en bout depuis fin juin 2026, et le projet a été soutenu devant le jury du titre professionnel. Il n'est pas en production. La suite : ouvrir le quiz et les blind tests créés par les joueurs, puis les quatre autres modes."
        }
    },
    "entreprise": {
        titre: "Développement en entreprise",
        date: "Depuis septembre 2025",
        // Pas de capture : le code et les données appartiennent à l'entreprise et à ses clients
        images: [],
        description: "Mon alternance chez Litesoft, qui développe des applications sur mesure. Les projets restent anonymes : leur code appartient à l'entreprise ou à ses clients. Je travaille par tickets, souvent du script SQL jusqu'à l'interface, avec Claude Code dont je relis chaque proposition.",
        chiffres: [
            {valeur: "3", libelle: "applications"},
            {valeur: "+ de 400", libelle: "fichiers passés en PSR-4"},
            {valeur: "201 → 1", libelle: "requêtes à l'ouverture d'une facture"}
        ],
        technologies: ["PHP", "JavaScript", "TypeScript", "PostgreSQL", "jQuery", "Tailwind CSS", "DataTables", "React", "Next.js", "SvelteKit", "Node.js", "Socket.io", "GitLab", "MAMP", "pgAdmin", "Odoo", "Asana", "Playwright", "Vitest", "Claude Code"],
        liens: [
            {libelle: "Litesoft", url: "https://www.litesoft.fr/"}
        ],
        statut: "En production",
        etudeDeCas: {
            contexte: "J'ai commencé sur un ERP en production depuis plusieurs années, puis on m'a confié des projets plus récents. Les trois n'ont ni le même âge ni la même technique.",
            reflexion: "Je modernise par petites étapes, sans tout basculer d'un coup sur un outil utilisé tous les jours. Quand un écran est à refaire, je le maquette avant de le développer.",
            defis: [
                "Un ERP en PHP et PostgreSQL : un moteur de filtres commun à tous les tableaux, l'interface migrée de Bootstrap vers Tailwind CSS et des pages lentes optimisées.",
                "Un outil de gestion de projet en SvelteKit : plusieurs écrans maquettés puis refaits (la journée, les projets, les équipes, les droits).",
                "L'intranet d'un client réécrit en Next.js : connexion LDAP, droits vérifiés côté serveur, documents, galeries et pipeline GitLab.",
                "Un challenge interne : une proposition de refonte du site vitrine, avec un collègue et Claude Code."
            ],
            resultat: "J'ai appris à travailler dans une grosse base de code sans rien casser, et à passer d'un projet ancien à des outils récents."
        }
    },
    "flouflix": {
        titre: "Flouflix",
        date: "Juillet 2026",
        images: [
            {src: "../assets/projets/flouflix/Liste.png", legende: "La liste, titre géant et texte qui clignote"},
            {src: "../assets/projets/flouflix/Liste_favoris.jpg", legende: "Les favoris annoncés « en bas de la page », juste au-dessus du bouton"},
            {src: "../assets/projets/flouflix/Liste_cartes.jpg", legende: "Une carte de série : trois clics sur l'affiche pour l'ouvrir"},
            {src: "../assets/projets/flouflix/Detail_popup.jpg", legende: "Le pop-up de tutoriel, deux boutons qui disent presque la même chose"},
            {src: "../assets/projets/flouflix/Detail.jpg", legende: "Le détail d'une série, avec son bouton favori à presser huit fois"},
            {src: "../assets/projets/flouflix/Favoris.jpg", legende: "Un favori, signalé en rouge vif"}
        ],
        description: "Une application de films et de séries à l'interface ratée exprès : la consigne était de faire la plus laide et la moins utilisable possible, pour comprendre les mauvaises pratiques et découvrir React Native.\n\nDessous, tout fonctionne : recherche et filtres sur l'API TVmaze, détail et favoris.",
        chiffres: [
            {valeur: "2", libelle: "jours"},
            {valeur: "2", libelle: "en binôme"},
            {valeur: "3", libelle: "écrans"}
        ],
        liens: [
            {libelle: "Dépôt GitHub", url: "https://github.com/JustineB24/flouflix"},
            {libelle: "API TVmaze", url: "https://www.tvmaze.com/api"}
        ],
        technologies: ["React Native", "Expo", "JavaScript"],
    },
    "limite-limite": {
        titre: "API Limite Limite",
        date: "Septembre 2026",
        images: [{src: "../assets/projets/limite_limite/Reponse_API.png", legende: "Une question et une réponse tirées au hasard par l'API"}],
        description: "Un exercice sur l'intégration et le déploiement continus. L'API, en PHP, est petite exprès : elle tire au hasard une carte question et une carte réponse, comme dans le jeu Limite Limite.\n\nÀ chaque push, GitHub Actions audite les dépendances, vérifie le standard PSR-12 et lance les tests PHPUnit. Un second workflow déploie ensuite le code par SSH sur un VPS.",
        chiffres: [
            {valeur: "2", libelle: "en binôme"},
            {valeur: "2", libelle: "workflows GitHub Actions"},
            {valeur: "2", libelle: "environnements déployés"}
        ],
        technologies: ["PHP", "MySQL", "Docker", "GitHub"],
        liens: [
            {libelle: "Dépôt GitHub", url: "https://github.com/JustineB24/limite-limite"}
        ],
    },
    "keep-eat": {
        titre: "Keep Eat",
        date: "Septembre et octobre 2025",
        images: [
            {src: "../assets/projets/keep_eat/Splash.jpg", legende: "L'écran de lancement et la mascotte"},
            {src: "../assets/projets/keep_eat/Accueil.jpg", legende: "L'accueil, recettes classées par envie"},
            {src: "../assets/projets/keep_eat/Detail_recette.jpg", legende: "Le détail d'une recette"},
            {src: "../assets/projets/keep_eat/Instructions.jpg", legende: "Les étapes de la recette, une par une"},
            {src: "../assets/projets/keep_eat/Frigo.jpg", legende: "Le frigo, pour dire ce qu'on a sous la main"},
            {src: "../assets/projets/keep_eat/Communaute.jpg", legende: "Les photos de la communauté"},
            {src: "../assets/projets/keep_eat/Publication.jpg", legende: "Une recette refaite et publiée par un utilisateur"},
            {src: "../assets/projets/keep_eat/Parametres.jpg", legende: "Les allergies à exclure des recettes"},
            {src: "../assets/projets/keep_eat/Zoning_accueil.png", legende: "Le zoning de l'accueil, première étape"},
            {src: "../assets/projets/keep_eat/Wireframe_accueil.png", legende: "Le wireframe de l'accueil"},
            {src: "../assets/projets/keep_eat/User_stories.jpg", legende: "Les user stories et les catégories du frigo"},
            {src: "../assets/projets/keep_eat/Parcours.jpg", legende: "Le parcours utilisateur pour trouver une recette"}
        ],
        description: "Défi de conception UX/UI mené en équipe de trois au début du Bachelor. Il fallait imaginer et maquetter sur Figma une application mobile qui propose des recettes à partir de ce qu'on a déjà dans son frigo, pour moins gaspiller.\n\nOn est partis d'une carte des fonctionnalités, de user stories et d'un parcours utilisateur, puis on est passés par le zoning et les wireframes avant les maquettes finales, avec un petit design system de couleurs, de typographies et de composants.\n\nLe projet a aussi son identité, une mascotte pomme de terre et l'histoire de Marc, un ancien cuisinier écœuré par le gaspillage. C'était un exercice de conception, sans code. Sur les maquettes, la photo de profil d'un camarade a été remplacée par la mascotte.",
        technologies: ["Figma"],
    },
    "grimoire-recettes": {
        titre: "Le Grimoire des Recettes",
        date: "Depuis 2025",
        images: [
            {src: "../assets/projets/grimoire_recettes/Accueil.jpg", legende: "L'accueil : une idée de plat au hasard, les catégories et les recettes de saison"},
            {src: "../assets/projets/grimoire_recettes/Recettes.png", legende: "Les recettes, avec la recherche et les filtres"},
            {src: "../assets/projets/grimoire_recettes/Fiche_recette.png", legende: "Une fiche recette avec ses ingrédients à cocher"},
            {src: "../assets/projets/grimoire_recettes/Mode_cuisine.png", legende: "Le mode cuisine, une étape à la fois"},
            {src: "../assets/projets/grimoire_recettes/Planificateur.png", legende: "Les repas de la semaine"},
            {src: "../assets/projets/grimoire_recettes/Liste_de_courses.png", legende: "La liste de courses, calculée à partir de trois recettes"},
            {src: "../assets/projets/grimoire_recettes/Placards.png", legende: "Les recettes possibles avec ce qu'il y a dans les placards"},
            {src: "../assets/projets/grimoire_recettes/Fiche_sombre.png", legende: "Une fiche en thème sombre"},
            {src: "../assets/projets/grimoire_recettes/Maquette.png", legende: "Maquette de départ, dessinée sur tablette"}
        ],
        description: "Un carnet de recettes créé entièrement par IA, pour voir de quoi elle est capable. J'ai fourni l'idée et une maquette dessinée sur tablette, la dernière image de la galerie. L'application s'installe sur le téléphone et marche hors ligne : recherche, calcul des portions, minuteur, liste de courses.",
        chiffres: [
            {valeur: "0", libelle: "ligne de code écrite à la main"},
            {valeur: "2", libelle: "IA : Gemini et Claude Code"},
            {valeur: "75", libelle: "recettes au menu"}
        ],
        technologies: ["HTML", "CSS", "JavaScript", "Claude Code"],
        liens: [
            {libelle: "Gemini", url: "https://gemini.google.com/"},
            {libelle: "Claude Code", url: "https://claude.com/product/claude-code"}
        ],
        enCours: true,
        etudeDeCas: {
            titre: "Ma méthode avec l'IA",
            intertitres: ["Cadrer", "Faire produire", "Vérifier", "Ce que j'en retiens"],
            contexte: "J'ai rédigé le cahier des charges avec Gemini : les fonctionnalités, les écrans, les données d'une recette. Il a servi de consigne de départ.",
            reflexion: "Claude Code a écrit le code, une fonctionnalité à la fois. Je testais chacune dans le navigateur avant de passer à la suivante.",
            defis: "J'ai fait auditer le projet entier, puis je l'ai utilisé pour de vrai, sur de vieilles tablettes et de vieux téléphones. Entre l'IA et moi, on a trouvé des imports qui perdaient des données sans prévenir, un comptage faux et des textes restés en français dans la version anglaise, retirée depuis.",
            resultat: "L'IA écrit vite. Ce qui prend du temps, c'est de savoir quoi lui demander et de vérifier ce qu'elle rend."
        }
    },
    "loupeur": {
        titre: "Loupeur",
        date: "Depuis octobre 2026",
        images: [
            {src: "../assets/projets/loupeur/Nuit.jpg", legende: "La nuit : sa carte, le choix du loup et la vision de la voyante"},
            {src: "../assets/projets/loupeur/Salon.jpg", legende: "L'accueil, le salon et le choix du thème"},
            {src: "../assets/projets/loupeur/Jour.jpg", legende: "Le jour : le réveil du village, le vote et la fin de partie"},
            {src: "../assets/projets/loupeur/Themes.jpg", legende: "Le même jeu en Halloween, sur un bateau pirate et dans l'espace"},
            {src: "../assets/projets/loupeur/Roles.jpg", legende: "Les rôles à ajouter, la vue d'un joueur éliminé et le récit de la partie"}
        ],
        description: "Un loup-garou à jouer autour d'une table, chacun sur son téléphone. Le serveur est le maître du jeu : il distribue les rôles, enchaîne les nuits et compte les votes. Le code est écrit avec Claude Code.",
        chiffres: [
            {valeur: "16", libelle: "joueurs au maximum"},
            {valeur: "7", libelle: "rôles"},
            {valeur: "7", libelle: "thèmes illustrés"}
        ],
        technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Socket.io", "Vitest", "ESLint", "Docker", "GitHub Actions", "Claude Code"],
        enCours: true,
        etudeDeCas: {
            titre: "Dans les coulisses",
            intertitres: ["L'idée", "Garder les secrets", "Les pièges", "Où ça en est"],
            contexte: "D'habitude, une personne doit mener la partie au lieu de jouer. Ici, tout le monde joue.",
            reflexion: "Un téléphone ne reçoit que ce que son joueur a le droit de voir : fouiller dans la page n'apprend rien de plus. Les règles sont dans un moteur à part, testé sans écran ni réseau.",
            defis: [
                "La nuit, celui qui ne touche pas son écran se trahit. Les villageois désignent donc en secret qui ils soupçonnent.",
                "Un joueur qui perd le réseau doit retrouver sa place dans la partie."
            ],
            resultat: "Les parties se jouent du début à la fin en local, et les tests tournent à chaque envoi sur GitHub. Il reste à le mettre en ligne."
        }
    },
    "kisuisje": {
        titre: "KiSuisJe",
        date: "Depuis décembre 2026",
        images: [
            {src: "../assets/projets/kisuisje/Partie.jpg", legende: "Une partie : écrire son secret, voter, découvrir l'auteur"},
            {src: "../assets/projets/kisuisje/Salon.jpg", legende: "L'accueil, le salon et les thèmes de secrets"},
            {src: "../assets/projets/kisuisje/Theme_clair.jpg", legende: "Le vote, la révélation et les scores en thème clair"}
        ],
        description: "Un jeu de soirée où chacun dépose un secret, puis cherche qui a écrit les autres. En mode Menteur, un secret peut être inventé. Le code est écrit avec Claude Code.",
        chiffres: [
            {valeur: "3 à 16", libelle: "joueurs"},
            {valeur: "8", libelle: "thèmes de secrets"},
            {valeur: "0", libelle: "compte à créer"}
        ],
        technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "Socket.io", "Vitest", "ESLint", "Docker", "GitHub Actions", "Claude Code"],
        enCours: true,
        etudeDeCas: {
            titre: "Dans les coulisses",
            intertitres: ["L'idée", "Changer de serveur", "Les pièges", "Où ça en est"],
            contexte: "Un jeu qui se lance vite : un code à taper, un pseudo, et c'est parti.",
            reflexion: "La première version utilisait Firebase. Un serveur Node et Socket.IO l'a remplacé, et il n'envoie le nom d'un auteur à personne avant la révélation.",
            defis: [
                "Repérer les pseudos qui en imitent un autre.",
                "Faire tenir chaque écran de la partie sur un téléphone, sans défiler."
            ],
            resultat: "Le jeu fonctionne en local, sur téléphone et sur ordinateur. Il reste à le mettre en ligne."
        }
    },
    "coil-keep": {
        titre: "Coil Keep",
        date: "Depuis septembre 2026",
        images: [
            {src: "../assets/projets/coil_keep/Telephone.jpg", legende: "Sur téléphone : l'accueil, les bobines et la file d'impression"},
            {src: "../assets/projets/coil_keep/Fiche_bobine.jpg", legende: "Les bobines en stock et la fiche de l'une d'elles"},
            {src: "../assets/projets/coil_keep/A_imprimer.jpg", legende: "Les modèles à imprimer et les bobines en place"},
            {src: "../assets/projets/coil_keep/Historique.jpg", legende: "Ce que les impressions ont coûté, mois par mois"}
        ],
        description: "Une application pour mon imprimante 3D : ce qu'il reste sur chaque bobine, ce que je peux imprimer avec, et ce que ça coûte. Elle s'installe sur le téléphone et marche sans réseau. Le code est écrit avec Claude Code.",
        chiffres: [
            {valeur: "0", libelle: "dépendance"},
            {valeur: "1 g", libelle: "de précision sur le stock"},
            {valeur: "16", libelle: "emplacements gérés au maximum"}
        ],
        technologies: ["HTML", "CSS", "JavaScript", "GitHub Actions", "Claude Code"],
        enCours: true,
        etudeDeCas: {
            titre: "Dans les coulisses",
            intertitres: ["L'idée", "Sans serveur", "Les pièges", "Où ça en est"],
            contexte: "Une bobine entamée ne dit pas combien il en reste. Je la pèse, l'application fait le calcul et me dit si l'impression passe.",
            reflexion: "Ni compte ni serveur : les données restent dans le navigateur. En échange, il faut penser à les sauvegarder, et l'accueil le rappelle.",
            defis: [
                "Proposer les couleurs à charger pour changer de bobine le moins possible.",
                "Faire évoluer le format des données sans perdre celles déjà enregistrées."
            ],
            resultat: "Elle suit le stock, le séchage, la file d'impression et les coûts. Je la garde pour mon usage."
        }
    },
    "panada-food": {
        titre: "Panada Food",
        date: "Du 12/11/2024 au 20/12/2024",
        images: [
            {src: "../assets/projets/panada_food/Accueil.jpg", legende: "Page d'accueil"},
            {src: "../assets/projets/panada_food/Menu.jpg", legende: "La carte du restaurant"},
            {src: "../assets/projets/panada_food/Contact.jpg", legende: "Page contact"},
            {src: "../assets/projets/panada_food/Mentions_legales.jpg", legende: "Mentions légales et crédits photographiques"},
            {src: "../assets/projets/panada_food/Ecran_chargement.jpg", legende: "Écran de chargement"},
            {src: "../assets/projets/panada_food/Palette.png", legende: "La palette de couleurs du site, montée sur Coolors"}
        ],
        description: "Le site vitrine d'un restaurant qui venait d'ouvrir et n'avait rien en ligne. On est allées sur place comprendre ce que voulait le gérant, puis on a conçu et développé tout le site, avec le menu et un formulaire de contact.",
        chiffres: [
            {valeur: "6", libelle: "semaines de stage"},
            {valeur: "2", libelle: "en binôme"},
            {valeur: "1", libelle: "site mis en ligne"}
        ],
        technologies: ["HTML", "CSS", "JavaScript"],
        liens: [
            {libelle: "Voir le projet en ligne", url: "https://panadafood.ovh"},
            {libelle: "Dépôt GitHub", url: "https://github.com/JustineB24/panada-food"},
            {libelle: "Hébergeur OVH", url: "https://www.ovhcloud.com/fr/"}
        ],
        etudeDeCas: {
            contexte: "Ni maquette ni cahier des charges, et un maître de stage présent de 11 h à 14 h. Il a fallu aller chercher les informations auprès du gérant, et décider sans attendre de validation.",
            reflexion: "Le gérant voulait aussi la commande en ligne. On a commencé une version en PHP et MySQL, avec un panier, mais six semaines ne suffisaient pas pour les deux : on a choisi de finir le site vitrine.",
            defis: [
                "Se répartir le travail en binôme, en partie en télétravail.",
                "Mettre le site en règle : mentions légales, crédits photo, RGPD."
            ],
            resultat: "Livré dans les délais. C'est le premier projet où on a eu à décider nous-mêmes de ce qu'on ne ferait pas."
        }
    },
    "sio-shop": {
        titre: "SIO Shop",
        date: "Janvier 2025",
        images: [
            {src: "../assets/projets/sio_shop/Connexion.png", legende: "Connexion"},
            {src: "../assets/projets/sio_shop/Menu.png", legende: "Menu administrateur"},
            {src: "../assets/projets/sio_shop/PasAdmin.png", legende: "Menu d'un employé, sans la gestion des employés"},
            {src: "../assets/projets/sio_shop/GestionClients.png", legende: "Liste des clients"},
            {src: "../assets/projets/sio_shop/RechercheClient.png", legende: "Recherche d'un client par nom"},
            {src: "../assets/projets/sio_shop/Client.png", legende: "Fiche client et historique d'achats"},
            {src: "../assets/projets/sio_shop/NouveauClient.png", legende: "Création d'un client"},
            {src: "../assets/projets/sio_shop/GestionProduits.png", legende: "Liste des produits"},
            {src: "../assets/projets/sio_shop/RechercheProduit.png", legende: "Produits filtrés par marque"},
            {src: "../assets/projets/sio_shop/Produit.png", legende: "Fiche produit"},
            {src: "../assets/projets/sio_shop/NouveauProduit.png", legende: "Création d'un produit"},
            {src: "../assets/projets/sio_shop/SaisirVente.png", legende: "Saisie d'une vente avec le calcul de la TVA"},
            {src: "../assets/projets/sio_shop/Facture.png", legende: "Facture générée en PDF"},
            {src: "../assets/projets/sio_shop/GestionEmployes.png", legende: "Liste des employés"},
            {src: "../assets/projets/sio_shop/Employe.png", legende: "Fiche employé"},
            {src: "../assets/projets/sio_shop/AjoutEmploye.png", legende: "Création d'un employé"}
        ],
        description: "Application de gestion commerciale développée dans Visual Studio sous Windows Forms pour une concession automobile fictive, sujet d'un projet de BTS. Ce projet propose une interface permettant aux employés de gérer les clients, les véhicules en stock et les ventes.\n\nL'application intègre une connexion par identifiant, avec des droits différents pour l'administrateur et les employés, une liaison directe avec une base de données SQL, ainsi qu'un module de création de factures au format PDF. Les utilisateurs peuvent rechercher, ajouter et modifier clients et produits, saisir des ventes avec calcul automatique du prix TTC, et suivre l'évolution des stocks en temps réel. La structure suit les principes de la programmation orientée objet.",
        technologies: ["WinForms", "C#", "MySQL", "XAMPP", "Visual Studio"],
        liens: [
            {libelle: "Dépôt GitHub", url: "https://github.com/JustineB24/sio-shop"}
        ]
    },
    "speedcubing": {
        titre: "Speedcubing",
        date: "Novembre et décembre 2024",
        images: [
            {src: "../assets/projets/speedcubing/Accueil.jpg", legende: "Accueil et actualités"},
            {src: "../assets/projets/speedcubing/Chrono.jpg", legende: "Chronomètre"},
            {src: "../assets/projets/speedcubing/Technique_3x3.jpg", legende: "Méthode de résolution du 3x3"},
            {src: "../assets/projets/speedcubing/Def_Speedcubing.jpg", legende: "Présentation du speedcubing"},
            {src: "../assets/projets/speedcubing/Connexion.jpg", legende: "Connexion"}
        ],
        description: "Site sur le thème d'une association de speedcubing, réalisé comme projet de BTS. Il permet aux passionnés de Rubik's Cube de s'entraîner en ligne, d'enregistrer leurs temps et de comparer leurs performances avec celles des autres. Il intègre un chronomètre interactif, une base de données des meilleurs temps et une section dédiée à la résolution d'un Rubik's Cube 3x3.",
        technologies: ["PHP", "CSS", "JavaScript", "MySQL", "XAMPP"],
        liens: [
            {libelle: "Dépôt GitHub", url: "https://github.com/JustineB24/speedcubing"}
        ]
    },
    "mairie-cauffry": {
        titre: "Mairie de Cauffry",
        date: "Du 27/05/2024 au 21/06/2024",
        images: [
            {src: "../assets/projets/mairie_de_cauffry/Visuel_site.jpg", legende: "Bandeau d'accueil du nouveau site de la commune"},
            {src: "../assets/projets/mairie_de_cauffry/Accueil.jpg", legende: "Page d'accueil du site en ligne"},
            {src: "../assets/projets/mairie_de_cauffry/Adico_collectivite.png", legende: "Le recueil des besoins sur la plateforme de l'Adico"},
            {src: "../assets/projets/mairie_de_cauffry/Adico_arborescence.png", legende: "Arborescence des rubriques, sur la plateforme de l'Adico"},
            {src: "../assets/projets/mairie_de_cauffry/Adicloud.jpg", legende: "Les documents rangés sur Adicloud"},
            {src: "../assets/projets/mairie_de_cauffry/Prototypes_logo_1.png", legende: "Prototypes de logo réalisés sur Canva, autour du bâtiment et de la commune"},
            {src: "../assets/projets/mairie_de_cauffry/Prototypes_logo_2.png", legende: "Six autres pistes de logo sur Canva, du trait à l'aplat de couleur"}
        ],
        description: "Le contenu et l'arborescence du nouveau site de la commune. Le site est un produit de l'Adico, le prestataire de la mairie : je n'en ai pas écrit le code. J'ai aussi monté un premier prototype en HTML et CSS et proposé des logos réalisés sur Canva.",
        chiffres: [
            {valeur: "4", libelle: "semaines de stage"},
            {valeur: "1re", libelle: "année de BTS"},
            {valeur: "1", libelle: "site mis en ligne"}
        ],
        technologies: ["Canva", "VS Code"],
        liens: [
            {libelle: "Voir le projet en ligne", url: "https://mairiecauffry.fr/"},
            {libelle: "Site de l'Adico", url: "https://www.adico.fr/"}
        ],
        etudeDeCas: {
            contexte: "L'ancien site n'était plus disponible. J'ai récupéré ses pages avec la Wayback Machine, puis rempli le recueil de besoins.",
            reflexion: "Une mairie change d'horaires, d'élus et de tarifs : chaque information reprise de l'ancien site devait être revérifiée. C'est ce tri qui a pris le plus de temps.",
            defis: [
                "Un dossier manquait dans l'arborescence de l'Adico, il a fallu passer par le support.",
                "D'autres missions en parallèle, dont la sauvegarde des mails de la maire sur un disque dur."
            ],
            resultat: "Mis en ligne dans les délais. J'y ai appris à travailler avec un prestataire et son outil, et découvert une collectivité de l'intérieur."
        }
    }
};

if (!projetId || !projets[projetId]) {
    const main = document.querySelector("main");
    if (main) {
        main.textContent = "";
        const h1 = document.createElement("h1");
        h1.classList.add('projet-introuvable-titre');
        h1.textContent = "Projet introuvable";
        main.appendChild(h1);
        const p = document.createElement("p");
        p.classList.add('projet-introuvable');
        p.textContent = "Ce projet n'existe pas ou a changé d'adresse. ";
        const a = document.createElement("a");
        a.href = "projets.html";
        a.textContent = "Retour aux projets";
        p.appendChild(a);
        main.appendChild(p);
    }
} else {
    const heroColors = {
        "sio-shop": ["#607d8b", "#37474f"],
        "speedcubing": ["#e64a19", "#bf360c"],
        "mairie-cauffry": ["#1a5276", "#b58412"],   // ocre plutôt que jaune, pour le titre clair
        "panada-food": ["#ff6600", "#cc4400"],
        // Jaune resserré dans le coin : étalé, il passait sous le titre
        "yabt": ["#FDC800 0%", "#E95F3F 12%", "#E3312D 37%", "#CF07FF 68%", "#0409AA 100%"],
        // Bleu de Litesoft resserré dans le coin : étalé, il est trop clair pour le titre
        "entreprise": ["#009aff 0%", "#0070d4 35%", "#004f99 100%"],
        "grimoire-recettes": ["#17614a", "#174034"],
        "loupeur": ["#3e50a0", "#1b2348"],
        "kisuisje": ["#c81e53", "#5a1f66"],
        "coil-keep": ["#2f6299", "#1b2c44"],
        // Rouge et vert de l'app, assombris pour que le titre clair reste lisible
        "flouflix": ["#e80000", "#008700"],
        // Pas de marque : l'indigo du logo PHP, langage de l'API, vers un bleu nuit
        "limite-limite": ["#4f5b93", "#2c3361"],
        // Le vert anti-gaspi et l'orange cuisine de la maquette, assombris pour le titre clair
        "keep-eat": ["#4f7d3e", "#9a5c17"]
    };

    const hero = document.getElementById("projet-hero");
    const detailsWrap = document.querySelector(".projet-details");
    if (heroColors[projetId]) {
        const colors = heroColors[projetId];
        // Dégradé aux couleurs du projet, sans voile (il ternissait le jaune de YABT).
        // Les petits textes tiennent leur contraste de leur pastille sombre, côté CSS.
        if (hero) {
            hero.style.background = "linear-gradient(135deg, " + colors.join(", ") + ")";
        }
        // Couleur du projet propagée à toute la page (eyebrows, spine, filets…)
        if (detailsWrap) {
            // Les variables ne prennent que la couleur, sans la position d'arrêt
            detailsWrap.style.setProperty("--hero-color", colors[0].split(" ")[0]);
            detailsWrap.style.setProperty("--hero-color-dark", colors[colors.length > 1 ? 1 : 0].split(" ")[0]);
        }
    }

    const titreProjet = document.getElementById("projet-title");
    if (titreProjet) titreProjet.textContent = projets[projetId].titre;
    document.title = projets[projetId].titre + " | Justine BLIN";

    if (titreProjet && projets[projetId].date) {
        const dateEl = document.createElement("span");
        dateEl.classList.add("projet-date");
        dateEl.textContent = projets[projetId].date;
        titreProjet.after(dateEl);
    }

    // `statut` remplace « En cours de développement » quand ce libellé tromperait,
    // la fiche entreprise par exemple est en production.
    const statut = projets[projetId].statut || (projets[projetId].enCours ? "En cours de développement" : null);
    if (statut) {
        // Insérer après la date si elle existe, sinon après le titre
        const afterEl = (hero && hero.querySelector(".projet-date")) || titreProjet;
        if (afterEl) {
            const badge = document.createElement("span");
            badge.classList.add("badge-statut");
            badge.textContent = statut;
            afterEl.after(badge);
        }
    }

    // Meta sociales (Open Graph + Twitter Cards)
    const metaTitre = projets[projetId].titre + ' | Justine BLIN';
    // Une ligne vide dans la description sépare deux paragraphes
    const paragraphes = projets[projetId].description.split("\n\n");
    const descriptionPlate = paragraphes.join(" ");
    // Coupée à un espace pour ne pas finir sur un demi-mot dans un résultat de recherche
    const metaDesc = descriptionPlate.length > 160
        ? descriptionPlate.slice(0, descriptionPlate.lastIndexOf(" ", 157)).replace(/[.,:]+$/, "") + "…"
        : descriptionPlate;
    // Adresse de la fiche sans paramètre parasite (?saison=, suivi…)
    const adresseFiche = window.location.origin + window.location.pathname + "?id=" + encodeURIComponent(projetId);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (ogTitle) ogTitle.setAttribute('content', metaTitre);
    if (ogDesc) ogDesc.setAttribute('content', metaDesc);
    if (metaDescription) metaDescription.setAttribute('content', metaDesc);
    if (ogUrl) ogUrl.setAttribute('content', adresseFiche);

    // Canonical créé ici seulement : un canonical statique sans ?id= désignerait « Projet introuvable »
    const canonical = document.querySelector('link[rel="canonical"]')
        || document.head.appendChild(Object.assign(document.createElement("link"), {rel: "canonical"}));
    canonical.href = adresseFiche;

    // Twitter accepte aussi bien property="twitter:*" que name="twitter:*"
    const twitterTitle = document.querySelector('meta[name="twitter:title"], meta[property="twitter:title"]');
    const twitterDesc = document.querySelector('meta[name="twitter:description"], meta[property="twitter:description"]');
    if (twitterTitle) twitterTitle.setAttribute('content', metaTitre);
    if (twitterDesc) twitterDesc.setAttribute('content', metaDesc);

    // Première capture comme image de partage. LinkedIn et Facebook ne lisent pas
    // le JS et garderont la carte générique du <head>.
    const premiereImage = (projets[projetId].images || []).map(normaliserImage).map(image => image.src)[0];
    if (premiereImage) {
        // Les balises Open Graph exigent une URL absolue
        const imageAbsolue = new URL(premiereImage, window.location.href).href;
        const ogImage = document.querySelector('meta[property="og:image"]');
        const ogImageAlt = document.querySelector('meta[property="og:image:alt"]');
        const twitterImage = document.querySelector('meta[name="twitter:image"], meta[property="twitter:image"]');
        if (ogImage) ogImage.setAttribute('content', imageAbsolue);
        if (twitterImage) twitterImage.setAttribute('content', imageAbsolue);
        if (ogImageAlt) ogImageAlt.setAttribute('content', 'Aperçu du projet ' + projets[projetId].titre);

        // Les dimensions du <head> sont celles de la carte 1200x630, pas de la capture
        document.querySelectorAll('meta[property="og:image:width"], meta[property="og:image:height"]')
            .forEach(function (m) {
                m.remove();
            });
    }

    const descriptionEl = document.getElementById("projet-description");
    if (descriptionEl) {
        descriptionEl.replaceChildren(...paragraphes.map(function (texte) {
            const p = document.createElement("p");
            p.textContent = insecables(texte);
            return p;
        }));
    }

    // Repères chiffrés, lisibles sans lire le texte
    if (descriptionEl && projets[projetId].chiffres) {
        const liste = document.createElement("dl");
        liste.classList.add("projet-chiffres");
        projets[projetId].chiffres.forEach(function (chiffre) {
            const bloc = document.createElement("div");
            const libelle = document.createElement("dt");
            libelle.textContent = chiffre.libelle;
            const valeur = document.createElement("dd");
            valeur.textContent = chiffre.valeur;
            bloc.append(libelle, valeur);
            liste.appendChild(bloc);
        });
        descriptionEl.after(liste);
    }

    // Données structurées du projet (JSON-LD CreativeWork) pour le SEO
    const donneesProjet = {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "name": projets[projetId].titre,
        "description": descriptionPlate.substring(0, 300),
        "author": {"@type": "Person", "name": "Justine BLIN"},
        "keywords": (projets[projetId].technologies || []).join(", "),
        "inLanguage": "fr",
        "url": window.location.href
    };
    const scriptLd = document.createElement("script");
    scriptLd.type = "application/ld+json";
    scriptLd.textContent = JSON.stringify(donneesProjet);
    document.head.appendChild(scriptLd);


    // Descriptions des technologies pour les tooltips
    const techDescriptions = {
        "HTML": "Structure et balisage des pages web",
        "CSS": "Mise en forme et design visuel",
        "JavaScript": "Interactivité et logique côté client",
        "PHP": "Logique serveur et back-end",
        "C#": "Applications Windows et web .NET",
        "MySQL": "Base de données relationnelle",
        "WinForms": "Interface graphique Windows",
        "jQuery": "Bibliothèque JavaScript",
        "Bootstrap": "Framework CSS responsive",
        "Tailwind CSS": "Framework CSS utilitaire",
        "DataTables": "Plugin de tableaux interactifs",
        "PostgreSQL": "Base de données avancée",
        "React": "Bibliothèque front-end",
        "React Native": "Applications mobiles en React",
        "Expo": "Chaîne d'outils pour React Native",
        "Node.js": "JavaScript côté serveur",
        "Socket.io": "Communication temps réel (WebSockets)",
        "Docker": "Conteneurisation et environnements de développement",
        "XAMPP": "Serveur de développement local (Apache, MySQL, PHP)",
        "MAMP": "Serveur de développement local sur macOS",
        "Figma": "Conception d'interfaces et prototypage",
        "Canva": "Création graphique",
        "Git": "Gestion de versions et travail collaboratif",
        "GitHub": "Hébergement et collaboration",
        "GitLab": "Plateforme DevOps et CI/CD",
        "Express": "Framework serveur pour Node.js",
        "Sequelize": "ORM pour Node.js",
        "Traefik": "Reverse proxy et certificats HTTPS",
        "Jest": "Tests JavaScript côté serveur",
        "Vitest": "Tests de l'interface, intégré à Vite",
        "ESLint": "Analyse statique du JavaScript",
        "GitHub Actions": "Intégration continue sur GitHub",
        "Vite": "Serveur de développement et build du front",
        "Playwright": "Tests de bout en bout dans le navigateur",
        "Claude Code": "Assistant de code, relu à chaque proposition",
        "Visual Studio": "IDE C# et .NET",
        "VS Code": "Éditeur de code",
        "pgAdmin": "Administration de PostgreSQL",
        "Asana": "Gestion de projets",
        "Odoo": "ERP et CRM open source",
        "Looping": "Modélisation de bases de données",
        "TypeScript": "JavaScript typé",
        "Next.js": "Framework React avec rendu serveur",
        "SvelteKit": "Framework web pour Svelte"
    };

    const techList = document.getElementById("projet-technologies");
    if (techList) techList.innerHTML = "";

    const technologies = projets[projetId].technologies || [];

    // Sans techno à déclarer, la barre méta disparaît plutôt que d'afficher
    // l'étiquette « Technologies » au-dessus d'une liste vide.
    const barreMeta = techList ? techList.closest(".projet-meta") : null;
    if (barreMeta) barreMeta.hidden = technologies.length === 0;

    if (techList) technologies.forEach(tech => {
        let li = document.createElement("li");

        // Exceptions pour les noms de fichiers SVG
        let nomFichier = tech.toLowerCase();
        const nomsSpeciaux = {
            "c#": "c-sharp",
            "node.js": "nodejs",
            "socket.io": "socket-io",
            "next.js": "nextjs",
            "tailwind css": "tailwind", "react native": "react",
            "github actions": "github-actions",
            "claude code": "claude-code",
            "visual studio": "visual-studio",
            "vs code": "visual-studio-code"
        };
        if (nomsSpeciaux[nomFichier]) {
            nomFichier = nomsSpeciaux[nomFichier];
        }

        // Classe de couleur par technologie
        const tagClasses = {
            "html": "tag-html",
            "css": "tag-css",
            "javascript": "tag-js",
            "php": "tag-php",
            "c#": "tag-csharp",
            "mysql": "tag-mysql",
            "winforms": "tag-winforms",
            "jquery": "tag-jquery",
            "bootstrap": "tag-bootstrap",
            "tailwind css": "tag-tailwind",
            "datatables": "tag-datatables",
            "react": "tag-react",
            "node.js": "tag-nodejs",
            "socket.io": "tag-socketio",
            "postgresql": "tag-postgresql",
            "docker": "tag-docker",
            "xampp": "tag-xampp",
            "mamp": "tag-mamp",
            "react native": "tag-react-native",
            "expo": "tag-expo",
            "figma": "tag-figma",
            "canva": "tag-canva",
            "git": "tag-git",
            "github": "tag-github",
            "gitlab": "tag-gitlab",
            "express": "tag-express",
            "sequelize": "tag-sequelize",
            "traefik": "tag-traefik",
            "jest": "tag-jest",
            "vitest": "tag-vitest",
            "eslint": "tag-eslint",
            "github actions": "tag-github-actions",
            "vite": "tag-vite",
            "playwright": "tag-playwright",
            "claude code": "tag-claude-code",
            "visual studio": "tag-vs",
            "vs code": "tag-vscode",
            "pgadmin": "tag-pgadmin",
            "asana": "tag-asana",
            "odoo": "tag-odoo",
            "looping": "tag-looping",
            "typescript": "tag-typescript",
            "next.js": "tag-nextjs",
            "sveltekit": "tag-sveltekit"
        };
        const tagClass = tagClasses[tech.toLowerCase()];
        if (tagClass) li.classList.add(tagClass);

        const extensionsSpeciales = {"datatables": "webp", "sequelize": "webp", "jest": "webp", "eslint": "webp"};
        const ext = extensionsSpeciales[nomFichier] || "svg";
        let logo = document.createElement("img");
        logo.src = `../assets/competences/${nomFichier}.${ext}`;
        // alt vide : le nom est écrit juste à côté, sinon le lecteur d'écran le dit deux fois
        logo.alt = "";
        logo.width = 80;
        logo.height = 80;
        logo.classList.add("tech-logo");

        // Tooltip (lookup insensible à la casse)
        const cleCorrespondante = Object.keys(techDescriptions).find(k => k.toLowerCase() === tech.toLowerCase());
        const desc = cleCorrespondante ? techDescriptions[cleCorrespondante] : undefined;
        if (desc) {
            li.setAttribute("data-tooltip", desc);
            // Focusable pour ouvrir le tooltip au clavier, description lue via aria-label
            li.setAttribute("tabindex", "0");
            li.setAttribute("aria-label", tech + " : " + desc);
        }

        li.appendChild(logo);
        li.append(` ${tech}`);

        techList.appendChild(li);
    });

    // Étude de cas (si disponible)
    if (projets[projetId].etudeDeCas) {
        const etude = projets[projetId].etudeDeCas;
        const sectionEtude = document.createElement("div");
        sectionEtude.classList.add("etude-de-cas");

        const titreEtude = document.createElement("h2");
        titreEtude.classList.add("title-blocs");
        // Une fiche peut renommer le bloc et ses étapes, comme le Grimoire qui décrit une méthode
        const intertitres = etude.intertitres || ["Le contexte", "La réflexion", "Les défis rencontrés", "Le résultat"];
        titreEtude.textContent = etude.titre || "Étude de cas";
        sectionEtude.appendChild(titreEtude);

        const etapes = [
            {icone: "fa-crosshairs", titre: intertitres[0], contenu: etude.contexte},
            {icone: "fa-brain", titre: intertitres[1], contenu: etude.reflexion},
            {icone: "fa-mountain", titre: intertitres[2], contenu: etude.defis},
            {icone: "fa-flag-checkered", titre: intertitres[3], contenu: etude.resultat}
        ];

        const timeline = document.createElement("div");
        timeline.classList.add("etude-timeline");

        etapes.forEach(function (etape) {
            const bloc = document.createElement("div");
            bloc.classList.add("etude-etape");

            const iconeDiv = document.createElement("div");
            iconeDiv.classList.add("etude-etape-icone");
            iconeDiv.innerHTML = '<i class="fas ' + etape.icone + '" aria-hidden="true"></i>';
            bloc.appendChild(iconeDiv);

            const contenuDiv = document.createElement("div");
            contenuDiv.classList.add("etude-etape-contenu");

            const h3 = document.createElement("h3");
            h3.textContent = etape.titre;
            contenuDiv.appendChild(h3);

            if (Array.isArray(etape.contenu)) {
                const ul = document.createElement("ul");
                etape.contenu.forEach(function (item) {
                    const li = document.createElement("li");
                    li.textContent = insecables(item);
                    ul.appendChild(li);
                });
                contenuDiv.appendChild(ul);
            } else {
                const p = document.createElement("p");
                p.textContent = insecables(etape.contenu);
                contenuDiv.appendChild(p);
            }

            bloc.appendChild(contenuDiv);
            timeline.appendChild(bloc);
        });

        sectionEtude.appendChild(timeline);

        // Après la galerie : les images d'abord, le récit pour qui veut en savoir plus
        const apercu = document.getElementById("projet-apercu");
        if (apercu) apercu.after(sectionEtude);
    }

    const imagesContainer = document.getElementById("projet-images");
    const images = (projets[projetId].images || []).map(normaliserImage);
    const texteAlternatif = (image, index) => image.legende || (projets[projetId].titre + ", image " + (index + 1));

    // Masquer la section aperçu s'il n'y a pas d'images
    const titreApercu = document.querySelector(".projet-img");
    if (!imagesContainer) {
        // Pas de conteneur d'images : on saute tout le rendu d'images
    } else if (images.length === 0) {
        imagesContainer.innerHTML = "";
        // Toute la section, sinon l'étiquette « Galerie » et le titre restent seuls à l'écran
        const sectionApercu = document.getElementById("projet-apercu");
        if (sectionApercu) sectionApercu.hidden = true;
        else if (titreApercu) titreApercu.setAttribute("hidden", "");
        imagesContainer.setAttribute("hidden", "");
    } else if (images.length === 1) {
        imagesContainer.innerHTML = "";
        // Image unique : affichage dans un wrapper identique au carrousel
        const wrapper = document.createElement("div");
        wrapper.classList.add("projet-image-wrapper");
        const picture = document.createElement("picture");
        const source = document.createElement("source");
        source.srcset = versWebp(images[0].src);
        source.type = "image/webp";
        const img = document.createElement("img");
        img.src = images[0].src;
        img.alt = texteAlternatif(images[0], 0);
        img.classList.add("projet-image");
        img.loading = "lazy";
        img.width = 1200;
        img.height = 800;
        picture.appendChild(source);
        picture.appendChild(img);
        wrapper.appendChild(picture);
        imagesContainer.appendChild(wrapper);
        if (images[0].legende) {
            const legende = document.createElement("p");
            legende.classList.add("carrousel-legende", "projet-legende-seule");
            legende.textContent = images[0].legende;
            imagesContainer.appendChild(legende);
        }
    } else {
        imagesContainer.innerHTML = "";
        // Carrousel
        const carrousel = document.createElement("div");
        carrousel.classList.add("carrousel");
        // Conteneur focusable + sémantique de groupe pour les lecteurs d'écran
        carrousel.setAttribute("role", "group");
        carrousel.setAttribute("aria-label", "Galerie d'images du projet");
        carrousel.setAttribute("tabindex", "0");

        const btnPrev = document.createElement("button");
        btnPrev.classList.add("carrousel-btn", "carrousel-prev");
        btnPrev.setAttribute("aria-label", "Image précédente");
        btnPrev.innerHTML = '<i class="fas fa-chevron-left"></i>';

        const track = document.createElement("div");
        track.classList.add("carrousel-track");

        images.forEach((image, index) => {
            const boutonSlide = document.createElement("button");
            boutonSlide.type = "button";
            boutonSlide.classList.add("carrousel-slide-btn");
            boutonSlide.setAttribute("aria-label", "Agrandir : " + texteAlternatif(image, index));
            // Slides empilées : sans `visibility`, les boutons invisibles restaient cliquables
            // et la modale s'ouvrait sur la dernière image au lieu de celle affichée.
            boutonSlide.style.visibility = index === 0 ? "visible" : "hidden";

            const picture = document.createElement("picture");
            const source = document.createElement("source");
            source.srcset = versWebp(image.src);
            source.type = "image/webp";
            const img = document.createElement("img");
            img.src = image.src;
            img.alt = texteAlternatif(image, index);
            img.classList.add("carrousel-slide");
            img.loading = "lazy";
            img.width = 1200;
            img.height = 800;
            if (index === 0) img.classList.add("active");
            picture.appendChild(source);
            picture.appendChild(img);
            boutonSlide.appendChild(picture);
            track.appendChild(boutonSlide);
        });

        const btnNext = document.createElement("button");
        btnNext.classList.add("carrousel-btn", "carrousel-next");
        btnNext.setAttribute("aria-label", "Image suivante");
        btnNext.innerHTML = '<i class="fas fa-chevron-right"></i>';

        // Trois vignettes sous la grande image : les suivantes, la dernière annonce le reste
        const vignettes = document.createElement("div");
        vignettes.classList.add("carrousel-vignettes");
        const nbVignettes = Math.min(3, images.length - 1);
        const boutonsVignette = [];
        for (let k = 0; k < nbVignettes; k++) {
            const bouton = document.createElement("button");
            bouton.type = "button";
            bouton.classList.add("carrousel-vignette");
            const picture = document.createElement("picture");
            const source = document.createElement("source");
            source.type = "image/webp";
            const img = document.createElement("img");
            img.alt = "";
            img.loading = "lazy";
            img.width = 1200;
            img.height = 800;
            picture.appendChild(source);
            picture.appendChild(img);
            bouton.appendChild(picture);
            vignettes.appendChild(bouton);
            boutonsVignette.push(bouton);
        }

        const counter = document.createElement("div");
        counter.classList.add("carrousel-counter");
        counter.setAttribute("aria-live", "polite");
        counter.setAttribute("aria-atomic", "true");

        // Numéro et légende dans la même région, annoncés ensemble à chaque changement
        function remplirCompteur(cible, index) {
            cible.textContent = "";
            const numero = document.createElement("span");
            numero.classList.add("carrousel-numero");
            numero.textContent = (index + 1) + " / " + images.length;
            cible.appendChild(numero);
            if (images[index].legende) {
                const legende = document.createElement("span");
                legende.classList.add("carrousel-legende");
                legende.textContent = images[index].legende;
                cible.appendChild(legende);
            }
        }

        remplirCompteur(counter, 0);

        carrousel.appendChild(btnPrev);
        carrousel.appendChild(track);
        carrousel.appendChild(btnNext);
        carrousel.appendChild(counter);
        carrousel.appendChild(vignettes);
        imagesContainer.appendChild(carrousel);

        // Logique du carrousel
        let diapoCourante = 0;
        const slides = track.querySelectorAll(".carrousel-slide");
        // Au-delà de quatre images, la troisième vignette ouvre la suite en plein écran
        const avecReste = images.length > 4;

        function indexVignette(k) {
            return (diapoCourante + k + 1) % images.length;
        }

        function remplirVignettes() {
            boutonsVignette.forEach((bouton, k) => {
                const index = indexVignette(k);
                const img = bouton.querySelector("img");
                img.src = images[index].src;
                bouton.querySelector("source").srcset = versWebp(images[index].src);
                const texte = texteAlternatif(images[index], index);
                const reste = images.length - 3;
                if (avecReste && k === 2) {
                    bouton.dataset.reste = "+" + reste;
                    bouton.setAttribute("aria-label", "Voir les " + reste + " images suivantes en plein écran, à partir de : " + texte);
                } else {
                    bouton.setAttribute("aria-label", "Afficher : " + texte);
                }
            });
        }

        remplirVignettes();

        function boutonDeSlide(slide) {
            return slide.closest(".carrousel-slide-btn");
        }

        function allerASlide(index) {
            slides[diapoCourante].classList.remove("active");
            const ancienBouton = boutonDeSlide(slides[diapoCourante]);
            if (ancienBouton) {
                ancienBouton.style.position = "absolute";
                ancienBouton.style.visibility = "hidden";
            }
            diapoCourante = (index + slides.length) % slides.length;
            slides[diapoCourante].classList.add("active");
            const nouveauBouton = boutonDeSlide(slides[diapoCourante]);
            if (nouveauBouton) {
                nouveauBouton.style.position = "relative";
                nouveauBouton.style.visibility = "visible";
            }
            remplirCompteur(counter, diapoCourante);
            remplirVignettes();
        }

        function slideSuivant() {
            allerASlide(diapoCourante + 1);
        }

        function slidePrecedent() {
            allerASlide(diapoCourante - 1);
        }

        btnNext.addEventListener("click", slideSuivant);
        btnPrev.addEventListener("click", slidePrecedent);

        // Clic sur image → modale plein écran avec navigation
        let indexModale = 0;
        let dernierFocusAvantModale = null;
        let modaleOuverte = false;

        function ouvrirModale(index) {
            dernierFocusAvantModale = document.activeElement;
            indexModale = index;
            modaleOuverte = true;

            const modale = document.createElement("div");
            modale.classList.add("carrousel-modale");
            modale.setAttribute("role", "dialog");
            modale.setAttribute("aria-modal", "true");
            modale.setAttribute("aria-label", "Image en plein écran");

            const btnPrevModale = document.createElement("button");
            btnPrevModale.classList.add("carrousel-btn", "carrousel-prev");
            btnPrevModale.setAttribute("aria-label", "Image précédente");
            btnPrevModale.innerHTML = '<i class="fas fa-chevron-left"></i>';

            const pictureModale = document.createElement("picture");
            const sourceModale = document.createElement("source");
            sourceModale.srcset = versWebp(slides[indexModale].src);
            sourceModale.type = "image/webp";
            const imgModale = document.createElement("img");
            imgModale.src = slides[indexModale].src;
            imgModale.alt = slides[indexModale].alt;
            pictureModale.appendChild(sourceModale);
            pictureModale.appendChild(imgModale);

            const btnNextModale = document.createElement("button");
            btnNextModale.classList.add("carrousel-btn", "carrousel-next");
            btnNextModale.setAttribute("aria-label", "Image suivante");
            btnNextModale.innerHTML = '<i class="fas fa-chevron-right"></i>';

            const compteurModale = document.createElement("div");
            compteurModale.classList.add("carrousel-modale-counter");
            compteurModale.setAttribute("aria-live", "polite");
            compteurModale.setAttribute("aria-atomic", "true");
            remplirCompteur(compteurModale, indexModale);

            const btnFermerModale = document.createElement("button");
            btnFermerModale.classList.add("carrousel-modale-fermer");
            btnFermerModale.setAttribute("aria-label", "Fermer");
            btnFermerModale.textContent = "\u2715";

            modale.appendChild(btnPrevModale);
            modale.appendChild(pictureModale);
            modale.appendChild(btnNextModale);
            modale.appendChild(compteurModale);
            modale.appendChild(btnFermerModale);
            document.body.appendChild(modale);

            modale.offsetHeight;
            modale.classList.add("active");
            modale.setAttribute("tabindex", "-1");
            btnFermerModale.focus();

            function mettreAJourImage() {
                imgModale.src = slides[indexModale].src;
                imgModale.alt = slides[indexModale].alt;
                sourceModale.srcset = versWebp(slides[indexModale].src);
                remplirCompteur(compteurModale, indexModale);
            }

            function imageSuivante(e) {
                e.stopPropagation();
                indexModale = (indexModale + 1) % slides.length;
                mettreAJourImage();
            }

            function imagePrecedente(e) {
                e.stopPropagation();
                indexModale = (indexModale - 1 + slides.length) % slides.length;
                mettreAJourImage();
            }

            function fermerModale() {
                modaleOuverte = false;
                modale.classList.remove("active");
                document.removeEventListener("keydown", gestionnaireClavier);
                modale.addEventListener("transitionend", () => modale.remove(), {once: true});
                if (dernierFocusAvantModale) dernierFocusAvantModale.focus();
            }

            function gestionnaireClavier(e) {
                if (e.key === "Escape") {
                    fermerModale();
                } else if (e.key === "ArrowRight") {
                    indexModale = (indexModale + 1) % slides.length;
                    mettreAJourImage();
                } else if (e.key === "ArrowLeft") {
                    indexModale = (indexModale - 1 + slides.length) % slides.length;
                    mettreAJourImage();
                } else if (e.key === "Tab") {
                    const elementsFocusables = modale.querySelectorAll('button');
                    const premier = elementsFocusables[0];
                    const dernier = elementsFocusables[elementsFocusables.length - 1];
                    if (e.shiftKey) {
                        if (document.activeElement === premier) {
                            e.preventDefault();
                            dernier.focus();
                        }
                    } else {
                        if (document.activeElement === dernier) {
                            e.preventDefault();
                            premier.focus();
                        }
                    }
                }
            }

            btnPrevModale.addEventListener("click", imagePrecedente);
            btnNextModale.addEventListener("click", imageSuivante);
            btnFermerModale.addEventListener("click", function (e) {
                e.stopPropagation();
                fermerModale();
            });
            modale.addEventListener("click", function (e) {
                if (e.target === modale) fermerModale();
            });
            document.addEventListener("keydown", gestionnaireClavier);
        }

        // Vrai <button> autour de l'image : Entrée et Espace marchent sans rien ajouter
        const boutonsSlide = track.querySelectorAll(".carrousel-slide-btn");
        boutonsSlide.forEach((bouton, index) => {
            bouton.addEventListener("click", () => ouvrirModale(index));
        });

        // Navigation clavier des flèches : restreinte au focus dans le carrousel
        document.addEventListener("keydown", (e) => {
            if (modaleOuverte) return;
            if (!carrousel.contains(document.activeElement)) return;
            if (e.key === "ArrowRight") slideSuivant();
            if (e.key === "ArrowLeft") slidePrecedent();
        });

        // Vignettes : la dernière ouvre le plein écran quand il reste des images à voir
        boutonsVignette.forEach((bouton, k) => {
            bouton.addEventListener("click", () => {
                const index = indexVignette(k);
                if (avecReste && k === 2) ouvrirModale(index);
                else allerASlide(index);
            });
        });

    }

    const projetLinkContainer = document.getElementById("projet-link");

    if (projetLinkContainer) projetLinkContainer.innerHTML = "";

    if (projetLinkContainer) {
        // `liens` porte tous les liens externes, chacun avec son libellé : un second
        // « Voir le projet en ligne » ne dirait pas où il mène.
        if (Array.isArray(projets[projetId].liens)) {
            projets[projetId].liens.forEach(function (lien) {
                const estGithub = lien.url.includes("github.com");

                const a = document.createElement("a");
                a.href = lien.url;
                a.target = "_blank";
                a.rel = "noopener noreferrer";

                const icone = document.createElement("i");
                icone.classList.add(estGithub ? "fab" : "fas", estGithub ? "fa-github" : "fa-external-link-alt");
                icone.setAttribute("aria-hidden", "true");
                a.appendChild(icone);
                a.append(" " + lien.libelle);

                projetLinkContainer.appendChild(a);
            });
        }

        // Visible seulement s'il y a effectivement quelque chose dedans
        if (projetLinkContainer.children.length > 0) {
            projetLinkContainer.removeAttribute('hidden');
        } else {
            projetLinkContainer.setAttribute('hidden', '');
        }
    }

    // La fiche est complète : elle peut s'afficher sans que rien ne bouge (voir projet-details.css)
    if (detailsWrap) detailsWrap.classList.add("est-rempli");
}