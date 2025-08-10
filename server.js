// server.js
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const helmet = require('helmet');
const { body, validationResult } = require('express-validator');

const app = express();
const PORT = process.env.PORT || 3000;

// Basic security & parsing
app.use(helmet());
app.use(express.json());

// Allow requests from your front-end origin (set in .env)
const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';
app.use(cors({ origin: allowedOrigin }));

// Create MySQL connection pool using environment variables
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Registration endpoint with validation
app.post(
  '/api/register',
  [
    body('name').isLength({ min: 2 }).trim().escape(),
    body('email').isEmail().normalizeEmail(),
    body('phone').optional().trim().escape(),
    body('age').optional().isInt({ min: 1, max: 150 }).toInt(),
    body('gender').optional().isIn(['Male', 'Female', 'Other']),
    body('profession').optional().trim().escape(),
    body('interest').optional().trim().escape(),
    body('city').optional().trim().escape(),
    body('state').optional().trim().escape()
  ],
  async (req, res) => {
    // validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ status: 'error', errors: errors.array() });
    }

    const {
      name,
      email,
      phone = null,
      age = null,
      gender = 'Other',
      profession = null,
      interest = null,
      city = null,
      state = null
    } = req.body;

    try {
      const sql = `INSERT INTO registrations 
        (name, email, phone, age, gender, profession, interest, city, state, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`;

      await pool.execute(sql, [name, email, phone, age, gender, profession, interest, city, state]);

      return res.json({ status: 'success', message: 'Registration saved.' });
    } catch (err) {
      console.error('DB error:', err);
      return res.status(500).json({ status: 'error', message: 'Database error' });
    }
  }
);

// Optional: simple endpoint to fetch recent registrations (admin use)
app.get('/api/registrations', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM registrations ORDER BY created_at DESC LIMIT 100');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: 'error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
