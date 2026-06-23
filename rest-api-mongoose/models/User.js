// ============================================================
// MODÈLE USER
// Schéma Mongoose pour les utilisateurs de l'API
// ============================================================

const mongoose = require('mongoose');

// ===== DÉFINITION DU SCHÉMA =====
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true   // le nom est obligatoire
  },
  email: {
    type: String,
    required: true,
    unique: true      // chaque email doit être unique
  },
  age: {
    type: Number
  },
  createdAt: {
    type: Date,
    default: Date.now  // valeur par défaut = date de création
  }
});

// ===== CRÉATION ET EXPORT DU MODÈLE =====
// Ce modèle sera importé et utilisé dans server.js
const User = mongoose.model('User', userSchema);

module.exports = User;
