// ============================================================
// SERVEUR EXPRESS — API REST avec Mongoose
// 4 routes CRUD : GET, POST, PUT, DELETE
// ============================================================

// ===== CHARGER LES VARIABLES D'ENVIRONNEMENT =====
require('dotenv').config({ path: './config/.env' });

const express  = require('express');
const mongoose = require('mongoose');
const User     = require('./models/User');

const app  = express();
const PORT = process.env.PORT || 5000;

// ===== MIDDLEWARE pour parser le JSON envoyé dans le corps des requêtes =====
app.use(express.json());


// ============================================================
// CONNEXION À MONGODB (locale ou Atlas) AVEC MONGOOSE
// ============================================================
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✅ Connecté à MongoDB'))
  .catch(err => console.error('❌ Erreur de connexion MongoDB :', err));


// ============================================================
// ROUTE 1 — GET : retourner TOUS les utilisateurs
// ============================================================
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ============================================================
// ROUTE 2 — POST : ajouter un nouvel utilisateur
// Le corps de la requête (req.body) contient { name, email, age }
// ============================================================
app.post('/users', async (req, res) => {
  try {
    const newUser = new User({
      name:  req.body.name,
      email: req.body.email,
      age:   req.body.age
    });

    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ============================================================
// ROUTE 3 — PUT : modifier un utilisateur par son ID
// req.params.id récupère l'id dans l'URL : /users/:id
// ============================================================
app.put('/users/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        name:  req.body.name,
        email: req.body.email,
        age:   req.body.age
      },
      { new: true }   // renvoie le document MIS À JOUR
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ============================================================
// ROUTE 4 — DELETE : supprimer un utilisateur par son ID
// ============================================================
app.delete('/users/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json({
      message: 'Utilisateur supprimé avec succès',
      user: deletedUser
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ===== ROUTE BONUS : page d'accueil de l'API =====
app.get('/', (req, res) => {
  res.send('🚀 API REST Users — utilisez /users avec GET, POST, PUT, DELETE');
});


// ===== DÉMARRAGE DU SERVEUR =====
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
