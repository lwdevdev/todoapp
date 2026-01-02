const db = require('../db');
const User = require('../models/user');
const Todo = require('../models/todo');
const crypto = require('crypto');

User.hasMany(Todo);
Todo.belongsTo(User);

const dummyData = async () => {

  await db.sync({ force: true });

  const salt = crypto.randomBytes(16);

  const jane = await User.create({ 
    username: 'jane', 
    hashed_password: crypto.pbkdf2Sync('pw', salt, 310000, 32, 'sha256'),
    salt: salt
  });

  const mike = await User.create({ 
    username: 'mike', 
    hashed_password: crypto.pbkdf2Sync('pw', salt, 310000, 32, 'sha256'),
    salt: salt
  });

  await Promise.all([
    Todo.create({ text: 'Jane Thing to do', UserId: jane.id }),
    Todo.create({ text: 'Jane Another thing', UserId: jane.id }),
    Todo.create({ text: 'Jane and another', UserId: jane.id }),

    Todo.create({ text: 'Mike Thing to do', UserId: mike.id }),
    Todo.create({ text: 'MIke Another thing', UserId: mike.id })
  ]);

};

module.exports = dummyData;
