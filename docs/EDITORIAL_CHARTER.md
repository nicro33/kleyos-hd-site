# Charte Éditoriale, Méthode & Architecture — `humandesign.kleyos.com`

> **Document de référence permanent** du dépôt `kleyos-hd-site`. Toute création, révision ou industrialisation de fiches éditoriales et de leurs exports JSON `ref-data` doit respecter strictement ce cadre.

---

## 1. Contexte technique, Design System & DevOps

### Stack & déploiement
- **Dépôt :** `kleyos-hd-site` (Astro 5 + `@astrojs/mdx` + `@astrojs/sitemap` + Tailwind CSS v4).
- **Aperçu local :** `npm run dev` → `http://localhost:4322/fr/`.
- **Build & audit informatif (non bloquant) :** `npm run build && npm run check:seo` → met à jour `reports/seo-audit.json` (à relire au début de chaque lot pour corriger les alertes en continu).
- **CI/CD automatique (`.github/workflows/deploy-firebase.yml`) :** tout `git push origin main` exécute `npm run build`, `npm run check:seo`, puis déploie sur Firebase Hosting (`humandesign-kleyos.web.app` / `humandesign.kleyos.com`) en conservant les `rewrites` `/app/**` et `/api/**` vers Cloud Run (`kleyos-hd-prod`, `europe-west1`).
- **Flux Git simple (sans Pull Requests) :** travailler sur la branche locale `dev` pendant la relecture sur `localhost:4322` ; fusionner et pousser sur `main` uniquement après validation explicite du lot.

