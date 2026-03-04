const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'expenses.json');

app.use(cors());
app.use(express.json());

async function readData() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (e) {
    return [];
  }
}

async function writeData(arr) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(arr, null, 2), 'utf8');
}

app.get('/api/expenses', async (req, res) => {
  const data = await readData();
  res.json(data);
});

app.post('/api/expenses', async (req, res) => {
  const body = req.body || {};
  if (!body.title || typeof body.amount === 'undefined' || !body.date) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  const data = await readData();
  const id = Date.now();
  const item = { ...body, amount: Number(body.amount), id };
  data.push(item);
  await writeData(data);
  res.status(201).json(item);
});

app.put('/api/expenses/:id', async (req, res) => {
  const id = Number(req.params.id);
  const body = req.body || {};
  const data = await readData();
  const idx = data.findIndex(d => d.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const updated = { ...data[idx], ...body, amount: Number(body.amount) };
  data[idx] = updated;
  await writeData(data);
  res.json(updated);
});

app.delete('/api/expenses/:id', async (req, res) => {
  const id = Number(req.params.id);
  const data = await readData();
  const filtered = data.filter(d => d.id !== id);
  if (filtered.length === data.length) return res.status(404).json({ error: 'Not found' });
  await writeData(filtered);
  res.status(204).end();
});

// Serve static files from project root (serves index.html)
app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
