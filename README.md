# Finova — Full-Stack Personal Finance Analytics Platform

Finova is a full-stack personal finance analytics platform built using React, Node.js, Express, and MongoDB.

It allows users to manage financial transactions, analyze spending patterns, and visualize financial trends through dynamic charts powered by persistent backend data.

---

# Overview

Finova provides a complete transaction management and financial analytics system.

The application supports:

- Full transaction lifecycle management (Create, Read, Update, Delete)
- Persistent data storage using MongoDB
- Dynamic financial analytics
- Interactive data visualization
- Role-based UI behavior
- CSV export functionality

The project demonstrates full-stack architecture with REST APIs, database modeling, and frontend-backend integration.

---

# Features

## Dashboard Analytics

- Total balance calculation
- Income tracking
- Expense tracking
- Savings rate calculation
- Monthly balance trend visualization
- Income vs Expenses comparison
- Category-wise spending distribution

All charts update dynamically based on stored transactions.

---

## Transaction Management (CRUD)

Users can:

- Add transactions
- Edit transactions
- Delete transactions (with confirmation)
- View transaction history
- Filter transactions by category
- Search transactions
- Export transaction data to CSV

All operations persist in MongoDB.

---

## Role-Based Interaction

Supports two roles:

### Viewer

- Read-only access
- Cannot modify transactions

### Admin

- Add transactions
- Edit transactions
- Delete transactions

Role switching simulates permission-based interfaces.

---

## Persistent Backend Storage

Transactions are stored in MongoDB using Mongoose models.

This enables:

- Data persistence after refresh
- Real backend interaction
- Reliable state management
- Scalable data storage

---

# Tech Stack

## Frontend

- React
- Vite
- JavaScript (ES6+)
- Custom SVG Charts
- React Hooks:
  - useState
  - useEffect
  - useMemo

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## API Design

- RESTful API architecture
- JSON-based request/response handling
- CRUD endpoints

## Development Tools

- MongoDB Compass
- Nodemon
- Git & GitHub
- Vercel (frontend deployment)

---

# Project Structure
finova/
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── api/
│ │ ├── constants/
│ │ └── App.jsx
│
├── backend/
│ ├── models/
│ ├── controllers/
│ ├── routes/
│ ├── middleware/
│ ├── seed/
│ └── server.js


---

# System Architecture


React Frontend
↓
API Requests
↓
Express Backend
↓
MongoDB Database
↓
Response → UI Update → Chart Re-render


This architecture enables dynamic analytics updates based on stored financial data.

---

# Installation

Clone repository:

```bash
git clone https://github.com/Shanica-pandey/finova-finance-dashboard.git
cd finova-finance-dashboard
```

## Install Dependencies

### Frontend

```bash
cd frontend
npm install
```

### Backend

```bash
cd backend
npm install
```

## Run Development Servers

Start backend:

```bash
cd backend
npm run dev
```

Start frontend:

```bash
cd frontend
npm run dev
```

Open:

`http://localhost:5173`

## Database Setup

MongoDB must be running locally.

Default connection:

`mongodb://localhost:27017/finova`

## Seed Sample Data (Optional)

Run:

```bash
node backend/seed/seedTransactions.js
```

This populates the database with sample transactions.

---

# API Endpoints

## Transactions

- `GET    /api/transactions`
- `POST   /api/transactions`
- `PUT    /api/transactions/:id`
- `DELETE /api/transactions/:id`

These endpoints support full transaction lifecycle operations.

---

# Deployment

Frontend deployed using:

- Vercel

Backend can be deployed using:

- Render
- Railway
- VPS-based Node server

---

# Author

Shanica Pandey