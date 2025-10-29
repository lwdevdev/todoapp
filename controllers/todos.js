const todosRouter = require('express').Router();
const Todo = require('../models/todo');
const User = require('../models/user');

todosRouter.get('/', async (req, res) => {
	const todos = await User.findByPk(req.user.id, { include: Todo });
	
	res.json(todos.dataValues.Todos);
});

module.exports = todosRouter;
