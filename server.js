const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'data', 'users.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function ensureDatabase() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ users: [] }, null, 2));
  }
}

function readUsers() {
  ensureDatabase();
  const content = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(content).users || [];
}

function writeUsers(users) {
  fs.writeFileSync(DB_PATH, JSON.stringify({ users }, null, 2));
}

app.post('/api/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const users = readUsers();
  const existing = users.find((user) => user.username.toLowerCase() === username.toLowerCase());

  if (existing) {
    return res.status(409).json({ error: 'Username already exists.' });
  }

  const newUser = {
    id: Date.now(),
    username,
    password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  writeUsers(users);

  return res.status(201).json({ message: 'Registration successful.', user: { id: newUser.id, username: newUser.username } });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const users = readUsers();
  const user = users.find((candidate) => candidate.username.toLowerCase() === username.toLowerCase());

  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  return res.json({ message: `Welcome back, ${user.username}!`, user: { id: user.id, username: user.username } });
});

app.get('/api/users', (_req, res) => {
  const users = readUsers().map(({ id, username, createdAt }) => ({ id, username, createdAt }));
  res.json({ users });
});

app.listen(PORT, () => {
  ensureDatabase();
  console.log(`Server running at http://localhost:${PORT}`);
});
