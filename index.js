const express = require('express');
const nunjucks = require('nunjucks');
const path = require('path');
const loginRouter = require('./controllers/login');
const todosRouter = require('./controllers/todos');
const passport = require('passport');
const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);
const db = require('./db');
const User = require('./models/user');
const Todo = require('./models/todo');
const dummyData = require('./dummyData');

const app = express();
const port = 3000;

dummyData();

nunjucks.configure('views', { autoescape: true, express: app });
app.set('view engine', 'html');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));

app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: false,
  store: new SQLiteStore({ db: 'sessions.db', dir: './var/db' })
}));
app.use(passport.authenticate('session'));

app.get('/', async (req, res) => { 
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
app.use('/', loginRouter);
app.use('/api/todos', todosRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
