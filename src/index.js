const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json())

app.get('/health', (req, res)=> {
    res.status(200).json({ status: 'ok'});
});
const pool = require('./db');

app.get('/health/db', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ database: 'connected' });
  } catch (err) {
    res.status(500).json({ database: 'error', message: err.message });
  }
});

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});