# Employee Management Dashboard (MERN)

A full-stack **MERN** (MongoDB · Express · React · Node.js) Employee Management Dashboard featuring JWT authentication, full employee CRUD, search & filtering, pagination, and an analytics dashboard with charts.

> Built for a React technical assessment — every mandatory requirement plus the bonus items (Context API, Tailwind CSS, protected routes, debounced search, responsive design) is implemented.

---

## ✨ Features

### Authentication
- Login page with **email + password validation** (client-side + server-side)
- **JWT** issued by the backend, stored in `localStorage`
- Auth state managed via **React Context API** with token re-validation on refresh
- **Protected routes** — unauthenticated users are redirected to `/login`
- Logout that clears the session

### Employee Management
- Listing in a responsive table: **Name, Email, Department, Designation, Status, Joining Date**
- **Create / Edit / Delete** with a modal form and a **delete confirmation** dialog
- Inline form validation and friendly error messages

### Search & Filter
- **Debounced** search by name / email (450ms)
- Filter by **department** and by **status**
- Filters combine and reset pagination automatically

### Analytics Dashboard (Recharts)
- Stat cards: **Total**, **Active**, **Inactive/Left**, **Departments**
- **Department-wise count** (bar chart)
- **Status distribution** (donut chart)
- **Monthly joined employees** (line chart)
- Department headcount progress bars

### UX & Reliability
- Distinct **loading**, **error** (with retry), and **empty** states everywhere
- Toast notifications for actions
- Fully **responsive** (sidebar collapses to a mobile drawer)
- Pagination with compact page numbers

---

## 🧱 Tech Stack

| Layer     | Tech                                                                 |
|-----------|---------------------------------------------------------------------|
| Frontend  | React 18, React Router DOM 6, Axios, Recharts, Tailwind CSS, Vite    |
| Backend   | Node.js, Express, Mongoose, JWT, bcryptjs, express-validator        |
| Database  | MongoDB                                                              |

---

## 📁 Project Structure

```
employee-management-assessment/
├── server/                 # Express + MongoDB API
│   ├── src/
│   │   ├── config/db.js
│   │   ├── models/         # User, Employee
│   │   ├── middleware/      # auth (JWT), error handling
│   │   ├── controllers/     # auth, employee (incl. analytics aggregation)
│   │   ├── routes/
│   │   ├── seed.js          # creates admin + 48 sample employees
│   │   ├── app.js
│   │   └── server.js
│   └── .env.example
├── client/                 # React (Vite) app
│   └── src/
│       ├── api/             # axios instance + endpoint helpers
│       ├── context/         # AuthContext, ToastContext
│       ├── components/      # Layout, Modal, table bits, charts cards…
│       ├── hooks/useDebounce.js
│       └── pages/           # Login, Analytics, Employees, NotFound
├── package.json            # root convenience scripts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ (tested on 22)
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) — or a MongoDB Atlas URI

### 1. Clone & install
```bash
git clone <your-repo-url>
cd employee-management-assessment

# install root, server and client deps
npm install
npm run install:all
```

### 2. Configure environment
```bash
cp server/.env.example server/.env
```
Edit `server/.env` if needed (Mongo URI, JWT secret, seed admin credentials). Defaults work out of the box for a local MongoDB.

### 3. Seed the database
Creates an admin user and 48 sample employees:
```bash
npm run seed
```

### 4. Run the app
```bash
# runs the API (:5000) and the Vite client (:5173) together
npm run dev
```
Then open **http://localhost:5173**.

> Prefer separate terminals? Use `npm run dev:server` and `npm run dev:client`.

---

## 🔑 Demo Credentials

```
Email:    admin@example.com
Password: admin123
```
(The login screen has a “Use demo credentials” shortcut.)

---

## 🔌 API Reference

Base URL: `http://localhost:5000/api` (the client uses a Vite proxy, so it calls `/api` directly).

| Method | Endpoint                         | Auth | Description                              |
|--------|----------------------------------|------|------------------------------------------|
| POST   | `/auth/login`                    | —    | Login, returns `{ token, user }`         |
| POST   | `/auth/register`                 | —    | Create an account                        |
| GET    | `/auth/me`                       | ✅   | Current user from token                  |
| GET    | `/employees`                     | ✅   | List — supports `search, department, status, page, limit, sort` |
| POST   | `/employees`                     | ✅   | Create employee                          |
| GET    | `/employees/:id`                 | ✅   | Get one                                  |
| PUT    | `/employees/:id`                 | ✅   | Update                                   |
| DELETE | `/employees/:id`                 | ✅   | Delete                                   |
| GET    | `/employees/stats/analytics`     | ✅   | Aggregated analytics for the dashboard   |

Example list response:
```json
{
  "data": [ /* employees */ ],
  "pagination": { "total": 48, "page": 1, "limit": 8, "totalPages": 6 }
}
```

---

## ✅ Requirement Checklist

- [x] Login page with email/password fields + validation
- [x] JWT handling, stored in localStorage, redirect on auth
- [x] Logout
- [x] Employee table (Name, Email, Department, Designation, Status, Joining Date)
- [x] Create / Edit / Delete (with confirmation popup)
- [x] Search by name/email
- [x] Filter by department & status
- [x] Analytics: totals, active, department-wise, monthly joined, status distribution
- [x] Pagination
- [x] Loading / error / empty states
- [x] React Router DOM, Axios, functional components, hooks
- [x] **Bonus:** Context API, Tailwind CSS, protected routes, debounced search, responsive design

---

## 📝 Notes
- Passwords are hashed with bcrypt; the `password` field is never returned by the API.
- The analytics endpoint uses MongoDB **aggregation pipelines** (group by department/status/month).
- Validation runs on both the client (UX) and server (`express-validator`, source of truth).
