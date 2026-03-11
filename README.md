# Invoxi - SaaS de Facturation pour Freelances

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white" />
</p>

<p align="center">
  <strong>Application web de facturation complète, conue et developpee de A a Z en vanilla HTML/CSS/JS avec un backend Supabase.</strong>
</p>

<p align="center">
  <a href="#demo">Demo</a> &bull;
  <a href="#fonctionnalites">Fonctionnalites</a> &bull;
  <a href="#stack-technique">Stack technique</a> &bull;
  <a href="#architecture">Architecture</a> &bull;
  <a href="#captures">Captures</a> &bull;
  <a href="#contact">Contact</a>
</p>

---

## A propos du projet

**Invoxi** est un SaaS de facturation concu pour les freelances et independants francophones. Il permet de creer, gerer et exporter des factures professionnelles en quelques clics, avec un tableau de bord analytique en temps reel.

Ce projet a ete realise entierement from scratch, sans framework front-end, pour demontrer une maitrise complete du developpement web moderne :

- **Zero framework** : HTML, CSS et JavaScript purs
- **Backend-as-a-Service** : Supabase (Auth, PostgreSQL, Storage, RLS)
- **Deploiement serverless** : Vercel (zero config)
- **Design system custom** : Variables CSS, dark mode natif, composants reusables

---

## Demo

