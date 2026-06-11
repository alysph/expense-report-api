const express = require('express');
const router = express.Router();
const {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  getSummaryByCategory,
} = require('./controllers/expenseController');
const { validateExpense } = require('./middleware/validate');

router.get('/expenses', getExpenses);
router.get('/expenses/summary/by-category', getSummaryByCategory);
router.get('/expenses/:id', getExpenseById);
router.post('/expenses', validateExpense, createExpense);
router.put('/expenses/:id', validateExpense, updateExpense);
router.delete('/expenses/:id', deleteExpense);

module.exports = router;