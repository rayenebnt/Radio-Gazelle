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
| [`prompts/01-maquette.md`](prompts/01-maquette.md) | Prompt de la maquette, à copier-coller dans l'outil IA | Prêt |
| `prompts/02-developpement.md` | Prompt de réalisation du site | À venir |

## Utiliser le prompt de maquette

1. Copier **tout** le fichier `prompts/01-maquette.md` (sur GitHub : bouton « Copy raw file »).
2. Joindre le visuel du client (l'image des studios) et son logo s'il est disponible. Ils ne sont pas versionnés ici, car le dépôt est public.
3. Coller dans l'outil : Claude, v0, Lovable ou Bolt pour un prototype codé ; Figma Make ou Stitch pour des frames. Le prompt indique à l'outil dans quel ordre avancer s'il ne peut pas tout produire d'un coup.
4. En rendez-vous client, utiliser le **panneau de démonstration** de la maquette : modes Ramadan et Aïd, version arabe, Mode Facile, simulation de l'adhan…

La maquette montre la vision complète, pour faire rêver le client. Le phasage proposé ci-dessous servira au devis et au prompt de développement.

## Idées pour captiver la communauté

Phase proposée : **MVP** = lancement · **V2** = dans les mois qui suivent · **V3** = vitrine innovation.

### Le multi-direct, rendu spectaculaire
- **La Régie** (accueil) : les 4 directs visibles d'un coup, vumètres animés, zapping en un clic. Directement inspirée du visuel du client. **MVP**
- **Lecteur persistant** dont la couleur suit la chaîne écoutée. **MVP**
- **Économie de données** : flux bas débit pour les auditeurs au bled ou en 4G limitée. **MVP**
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
- **Messages vocaux** enregistrés depuis le site, comme sur WhatsApp : pour ceux qui préfèrent parler plutôt qu'écrire, en darija ou en kabyle. **V2**
- **Débat interactif** : sondages en direct, questions de l'audience votées. **V2**
- **Top Gazelle** et **Talents des quartiers** : les jeunes déposent leur son, la communauté vote, le gagnant passe à l'antenne. **V2**
- **Soirs de match** (OM, Fennecs, Lions de l'Atlas, Aigles de Carthage) : émission spéciale, score en direct, mur des supporters. **V2**

### Marseille ↔ bled
- **Le bled en direct** : heure, météo, taux de change officiels. **V2**
- **Carte « On vous écoute depuis… »** : Marseille, Oran, Tunis, Casablanca, Montréal… **V2**
- **Vos droits, vos démarches** et infos des consulats. **V2**
- **Carte des quartiers** de Marseille : reportages, associations, événements. **V2**
- **Mode Traversée** (l'été) : départs des ferries du port de Marseille vers le Maghreb, conseils, dédicaces « Bon voyage ». **V3**

### Transmission et patrimoine
- **Site en français et en arabe (RTL)** **MVP**, **tamazight** **V2**, et **Yennayer** (nouvel an amazigh) mis à l'honneur.
- **Le mot du jour** en darija et en tamazight, avec la prononciation, pour que les jeunes gardent la langue des parents. **V2**
- **Contes de Djeha** pour les enfants, proverbe du jour. **V2**
- **Mémoire des Chibanis** : archives orales interactives. **V3**

### Inclusion et financement
- **Mode Facile** pour les anciens : 4 gros boutons, la prière, rien d'autre. **MVP**
- **Soutenir** (dons, adhésion) et **espace annonceurs** (kit média). **MVP**
- **Commerces partenaires** (annuaire). **V2**

## À valider avec le client

- **Noms des chaînes** : sur le visuel, l'écran « Nos antennes en direct » liste « Webradio Culture / Social / Débats », alors que les studios indiquent Culture & Patrimoine (98 FM), Social & Solidarité, **Musique & Jeunesse** et Débats & Associations. Le prompt suit les studios et propose : Gazelle 98 FM, Gazelle Solidarité, Gazelle Musique, Gazelle Débats.
- **Une couleur par chaîne** (vert, bleu, rouge, safran) au lieu de l'alternance rouge/vert du visuel.
- **Nom arabe** de la radio (راديو غزالة dans le prompt) et relecture des textes arabes.
- **Langues** au lancement : français et arabe ? Tamazight ?
- **Prière** : méthode de calcul ou mosquée de référence ; voix d'adhan (droits des enregistrements).
- **Statut** (associatif ?) pour les dons, et politique publicitaire.
- **Modération** des dédicaces, des vocaux et des avis de décès.
- **À récupérer** : logo vectoriel, photos des studios et des animateurs, vraie grille des programmes, adresses des flux audio.

## Dates à garder en tête

- **Yennayer 2977** : 12–14 janvier 2027.
- **Ramadan 1448** : vers le 8 février 2027, le moment fort de l'année pour une radio communautaire. Si le planning le permet, viser une mise en ligne du MVP (directs, prière et adhan, mode Ramadan) avant cette date.
- **Aïd al-Fitr** : vers le 9-10 mars 2027.

Dates lunaires sous réserve de l'observation de la lune.