### Sources techniques brutes (lecture seule)
Les fichiers de `/Users/nicolas/git/kleyos-hd/src/references/` (`hd_topology.json`, `hd_main.json`, `hd_semantics.json`, `hd_gates_lines.ts`, `incarnation_crosses.json`, `hd_tones.json`, `hd_colors.json`, `hd_bases.json`, `wisdom_gates.ts`) servent de **référence topologique et structurelle uniquement**.
- **Règle de sécurité éditoriale :** ces fichiers historiques peuvent contenir des approximations factuelles, du tutoiement ou un vocabulaire ésotérique (*« Inspiration Divine »*, *« Siddhi »*, *« mission d'âme »*). **Ne jamais les recopier tels quels.**
- **Source de vérité topologique :** `hd_topology.json` fait foi pour le mapping exact des 64 Portes vers leurs 9 Centres parents et pour les 36 Canaux en ordre numérique croissant (`{min}-{max}`).

### Charte graphique & composants CSS (`src/styles/kleyos.css`)
`src/styles/kleyos.css` est la source unique de vérité cross-app (partagée avec `kleyos.com`, `/app`, `oracle.kleyos.com` et `songs.kleyos.com`) :
- **Palette officielle (`color-scheme: light`) :**
  - Fond principal : `--kleyos-cream` (`#FAF6F0`)
  - Surface carte : `--kleyos-cream-surface` (`#FFFFFF`) + bordure `#E5DAC9`
  - Texte principal & CTA primaire : `--kleyos-green` (`#26443E`)
  - Accent chaud, H3, sourcils (`eyebrow`), liens éditoriaux : `--kleyos-terracotta` (`#C26D4A`)
  - Bordures premium & accents dorés : `--kleyos-gold` (`#D7B88C`) / `--kleyos-amber` (`#E2C288`)
  - Texte secondaire & métadonnées : `--kleyos-sage-dark` (`#5A724E`) / `--kleyos-sage` (`#8CA17D`)
- **Classes éditoriales obligatoires :**
  - `.kleyos-prose` : longue lecture (`68ch`, `line-height: 1.72`, titres serif).
  - `.kleyos-callout-brief` : encadré **« En bref »** en tête de fiche (bordure gauche verte 4px).
  - `.kleyos-callout-cartesian` : encadré **« Écho en psychologie moderne »** ou note méthodologique (bordure gauche terracotta 4px).
  - `.kleyos-card` : cartes comparatives et cartes de maillage.
  - `.kleyos-faq-item` / `<details>` : FAQ accordéon native (0 JS).
  - `.kleyos-popover`, `.kleyos-drawer`, `.kleyos-bottom-sheet` : conteneurs In-App alimentés par `public/ref-data/fr/.../*.json`.

---

## 2. Charte éditoriale, Vocabulaire Kleyos & SEO

### Principes fondamentaux
1. **Posture « Dogmatic Cartesian Friendly » :** ton pédagogue, rassurant, empirique et non péremptoire. Chaque fiche se présente comme un **mode d'emploi intérieur composé d'hypothèses observables**, jamais comme une étiquette figée ni une vérité révélée.
2. **Séquence obligatoire « Vécu interne → Hypothèse observable → Nomination » :** toujours ouvrir sur ce que la personne ressent et observe concrètement dans son corps, son énergie, ses décisions ou ses relations, puis formuler l'hypothèse avant d'introduire le nom Human Design.
   - *Formule signature :* « On pourrait considérer que [mécanisme observable]. On appellerait ce phénomène **[nom fonctionnel]**, et la carte Human Design distingue différentes variantes que vous pouvez tester dans votre quotidien pour juger par vous-même. »
3. **Vouvoiement strict (`vous`) :** sur l'ensemble du site public (`humandesign.kleyos.com/fr/...`), les FAQ et les exports JSON `ref-data`.
4. **Zéro ésotérisme & bannissement total de « IA » :** aucun mot mystique et aucune mention de « IA » ou d'« intelligence artificielle » dans tout contenu grand public.

### Vocabulaire Kleyos impératif
| À proscrire / Terme classique | Terme Kleyos acté | Règle d'usage |
| :--- | :--- | :--- |
| Croix d'incarnation | **Thème de vie** | Ajouter 1 fois par fiche la micro-note SEO : *(appelé « Croix d'Incarnation » dans la terminologie classique)* |
| Synthèse IA / Rapport IA / Analyse IA | **Synthèse de la carte** | Bannissement absolu de « IA », « I.A. », « intelligence artificielle », « LLM », « prompt » côté utilisateur |
| App / Outil IA / Dashboard | **Mon espace** *(ou Calculer ma carte)* | Utilisé sur tous les liens et CTA vers `/app` |

### Glossaire complet de traduction anti-ésotérique

