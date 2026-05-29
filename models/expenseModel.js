import db from '../db.js';

export const getAll = (cb) => {
  db.all('SELECT * FROM expenses ORDER BY date DESC', [], cb);
};

export const getFiltered = (filter, cb) => {
  const clauses = [];
  const params = [];

  if (filter.category) {
    clauses.push('category = ?');
    params.push(filter.category);
  }

  if (filter.startDate) {
    clauses.push('date >= ?');
    params.push(filter.startDate);
  }

  if (filter.endDate) {
    clauses.push('date <= ?');
    params.push(filter.endDate);
  }

  if (filter.minAmount !== undefined) {
    clauses.push('amount >= ?');
    params.push(filter.minAmount);
  }

  if (filter.maxAmount !== undefined) {
    clauses.push('amount <= ?');
    params.push(filter.maxAmount);
  }

  if (filter.search) {
    clauses.push('(description LIKE ? OR category LIKE ?)');
    params.push(`%${filter.search}%`, `%${filter.search}%`);
  }

  let query = 'SELECT * FROM expenses';
  if (clauses.length) query += ` WHERE ${clauses.join(' AND ')}`;
  query += ' ORDER BY date DESC';

  if (filter.limit) {
    query += ' LIMIT ?';
    params.push(filter.limit);
  }
  if (filter.offset) {
    query += ' OFFSET ?';
    params.push(filter.offset);
  }

  db.all(query, params, cb);
};

export const getById = (id, cb) => {
  db.get('SELECT * FROM expenses WHERE id = ?', [id], cb);
};

export const create = (expense, cb) => {
  const { description, amount, category, date } = expense;
  db.run(
    'INSERT INTO expenses (description, amount, category, date) VALUES (?,?,?,?)',
    [description, amount, category, date],
    function (err) {
      if (err) return cb(err);
      cb(null, { id: this.lastID, description, amount, category, date });
    }
  );
};

export const update = (id, expense, cb) => {
  const { description, amount, category, date } = expense;
  db.run(
    'UPDATE expenses SET description = ?, amount = ?, category = ?, date = ? WHERE id = ?',
    [description, amount, category, date, id],
    function (err) {
      if (err) return cb(err);
      cb(null, { changes: this.changes });
    }
  );
};

export const getSummary = (groupBy, cb) => {
  let query;
  if (groupBy === 'month') {
    query = `SELECT strftime('%Y-%m', date) AS period, SUM(amount) AS total
             FROM expenses
             GROUP BY period
             ORDER BY period DESC`;
  } else {
    query = `SELECT category AS key, SUM(amount) AS total
             FROM expenses
             GROUP BY category
             ORDER BY total DESC`;
  }
  db.all(query, [], cb);
};

export const remove = (id, cb) => {
  db.run('DELETE FROM expenses WHERE id = ?', [id], function (err) {
    if (err) return cb(err);
    cb(null, { changes: this.changes });
  });
};
