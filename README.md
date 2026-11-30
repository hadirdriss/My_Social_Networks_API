# My Social Networks API v2.0.0

## 1. Présentation du projet

My Social Networks API est une API REST développée dans le cadre d'un travail pratique (TP).

Elle permet de gérer les différentes fonctionnalités d'un réseau social et l'organisation d'événements : utilisateurs, événements, groupes, discussions, albums photos, sondages, billetterie, listes de courses et covoiturage.

L'API respecte une architecture basée sur Node.js, Express, Sequelize et MySQL.

**Version :** 2.0.0

## 2. Technologies utilisées

- Node.js : environnement d'exécution JavaScript.
- Express.js : création des routes et gestion des requêtes HTTP.
- Sequelize : ORM pour communiquer avec la base de données.
- MySQL : système de gestion de base de données.
- Postman : tests et documentation des endpoints.
- GitHub : hébergement et gestion du code source.

## 3. Installation et configuration

### Prérequis

- Node.js 18 ou supérieur.
- MySQL 8 ou supérieur.
- npm.
- Postman.

### Installation

Cloner le dépôt :

```bash
git clone https://github.com/hadirdriss/My_Social_Networks_API.git
```

Accéder au projet :

```bash
cd My_Social_Networks_API
```

Installer les dépendances :

```bash
npm install
```

### Configuration de la base de données

Créer la base de données MySQL :

```sql
CREATE DATABASE social_networks
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Créer un fichier `.env` à la racine du projet :

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=social_networks
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
```

Remplacer les informations par celles de votre environnement MySQL.

### Démarrage du serveur

Mode développement :

```bash
npm run dev
```

Mode normal :

```bash
npm start
```

L'API sera accessible à l'adresse :

`http://localhost:3000`

Pour vérifier que le serveur fonctionne :

```http
GET http://localhost:3000/
```

## 4. Fonctionnalités et endpoints de l'API

Toutes les routes utilisent la base URL :

`http://localhost:3000`

### 4.1 Utilisateurs

Permet de créer, consulter, modifier et supprimer les utilisateurs.

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/users` | Créer un utilisateur |
| GET | `/api/users` | Lister les utilisateurs |
| GET | `/api/users/:id` | Lire un utilisateur |
| PUT | `/api/users/:id` | Modifier un utilisateur |
| DELETE | `/api/users/:id` | Supprimer un utilisateur |

Données principales : nom, prénom, email et mot de passe.

### 4.2 Événements

Permet de créer et gérer les événements, leurs organisateurs et leurs participants.

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/events` | Créer un événement |
| GET | `/api/events` | Lister les événements |
| GET | `/api/events/:id` | Consulter un événement |
| PUT | `/api/events/:id` | Modifier un événement |
| DELETE | `/api/events/:id` | Supprimer un événement |
| POST | `/api/events/:id/participants` | Ajouter un participant |
| GET | `/api/events/:id/participants` | Lister les participants |
| POST | `/api/events/:id/organizers` | Ajouter un organisateur |
| GET | `/api/events/:id/organizers` | Lister les organisateurs |

Les événements comprennent notamment un titre, une description, un lieu, des dates, une capacité et une liste d'organisateurs.

### 4.3 Groupes