#### Concepts mécaniques fondamentaux
| Terme classique HD | Terme fonctionnel Kleyos (prioritaire) | Traduction expérientielle |
| :--- | :--- | :--- |
| Type énergétique | **Mode de gestion d'énergie / Profil de fonctionnement** *(Type)* | Façon dont l'endurance réagit face à l'effort, au repos et à l'initiative |
| Stratégie | **Mode d'engagement / Stratégie pratique** | Manière la plus fluide d'aborder une proposition ou un projet |
| Autorité intérieure | **Mécanisme de décision / Repère décisionnel** *(Autorité)* | Comment distinguer un « oui » solide d'un choix pris sous pression mentale |
| Signature | **Indicateur de fluidité** *(Signature)* | Ressenti concret qui confirme qu'un engagement convient (satisfaction, paix, succès, surprise) |
| Non-Soi (*Not-Self*) | **Indicateur de friction / signal de tension** *(Non-Soi)* | Signal précoce indiquant que l'on force à contre-courant (frustration, colère, amertume, déception) |
| Aura | **Dynamique d'interaction / Mode de présence relationnelle** | Effet concret de votre posture dans un échange, une réunion ou un lien |
| Conditionnement | **Sensibilité au contexte / Influence de l'entourage** | Ce que l'on absorbe ou amplifie temporairement au contact d'un groupe ou d'un lieu |
| Centre défini | **Fonctionnement stable / Constant** *(défini)* | Mécanique qui opère de manière régulière, peu dépendante du contexte |
| Centre non-défini / ouvert | **Zone modulable / Sensible au contexte** *(non-défini)* | Zone adaptable, réceptive à l'ambiance extérieure et propice au recul |
| Définition | **Architecture de liaison interne** *(Définition)* | Si vos zones stables fonctionnent d'un seul bloc ou en plusieurs pôles reliés par le contexte |
| Porte | **Facette comportementale / Dynamique spécifique** *(Porte N)* | Nuance précise d'attention, de réaction ou d'expression au quotidien |
| Porte suspendue (*Hanging gate*) | **Porte activée seule / Pôle en recherche de complémentarité** | Dynamique présente d'un côté qui s'active pleinement face à son pôle partenaire |
| Canal | **Pont fonctionnel durable** *(Canal X-Y)* | Connexion stable entre deux fonctions créant un réflexe ou un talent récurrent |
| Ombre / Cadeau / Siddhi | **Sous pression (en tension) / À l'équilibre (fluide)** | Ne jamais réutiliser *Ombre* ni *Siddhi* |
| Circuit Individuel | **Dynamique individuelle** *(autonomie, singularité, innovation)* | Fonctionner selon son propre tempo et ouvrir de nouvelles voies |
| Circuit Tribal | **Dynamique d'entraide et d'engagement** *(proximité, accords)* | Construire des engagements concrets et soutenir un cercle proche |
| Circuit Collectif | **Dynamique de partage et de transmission** *(analyse ou expérience)* | Modéliser des tendances ou transmettre des retours d'expérience au plus grand nombre |
| Variables / Flèches | **Paramètres cognitifs et environnementaux** *(Flèches)* | Préférences d'assimilation, de cadre, de regard et de motivation |

#### Traduction des 6 lignes des Profils
| Ligne classique | Traduction fonctionnelle Kleyos | Micro-note autorisée |
| :--- | :--- | :--- |
| Ligne 1 — Investigateur | **Besoin de bases solides / Exploration approfondie** | *(Ligne 1, dite « Investigateur »)* |
| Ligne 2 — Ermite | **Talent naturel & besoin de retrait** | *(Ligne 2, dite « Ermite »)* |
| Ligne 3 — Martyr | **Apprentissage par essais et ajustements / Expérimentateur** | *(Ligne 3, appelée « Martyr » dans la terminologie classique)* |
| Ligne 4 — Opportuniste | **Force du réseau proche / Relations de confiance** | *(Ligne 4, appelée « Opportuniste » dans la terminologie classique)* |
| Ligne 5 — Hérétique | **Résolution pratique & gestion des attentes extérieures** | *(Ligne 5, appelée « Hérétique » dans la terminologie classique)* |
| Ligne 6 — Modèle | **Maturation en trois temps & recul d'expérience** | *(Ligne 6, dite « Modèle »)* |

#### Liste noire lexicale (contrôlée par `scripts/check-seo.mjs`)
- **Anti-ésotérisme & anti-marques propriétaires :** `vibration`, `vibrations`, `destinée cosmique`, `mission sacrée`, `énergies subtiles`, `éveil spirituel`, `âme sacrée`, `karmique`, `fréquence vibratoire`, `champ quantique`, `alignement cosmique`, `mission d'âme`, `siddhi`, `inspiration divine`, `amour universel`, `vérité absolue`, `destin tout tracé`, `programmation divine`, `aura magnétique`, `gene keys`, `quantum human design`.
- **Anti-IA :** `intelligence artificielle`, `synthèse ia`, `analyse ia`, `assistant ia`, `généré par ia`, `llm`, `prompt` + détection mot entier `/\bi\.?a\.?\b/i` sur le texte visible.

---

## 3. Positionnement multi-courants & Structure d'une fiche Kleyos

Kleyos ne s'affilie à **aucune école unique** et ne reprend aucune terminologie propriétaire déposée. La voix Kleyos synthétise les forces des 5 courants majeurs :

