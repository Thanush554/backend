import * as Expense from '../models/expenseModel.js';

export const list = (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.max(parseInt(req.query.limit, 10) || 20, 1);
  const offset = (page - 1) * limit;

  const filter = {
    category: req.query.category,
    startDate: req.query.startDate,
    endDate: req.query.endDate,
    search: req.query.search,
    minAmount: req.query.minAmount ? parseFloat(req.query.minAmount) : undefined,
    maxAmount: req.query.maxAmount ? parseFloat(req.query.maxAmount) : undefined,
    limit,
    offset
  };

  Expense.getFiltered(filter, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ page, limit, data: rows });
  });
};

export const get = (req, res) => {
  Expense.getById(req.params.id, (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  });
};

export const create = (req, res) => {
  const payload = req.body;
  Expense.create(payload, (err, created) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json(created);
  });
};

export const update = (req, res) => {
  Expense.update(req.params.id, req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.changes === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Updated' });
  });
};

export const summary = (req, res) => {
  const groupBy = req.query.groupBy === 'month' ? 'month' : 'category';
  Expense.getSummary(groupBy, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ groupBy, summary: rows });
  });
};

export const remove = (req, res) => {
  Expense.remove(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.changes === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  });
};
