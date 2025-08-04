const mysql = require('../db');

const User = {
  findByEmail: (email) => {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM users WHERE email = ?';
      mysql.query(sql, [email], (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results[0]); // Return the first result
        }
      });
    });
  },

  createUser: (name, email, password) => {
    return new Promise((resolve, reject) => {
      const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
      mysql.query(sql, [name, email, password], (err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve({ id: result.insertId, name, email });
        }
      });
    });
  }
};

module.exports = User;