> **[Voir la demo en ligne](https://invoxi.vercel.app)**

---

## Fonctionnalites

### Authentification & Securite
- Inscription / Connexion avec email et mot de passe (Supabase Auth)
- Sessions persistantes avec tokens JWT
- Row Level Security (RLS) sur toutes les tables et le storage
- Redirection automatique des pages protegees

### Gestion des Clients
- CRUD complet (creation, modification, suppression)
- Recherche en temps reel par nom ou email
- Affichage en grille avec cartes animees
- Confirmation de suppression via modale

### Facturation
- Creation de factures avec lignes d'articles dynamiques
- Calcul automatique : sous-total HT, TVA, total TTC
- Numerotation sequentielle automatique (INV-YYYY-XXX)
- Statuts de suivi : Brouillon, Envoyee, Payee, En retard
- Selection de clients avec dropdown enrichi
- Conditions de paiement et notes personnalisees

### Apercu & Export PDF
- Page d'apercu facture avec design professionnel
- Export PDF genere cote client avec jsPDF
- Integration automatique du logo, coordonnees et IBAN
- Impression directe depuis le navigateur
- Changement de statut depuis la page d'apercu

### Tableau de bord Analytique
- 5 cartes KPI avec compteurs animes (CA du mois, CA total, factures en attente, impayes, clients actifs)
- Graphique donut : repartition par statut (Chart.js)
- Graphique barres : chiffre d'affaires des 6 derniers mois avec gradient
- Liste des 5 dernieres factures avec badges de statut
- Skeleton loaders pendant le chargement des donnees
- Message d'accueil dynamique selon l'heure

### Profil & Parametres
- Gestion des informations de l'entreprise (nom, SIRET, adresse, etc.)
- Upload de logo avec preview (Supabase Storage)
- Configuration des coordonnees bancaires (IBAN/BIC)
- Conditions de paiement par defaut

### Landing Page
- Hero section avec animation de particules (Canvas API)
- Gradient anime en arriere-plan
- 3 cartes fonctionnalites avec hover effects
- Section pricing avec 3 plans et effet tilt 3D
- Temoignages clients avec etoiles et avatars
- Scroll reveal avec IntersectionObserver
- Footer avec liens de navigation

### Responsive Design
- Interface 100% responsive (mobile, tablette, desktop)
- Navigation hamburger avec sidebar coulissante (pages app)
- Menu mobile dropdown avec animations (landing page)
- Grilles adaptatives, tableaux simplifies, formulaires empiles
- Optimisation des interactions tactiles

---

## Stack technique

| Couche | Technologie | Role |
|--------|------------|------|
| **Front-end** | HTML5, CSS3, JavaScript ES6+ | Interface utilisateur, logique metier |
| **Design** | CSS Custom Properties, Flexbox, Grid | Design system dark mode, layout responsive |
| **Auth** | Supabase Auth | Inscription, connexion, gestion de session |
| **Base de donnees** | Supabase (PostgreSQL) | Stockage des donnees avec RLS |
| **Storage** | Supabase Storage | Upload et hebergement des logos |
| **Graphiques** | Chart.js v4 | Donut chart, bar chart avec gradients |
| **PDF** | jsPDF | Generation de PDF cote client |
| **Icones** | Lucide Icons | Iconographie vectorielle coherente |
| **Deploiement** | Vercel | Hebergement statique, CDN mondial |

---

## Architecture

```
INVOXI/
|-- index.html              # Landing page (hero, pricing, temoignages)
|-- login.html              # Page de connexion
|-- register.html           # Page d'inscription
|-- dashboard.html          # Tableau de bord avec stats et graphiques
|-- invoices.html           # Liste des factures (filtres, recherche)
|-- invoice-new.html        # Creation / edition de facture
|-- invoice-detail.html     # Apercu facture + export PDF
|-- clients.html            # Gestion des clients (CRUD)
|-- settings.html           # Profil, logo, coordonnees bancaires
|
|-- css/
|   |-- variables.css       # Design tokens (couleurs, typo, shadows)
|   |-- components.css      # Composants partages (sidebar, boutons, modales)
|   |-- responsive.css      # Media queries mobile/tablette
|
|-- js/
|   |-- supabase.js         # Client Supabase initialise
|   |-- auth.js             # Module authentification
|   |-- clients.js          # Module CRUD clients
|   |-- invoices.js         # Module CRUD factures + items
|   |-- dashboard.js        # Stats, KPI, donnees graphiques
|   |-- pdf.js              # Generation PDF (jsPDF)
|   |-- settings.js         # Profil, logo upload
|   |-- mobile-nav.js       # Navigation mobile (hamburger drawer)
```

### Patterns cles

- **Modules IIFE** : Chaque fichier JS exporte un objet global (`Auth`, `Clients`, `Invoices`, `Dashboard`, `PDF`, `Profile`)
- **Variable globale `var sb`** : Client Supabase accessible partout sans conflit avec le SDK
- **RLS (Row Level Security)** : Chaque utilisateur ne voit que ses propres donnees
- **CSS Custom Properties** : Design system coherent avec 40+ tokens reutilisables
- **Zero dependance build** : Aucun bundler, aucun preprocesseur, deploiement instantane

---

## Captures

> *Ajoutez ici des captures d'ecran de votre application*
>
> Suggestions :
> - Landing page (hero + pricing)
> - Dashboard avec graphiques
> - Liste des factures
> - Creation de facture
> - Apercu facture / PDF
> - Version mobile

---

## Performance & Bonnes pratiques

- **Pas de framework** : Temps de chargement ultra-rapide, zero JavaScript inutile
- **Rendu cote client** : Aucun serveur a maintenir, cout d'hebergement nul
- **Securite** : RLS Supabase sur chaque table, tokens JWT, validation cote client
- **Accessibilite** : Labels ARIA, navigation clavier, contrastes respectes
- **SEO** : Meta descriptions, titres semantiques, structure HTML5
- **Responsive** : Mobile-first, breakpoints 400px / 768px / 1024px

---

## Lancer le projet en local

```bash
# Cloner le repository
git clone https://github.com/votre-username/invoxi.git
cd invoxi

# Lancer un serveur local
npx serve -l 3000 .

# Ouvrir dans le navigateur
open http://localhost:3000
```

> **Note** : Vous devez configurer vos propres cles Supabase dans `js/supabase.js` pour que l'application fonctionne.

---

## Ce que ce projet demontre

Ce projet est une **vitrine technique** qui demontre ma capacite a :

- **Concevoir et developper une application web complete** de A a Z
- **Creer un design system** coherent et professionnel (dark mode, animations, responsive)
- **Integrer un backend moderne** (Supabase Auth, PostgreSQL, Storage, RLS)
- **Implementer des fonctionnalites avancees** (graphiques interactifs, generation PDF, upload de fichiers, animations Canvas)
- **Deployer en production** sur une infrastructure serverless (Vercel)
- **Ecrire du code maintenable** et modulaire sans dependance a un framework

---

## Contact

**Vous cherchez un developpeur web pour votre projet ?**

Je suis disponible pour des missions freelance ou des collaborations. Que ce soit pour :

- Developper votre **application web** ou **SaaS** sur mesure
- Creer une **landing page** performante et animee
- Integrer un **backend Supabase** ou **Firebase**
- Mettre en place un **design system** et une **UI/UX** moderne
- **Optimiser** et rendre responsive un site existant

N'hesitez pas a me contacter :

- **Email** : [votre@email.com](mailto:votre@email.com)
- **Portfolio** : [votre-portfolio.com](https://votre-portfolio.com)
- **LinkedIn** : [linkedin.com/in/votre-profil](https://linkedin.com/in/votre-profil)
- **GitHub** : [github.com/votre-username](https://github.com/votre-username)

---

<p align="center">
  <sub>Concu et developpe avec passion par <strong>[Votre Nom]</strong></sub>
</p>
