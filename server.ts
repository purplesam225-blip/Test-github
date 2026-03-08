import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';

const app = express();
const PORT = 3000;

// Initialize Database
const db = new Database('lost_found.db');
db.pragma('journal_mode = WAL');

// Create table if not exists
db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT CHECK(type IN ('lost', 'found')) NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    location TEXT,
    date TEXT,
    contact TEXT,
    status TEXT DEFAULT 'open',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

app.use(express.json());

// API Routes
app.get('/api/items', (req, res) => {
  const { type, status } = req.query;
  let query = 'SELECT * FROM items WHERE 1=1';
  const params = [];

  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }
  
  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }

  query += ' ORDER BY created_at DESC';

  const items = db.prepare(query).all(...params);
  res.json(items);
});

app.post('/api/items', (req, res) => {
  const { type, title, description, location, date, contact } = req.body;
  
  if (!type || !title) {
    return res.status(400).json({ error: 'Type and Title are required' });
  }

  const stmt = db.prepare(`
    INSERT INTO items (type, title, description, location, date, contact)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const info = stmt.run(type, title, description, location, date, contact);
  res.json({ id: info.lastInsertRowid });
});

app.put('/api/items/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const stmt = db.prepare('UPDATE items SET status = ? WHERE id = ?');
  const info = stmt.run(status, id);

  if (info.changes === 0) {
    return res.status(404).json({ error: 'Item not found' });
  }

  res.json({ success: true });
});

app.delete('/api/items/:id', (req, res) => {
  const { id } = req.params;
  const stmt = db.prepare('DELETE FROM items WHERE id = ?');
  const info = stmt.run(id);
  
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  res.json({ success: true });
});


// Vite middleware for development
if (process.env.NODE_ENV !== 'production') {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  // Production static file serving would go here
  // But for this environment, we rely on Vite dev server mostly
  // If we were building, we'd serve from dist
  const path = await import('path');
  const distPath = path.resolve(process.cwd(), 'dist');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
