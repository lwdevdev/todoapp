const express = require('express');
const nunjucks = require('nunjucks');
const path = require('path');
const loginRouter = require('./controllers/login');
const todosRouter = require('./controllers/todos');
const indexRouter = require('./controllers/index');
const passport = require('passport');
const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);
const db = require('./db');
const dummyData = require('./dummyData');
require('dotenv').config()

const app = express();
const port = process.env.PORT;

dummyData();

nunjucks.configure('views', { autoescape: true, express: app });
app.set('view engine', 'html');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: new SQLiteStore({ db: 'sessions.db', dir: './var/db' })
}));
app.use(passport.authenticate('session'));

app.use('/', indexRouter);
app.use('/', loginRouter);
app.use('/api/todos', todosRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