Permet de créer des groupes et de gérer leurs membres et administrateurs.

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/groups` | Créer un groupe |
| GET | `/api/groups` | Lister les groupes |
| GET | `/api/groups/:id` | Consulter un groupe |
| PUT | `/api/groups/:id` | Modifier un groupe |
| DELETE | `/api/groups/:id` | Supprimer un groupe |
| POST | `/api/groups/:id/members` | Ajouter un membre |
| GET | `/api/groups/:id/members` | Consulter les membres |
| POST | `/api/groups/:id/administrators` | Ajouter un administrateur |
| GET | `/api/groups/:id/administrators` | Consulter les administrateurs |

### 4.4 Discussions

Permet de gérer les discussions, les messages et les commentaires.

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/threads` | Créer une discussion |
| GET | `/api/threads` | Lister les discussions |
| GET | `/api/threads/:id` | Consulter une discussion |
| PUT | `/api/threads/:id` | Modifier une discussion |
| DELETE | `/api/threads/:id` | Supprimer une discussion |
| POST | `/api/threads/:id/messages` | Ajouter un message |
| GET | `/api/threads/:id/messages` | Lister les messages |
| PUT | `/api/threads/messages/:messageId` | Modifier un message |
| DELETE | `/api/threads/messages/:messageId` | Supprimer un message |
| POST | `/api/threads/messages/:messageId/comments` | Ajouter un commentaire |
| GET | `/api/threads/messages/:messageId/comments` | Lister les commentaires |
| PUT | `/api/threads/messages/comments/:id` | Modifier un commentaire |
| DELETE | `/api/threads/messages/comments/:id` | Supprimer un commentaire |

### 4.5 Albums et photos

Permet de gérer les albums, les photos et leurs commentaires.

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/albums` | Créer un album |
| GET | `/api/albums` | Lister les albums |
| GET | `/api/albums/:id` | Consulter un album |
| PUT | `/api/albums/:id` | Modifier un album |
| DELETE | `/api/albums/:id` | Supprimer un album |
| POST | `/api/albums/:albumId/photos` | Ajouter une photo |
| GET | `/api/albums/:albumId/photos` | Lister les photos |
| PUT | `/api/albums/photos/:id` | Modifier une photo |
| DELETE | `/api/albums/photos/:id` | Supprimer une photo |
| POST | `/api/albums/photos/:photoId/comments` | Ajouter un commentaire |
| GET | `/api/albums/photos/:photoId/comments` | Lister les commentaires |
| PUT | `/api/albums/photos/comments/:id` | Modifier un commentaire |
| DELETE | `/api/albums/photos/comments/:id` | Supprimer un commentaire |

### 4.6 Sondages

Permet de créer des sondages, des questions, des options et d'enregistrer les réponses.

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/polls` | Créer un sondage |
| GET | `/api/polls` | Lister les sondages |
| GET | `/api/polls/:id` | Consulter un sondage |
| PUT | `/api/polls/:id` | Modifier un sondage |
| DELETE | `/api/polls/:id` | Supprimer un sondage |
| POST | `/api/polls/:id/questions` | Ajouter une question |
| GET | `/api/polls/:id/questions` | Lister les questions |
| PUT | `/api/polls/questions/:id` | Modifier une question |
| DELETE | `/api/polls/questions/:id` | Supprimer une question |
| PUT | `/api/polls/options/:id` | Modifier une option |
| DELETE | `/api/polls/options/:id` | Supprimer une option |
| POST | `/api/polls/answers` | Enregistrer une réponse |
| GET | `/api/polls/answers` | Lister les réponses |
| DELETE | `/api/polls/answers/:id` | Supprimer une réponse |

Une question doit contenir au moins deux options possibles.

### 4.7 Billetterie

Permet de gérer les types de billets et les achats.

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/tickets/types` | Créer un type de billet |
| GET | `/api/tickets/types` | Lister les types de billets |
| GET | `/api/tickets/types/:id` | Consulter un type de billet |
| PUT | `/api/tickets/types/:id` | Modifier un type de billet |
| DELETE | `/api/tickets/types/:id` | Supprimer un type de billet |
| POST | `/api/tickets/purchase/:typeId` | Acheter un billet |
| GET | `/api/tickets` | Lister les billets |
| GET | `/api/tickets/:id` | Consulter un billet |
| PUT | `/api/tickets/:id` | Modifier un billet |
| DELETE | `/api/tickets/:id` | Supprimer un billet |

L'achat prend en compte le stock disponible et les informations de l'acheteur.

### 4.8 Shopping list

Permet de gérer les listes de courses associées aux événements.

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/shopping-list` | Ajouter un article |
| GET | `/api/shopping-list` | Lister les articles |
| GET | `/api/shopping-list/:id` | Consulter un article |
| PUT | `/api/shopping-list/:id` | Modifier un article |
| DELETE | `/api/shopping-list/:id` | Supprimer un article |

