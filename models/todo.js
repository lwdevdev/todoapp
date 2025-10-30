const { Sequelize, Model, DataTypes } = require('sequelize');
const db = require('../db');
const User = require('./user');

const todoSchema = {
  text: { type: DataTypes.STRING, allowNull: false },
  completed: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
}

const Todo = db.define('Todo', todoSchema);

module.exports = Todo;