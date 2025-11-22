# Suivi Clients App / Customer Follow-up App

## 🇫🇷 Présentation

Application de **suivi clients** pour une petite société de services informatiques (freelance / TPE),
orientée :
- gestion des **clients** (fiche détaillée, coordonnées, SIRET, notes),
- suivi des **interventions**, **tickets de support**, **projets**, **contrats**, **documents**,
- vue **tableau de bord** pour les techniciens et commerciaux.

Cible principale : **Web** (navigateur), avec une base de code prête à évoluer vers mobile grâce à
**Expo + React Native Web**.

Rôles prévus :
- commercial,
- technicien,
- administrateur.

---

## 🇫🇷 Stack technique

- **Framework** : [Expo](https://expo.dev/) SDK 54 (React Native + Web)
- **Langage** : TypeScript (mode `strict` activé)
- **React / React Native** :
  - `react-native` pour les composants UI
  - `react-native-web` pour le rendu Web
- **Organisation du code** :
  - composants fonctionnels uniquement (pas de classes),
  - types métier centralisés dans `types/`,
  - composants UI dans `components/`.

Conventions spécifiques :
- Noms de variables, interfaces et commentaires **en français**.
- Utilisation d'**interfaces** TypeScript plutôt que `type` ou `any`.
- Style fonctionnel et déclaratif.

---

## 🇫🇷 Fonctionnalités implémentées (état actuel)

- **Structure de base Expo Web** (`suivi-clients-app`)
- **Tableau de bord simplifié** :
  - affichage du nombre de clients suivis,
  - placeholder pour futurs indicateurs (tickets ouverts, interventions du jour, relances commerciales).
- **Module Clients (V1)** :
  - types métier dans `types/clients.ts` :
    - `Adresse`, `Client`, `Contrat`, `Projet`, `Ticket`, `Intervention`, `Document`.
  - **Liste des clients** (`ClientList`) :
    - affichage d'une liste mock de clients,
    - cartes avec raison sociale, contact principal, email, téléphone,
    - clic sur une carte pour sélectionner un client.
  - **Fiche client de base** (`ClientDetails`) :
    - raison sociale,
    - contact principal,
    - email / téléphone,
    - adresse principale (première adresse du tableau),
    - SIRET,
    - notes.

Navigation actuelle dans `App.tsx` :
- onglets haut de page : **"Tableau de bord"** / **"Clients"**, gérés par un état React.
- dans l'onglet **Clients** :
  - liste des clients mock,
  - fiche client affichée sous la liste lorsqu'un client est sélectionné.

---

## 🇫🇷 Architecture du projet

Racine d'application `suivi-clients-app` :

- `App.tsx`  
  Point d'entrée principal (dashboard + vue clients + gestion de la sélection).

- `types/`
  - `clients.ts` :
    - `Adresse`
    - `Client`
    - `Contrat`
    - `Projet`
    - `Ticket`
    - `Intervention`
    - `Document`

- `components/`
  - `clients/`
    - `client-list.tsx` : composant fonctionnel `ClientList` (liste des clients).
    - `client-details.tsx` : composant fonctionnel `ClientDetails` (fiche client).

- fichiers générés par Expo :
  - `index.ts`
  - `app.json`
  - `tsconfig.json` (hérite de `expo/tsconfig.base` avec `strict: true`)
  - `package.json`
  - `assets/`, `.expo/`, etc.

L'architecture va évoluer pour intégrer :
- des sous-modules métier par domaine (`clients`, `tickets`, `projets`, etc.),
- une séparation claire entre :
  - composants UI,
  - hooks métier (ex. `useClients`),
  - accès données/API (ex. `clients-api.ts`).

---

## 🇫🇷 Lancer l'application

Prérequis :
- Node.js installé,
- `npm` disponible.

Dans un terminal, à partir du dossier racine du repo :

```bash
cd suivi-clients-app
npm install        # si ce n'est pas déjà fait
npm run web        # alias de `expo start --web`
```

ou directement :

```bash
cd suivi-clients-app
npx expo start --web
```

Expo démarre un serveur de développement et ouvre l'application dans le navigateur
(ou affiche une URL à ouvrir manuellement).

---

## 🇫🇷 Fonctionnalités prévues / Roadmap

### Court terme

- **Clients**
  - Améliorer la fiche client avec des onglets internes :
    - Interventions
    - Tickets de support
    - Projets
    - Contrats
    - Documents
  - Ajouter des données mock plus riches (contrats, projets, tickets) pour un ou deux clients.

- **Tickets de support**
  - Liste des tickets (statut, priorité, client, date d'ouverture).
  - Vue détail d'un ticket avec historique des échanges.

- **Interventions**
  - Liste des interventions (passées / futures) par client et globalement.
  - Détail d'une intervention (technicien, description, temps passé, compte-rendu).

- **Projets**
  - Liste des projets par client.
  - Fiche projet (description, jalons, statut, dates).

- **Contrats**
  - Gestion des contrats (maintenance, heures, abonnements).
  - Vue consommation d'heures (heures incluses / consommées).

### Moyen terme

- **Rôles et authentification**
  - Gestion des utilisateurs (commercial, technicien, administrateur).
  - Contrôle d'accès de base aux écrans.

- **Persistance des données**
  - Remplacement des données mock par une vraie API (REST ou GraphQL).
  - Séparation claire des couches : UI / hooks / accès données.

- **Expérience utilisateur**
  - Amélioration du design (thème, dark mode, etc.).
  - Utilisation de bibliothèques d'animations (ex. `react-native-reanimated`).

---

## 🇫🇷 Outils de conception et réalisation

- **Expo CLI** pour le bootstrap et le lancement du projet.
- **TypeScript** pour la sécurité de typage et la modélisation métier.
- **React Native / React Native Web** pour le rendu UI unifié.
- **IDE / éditeur** : projet pensé pour être utilisé dans VS Code (ou équivalent) avec support TS.


---

# EN Overview

Customer follow-up application for a small IT services company (freelance / small business),
focused on:
- managing **customers** (detailed record, contact info, SIRET, notes),
- tracking **interventions**, **support tickets**, **projects**, **contracts**, **documents**,
- a **dashboard** view for technicians and sales.

Primary target: **Web** (browser), with a codebase that can later evolve to mobile via
**Expo + React Native Web**.

Planned roles:
- sales
- technician
- administrator

---

## EN Tech stack

- **Framework**: [Expo](https://expo.dev/) SDK 54 (React Native + Web)
- **Language**: TypeScript (with `strict` mode enabled)
- **React / React Native**:
  - `react-native` for UI components
  - `react-native-web` for Web rendering
- **Code organisation**:
  - functional components only (no classes),
  - business types centralised under `types/`,
  - UI components under `components/`.

Conventions:
- Variable names, interfaces and comments written **in French**.
- Use of TypeScript **interfaces** instead of `type` or `any`.
- Functional and declarative style.

---

## EN Implemented features (current state)

- **Base Expo Web structure** (`suivi-clients-app`)
- **Simplified dashboard**:
  - displays number of tracked customers,
  - placeholder for future KPIs (open tickets, daily interventions, follow-ups).
- **Customers module (V1)**:
  - business types in `types/clients.ts`:
    - `Adresse`, `Client`, `Contrat`, `Projet`, `Ticket`, `Intervention`, `Document`.
  - **Customer list** (`ClientList`):
    - displays a mock list of customers,
    - cards with company name, main contact, email, phone,
    - click on a card to select a customer.
  - **Basic customer details view** (`ClientDetails`):
    - company name,
    - main contact,
    - email / phone,
    - main address (first address in the array),
    - SIRET,
    - notes.

Current navigation in `App.tsx`:
- top tabs: **"Dashboard"** / **"Clients"**, controlled via React state.
- in the **Clients** tab:
  - list of mock customers,
  - customer details displayed below the list when one is selected.

---

## EN Project architecture

Application root `suivi-clients-app`:

- `App.tsx`  
  Main entry point (dashboard + customers view + selection logic).

- `types/`
  - `clients.ts`:
    - `Adresse`
    - `Client`
    - `Contrat`
    - `Projet`
    - `Ticket`
    - `Intervention`
    - `Document`

- `components/`
  - `clients/`
    - `client-list.tsx`: functional component `ClientList` (customer list).
    - `client-details.tsx`: functional component `ClientDetails` (customer record).

- Expo generated files:
  - `index.ts`
  - `app.json`
  - `tsconfig.json` (extends `expo/tsconfig.base` with `strict: true`)
  - `package.json`
  - `assets/`, `.expo/`, etc.

The architecture will evolve to include:
- domain sub-modules (`clients`, `tickets`, `projects`, etc.),
- a clear separation between:
  - UI components,
  - business hooks (e.g. `useClients`),
  - data/API access (e.g. `clients-api.ts`).

---

## EN Running the application

Requirements:
- Node.js installed,
- `npm` available.

From a terminal, starting at the repository root:

```bash
cd suivi-clients-app
npm install        # if not already done
npm run web        # alias for `expo start --web`
```

or directly:

```bash
cd suivi-clients-app
npx expo start --web
```

Expo will start a development server and open the app in the browser
(or print a URL to open manually).

---

## EN Planned features / Roadmap

### Short term

- **Customers**
  - Improve customer details with internal tabs:
    - Interventions
    - Support tickets
    - Projects
    - Contracts
    - Documents
  - Add richer mock data (contracts, projects, tickets) for one or two sample customers.

- **Support tickets**
  - Ticket list (status, priority, customer, opening date).
  - Ticket details with conversation history.

- **Interventions**
  - List of interventions (past / upcoming) per customer and globally.
  - Intervention details (technician, description, time spent, report).

- **Projects**
  - List of projects per customer.
  - Project details (description, milestones, status, dates).

- **Contracts**
  - Management of contracts (maintenance, hours, subscriptions).
  - Consumption view (included vs. consumed hours).

### Medium term

- **Roles and authentication**
  - User management (sales, technician, administrator).
  - Basic access control per screen.

- **Data persistence**
  - Replace mock data with a real API (REST or GraphQL).
  - Clear separation of layers: UI / hooks / data access.

- **User experience**
  - Improved visual design (theme, dark mode, etc.).
  - Use of animation libraries (e.g. `react-native-reanimated`).

---

## EN Tooling

- **Expo CLI** for bootstrapping and running the project.
- **TypeScript** for type-safety and business modelling.
- **React Native / React Native Web** for unified UI rendering.
- **IDE / editor**: the project is intended to be used in VS Code (or similar) with TS support.
