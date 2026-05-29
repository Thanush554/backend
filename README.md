# Expenses Backend (Express, SQLite, MVC)

Quick scaffold for an expenses management API (MVC pattern).

Run:

```bash
cd expenses-backend
npm install
# create .env with API_KEY (or use default 'secret')
npm start
```

API endpoints:

- `GET /api/expenses` — list expenses with optional filters and pagination
- `GET /api/expenses/summary?groupBy=category|month` — get totals grouped by category or month
- `GET /api/expenses/:id` — get expense by ID
- `POST /api/expenses` — create expense (json body)
- `PUT /api/expenses/:id` — update expense
- `DELETE /api/expenses/:id` — delete expense

Filter query parameters on `GET /api/expenses`:

- `category`
- `search` (searches description and category)
- `startDate`
- `endDate`
- `minAmount`
- `maxAmount`
- `page` (default 1)
- `limit` (default 20)

Example create body:

```json
{ "description": "Lunch", "amount": 12.5, "category": "Food", "date": "2026-05-29" }
```

Security:

- The API is protected by a simple API key. Set `API_KEY` in a `.env` file at the project root.
- Send the key as `Authorization: Bearer <API_KEY>` or in header `x-api-key`.
