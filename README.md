# Bank Easy — Full-Stack Banking Application

A modern banking application with soft neumorphic UI, JWT authentication with session tracking, and MySQL-backed banking operations.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite + Tailwind CSS v4 |
| Backend | Node.js + Express |
| Database | MySQL (Aiven cloud) |
| Auth | JWT (httpOnly cookies) + bcrypt |

## Quick Start

### 1. Database Setup

Run the schema against your MySQL instance:

```bash
mysql -h <host> -P <port> -u <user> -p <dbname> < schema.sql
```

### 2. Backend

```bash
cd server
cp .env.example .env          # Fill in your Aiven credentials & JWT secret
npm install
node index.js                  # Starts on port 5000
```

### 3. Frontend

```bash
cd client
npm install
npm run dev                    # Starts on port 5173 with API proxy
```

Open **http://localhost:5173** in your browser.

## Folder Structure

```
Bank-Easy-App/
├── server/                    # Express backend
│   ├── config/db.js           # MySQL pool (Aiven SSL)
│   ├── middleware/auth.js     # JWT verify + session check
│   ├── routes/auth.js         # Signup, Login, Logout, Me
│   ├── routes/bank.js         # Balance, Transfer (DB transactions)
│   ├── routes/history.js      # Transaction history
│   ├── .env.example
│   └── index.js
├── client/                    # React + Vite frontend
│   ├── src/
│   │   ├── components/        # NeuCard, NeuButton, NeuInput, Navbar
│   │   ├── context/           # AuthContext (login/logout/signup)
│   │   ├── pages/             # Welcome, Login, Signup, Dashboard,
│   │   │                      # Balance, Transfer, History, Profile
│   │   ├── routes/            # ProtectedRoute
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css          # Neumorphic design system
│   ├── vite.config.js         # API proxy to backend
│   └── index.html
├── schema.sql                 # MySQL DDL (3 tables)
└── README.md
```

## Security

- Passwords hashed with **bcrypt** (cost factor 12)
- JWT stored in **httpOnly** cookie (not accessible from JS)
- Active sessions tracked in `bank_user_jwt` table (token hash + expiry + revoked flag)
- Middleware verifies JWT signature + checks session in DB
- Logout revokes the token in DB
- Transfers use **MySQL transactions** with `FOR UPDATE` row locking
