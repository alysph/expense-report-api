const validateExpense = (req, res, next) => {
  const { amount, category, date } = req.body;
  const errors = [];

  if (amount === undefined || amount === null) {
    errors.push('El monto es requerido');
  } else if (isNaN(amount) || Number(amount) <= 0) {
    errors.push('El monto debe ser un número positivo');
  }

  if (!category || category.trim() === '') {
    errors.push('La categoría es requerida');
  }

  if (!date) {
    errors.push('La fecha es requerida');
  } else if (isNaN(Date.parse(date))) {
    errors.push('La fecha no es válida');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};

module.exports = { validateExpense };