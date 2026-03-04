# Expense Tracker — Backend Added

This workspace now includes a minimal Node/Express backend that serves `index.html` and provides a simple JSON API for expenses.

Quick start (Windows PowerShell):

```powershell
cd "d:\Projects\expense-tracker"
npm install
npm start
```

The server runs on port `3000` by default. Open http://localhost:3000 in your browser.

Notes:
- API endpoints: `GET /api/expenses`, `POST /api/expenses`, `PUT /api/expenses/:id`, `DELETE /api/expenses/:id`.
- Data is persisted to `data/expenses.json`.