### 4.9 Covoiturage (Bonus)

Permet de gérer les propositions de covoiturage.

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/carpools` | Créer une proposition |
| GET | `/api/carpools` | Lister les propositions |
| GET | `/api/carpools/:id` | Consulter une proposition |
| PUT | `/api/carpools/:id` | Modifier une proposition |
| DELETE | `/api/carpools/:id` | Supprimer une proposition |

## 5. Exemples de requêtes

### Création d'un utilisateur

```http
POST /api/users
Content-Type: application/json
```

```json
{
  "nom": "Martin",
  "prenom": "Paul",
  "email": "paul@example.com",
  "password": "Password123!"
}
```

### Création d'un événement

```http
POST /api/events
Content-Type: application/json
```

```json
{
  "titre": "Concert",
  "description": "Soirée musicale",
  "lieu": "Paris",
  "dateDebut": "2026-12-15T18:00:00",
  "dateFin": "2026-12-15T22:00:00",
  "capacite": 100,
  "publique": true,
  "organizerIds": [1]
}
```

## 6. Documentation Postman

Une collection Postman est disponible dans le projet :

`postman/My-Social-Networks-API.postman_collection.json`

Elle regroupe les requêtes des différents modules de l'API.

Pour l'utiliser :

1. Ouvrir Postman.
2. Cliquer sur Import.
3. Sélectionner le fichier JSON de la collection.
4. Configurer la variable `baseUrl` avec `http://localhost:3000`.
5. Exécuter les requêtes en utilisant des identifiants existants.

**Lien de publication de la documentation Postman :**

À compléter après publication de la documentation sur Postman.

## 7. Organisation du projet

```text
My_Social_Networks_API/
│
├── config/
│   └── database.js
│
├── controllers/
│   ├── crudFactory.js
│   ├── EventControllers.js
│   ├── UserControllers.js
│   └── relations.js
│
├── models/
│   ├── User.js
│   ├── Event.js
│   └── index.js
│
├── routes/
│   ├── UserRoutes.js
│   ├── EventRoutes.js
│   ├── GroupRoutes.js
│   ├── ThreadRoutes.js
│   ├── AlbumRoutes.js
│   ├── PollRoutes.js
│   ├── TicketRoutes.js
│   ├── ShoppingRoutes.js
│   └── CarpoolRoutes.js
│
├── postman/
│   └── My-Social-Networks-API.postman_collection.json
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 8. Dépôt GitHub

Dépôt du projet :

https://github.com/hadirdriss/My_Social_Networks_API

Le dépôt contient le code source, les routes, les contrôleurs, les modèles, la configuration et la collection Postman.

## 9. Sécurité

- Les mots de passe utilisateurs sont protégés par hachage avec bcryptjs.
- Les adresses email des utilisateurs doivent être uniques.
- Les informations de connexion à MySQL doivent rester dans le fichier `.env`.
- Le fichier `.env` ne doit jamais être publié sur GitHub.
- Le dossier `node_modules` ne doit pas être ajouté au dépôt.

**Remarque :** le projet est réalisé dans un cadre pédagogique. Il ne dispose pas encore d'un système complet d'authentification et d'autorisation.

## 10. Conclusion

My Social Networks API v2.0.0 propose plusieurs services permettant de gérer les utilisateurs, les événements, les groupes, les discussions, les albums, les sondages, la billetterie, les listes de courses et le covoiturage.

Le projet met en pratique la conception d'une API REST, la gestion d'une base de données relationnelle, les opérations CRUD, les relations entre les entités et la documentation des services avec Postman.
