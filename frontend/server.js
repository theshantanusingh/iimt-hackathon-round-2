require('dotenv').config();
const express = require('express');

const app = express();

app.set('view engine', 'ejs');

app.use(express.static('public'));


app.get('/', (req, res) => {
  res.render('landing');
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.get('/register', (req, res) => {
  res.render('register');
});

app.get('/submit', (req, res) => {
  res.render('submit');
});

app.get('/leaderboard', (req, res) => {
  res.render('leaderboard');
});

app.get('/admin', (req, res) => {
  res.render('admin');
});

app.get('/dashboard', (req, res) => {
  res.render('dashboard');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Frontend server running on port ${PORT}`);
});