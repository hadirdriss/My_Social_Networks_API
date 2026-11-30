# My Social Networks API — TP corrigé

API REST réalisée avec Node.js, Express, Sequelize et MySQL, alignée sur le cahier des charges **My Social Networks API v2.0.0**.

## 1. Installation

Prérequis : Node.js 18+ et MySQL 8+.

```bash
npm install
```

Créer la base :
```sql
CREATE DATABASE social_networks CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Copier `.env.example` vers `.env`, puis renseigner les identifiants MySQL :
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=social_networks
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
```

Démarrer :
```bash
npm run dev
```
L'API est disponible sur `http://localhost:3000`. La route `/` confirme que le serveur répond.

> Le fichier `.env` n'est pas versionné. Ne publiez jamais vos identifiants.

## 2. Fonctionnalités et endpoints

Tous les endpoints sont préfixés par `http://localhost:3000`.

| Ressource | Endpoints |
|---|---|
| Utilisateurs | `GET/POST /api/users`, `GET/PUT/DELETE /api/users/:id` |
| Événements | `GET/POST /api/events`, `GET/PUT/DELETE /api/events/:id`, `/:id/participants`, `/:id/organizers` |
| Groupes | `GET/POST /api/groups`, `GET/PUT/DELETE /api/groups/:id`, `/:id/members`, `/:id/administrators` |
| Discussions | CRUD `/api/threads`, messages `/api/threads/:id/messages`, commentaires `/api/threads/messages/:messageId/comments` |
| Albums | CRUD `/api/albums`, photos `/api/albums/:albumId/photos`, commentaires `/api/albums/photos/:photoId/comments` |
| Sondages | CRUD `/api/polls`, questions `/api/polls/:id/questions`, options `/api/polls/options/:id`, réponses `/api/polls/answers` |
| Billetterie | CRUD `/api/tickets/types`, achat `/api/tickets/purchase/:typeId`, gestion `/api/tickets` |
| Shopping list | CRUD `/api/shopping-list` |
| Covoiturage (bonus) | CRUD `/api/carpools` |

La collection Postman est fournie dans `postman/My-Social-Networks-API.postman_collection.json`. Importer ce fichier dans Postman, puis modifier la variable `baseUrl` si nécessaire. La collection contient les méthodes, chemins, descriptions et exemples de corps JSON. Les identifiants numériques des exemples sont à remplacer par ceux créés dans votre base.

## 3. Exemples de parcours

### Créer un utilisateur
`POST /api/users`
```json
{"nom":"Dupont","prenom":"Jean","email":"jean@example.com","password":"Password123!"}
```
Le mot de passe est hashé avec bcryptjs et n'est pas retourné dans les réponses utilisateur. L'email est unique.

### Créer un événement
`POST /api/events`
```json
{
  "titre":"Concert",
  "description":"Soirée musicale",
  "lieu":"Paris",
  "photoCouverture":"https://example.com/event.jpg",
  "dateDebut":"2026-12-15T18:00:00",
  "dateFin":"2026-12-15T22:00:00",
  "capacite":100,
  "publique":true,
  "organizerIds":[1],
  "shoppingListActive":true,
  "carpoolActive":true
}
```
Un ou plusieurs organisateurs existants sont obligatoires. La date de fin doit être postérieure à la date de début.

### Créer un groupe
`POST /api/groups`
```json
{
  "nom":"Groupe EFREI",
  "description":"Groupe de travail",
  "icone":"https://example.com/icon.png",
  "photoCouverture":"https://example.com/group.jpg",
  "type":"prive",
  "membresPeuventPublier":true,
  "membresPeuventCreerEvenements":false
}
```
Valeurs de `type` : `public`, `prive`, `secret`.

### Créer un fil
`POST /api/threads`
```json
{"titre":"Discussion du groupe","groupId":1}
```
Un fil doit être lié à exactement un groupe ou un événement : renseigner `groupId` ou `eventId`, jamais les deux.

### Ajouter un élément à la shopping list
`POST /api/shopping-list`
```json
{"nom":"Boissons","quantite":3,"heureArrivee":"2026-12-15T17:30:00","eventId":1,"userId":2}
```
La fonctionnalité doit être activée sur l'événement. Le nom d'un élément est unique par événement.

### Acheter un billet
`POST /api/tickets/purchase/1`
```json
{"nom":"Martin","prenom":"Alice","adresse":"10 rue Exemple, Paris","email":"alice@example.com"}
```
Une adresse email ne peut obtenir qu'un billet par événement. Le type de billet doit disposer de stock.

## 4. Règles et limites à connaître

- Les groupes possèdent les attributs demandés : icône, couverture, type et paramètres de publication/création d'événements.
- Les événements possèdent une photo de couverture et un indicateur public/privé (`publique`).
- Les fils sont validés pour être rattachés à un groupe ou à un événement, mais pas aux deux.
- Les photos et leurs commentaires sont réservés aux participants de l'événement.
- Les réponses aux sondages sont limitées à une réponse par participant et par question ; un nouveau choix remplace le précédent.
- Les contraintes d'unicité shopping list, réponses de sondage et billets par événement sont aussi définies au niveau SQL.
- Le bonus covoiturage est inclus.

**Important pour la soutenance :** ce projet est une API de TP et n'intègre pas encore de système d'authentification/autorisation. Les IDs `userId`, `authorId` et `organizerId` sont donc fournis dans les requêtes à titre pédagogique ; dans une application réelle, ils doivent provenir de l'utilisateur authentifié. Les règles de rôle des administrateurs et organisateurs, la réservation de stock de billets en transaction et les tests d'intégration restent à renforcer avant une mise en production.

## 5. Dépôt Git

Avant de publier :
1. Vérifier que `.env` et `node_modules/` ne sont pas suivis par Git.
2. Ajouter le code source, le README et la collection Postman.
3. Publier la documentation Postman depuis Postman et ajouter son URL publique ici :
   `URL de documentation Postman publiée : À compléter après publication`.
4. Ajouter l'URL du dépôt GitHub/GitLab au rendu.
