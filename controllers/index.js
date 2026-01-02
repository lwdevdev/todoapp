const indexRouter = require('express').Router();
const Todo = require('../models/todo');
const User = require('../models/user');

indexRouter.get('/', async (req, res) => {
  if (req.user) {
    const user = await User.findOne({ 
      where: { username: req.user.username },
      include: Todo
    });
    res.render('home', { user: user });
  }
  else {
    res.render('index'); 
  }
});

module.exports = indexRouter;
