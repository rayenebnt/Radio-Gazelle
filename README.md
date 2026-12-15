# Radio Gazelle — nouveau site web

Site de **Radio Gazelle** (98 FM, Marseille), radio de la communauté maghrébine : **4 directs simultanés** (l'antenne 98 FM et 3 webradios thématiques), horaires de prière et adhan, participation des auditeurs.

| Studio | Antenne | Thématique |
|---|---|---|
| 1 | 98 FM | Culture & Patrimoine |
| 2 | Webradio 1 | Social & Solidarité |
| 3 | Webradio 2 | Musique & Jeunesse |
| 4 | Webradio 3 | Débats & Associations |

## Contenu du dépôt

| Fichier | Rôle | État |
|---|---|---|
| [`maquette/index.html`](maquette/index.html) | Maquette interactive, en un seul fichier à ouvrir dans un navigateur | Prête |
| [`maquette/src/`](maquette/src) et [`maquette/build.mjs`](maquette/build.mjs) | Sources de la maquette et script qui génère le fichier unique | — |
| [`propositions/direction-artistique.html`](propositions/direction-artistique.html) | Planche de propositions pour la refonte visuelle : 3 pistes (couleurs, typographies, fonds), vocabulaire, recommandation | Piste A retenue et appliquée à la maquette |
| [`prompts/01-maquette.md`](prompts/01-maquette.md) | Prompt de la maquette, à copier-coller dans l'outil IA | Prêt |
| `prompts/02-developpement.md` | Prompt de réalisation du site | À venir |

## Ouvrir et présenter la maquette

1. Télécharger `maquette/index.html` (sur GitHub : bouton « Download raw file ») et l'ouvrir dans Chrome, Edge, Firefox ou Safari. Il fonctionne hors ligne et sans installation : polices, icônes et illustrations sont incluses dans le fichier.
2. La languette **Démo**, sur le bord gauche de l'écran, ouvre le panneau de démonstration : langue (français, arabe), saisons (Ramadan, Aïd, Yennayer, soir de match), Mode Facile, thème sombre, adhan, animations réduites, simulations (heure de la prière, dédicace entrante, flash info) et heure simulée.
3. Déroulé conseillé en rendez-vous client :
   - **Accueil** : le panneau « Choisissez votre antenne » dès le premier écran, sur ordinateur comme sur mobile. À l'arrivée, les 4 antennes entrent l'une après l'autre ; chacune a son onde, qui court jusqu'au point « maintenant » de l'émission. Un clic sur ▶ et la radio démarre : l'onde s'anime pleinement, la surbrillance glisse d'une antenne à l'autre. Zapper ensuite avec les touches 1 à 4 (Espace : lecture / pause). Plus bas : la prochaine prière, l'actualité, la communauté, les podcasts, l'agenda et le bandeau annonceurs.
   - **Lecteur plein écran** (flèche du mini-lecteur) : l'écoute immersive, en sombre. Dédicaces et chat, sous-titres en direct (bêta), retour en arrière dans le direct, minuteur, caméra du studio.
   - **Démo → « Simuler l'heure de la prière »** : 4 secondes plus tard, le direct baisse en fondu et la fenêtre de l'adhan s'ouvre.
   - **Démo → Ramadan, puis العربية** : la barre du haut affiche l'iftar et l'imsak, un bloc Ramadan apparaît sur l'accueil ; puis le site passe en arabe, de droite à gauche.
   - **Démo → Thème sombre** : le même site, en version nuit (option de l'auditeur).
   - **Démo → Mode Facile** : la version pour les anciens.
4. Liens directs : ajouter ces paramètres après `index.html`.

| Paramètre | Effet |
|---|---|
| `?lang=ar` | Arabe (de droite à gauche) |
| `?season=ramadan` (ou `aid`, `yennayer`, `match`) | Saison ou événement |
| `?theme=dark` | Thème sombre |
| `?facile=1` | Mode Facile |
| `?demo=1` | Panneau de démonstration ouvert |
| `?play=1&ch=musique` | Lecture lancée sur une antenne : `98fm`, `solidarite`, `musique` ou `debats` |
| `?time=17:02` | Heure simulée (ici, deux minutes avant le Maghrib) |

Les paramètres se combinent (`index.html?season=ramadan&lang=ar&time=17:02`). Pour ouvrir une page précise, ajouter son adresse à la fin : `#/priere`, `#/programmes`, `#/communaute`, `#/podcasts`, `#/annonceurs`, `#/design-system`…

### Ce qui est simulé

- **Le son** : aucun flux réel. La lecture est représentée par les égaliseurs et l'onde du lecteur.
- **L'heure** : la maquette démarre le lundi 14 décembre 2026 à 13:34 (5 Rajab 1448), heure de Marseille, et l'horloge avance normalement.
- **Les horaires de prière** sont calculés (méthode UOIF 12°, modifiable sur la page Prière). À comparer avec ceux de la mosquée de référence.
- **Les contenus** (émissions, animateurs, actualités, dédicaces, audiences, météo) sont fictifs.
- **Les formulaires, partages et téléchargements** affichent une confirmation sans rien envoyer. Deux exceptions : « Ajouter à mon agenda » télécharge un vrai fichier `.ics`, et le calendrier du mois s'imprime (ou s'enregistre en PDF).

### À faire valider avant de diffuser la maquette

- **Arabe** : l'interface commune, l'accueil, la page Direct et la plupart des fenêtres sont traduits ; les autres pages restent en français, avec une mention. Relecture par un arabophone indispensable.
- **Textes religieux** : aucun verset ni douaa n'a été inventé. Les emplacements portent « [Texte fourni par la radio] ».
- **Visuels** : logo provisoire (gazelle vectorielle). Une photo de Marseille provisoire, sur la page À propos (Notre-Dame-de-la-Garde), sous licence CC BY-SA 3.0 : le crédit est affiché sous la photo et dans le pied de page (détail dans `maquette/photos/CREDITS.txt`). Les studios et les animateurs ont des visuels d'attente (initiales, pictogrammes) en attendant les vraies photos.
- **Le proverbe du jour** est marqué « à valider », le montant de la Zakat al-Fitr est à annoncer.

### Modifier la maquette

Les sources sont dans `maquette/src/` : données dans `js/data.js`, traductions dans `js/i18n.js`, styles dans `css/`. Après une modification, régénérer le fichier unique (Node.js 18 ou plus récent) :

```bash
node maquette/build.mjs
```

Polices incluses : Fraunces, Inter, Noto Naskh Arabic, et IBM Plex Sans Arabic, sous licence SIL Open Font License (voir `maquette/fonts/LICENSES.txt`).

## Direction artistique : piste A « Rives »

Retenue sur la planche de propositions, appliquée à toute la maquette (la page `#/design-system` la récapitule).

- **Couleurs** : une couleur de marque, le bleu Méditerranée (`#0B5A86`), des neutres (blanc, écume, encre) et une touche de soleil (`#F2B441`) pour la prochaine prière et les temps forts. Le rouge est réservé au voyant « En direct ». Les couleurs des 4 antennes ne servent que de repères discrets : pastille, étiquette, pochette, jamais de grands aplats.
- **Typographies** : deux familles, Fraunces pour les titres (graisse modérée) et Inter pour le texte, avec leurs équivalents arabes (Noto Naskh Arabic, IBM Plex Sans Arabic). Pas d'écriture manuscrite.
- **Fonds** : une seule zone, en haut de chaque page, qui mêle le ciel en dégradé « horizon », le motif au trait et la mer (le même motif en perspective 3D, qui avance doucement), avec un soleil posé sur l'horizon : plus orangé pendant le Ramadan, une lune en thème sombre. La barre du haut, le menu et le fil Gazelle sont posés dessus. Ailleurs, des fonds unis ; le motif revient dans le pied de page ; les photos vont dans les contenus.
- **Prise en main** : les 4 antennes et leurs boutons ▶ dès le premier écran ; un en-tête allégé (un seul bouton, « Écouter le direct ») ; le fil Gazelle affiche un message à la fois, qui bascule toutes les 6 secondes (boutons « message suivant » et pause).
- **Écoute** : le lecteur plein écran passe en sombre, pour une écoute immersive. Un thème sombre complet est proposé en option.
- **Ton** : phrases en minuscules, badges seulement quand ils informent (« En direct », « Nouveau »), « Maghreb » partout. Les vœux restent (Ramadan Moubarak, Saha Aïdkoum…).

## Animations et performances

Du motion design et des touches de 3D, sans alourdir le site :

| Animation | Technique |
|---|---|
| **Choisissez votre antenne** : chaque antenne a sa signature, une onde dans sa couleur qui court sur la partie écoulée de l'émission, jusqu'au point « maintenant » (98 FM : une houle lente ; Solidarité : une respiration douce ; Musique : des battements ; Débats : la parole, des syllabes et des silences). Au repos les ondes sont basses, elles se réveillent au survol ; l'antenne écoutée s'anime pleinement (amplitude, écho à contre-courant, pulsation à son tempo, point « maintenant » qui bat) | CSS (ondes en masques SVG), calculé par la carte graphique |
| La surbrillance de l'antenne choisie glisse d'une ligne à l'autre comme une goutte (le bord avant part le premier) ; ▶ devient pause en tournant, avec une onde de choc ; « En direct » laisse place à « En écoute » ; les compteurs d'auditeurs glissent d'un cran quand ils changent | Web Animations (JavaScript), seulement au geste |
| Entrée en scène, une fois par visite : le panneau monte, les antennes arrivent l'une après l'autre, les barres se tracent, les ondes s'allument, les compteurs défilent | CSS, compteurs en JavaScript (1,3 s) |
| Mer de motifs en perspective, en haut de chaque page | CSS, calculée par la carte graphique |
| Fil Gazelle : bascule 3D d'un message à l'autre | CSS, toutes les 6 secondes |
| Mer du lecteur plein écran, qui avance quand le son joue | CSS (4 vagues SVG) |
| Cartes qui s'inclinent légèrement sous la souris | CSS, ordinateur uniquement |
| Fondu entre les pages | View Transitions, si le navigateur les connaît |

Garde-fous : animations en `transform` et `opacity` uniquement ; aucune boucle d'animation permanente en JavaScript ; rien ne tourne hors de l'écran ni dans un onglet caché ; rien ne s'anime, même en pause, dans un élément caché (sinon le navigateur recalcule la page à chaque image) ; l'avancée des ondes (un demi-pixel) est mise à jour toutes les 10 secondes, sans transition ; « Réduire les animations » (réglage de l'appareil ou panneau de démo) fige tout ; aucune bibliothèque externe, environ 10 Ko compressés pour tout le code des animations.

Mesures (Chrome sans accélération graphique, le cas le plus défavorable), part du fil principal occupée, processeur normal puis ralenti 4 fois comme sur un téléphone d'entrée de gamme :

| Situation | Normal | Ralenti ×4 |
|---|---|---|
| Accueil, à l'arrivée (entrée en scène des antennes, 3 secondes une seule fois) | 4,9 % | 18 % |
| Accueil, ensuite (mer de motifs, ondes des antennes, fil Gazelle) | 1 % | 5,7 % |
| Accueil, une antenne en écoute | 1,2 % | 5 % |
| Page Programmes | 0,4 % | 0,5 % |
| Lecteur plein écran, en lecture | 2 % | 7 % |
| Animations réduites | 0,1 % | 0,6 % |

Aucune tâche longue (plus de 50 ms) dans ces situations.

## Utiliser le prompt de maquette dans un autre outil

1. Copier **tout** le fichier `prompts/01-maquette.md` (sur GitHub : bouton « Copy raw file »).
2. Joindre le visuel du client (l'image des studios) et son logo s'il est disponible. Ils ne sont pas versionnés ici, car le dépôt est public.
3. Coller dans l'outil : Claude, v0, Lovable ou Bolt pour un prototype codé ; Figma Make ou Stitch pour des frames. Le prompt indique à l'outil dans quel ordre avancer s'il ne peut pas tout produire d'un coup.
4. En rendez-vous client, utiliser le **panneau de démonstration** de la maquette : modes Ramadan et Aïd, version arabe, Mode Facile, simulation de l'adhan…

La maquette montre la vision complète, pour faire rêver le client. Le phasage proposé ci-dessous servira au devis et au prompt de développement.

## Idées pour captiver la communauté

Phase proposée : **MVP** = lancement · **V2** = dans les mois qui suivent · **V3** = vitrine innovation.

### Le multi-direct, rendu spectaculaire
- **Les 4 directs** dès le premier écran de l'accueil : un panneau des 4 antennes, avec l'émission en cours, sa progression (l'onde propre à chaque antenne) et l'écoute en un clic. **MVP**
- **Mini-lecteur persistant** et **lecteur plein écran** immersif. **MVP**
- **Économie de données** : flux bas débit pour les auditeurs au Maghreb ou en 4G limitée. **MVP**
- **Retour dans le direct** (jusqu'à 2 h) et « reprendre l'émission depuis le début ». **V2**
- **Sous-titres IA en direct** avec traduction FR ⇄ AR, et **transcriptions** des podcasts dans lesquelles on peut chercher. **V3**
- **Radio filmée** (caméra studio) pour les grandes émissions. **V3**

### Spiritualité
- **Horaires de prière et adhan**, désactivé par défaut : quand l'auditeur l'active, le direct baisse en fondu pendant l'adhan puis reprend. Calendrier du mois en PDF, date hégirienne. **MVP**
- **Mode Ramadan** : comptes à rebours de l'iftar et de l'imsak, Imsakiya, grille spéciale, recettes du ftour, iftars solidaires, Zakat al-Fitr. **MVP**
- **Mode Aïd** : cartes de vœux personnalisées à partager sur WhatsApp, en formules algérienne, marocaine et tunisienne. De la visibilité gratuite pour la radio. **V2**
- **Qibla, mosquées de Marseille et horaires de la Joumou'a.** **V2**
- **Khatma collective** : la communauté termine ensemble la lecture du Coran, hizb par hizb. **V2**

### Participation
- **Dédicaces** : formulaire, mur en direct, mention « Lue à l'antenne ». Le grand classique des radios communautaires, en version moderne. **MVP**
- **Le carnet** : « Mabrouk ! » (naissances, mariages, diplômes, retour du Hajj) et avis de décès, modérés par la radio. **MVP**
- **Messages vocaux** enregistrés depuis le site, comme sur WhatsApp : pour ceux qui préfèrent parler plutôt qu'écrire, en arabe ou en darija. **V2**
- **Débat interactif** : sondages en direct, questions de l'audience votées. **V2**
- **Top Gazelle** et **Talents des quartiers** : les jeunes déposent leur son, la communauté vote, le gagnant passe à l'antenne. **V2**
- **Soirs de match** (OM, Fennecs, Lions de l'Atlas, Aigles de Carthage) : émission spéciale, score en direct, mur des supporters. **V2**

### Les quartiers et l'entraide
- **Vos droits, vos démarches** et infos des consulats. **V2**
- **Carte des quartiers** de Marseille : reportages, associations, événements. **V2**

### Transmission et patrimoine
- **Site en français et en arabe (RTL)** **MVP**, et **Yennayer** (nouvel an amazigh) mis à l'honneur.
- **Le mot du jour** en darija, avec la prononciation, pour que les jeunes gardent la langue des parents. **V2**
- **Contes de Djeha** pour les enfants, proverbe du jour. **V2**
- **Mémoire des Chibanis** : archives orales interactives. **V3**

### Inclusion et financement
- **Mode Facile** pour les anciens : 4 gros boutons, la prière, rien d'autre. **MVP**
- **Espace annonceurs** (kit média) et bandeau partenaires sur l'accueil. **MVP**
- **Commerces partenaires** (annuaire). **V2**

## À valider avec le client

- **Noms des chaînes** : sur le visuel, l'écran « Nos antennes en direct » liste « Webradio Culture / Social / Débats », alors que les studios indiquent Culture & Patrimoine (98 FM), Social & Solidarité, **Musique & Jeunesse** et Débats & Associations. Le prompt suit les studios et propose : Gazelle 98 FM, Gazelle Solidarité, Gazelle Musique, Gazelle Débats.
- **Couleurs** : une seule couleur de marque (bleu Méditerranée) ; les couleurs des chaînes (bleu, vert d'eau, terre cuite, ocre) servent seulement de repères.
- **Photos** : celle de la maquette est provisoire (licence CC BY-SA 3.0, crédit obligatoire). Prévoir une séance photo : studios, équipe, auditeurs, quartiers.
- **Nom arabe** de la radio (راديو غزالة dans le prompt) et relecture des textes arabes.
- **Prière** : méthode de calcul ou mosquée de référence ; voix d'adhan (droits des enregistrements).
- **Statut** (associatif ?) et politique publicitaire.
- **Modération** des dédicaces, des vocaux et des avis de décès.
- **À récupérer** : logo vectoriel, photos des studios et des animateurs, vraie grille des programmes, adresses des flux audio.

## Dates à garder en tête

- **Yennayer 2977** : 12–14 janvier 2027.
- **Ramadan 1448** : vers le 8 février 2027, le moment fort de l'année pour une radio communautaire. Si le planning le permet, viser une mise en ligne du MVP (directs, prière et adhan, mode Ramadan) avant cette date.
- **Aïd al-Fitr** : vers le 9-10 mars 2027.

Dates lunaires sous réserve de l'observation de la lune.
