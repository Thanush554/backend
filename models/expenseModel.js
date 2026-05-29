import db from '../db.js';

export const getAll = (cb) => {
  db.all('SELECT * FROM expenses ORDER BY date DESC', [], cb);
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

export const remove = (id, cb) => {
  db.run('DELETE FROM expenses WHERE id = ?', [id], function (err) {
    if (err) return cb(err);
    cb(null, { changes: this.changes });
  });
};