| Courant | Ce que Kleyos retient | Ce que Kleyos écarte |
| :--- | :--- | :--- |
| **1. Originel (Ra Uru Hu / IHDS)** | **Rigueur mécanique** (centres moteurs, circuits, hiérarchie d'Autorité, topologie exacte). | Ton fataliste, vocabulaire dur (*Martyr*, *Non-Soi* sans explication) et jargon cosmologique. |
| **2. Approche évolutive (Richard Rudd)** | **Lecture en spectre observable** (*sous pression / crispé* ↔ *à l'équilibre / fluide*). | Lyrisme mystique et marques/termes propriétaires (*Gene Keys*, *Siddhi*, *Ombre*). |
| **3. Approches modernes (Karen Curry Parker)** | **Langage constructif, non-déterministe et orienté ressources.** | Jargon *New Age* ou positivité lisse masquant les frictions réelles (effet Barnum). |
| **4. Approche appliquée / BG5** | **Ancrage concret** : travail, prise de décision, rythme d'énergie, dynamiques relationnelles. | Réduction exclusivement orientée performance business. |
| **5. Systémique / Vulgarisation (Chetan Parkyn, 64keys)** | **Pédagogie modulaire, claire et structurée** adaptée au web et aux tiroirs In-App. | Simplification excessive perdant la cohérence mécanique inter-fiches. |

### Grille type d'une fiche « Mode d'emploi intérieur »
1. **En-tête (`header`) :** `eyebrow` catégoriel + `H1` orienté mécanique concrète + chapeau situant l'élément dans la carte (lien Centre/Type).
2. **Encadré « En bref » (`.kleyos-callout-brief`) :** 3 à 4 repères immédiats *(alimente `brief` et `keyPoints` du JSON `ref-data`)*.
3. **Ce qui se passe à l'intérieur :** séquence *vécu interne → hypothèse observable → nomination HD* + rôle mécanique précis.
4. **Signaux observables au quotidien (Spectre) :** grille 2 colonnes `.kleyos-card` contrastant **Sous pression / en tension** vs **À l'équilibre / fluide**, illustrée par des situations réelles (travail, couple, décisions, énergie).
5. **Liens mécaniques dans la carte :** maillage croisé exact vérifié sur `hd_topology.json` (Porte → Centre parent + Canaux partenaires + rôle éventuel dans le **Thème de vie** ; Canal → 2 Portes + 2 Centres + cas de la porte activée seule).
6. **Écho en psychologie moderne *(optionnel, sobre)*** (`.kleyos-callout-cartesian`) : passerelle conceptuelle honnête vers un courant TCC vérifié, uniquement lorsqu'elle éclaire réellement le mécanisme.
7. **Comment l'expérimenter concrètement :** test simple, réversible et observable sur 24 h à 7 jours *(alimente `experiment` du JSON `ref-data`)* + liens *Voir aussi*.
8. **FAQ structurée (2–3 questions) + CTA vers Mon espace (`/app`) :** gérés par `ReferenceLayout.astro` (avec JSON-LD `Article`, `BreadcrumbList` et `FAQPage`).

---

## 4. Protocole dialectique en 2 temps & Banc clinique tournant (10 courants TCC)

### Temps 1 — Table ronde d'experts (avant chaque rédaction)
Chaque concept est confronté entre **5 regards** :
1. **Le Mécanicien HD classique :** rôle fonctionnel précis dans l'architecture de la carte (ce que le mécanisme produit, déclenche, relie ou régule).
2. **L'Analyste des spectres intérieurs :** vécu interne *crispé / sous pression* vs *fluide / ajusté* en français laïque.
3. **Le Praticien pragmatique :** scènes observables du quotidien (décisions, rythme d'énergie, travail, communication, couple).
4. **Le Relecteur cartésien sceptique :** coupe tout jargon, ésotérisme, affirmation péremptoire, récupération pseudo-scientifique ou effet Barnum ; vérifie que le repère est concret et testable.
5. **Le Banc clinique tournant (2 à 3 psychologues cliniciens TCC — approche universitaire / nord-américaine)** sélectionnés selon la nature du concept parmi ces **10 courants** :

| # | Courant TCC moderne | Auteurs clés & concepts de référence | Pertinence privilégiée en HD |
| :--- | :--- | :--- | :--- |
| **1** | **TCC cognitive classique** | *Aaron T. Beck, Judith S. Beck* — pensées automatiques, croyances fondamentales, biais cognitifs | Ajna, Tête, Autorité Mentale, portes d'analyse/doute |
| **2** | **Thérapie des Schémas** | *Jeffrey E. Young* (*Je réinvente ma vie*, *La Thérapie des schémas*) — schémas précoces inadaptés, coping (*soumission / évitement / contre-attaque*) | Cœur/Égo, Centres non-définis, Profils, schémas relationnels |
| **3** | **ACT (Acceptation & Engagement)** | *Steven C. Hayes, Russ Harris* (*Le Piège du bonheur*) — flexibilité psychologique, défusion cognitive, action engagée selon ses valeurs | Types, Autorités, décisions durables, portes de direction (Centre G) |
| **4** | **DBT (Thérapie Comportementale Dialectique)** | *Marsha M. Linehan* — régulation émotionnelle, « Esprit Sage », tolérance à la détresse | Plexus Solaire, Autorité Émotionnelle, canaux émotionnels |
| **5** | **TFC / CFT (Compassion Focused Therapy)** | *Paul Gilbert* — systèmes *menace / quête / apaisement*, sortie de l'autocritique | Cœur/Égo, Racine, Splénique, gestion de la pression & peur de ne pas être assez |
| **6** | **MBCT** | *Zindel Segal, Mark Williams, John Teasdale* — observation décentrée des pensées et sensations corporelles | Tête, Ajna, Réflecteur, déconditionnement par observation |
| **7** | **MCT (Thérapie Métacognitive)** | *Adrian Wells* — métacognition, cycles de rumination, sur-contrôle mental | Tête (61/63/64), Ajna (4/24/47), pression à tout résoudre mentalement |
| **8** | **Activation Comportementale (BA)** | *Neil Jacobson, Christopher Martell* — gestion factuelle de l'énergie, boucles action/fatigue, rythme | Sacral, Générateur, Projecteur, gestion de la fatigue & récupération |
| **9** | **FAP (Psychothérapie Analytique Fonctionnelle)** | *Robert Kohlenberg, Mavis Tsai* — dynamiques interpersonnelles, frontières dans le lien, communication authentique | Gorge, Canaux tribaux (37-40, 19-49, 6-59), Profils ligne 4/5 |
| **10** | **PBT (Process-Based Therapy)** | *Steven C. Hayes & Stefan G. Hofmann* — cartographie de processus dynamiques contextuels (**colonne vertébrale philosophique de Kleyos**) | Méthode globale, Définitions, articulation multi-centres |

*Passerelles complémentaires en sciences cognitives de la décision :* **Antonio R. Damasio** (*L'Erreur de Descartes* — rôle des marqueurs somatiques dans la décision) et **Daniel Kahneman** (*Système 1 / Système 2 : Les deux vitesses de la pensée*).

#### Garde-fous scientifiques impératifs
- **Passerelle honnête, jamais de preuve :** ne jamais suggérer que les TCC ou les neurosciences « valident » ou « prouvent » le Human Design. Formuler rigoureusement : *« En psychologie cognitive / en thérapie des schémas (Jeffrey Young), on observe un mécanisme proche appelé… »*.
- **Dosage sobre :** l'encart *Écho en psychologie moderne* est facultatif et n'apparaît que lorsque le pont éclaire véritablement le fonctionnement décrit.
- **Zéro hallucination bibliographique :** citer exclusivement des auteurs, titres d'ouvrages et URLs vérifiés à 100 %.

### Temps 2 — Restitution éditoriale
- **Fiches pilotes :** afficher explicitement le résumé du dialogue des spécialistes avant la fiche finale pour validation.
- **Lots industriels :** exécuter le débat en amont et livrer directement les fiches finalisées (avec une courte note d'arbitrage uniquement si un choix éditorial délicat s'est posé).

---

## 5. Architecture à 3 niveaux, Slugs, Double format & Contrôle qualité

### Architecture à 3 niveaux, SEO, Maillage, Zéro-404 & Charte Images

#### URL de production & stratégie mots-clés FR (« Human Design » vs « Design Humain »)
- **URL canonique de production :** `https://humandesign.kleyos.com` (confirmée dans `astro.config.mjs`, `ReferenceLayout.astro`, `firebase.json`, `kleyos-portal` et `kleyos-hd`), avec préfixe de langue (`/fr/`, puis `/en/`, `/es/`, `/de/`).
- **Choix lexical FR :** utiliser **« Human Design »** comme expression principale dans les `<title>`, `H1`, URLs et textes (volume de recherche largement majoritaire en francophonie + cohérence directe avec le domaine `humandesign.kleyos.com`), et intégrer **« Design Humain »** comme variante sémantique secondaire naturelle (1 occurrence discrète dans les hubs, la page d'accueil ou les FAQ/méta lorsque c'est fluide) afin de couvrir les deux requêtes sans répétition artificielle ni cannibalisation.
- **Mots-clés principaux dans les balises :** placer systématiquement le concept exact + `Human Design` dans `<title>` (≤ 65 car., ex. `Porte 34 Human Design : autonomie et élan | Kleyos`) et reformuler le bénéfice concret dans `<meta name="description">` (≤ 160 car.).

#### Architecture en silos, liens croisés & liens multilingues
- **Profondeur ≤ 3 clics :** Accueil (`/fr/`) → Pages Hubs de catégories (`/fr/types/`, `/fr/autorites/`, `/fr/centres/`, `/fr/profils/`, `/fr/canaux/`, `/fr/portes/`, `/fr/definitions/`, `/fr/fleches/`) → Fiches unitaires.
- **Maillage interne à 2 couches :**
  1. *Couche topologique automatique (pilotée par `hd_topology.json` + `slugs.json`) :* Porte → Centre parent + 1–3 Canaux reliés + Portes partenaires ; Canal → 2 Portes + 2 Centres + Type/Autorité concerné ; Centre → Portes résidentes + Canaux sortants + Types/Autorités ; Type/Autorité → Centres définissants + comparaison Type voisin.
  2. *Couche contextuelle dans le texte :* 2 à 4 liens naturels à ancres descriptives variées (max 1 lien par cible dans le corps de texte).
- **Liens entre langues disponibles (`hreflang` + sélecteur visible) :**
  - **Oui, fortement recommandé** dès qu'une fiche existe dans plusieurs langues : injecter à la fois les balises `<link rel="alternate" hreflang="..." href="...">` réciproques dans `<head>` (pilotées automatiquement par `src/data/slugs.json`) **et** un discret sélecteur de langue dans le header/footer.
  - **Garde-fou strict :** ne générer un lien ou un `hreflang` vers `en`/`es`/`de` **que si la fiche traduite existe réellement dans le build** (jamais de lien vers une traduction non publiée ou une 404).
- **Budget de crawl & Discover :** fichier `public/robots.txt` autorisant `/fr/`, `/en/`, `/es/`, `/de/` + pointant vers `sitemap-index.xml`, avec `Disallow: /app`, `Disallow: /api/`, `Disallow: /ref-data/` ; balise `<meta name="robots" content="max-image-preview:large">` pour Google Discover.

#### Politique Zéro-404 (4 verrous obligatoires)
1. **Zéro URL codée en dur :** résolution centralisée via `src/lib/links.ts` croisant `src/data/slugs.json` et les Content Collections réellement compilées.
2. **Liens dormants auto-activables (`<RefLink id="...">`) :** si la fiche cible existe dans les Content Collections → `<a href="...">` ; si elle appartient à un lot futur → `<span>` neutre (ou badge *« à paraître »* dans les hubs), sans `href`. Les liens s'activent automatiquement au build dès publication du lot correspondant.
3. **Filet de sécurité dans `scripts/check-seo.mjs` :** scan complet de tous les `<a href="/...">`, `canonicalUrl` des JSON `ref-data` et `<img src>` / `og:image` dans `dist/` (hors rewrites Cloud Run connus). Zéro `broken_internal_link` toléré avant merge `dev` → `main`.
4. **Immutabilité, redirections 301 & `404.astro` :** slugs neutres immuables une fois publiés ; toute modification exceptionnelle impose une redirection `301` dans `firebase.json` ; page `src/pages/404.astro` aux couleurs Kleyos redirigeant vers `/fr/`, les Hubs et **Mon espace**.

#### Charte visuelle des illustrations & Stockage Cloudflare en production
- **Style éditorial Kleyos validé (« Design Humain » incarné) :**
  - **Esthétique :** illustration éditoriale contemporaine à la ligne fine (esprit *The New Yorker* / *Kinfolk* / presse illustrée française) — sobre, adulte, chaleureuse ; ni dessin animé enfantin, ni schéma technique froid, ni imagerie ésotérique.
  - **Mise en scène :** **un personnage humain sobre** (posture expressive, langage corporel incarnant le vécu interne) entouré de **1 à 2 objets symboliques concrets** sur un **fond crème Kleyos uni (`#FAF6F0`)** très aéré (≥ 40 % d'espace négatif) pour se fondre sans rupture dans la charte graphique du site.
  - **Palette stricte :** fond `#FAF6F0`, trait d'encre fine vert forêt (`#26443E`), lavis mats discrets en terracotta (`#C26D4A`), or sable (`#D7B88C`) et sauge (`#8CA17D`).
  - **Zéro texte incrusté dans l'image** → une seule illustration réutilisable à l'identique sur les 4 langues (FR/EN/ES/DE).
- **Spécifications SEO & performance :** format `16:9` (`1200×675` min pour Google Discover et `og:image`), encodage **WebP** (`< 80 Ko`), `width`/`height` explicites (zéro CLS), nom de fichier sémantique (`porte-34.webp`), `alt` descriptif naturel (80–140 car.), injecté automatiquement dans l'en-tête de fiche, `og:image`, `twitter:card="summary_large_image"`, JSON-LD `Article.image`, vignettes des Hubs et champ optionnel `imageUrl` des JSON `ref-data`.
- **Architecture stockage production recommandée (Cloudflare) :**
  - **Stockage : Cloudflare R2** (zéro frais d'egress/bande passante, compatible S3, parfait pour des milliers d'accès images SEO/Discover) derrière un **domaine personnalisé dédié** (ex. `https://media.kleyos.com/hd/...`) avec cache CDN Cloudflare agressif (`Cache-Control: public, max-age=31536000, immutable`).
  - **Option transformation dynamique (facultative) :** Cloudflare Images / Image Transformations (`/cdn-cgi/image/width=800,format=auto/...`) si besoin de variantes responsive automatiques, ou simplement **2 dérivés WebP pré-générés** (`1200×675` hero/OG + `600×338` vignette hub) pour un coût quasi nul.
  - **Découplage propre dans le code Astro :** une variable d'environnement `PUBLIC_MEDIA_BASE_URL` (par défaut vide en local → `/images/ref/...`, puis `https://media.kleyos.com/hd` en prod) + un helper `resolveMediaUrl(path)` afin que le basculement vers Cloudflare R2 se fasse sans modifier aucune fiche MDX.

### Les 3 niveaux de volume
1. **Niveau 1 (~45 fiches fixes fondamentales) :** 5 Types, 7 Autorités, 9 Centres, 12 Profils, 5 Définitions, 4 Flèches, Méthode & Glossaire → Astro Content Collections (MDX) + export JSON auto `/ref-data/fr/...`, indexé Google.
2. **Niveau 2A (100 fiches + Thèmes de vie prioritaires) :** 64 Portes + 36 Canaux pré-générés statiquement par lots contrôlés dans Git/Astro (jamais à la volée), via un template unique par famille + génération auto des JSON `/ref-data/fr/...`.
3. **Niveau 3 (Hors périmètre de ce dépôt) :** synthèses personnelles, Duo/Synastries, Transits × Carte, Porte × Ligne × Planète → généré uniquement à la volée dans `/app` (`kleyos-hd`), derrière login, en cache Firestore et `noindex, nofollow`.

### Conventions de slugs (`src/data/slugs.json` — 145 clés FR / EN / ES / DE)
- Types (`type.*`, 5), Autorités (`authority.*`, 7), Centres (`center.*`, 9), Profils (`profile.*`, 12), Définitions (`definition.*`, 5), Flèches (`arrow.*`, 4), Guides (`guide.*`, 3).
- **Portes (`gate.1` à `gate.64`) :** `portes/porte-{N}` (FR), `gates/gate-{N}` (EN), `puertas/puerta-{N}` (ES), `tore/tor-{N}` (DE).
- **Canaux (`channel.{min}_{max}`, 36) :** ordre numérique croissant strict aligné sur `hd_topology.json` → `canaux/canal-{min}-{max}` (FR), `channels/channel-{min}-{max}` (EN), `canales/canal-{min}-{max}` (ES), `kanaele/kanal-{min}-{max}` (DE).

### Double format synchrone obligatoire
Chaque fiche produit simultanément :
1. **Page HTML statique Astro** (`/fr/...`) avec `<title>` ≤ 65 car., `<meta description>` ≤ 160 car., JSON-LD `Article` + `BreadcrumbList` (+ `FAQPage` si FAQ), maillage interne ≥ 3 liens valides.
2. **Export JSON ultra-léger** (`public/ref-data/fr/.../*.json`, cible `< 1,5 Ko`) contenant `slug`, `lang`, `category`, `title`, `canonicalUrl`, `brief` (≤ 180 car.), `keyPoints` (3 puces concises) et `experiment` (1 phrase testable).

### Feuille de route des lots (Lots 0 à 15)
- **Lot 0 (Fondations) :** `docs/EDITORIAL_CHARTER.md` (fait) + extension complète `src/data/slugs.json` (145 clés) + Astro Content Collections + templates par famille + `Article` JSON-LD dans `ReferenceLayout.astro` + script auto `public/ref-data/fr/.../*.json` + enrichissement `scripts/check-seo.mjs`.
- **Lot 1 (Niveau 1a) :** 5 Types + 7 Autorités (+ hubs `/fr/types/` & `/fr/autorites/`).
- **Lot 2 (Niveau 1b) :** 9 Centres + 12 Profils + 5 Définitions + 4 Flèches + Méthode & Glossaire.
- **Lot 3 (Pilote Niveau 2) :** 1 Porte modèle (`Porte 34`) + 1 Canal modèle (`Canal 20-34`) avec résumé visible du panel avant validation.
- **Lots 4 à 11 (Portes — 8 lots) :** 64 Portes regroupées par Centre parent (`npm run build && npm run check:seo` + validation entre chaque lot).
- **Lots 12 à 15 (Canaux — 4 lots) :** 36 Canaux regroupés par dynamique/axe (maillage croisé automatique vers leurs 2 Portes et leurs 2 Centres).
