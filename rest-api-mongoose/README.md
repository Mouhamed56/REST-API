# REST API Mongoose — Checkpoint

API REST CRUD avec Express + Mongoose.

## 📁 Structure

```
rest-api-mongoose/
├── config/
│   └── .env             ← variables d'environnement (PORT, MONGO_URI)
├── models/
│   └── User.js           ← schéma Mongoose User
├── server.js              ← serveur Express + 4 routes CRUD
└── package.json
```

## 📦 Installation

```bash
npm install
```

## 🔐 Configuration

1. Dans le dossier `config/`, copiez `.env.example` en `.env`
2. Remplissez :

```
PORT=5000
MONGO_URI="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority"
```

(ou pour une base locale : `MONGO_URI="mongodb://localhost:27017/restapi"`)

## ▶️ Lancer le serveur

```bash
npm start
```

## 🌐 Routes disponibles

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/users` | Retourne tous les utilisateurs |
| `POST` | `/users` | Ajoute un nouvel utilisateur |
| `PUT` | `/users/:id` | Modifie un utilisateur par ID |
| `DELETE` | `/users/:id` | Supprime un utilisateur par ID |

## 🧪 Tester avec Postman

### GET tous les utilisateurs
```
GET http://localhost:5000/users
```

### POST un nouvel utilisateur
```
POST http://localhost:5000/users
Content-Type: application/json

{
  "name": "Mouhamed Diallo",
  "email": "mouhamed@email.com",
  "age": 25
}
```

### PUT modifier un utilisateur
```
PUT http://localhost:5000/users/<id_de_l_utilisateur>
Content-Type: application/json

{
  "name": "Mouhamed D.",
  "email": "mouhamed@email.com",
  "age": 26
}
```

### DELETE supprimer un utilisateur
```
DELETE http://localhost:5000/users/<id_de_l_utilisateur>
```
