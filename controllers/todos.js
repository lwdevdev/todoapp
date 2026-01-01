const todosRouter = require('express').Router();
const Todo = require('../models/todo');
const User = require('../models/user');

todosRouter.get('/', async (req, res) => {
  if (!req.user) return res.status(400).json({ error: 'Invalid request' });
	
	try {
		const todos = await User.findByPk(req.user.id, { include: Todo });
		res.json(todos.dataValues.Todos);
	} catch (e) {
		console.error(e);
		res.status(500).end();
	}
});

todosRouter.post('/', async (req, res) => {
  if (!req.user) return res.status(400).json({ error: 'Invalid request' });

  const todo = {
    text: req.body.text,
    UserId: req.user.id
  };
  
  try {
  	await Todo.create(todo);
  	res.status(201).end();
  } catch(e) {
  	console.error(e);
  	res.status(500).end();
  }
});

todosRouter.put('/:id', async (req, res) => {
  if (!req.user) return res.status(400).json({ error: 'Invalid request' });

  try {
		await Todo.update(
      { text: req.body.text, completed: req.body.completed },
      { where: { id: req.params.id } }
    );
  	res.status(200).end();
  } catch(e) {
  	console.error(e);
  	res.status(500).end();
  }

});

todosRouter.delete('/:id', async (req, res) => {
  if (!req.user) return res.status(400).json({ error: 'Invalid request' });
 
  try {
		await Todo.destroy({ where: { id: req.params.id } });
  	res.status(200).end();
  } catch(e) {
  	console.error(e);
  	res.status(500).end();
  }
});

todosRouter.delete('/', async (req, res) => {
  if (!req.user) return res.status(400).json({ error: 'Invalid request' });
  
  try {
    await Todo.destroy({ where: { UserId: req.user.id, completed: true } });
    res.status(200).end();
  } catch(e) {
    console.error(e);
    res.status(500).end();
  }  
});

module.exports = todosRouter;
