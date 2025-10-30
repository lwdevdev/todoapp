const { Sequelize, Model, DataTypes } = require('sequelize');
const db = require('../db');
const Todo = require('./todo');

const User = db.define('User', {
  username: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },

  hashed_password: { 
    type: DataTypes.TEXT, 
    allowNull: false 
  },

  salt: { 
    type: DataTypes.TEXT, 
    allowNull: false 
  }    
});

module.exports = User;