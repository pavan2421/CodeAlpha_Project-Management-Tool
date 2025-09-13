# 📋 Collab Tool (Trello/Asana-like)

Full-stack collaborative project boards with tasks, comments, auth, and real-time updates.

## 🧱 Stack
- **Frontend**: React (Vite), Axios, React Router, Socket.IO client
- **Backend**: Node.js, Express, Sequelize, PostgreSQL, JWT, Socket.IO
- **DB**: PostgreSQL

---

## 🚀 Local Setup

### 1) PostgreSQL
Create a database (e.g. `collab_db`) and note your connection details.

### 2) Backend
```bash
cd backend
cp .env.example .env    # update DB credentials
npm install
npm run dev             # starts on :4000
```
The server syncs models automatically (for dev).

### 3) Frontend
```bash
cd ../frontend
npm install
npm run dev             # Vite dev server on :5173
```
Optionally, add `VITE_API_BASE=http://localhost:4000` to a `.env` in the `frontend` folder.

---

## 🔐 Auth Flow
- Register: `POST /api/auth/register` → returns `{ user, token }`
- Login: `POST /api/auth/login` → returns `{ user, token }`
- Token stored in `localStorage`; Axios sends `Authorization: Bearer <token>`

---

## 🗂️ Core API Endpoints
- **Projects**
  - `GET /api/projects` – list projects you belong to
  - `POST /api/projects` – create a new project (auto-joins owner)
  - `POST /api/projects/:id/members` – add a user to a project
- **Columns**
  - `GET /api/columns/:projectId` – list columns for a project
  - `POST /api/columns/:projectId` – create a new column
- **Tasks**
  - `GET /api/tasks/:projectId` – list tasks in project
  - `POST /api/tasks/:projectId` – create task
  - `PATCH /api/tasks/:id/move` – move/update task (column/position)
- **Comments**
  - `GET /api/comments/:taskId` – list
  - `POST /api/comments/:taskId` – add
- **Notifications**
  - `GET /api/notifications` – list
  - `PATCH /api/notifications/:id/read` – mark as read

---

## 🔔 Real-time
- Socket.IO joins `project:<projectId>` room.
- Emits:
  - `task:created`, `task:moved`
  - `comment:created`

Frontend connects using the JWT: 
```js
const socket = io(API_BASE, { auth: { token: localStorage.getItem('token') } })
socket.emit('join:project', projectId)
```

---

## 📦 Deployment (Heroku)
**Backend**
1. Create app + Postgres addon.
2. Set `JWT_SECRET`, `CORS_ORIGIN`, and either `DATABASE_URL` or DB fields in Config Vars.
3. Deploy via GitHub or CLI (`git push heroku main`).
4. Scale: `heroku ps:scale web=1`.

**Frontend**
- Deploy to Netlify/Vercel. Set `VITE_API_BASE` env to your backend URL.
- Or build static and serve behind Nginx/Express.

## ☁️ Deployment (AWS Quick Path)
- **RDS (Postgres)** for DB, **EC2** for backend (Node + PM2 + Nginx), **S3/CloudFront** for frontend.
- Update `.env` with RDS connection string and allowed CORS origin.

---

## 🛣️ Next Steps / Improvements
- Drag & Drop (react-beautiful-dnd) with persisted positions
- Role-based access control (owner/admin/member)
- Email invites, password reset
- File attachments (S3)
- Unit/integration tests (Jest + Supertest)
- Migrations with `sequelize-cli` for production
