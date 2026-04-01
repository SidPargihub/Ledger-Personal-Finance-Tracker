'use strict';
require('dotenv').config();
var express = require('express');
var mysql   = require('mysql2/promise');
var path    = require('path');

var app  = express();
var PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ── Database connection pool ─────────────────────────────────────
var pool = mysql.createPool({
  host:               process.env.DB_HOST  || 'localhost',
  port:    parseInt(  process.env.DB_PORT) || 3306,
  user:               process.env.DB_USER  || 'root',
  password:           process.env.DB_PASS  || '',
  database:           process.env.DB_NAME  || 'ledger',
  waitForConnections: true,
  connectionLimit:    10,
  decimalNumbers:     true,
});

// Verify DB connection on startup
pool.getConnection().then(function(conn) {
  console.log('Connected to MySQL database:', process.env.DB_NAME);
  conn.release();
}).catch(function(err) {
  console.error('MySQL connection failed:', err.message);
  console.error('Check your .env file — DB_HOST, DB_USER, DB_PASS, DB_NAME');
  process.exit(1);
});

// ── Helper: map DB row -> frontend object ────────────────────────
function rowToItem(r) {
  var item = {
    id:     r.id,
    type:   r.type,
    desc:   r.desc_text,
    amount: Number(r.amount),
  };
  if (r.category)    item.category   = r.category;
  if (r.asset_class) item.assetClass = r.asset_class;
  if (r.date)        item.date       = r.date.toISOString().split('T')[0];
  if (r.qty       != null) item.qty      = Number(r.qty);
  if (r.buy_price != null) item.buyPrice = Number(r.buy_price);
  if (r.rate      != null) item.rate     = Number(r.rate);
  if (r.goal      != null) item.goal     = Number(r.goal);
  return item;
}

function or(val, fallback) {
  return (val !== undefined && val !== null) ? val : fallback;
}

// ── GET /api/data ────────────────────────────────────────────────
app.get('/api/data', function(req, res) {
  Promise.all([
    pool.query('SELECT * FROM items ORDER BY date DESC, created_at DESC'),
    pool.query("SELECT value_text FROM settings WHERE key_name = 'budget'"),
  ]).then(function(results) {
    var itemRows    = results[0][0];
    var settingRows = results[1][0];
    res.json({
      items:  itemRows.map(rowToItem),
      budget: settingRows.length ? Number(settingRows[0].value_text) : 0,
    });
  }).catch(function(err) {
    console.error('GET /api/data error:', err);
    res.status(500).json({ error: 'Failed to load data' });
  });
});

// ── POST /api/items ──────────────────────────────────────────────
app.post('/api/items', function(req, res) {
  var b = req.body;
  if (!b || !b.id || !b.type || !b.desc) {
    return res.status(400).json({ error: 'Missing required fields: id, type, desc' });
  }
  pool.query(
    'INSERT INTO items (id, type, desc_text, amount, category, asset_class, date, qty, buy_price, rate, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [
      b.id,
      b.type,
      b.desc,
      or(b.amount, 0),
      or(b.category, null),
      or(b.assetClass, null),
      or(b.date, null),
      or(b.qty, null),
      or(b.buyPrice, null),
      or(b.rate, null),
      or(b.goal, null),
    ]
  ).then(function() {
    res.status(201).json({ ok: true });
  }).catch(function(err) {
    console.error('POST /api/items error:', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Item with this ID already exists' });
    }
    res.status(500).json({ error: 'Failed to save item' });
  });
});

// ── PATCH /api/items/:id ─────────────────────────────────────────
app.patch('/api/items/:id', function(req, res) {
  var id = parseInt(req.params.id);
  var b  = req.body;
  if (!id || isNaN(id)) return res.status(400).json({ error: 'Invalid item ID' });

  var allowed = {
    amount:     'amount',
    category:   'category',
    assetClass: 'asset_class',
    qty:        'qty',
    buyPrice:   'buy_price',
    rate:       'rate',
    goal:       'goal',
  };
  var sets = [], vals = [];
  Object.keys(allowed).forEach(function(key) {
    if (b[key] !== undefined) {
      sets.push(allowed[key] + ' = ?');
      vals.push(b[key]);
    }
  });
  if (!sets.length) return res.status(400).json({ error: 'No updatable fields provided' });
  vals.push(id);

  pool.query('UPDATE items SET ' + sets.join(', ') + ' WHERE id = ?', vals)
    .then(function(result) {
      if (result[0].affectedRows === 0) return res.status(404).json({ error: 'Item not found' });
      res.json({ ok: true });
    }).catch(function(err) {
      console.error('PATCH /api/items/:id error:', err);
      res.status(500).json({ error: 'Failed to update item' });
    });
});

// ── DELETE /api/items/:id ────────────────────────────────────────
app.delete('/api/items/:id', function(req, res) {
  var id = parseInt(req.params.id);
  if (!id || isNaN(id)) return res.status(400).json({ error: 'Invalid item ID' });
  pool.query('DELETE FROM items WHERE id = ?', [id])
    .then(function(result) {
      if (result[0].affectedRows === 0) return res.status(404).json({ error: 'Item not found' });
      res.json({ ok: true });
    }).catch(function(err) {
      console.error('DELETE /api/items/:id error:', err);
      res.status(500).json({ error: 'Failed to delete item' });
    });
});

// ── DELETE /api/items ────────────────────────────────────────────
app.delete('/api/items', function(req, res) {
  pool.query('DELETE FROM items')
    .then(function() { res.json({ ok: true }); })
    .catch(function(err) {
      console.error('DELETE /api/items error:', err);
      res.status(500).json({ error: 'Failed to clear items' });
    });
});

// ── PUT /api/budget ──────────────────────────────────────────────
app.put('/api/budget', function(req, res) {
  var budget = parseFloat(req.body && req.body.budget);
  if (isNaN(budget) || budget < 0) {
    return res.status(400).json({ error: 'Budget must be a non-negative number' });
  }
  pool.query(
    "INSERT INTO settings (key_name, value_text) VALUES ('budget', ?) ON DUPLICATE KEY UPDATE value_text = VALUES(value_text)",
    [String(budget)]
  ).then(function() {
    res.json({ ok: true });
  }).catch(function(err) {
    console.error('PUT /api/budget error:', err);
    res.status(500).json({ error: 'Failed to save budget' });
  });
});

// ── Catch-all: serve frontend ────────────────────────────────────
app.get('*', function(req, res) {
  res.sendFile(path.join(__dirname, 'ledger.html'));
});

// ── Start ────────────────────────────────────────────────────────
app.listen(PORT, function() {
  console.log('\nLedger running at http://localhost:' + PORT);
  console.log('Press Ctrl+C to stop.\n');
});
