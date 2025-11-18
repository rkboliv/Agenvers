const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');  // Modelo de Usuário

const router = express.Router();

// Rota para registrar um novo usuário
router.post('/register', (req, res) => {
  const { name, email, password, role } = req.body;

  User.findByEmail(email, (err, results) => {
    if (results.length > 0) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const newUser = { name, email, password, role };
    User.create(newUser, (err, result) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      res.status(201).json({ message: 'User created successfully' });
    });
  });
});

// Rota para login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  User.findByEmail(email, (err, results) => {
    if (results.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = results[0];
    if (bcrypt.compareSync(password, user.password)) {
      const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
      return res.json({ token });
    } else {
      return res.status(400).json({ message: 'Incorrect password' });
    }
  });
});

module.exports = router;
