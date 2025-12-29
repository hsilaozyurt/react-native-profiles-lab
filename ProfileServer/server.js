const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Fake profile data
const profiles = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  age: 20 + (i % 10),
  phone: `555-000-${i + 1}`,
  bio: 'This is a sample profile bio.',
}));

// GET /profiles?page=1&limit=10
app.get('/profiles', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const start = (page - 1) * limit;
  const end = start + limit;

  res.json(profiles.slice(start, end));
});

// GET /profiles/:id
app.get('/profiles/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const profile = profiles.find((p) => p.id === id);

  if (!profile) {
    return res.status(404).json({ message: 'Profile not found' });
  }

  res.json(profile);
});

// IMPORTANT: listen on all interfaces
app.listen(3000, '0.0.0.0', () => {
  console.log('Server running on http://0.0.0.0:3000');
});
