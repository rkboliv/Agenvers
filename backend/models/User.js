const bcrypt = require('bcryptjs');
const connection = require('../config/db');

const User = {
  create: (user, callback) => {
    const query = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
    connection.query(query, [user.name, user.email, bcrypt.hashSync(user.password, 10), user.role], callback);
  },

  findByEmail: (email, callback) => {
    const query = 'SELECT * FROM users WHERE email = ?';
    connection.query(query, [email], callback);
  },
};

module.exports = User;
