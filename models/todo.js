const { Sequelize, Model, DataTypes } = require('sequelize');
const db = require('../db');
const User = require('./user');

const Todo = db.define('Todo', {
  text: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },

  completed: { 
    type: DataTypes.BOOLEAN, 
    allowNull: false, 
    defaultValue: false 
  } 
});

module.exports = Todo;