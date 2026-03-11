# INVOXI — Plan de développement complet
> Générateur de factures SaaS moderne pour freelances & indépendants

---

## 🎯 Concept

**Invoxi** permet à n'importe quel freelance de créer, envoyer et archiver des factures professionnelles en moins de 2 minutes. Pas de complexité, pas d'abonnement comptable : juste des factures propres, rapides, et conformes.

**Tagline :** *Facturez en 2 minutes. Soyez payé plus vite.*

---

## ⚙️ Stack technique

| Couche | Outil |
|---|---|
| Frontend | HTML / CSS / JS vanilla (ou React si à l'aise) |
| Hébergement | Vercel |
| Base de données | Supabase (PostgreSQL) |
| Authentification | Supabase Auth |
| Génération PDF | jsPDF (côté client, gratuit) |
| Paiements (v2) | Stripe |
| Emails (v2) | Resend.com |
| Style | CSS custom + variables (design system propre) |

---

## 🎨 Direction artistique — Design moderne

### Palette de couleurs
```css
--primary:     #6366F1;   /* Indigo vif */
--primary-dark: #4F46E5;
--accent:      #06B6D4;   /* Cyan */
--bg:          #0F0F13;   /* Fond très sombre */
--surface:     #1A1A24;   /* Cartes */
--border:      #2E2E3E;
--text:        #F1F1F3;
--text-muted:  #8B8B9E;
--success:     #10B981;
--warning:     #F59E0B;
```

### Typographie
```css
--font-main:  'Inter', sans-serif;      /* UI */
--font-mono:  'JetBrains Mono', mono;  /* Numéros, montants */
```

### Principes UI
- Fond sombre (dark mode natif)
- Cartes avec `border-radius: 16px` et légère bordure lumineuse
- Boutons avec gradient indigo → cyan
- Animations subtiles (fade-in, micro-interactions)
- Icônes : Lucide Icons (open source)
- Ombres colorées (glow effect sur les éléments actifs)

---

## 🗄️ Schéma base de données Supabase

### Table `users` (gérée par Supabase Auth)
```
id, email, created_at
```

### Table `profiles`
```
id (ref users.id)
full_name
company_name
address
city, zip, country
siret
iban
logo_url
vat_number
email
phone
created_at
```

### Table `clients`
```
id
user_id (ref profiles.id)
name
company_name
email
address
city, zip, country
created_at
```

### Table `invoices`
```
id
user_id
client_id
invoice_number       -- ex: INV-2024-001
status               -- draft | sent | paid | overdue
issue_date
due_date
notes
payment_terms
subtotal
vat_rate
vat_amount
total
currency             -- EUR par défaut
created_at
updated_at
```

### Table `invoice_items`
```
id
invoice_id
description
quantity
unit_price
total
```

---

## 📋 Features — MVP (ce que tu construis en premier)

### ✅ Phase 1 — Fondations (Semaine 1-2)
- [ ] Setup projet Vercel + Supabase
- [ ] Authentification (inscription / connexion / déconnexion)
- [ ] Page de profil (infos entreprise, logo)
- [ ] Dashboard vide (structure + navigation)

### ✅ Phase 2 — Coeur du produit (Semaine 3-4)
- [ ] Gestion des clients (ajouter, modifier, supprimer)
- [ ] Création de facture (formulaire complet avec lignes dynamiques)
- [ ] Numérotation automatique (INV-YYYY-NNN)
- [ ] Calcul automatique HT / TVA / TTC
- [ ] Sauvegarde en base Supabase

### ✅ Phase 3 — PDF & Aperçu (Semaine 5)
- [ ] Aperçu de la facture (rendu HTML propre)
- [ ] Export PDF avec jsPDF
- [ ] Template de facture moderne et personnalisé

### ✅ Phase 4 — Dashboard & Statuts (Semaine 6)
- [ ] Liste des factures avec filtres (statut, date, client)
- [ ] Changement de statut (brouillon → envoyée → payée)
- [ ] Tableau de bord : CA du mois, factures en attente, impayés
- [ ] Barre de recherche

---

## 🗺️ Architecture des pages

```
/                    → Landing page publique (présentation Invoxi)
/login               → Connexion
/register            → Inscription
/dashboard           → Vue d'ensemble (stats + dernières factures)
/invoices            → Liste toutes les factures
/invoices/new        → Créer une facture
/invoices/:id        → Voir / modifier une facture
/invoices/:id/pdf    → Aperçu PDF
/clients             → Liste des clients
/clients/new         → Ajouter un client
/settings            → Profil & infos entreprise
```

---

## 🚀 Features v2 (après le MVP)

- [ ] Envoi de facture par email (Resend.com)
- [ ] Lien de paiement Stripe intégré à la facture
- [ ] Relances automatiques (facture impayée J+7, J+30)
- [ ] Devis (qui se convertit en facture en 1 clic)
- [ ] Multi-devises
- [ ] Export comptable (CSV)
- [ ] Mode multi-utilisateurs (équipes)
- [ ] Abonnement mensuel via Stripe Billing

---

## 💰 Modèle économique suggéré

| Plan | Prix | Limite |
|---|---|---|
| Free | 0€ | 5 factures/mois |
| Solo | 9€/mois | Illimité + email |
| Pro | 19€/mois | + Stripe + relances |

---

## 📁 Structure des fichiers (projet)

```
invoxi/
├── index.html           ← Landing page
├── login.html
├── register.html
├── dashboard.html
├── invoices.html
├── invoice-new.html
├── invoice-detail.html
├── clients.html
├── settings.html
├── css/
│   ├── variables.css    ← Design tokens (couleurs, typo)
│   ├── base.css         ← Reset + styles globaux
│   ├── components.css   ← Boutons, cartes, inputs
│   └── pages/           ← Styles spécifiques par page
├── js/
│   ├── supabase.js      ← Init client Supabase
│   ├── auth.js          ← Gestion auth
│   ├── invoices.js      ← CRUD factures
│   ├── clients.js       ← CRUD clients
│   ├── pdf.js           ← Génération PDF (jsPDF)
│   └── dashboard.js     ← Calculs & stats
└── assets/
    └── logo.svg
```

---

## 🔑 Variables d'environnement (Vercel)

```env
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=eyJxxx...
```

---

## 📌 Ordre de développement recommandé

1. Crée le projet Supabase → configure les tables ci-dessus
2. Crée le projet Vercel → connecte ton repo GitHub
3. Construis l'auth (login/register) → teste que ça fonctionne
4. Construis le profil utilisateur
5. Construis le CRUD clients
6. Construis le formulaire de création de facture
7. Ajoute l'export PDF
8. Construis le dashboard
9. Peaufine le design (landing page, animations)
10. Déploie et partage à tes premiers utilisateurs test

---

## 🧠 Prompts utiles pour Claude Code

```
"Crée le schéma SQL complet pour Supabase selon le fichier INVOXI_plan.md"

"Génère la page invoice-new.html avec un design dark mode moderne,
les couleurs définies dans INVOXI_plan.md, et les champs : client,
lignes de prestation dynamiques, TVA, notes. Utilise vanilla JS."

"Écris la fonction JS qui calcule automatiquement sous-total, TVA et total
à chaque modification d'une ligne de la facture"

"Génère le template PDF d'une facture avec jsPDF, design professionnel dark,
logo en haut à gauche, infos vendeur à droite, tableau des prestations,
totaux en bas à droite"
```

---

*Dernière mise à jour : Mars 2026 — Version MVP*
