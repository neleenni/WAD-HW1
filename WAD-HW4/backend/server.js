const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { pool, createTables } = require('./database');

const app = express();
const SECRET = process.env.JWT_SECRET || 'muuda-see-salajane-voti';
const COOKIE = { httpOnly: true, sameSite: 'lax' };

// credentials: true lubab brauseril küpsist kaasa saata
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Loob JWT ja paneb selle küpsisesse
function sendToken(res, userId) {
  const token = jwt.sign({ id: userId }, SECRET, { expiresIn: '1h' });
  res.cookie('jwt', token, { ...COOKIE, maxAge: 60 * 60 * 1000 });
  res.status(201).json({ userId });
}

// Kaitse: ilma kehtiva tokenita edasi ei pääse
function requireAuth(req, res, next) {
  try {
    req.user = jwt.verify(req.cookies.jwt, SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Not logged in' });
  }
}

app.post('/auth/signup', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  const hash = await bcrypt.hash(password, 10);
  // Kui email on juba olemas, siis rida ei lisata
  const result = await pool.query(
    'INSERT INTO users (email, password) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING RETURNING id',
    [email, hash]
  );
  if (result.rows.length === 0) return res.status(409).json({ error: 'User already exists' });
  sendToken(res, result.rows[0].id);
});

app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  const user = result.rows[0];
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Wrong email or password' });
  }
  sendToken(res, user.id);
});

// Frontend küsib siit, kas kasutaja on sisse logitud
app.get('/auth/authenticate', requireAuth, (req, res) => res.json({ authenticated: true }));

app.get('/auth/logout', (req, res) => {
  res.clearCookie('jwt', COOKIE).json({ message: 'Logged out' });
});

// Kõik postituste päringud nõuavad sisselogimist
app.use('/api/posts', requireAuth);

app.get('/api/posts', async (req, res) => {
  const result = await pool.query('SELECT * FROM posts ORDER BY date DESC');
  res.json(result.rows);
});

app.post('/api/posts', async (req, res) => {
  const { body } = req.body || {};
  if (!body) return res.status(400).json({ error: 'Body required' });
  const result = await pool.query('INSERT INTO posts (body) VALUES ($1) RETURNING *', [body]);
  res.status(201).json(result.rows[0]);
});

app.delete('/api/posts', async (req, res) => {
  await pool.query('DELETE FROM posts');
  res.json({ message: 'All posts deleted' });
});

app.get('/api/posts/:id', async (req, res) => {
  const result = await pool.query('SELECT * FROM posts WHERE id = $1', [Number(req.params.id) || 0]);
  if (result.rows.length === 0) return res.status(404).json({ error: 'Post not found' });
  res.json(result.rows[0]);
});

app.put('/api/posts/:id', async (req, res) => {
  const { body } = req.body || {};
  if (!body) return res.status(400).json({ error: 'Body required' });
  const result = await pool.query('UPDATE posts SET body = $1 WHERE id = $2 RETURNING *', [
    body,
    Number(req.params.id) || 0,
  ]);
  if (result.rows.length === 0) return res.status(404).json({ error: 'Post not found' });
  res.json(result.rows[0]);
});

app.delete('/api/posts/:id', async (req, res) => {
  const result = await pool.query('DELETE FROM posts WHERE id = $1', [Number(req.params.id) || 0]);
  if (result.rowCount === 0) return res.status(404).json({ error: 'Post not found' });
  res.json({ message: 'Post deleted' });
});

createTables()
  .then(() => app.listen(3000, () => console.log('Server: http://localhost:3000')))
  .catch((err) => console.error('Andmebaasi viga:', err.message));