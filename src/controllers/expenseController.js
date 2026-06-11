const pool = require('../db');

const getExpenses = async (req, res, next) => {
  try {
    const { category, from, to } = req.query;
    let query = 'SELECT * FROM expenses WHERE 1=1';
    const params = [];

    if (category) {
      params.push(category);
      query += ` AND category = $${params.length}`;
    }
    if (from) {
      params.push(from);
      query += ` AND date >= $${params.length}`;
    }
    if (to) {
      params.push(to);
      query += ` AND date <= $${params.length}`;
    }

    query += ' ORDER BY date DESC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

const getExpenseById = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM expenses WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      const err = new Error('Gasto no encontrado');
      err.status = 404;
      return next(err);
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

const createExpense = async (req, res, next) => {
  try {
    const { amount, category, description, date } = req.body;
    const result = await pool.query(
      'INSERT INTO expenses (amount, category, description, date) VALUES ($1, $2, $3, $4) RETURNING *',
      [amount, category, description, date]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

const updateExpense = async (req, res, next) => {
  try {
    const { amount, category, description, date } = req.body;
    const result = await pool.query(
      'UPDATE expenses SET amount = $1, category = $2, description = $3, date = $4 WHERE id = $5 RETURNING *',
      [amount, category, description, date, req.params.id]
    );
    if (result.rows.length === 0) {
      const err = new Error('Gasto no encontrado');
      err.status = 404;
      return next(err);
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

const deleteExpense = async (req, res, next) => {
  try {
    const result = await pool.query('DELETE FROM expenses WHERE id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) {
      const err = new Error('Gasto no encontrado');
      err.status = 404;
      return next(err);
    }
    res.json({ message: 'Gasto eliminado', expense: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

const getSummaryByCategory = async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT category, SUM(amount) AS total, COUNT(*) AS count FROM expenses GROUP BY category ORDER BY total DESC'
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  getSummaryByCategory,
};