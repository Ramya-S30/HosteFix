# HosteFix - Hostel Complaint Platform

A full-stack hostel complaint management system with role-based access for Students, Wardens, and Admins.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB

## Project Structure

```
├── src/              # React frontend
├── backend/          # Express backend
│   ├── src/
│   │   ├── config/   # DB connection
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   └── package.json
└── package.json
```

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env   # update MONGO_URI and JWT_SECRET
npm run dev
```

### Frontend

```bash
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/complaints` | Student |
| GET | `/api/complaints/my` | Student |
| GET | `/api/complaints/:id` | Authenticated |
| GET | `/api/admin/complaints` | Admin/Warden |
| PUT | `/api/admin/complaints/:id/assign` | Admin/Warden |
| PUT | `/api/admin/complaints/:id/status` | Admin/Warden |
| GET | `/api/admin/dashboard` | Admin/Warden |

## Roles

- **STUDENT** - Raise and track complaints
- **WARDEN** - View, assign, and update complaint status
- **ADMIN** - Full access including user management
