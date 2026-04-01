const express = require('express');
const cors    = require('cors');
const { read, write } = require('./database');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// ── DONORS ──────────────────────────────────────

// GET all donors — optional ?blood= filter
app.get('/api/donors', (req, res) => {
  const db = read();
  const { blood } = req.query;
  const donors = blood
    ? db.donors.filter(d => d.blood === blood)
    : db.donors;
  res.json(donors.slice().reverse());
});

// POST register donor
app.post('/api/donors', (req, res) => {
  const { name, age, blood, phone, city } = req.body;
  if (!name || !age || !blood || !phone || !city)
    return res.status(400).json({ error: 'All fields are required.' });

  const db = read();
  if (db.donors.find(d => d.phone === phone))
    return res.status(409).json({ error: 'This phone number is already registered.' });

  const donor = { id: Date.now(), name, age, blood, phone, city, createdAt: new Date().toLocaleString() };
  db.donors.push(donor);
  write(db);

  res.json({ success: true, message: `${name}, you are registered successfully!` });
});

// ── EMERGENCIES ──────────────────────────────────

// GET all emergencies — optional ?blood= filter
app.get('/api/emergencies', (req, res) => {
  const db = read();
  const { blood } = req.query;
  const list = blood
    ? db.emergencies.filter(e => e.blood === blood)
    : db.emergencies;
  res.json(list.slice().reverse());
});

// POST new emergency + return matched donors with FULL details
app.post('/api/emergencies', (req, res) => {
  const { name, blood, city, phone } = req.body;
  if (!name || !blood || !city || !phone)
    return res.status(400).json({ error: 'All fields are required.' });

  const db = read();

  // Save emergency request
  db.emergencies.push({ id: Date.now(), name, blood, city, phone, createdAt: new Date().toLocaleString() });
  write(db);

  // Find matched donors — same blood group + same city (case-insensitive)
  const matched = db.donors.filter(d =>
    d.blood === blood &&
    d.city.toLowerCase() === city.toLowerCase()
  );

  res.json({ success: true, matched });
});

// ── START ────────────────────────────────────────
app.listen(3001, () => {
  console.log('');
  console.log('✅ SBDEN Backend Running!');
  console.log('🌐 Open → http://localhost:3000');
  console.log('');
});
