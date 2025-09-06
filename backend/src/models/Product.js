const db = require("../db");

const Product = {
  getAll: (callback) => {
    db.query("SELECT * FROM products", callback);
  },
  create: (data, callback) => {
    db.query("INSERT INTO products SET ?", data, callback);
  },
};

module.exports = Product;
