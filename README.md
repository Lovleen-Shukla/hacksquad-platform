<div align="center">

# 🚀 HackSquad

### **Find Your Dream Hackathon Team. Build Together. Ship Faster.**

A full-stack **MERN** hackathon collaboration platform featuring **real-time Socket.IO chat**, **live notifications**, **Google OAuth 2.0**, **secure password recovery**, **smart team matching**, and **verified peer reviews** — wrapped in a sleek dark glassmorphic UI.

<p>
  <img src="https://img.shields.io/badge/MERN-Stack-3C873A?style=for-the-badge&logo=mongodb&logoColor=white" alt="MERN Stack" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=080b11" alt="React 19" />
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Socket.IO-Realtime-010101?style=for-the-badge&logo=socket.io&logoColor=white" alt="Socket.IO" />
  <img src="https://img.shields.io/badge/Google-OAuth%202.0-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Google OAuth" />
  <img src="https://img.shields.io/badge/Auth-JWT-6366F1?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT Auth" />
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

[Features](#-key-features) • [Architecture](#%EF%B8%8F-architecture) • [Demo Account](#-demo-account) • [Setup Guide](#%EF%B8%8F-local-setup) • [API Reference](#-api-reference) • [Deployment](#-deployment)

</div>

---

## 🧠 Overview

**HackSquad** bridges the gap between solo builders and winning hackathon teams. Browse open squads and developer profiles **even before signing in**, apply in one click, coordinate in **real-time team chat rooms**, get instant **Socket.IO toast notifications**, and build credibility through **peer-to-peer teammate reviews**.

---

## ✨ Key Features

### 🔐 Authentication & Security
- **JWT Authentication** with persistent sessions and normalized user context.
- **Continue with Google (OAuth 2.0)** using Google Identity Services (`google-auth-library` token verification on the backend) — seamlessly links existing accounts or creates new profiles.
- **Forgot & Reset Password Flow** with cryptographically random **SHA-256 hashed tokens**, 15-minute expiration, password strength indicator, and **Nodemailer SMTP** emails (with an automatic local dev-mode reset link fallback when SMTP isn't configured).
- **Security Hardening** with `bcryptjs` password hashing, `helmet` (cross-origin resource policy enabled for avatars), `cors`, and `express-rate-limit`.

### 👥 Team Discovery & Management
- **Public Exploration** — browse recruiting squads (`/teams`), team detail pages (`/teams/:id`), hackers (`/users`), and developer profiles (`/profile/:id`) without hitting a login wall.
- **Multi-Facet Filtering** — filter teams by status (`recruiting`, `full`, or all), experience level, skills, hackathon name, and search query; filter hackers by skills, interests, university, location, and experience level.
- **Full Team Lifecycle** — create, edit, leave, or delete teams with capacity safeguards (prevents reducing `maxMembers` below current member count and auto-toggles `recruiting` ↔ `full`).
- **Application Workflow** — apply with a custom pitch message; team leaders can accept or reject applicants with live notifications.

### 💬 Real-Time Collaboration & Alerts
- **Live Team Chat** powered by **Socket.IO** with emoji picker (`emoji-picker-react`), persistent MongoDB message history, and isolated per-team rooms.
- **Live Toast Notifications & Unread Badge** pushed through user-specific Socket.IO rooms (`room_user_${userId}`) with a live navbar counter, filter tabs (`All` / `Unread` / `Read`), mark-as-read, mark-all-read, and delete actions.

### ⭐ Profiles & Peer Reviews
- **Rich Hacker Portfolios** — avatars (Multer uploads or external URLs), bio, skills, interests, university, projects, achievements, hackathons attended, social links (GitHub, LinkedIn, LeetCode, Codeforces, Kaggle, Devpost, Portfolio), and team preferences.
- **Verified Teammate Reviews** — 1–5 star ratings with comments, strengths, and areas for improvement, automatically aggregated into each user's average trust score.

### 🎨 Modern Dark Glassmorphic UI
- Deep-space `#080b11` palette with ambient neon glow accents, translucent glass cards (`backdrop-blur-md border-white/5`), Framer Motion transitions, and a fully responsive **mobile hamburger navbar**.
- **Live Landing Page** featuring real-time database stats (`GET /api/stats`), **Featured Recruiting Teams**, and a 3-step *How It Works* walkthrough.
- **Personal Dashboard** with stat overview cards (My Teams, Unread Alerts, Peer Rating, Skills Listed), leader badges, open-squad suggestions, and recent notifications.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    Client["React 19 Frontend\n(Tailwind + Framer Motion)"]
    API["Express 5 REST API\n(JWT + Rate Limit + Helmet)"]
    WS["Socket.IO Server\n(Team & User Rooms)"]
    DB[("MongoDB / Atlas\n(Mongoose 8)")]
    Google["Google Identity\n(OAuth 2.0)"]
    SMTP["SMTP Mailer\n(Nodemailer)"]

    Client -- "HTTPS / Axios" --> API
    Client <-- "WebSockets" --> WS
    Client -- "ID Token" --> Google
    API -- "Verify Token" --> Google
    API -- "Reset Emails" --> SMTP
    API --> DB
    WS --> DB
```

---

## 🧪 Demo Account

HackSquad ships with an **idempotent database seeder** (`backend/seed.js`) that populates **8 rich hacker profiles**, **6 hackathon teams** (including pending applications), **team chat history**, **unread notifications**, and **peer reviews** — without deleting existing records.

Use the one-click **Fill** button on the **Login** page, or sign in manually:

| Field | Value |
|---|---|
| **Email** | `demo@hacksquad.dev` |
| **Password** | `Password123!` |

*(All other seeded demo hackers share the same password: `Password123!`)*

```bash
# Seed demo data (safe — skips if demo@hacksquad.dev already exists)
cd backend && npm run seed

# Reset and re-seed demo records cleanly
cd backend && node seed.js --reset
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, React Router 7, Tailwind CSS 3, Framer Motion, Axios, React Hook Form, Lucide Icons, React Hot Toast, Emoji Picker React, Socket.IO Client |
| **Backend** | Node.js, Express 5, Socket.IO 4, Mongoose 8, JWT, bcryptjs, Multer, Nodemailer, Google Auth Library, Helmet, CORS, Compression, Morgan |
| **Database** | MongoDB (Local or MongoDB Atlas) |
| **DevOps** | Docker & Docker Compose, Render (Backend), Vercel / Netlify (Frontend) |

---

## 📁 Project Structure

```text
hackSquad/
├── backend/
│   ├── middleware/
│   │   └── auth.js                  # JWT auth middleware
│   ├── models/
│   │   ├── Message.js               # Team chat messages
│   │   ├── Notification.js          # Real-time alerts
│   │   ├── Review.js                # Peer reviews & ratings
│   │   ├── Team.js                  # Teams, members & applications
│   │   └── User.js                  # Users, OAuth & reset tokens
│   ├── routes/
│   │   ├── auth.js                  # Register, Login, Google, Reset PW, Users
│   │   ├── messages.js              # Team message history
│   │   ├── notifications.js         # Notifications & unread count
│   │   ├── reviews.js               # Submit & fetch peer reviews
│   │   └── teams.js                 # CRUD, apply, manage members, leave
│   ├── utils/
│   │   └── email.js                 # Nodemailer SMTP helper + dev fallback
│   ├── seed.js                      # Idempotent demo data seeder
│   ├── server.js                    # Express + Socket.IO entry point
│   ├── .env.example                 # Backend env template
│   └── package.json
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Auth/
│       │   │   └── GoogleSignInButton.js
│       │   ├── Chat/
│       │   │   └── ChatBox.js
│       │   ├── Common/              # Navbar, PrivateRoute, Button, Input, Loader
│       │   ├── Teams/               # TeamCard, TeamForm
│       │   └── Users/               # UserCard
│       ├── context/
│       │   └── AuthContext.js       # Global auth, socket & unread count state
│       ├── pages/                   # Home, Login, Register, Forgot/Reset PW,
│       │                            # Dashboard, Profile, Teams, Users, About, etc.
│       ├── services/
│       │   ├── api.js               # Axios instance & API wrappers
│       │   └── socket.js            # Socket.IO service singleton
│       ├── App.js
│       └── index.css
├── docker-compose.yml
└── README.md
```

---

## ⚙️ Local Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Lovleen-Shukla/hacksquad-platform.git
cd hacksquad-platform
```

### 2. Configure Environment Variables

Copy the example templates and fill in your values:

#### `backend/.env` (from [`backend/.env.example`](backend/.env.example))
| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Server port (default: `5000`) |
| `MONGODB_URI` | **Yes** | MongoDB local or Atlas connection string (e.g. `mongodb://127.0.0.1:27017/hacksquad`) |
| `JWT_SECRET` | **Yes** | Long random secret string for signing JWTs |
| `FRONTEND_URL` | **Yes** | Frontend origin used for CORS & reset links (e.g. `http://localhost:3000`) |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth 2.0 Web Client ID for Google Sign-In |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` | Optional | SMTP server config for real Forgot Password emails |
| `SMTP_USER` / `SMTP_PASS` | Optional | SMTP credentials (for Gmail, use an **App Password**) |
| `EMAIL_FROM` | Optional | Sender header (e.g. `"HackSquad <no-reply@hacksquad.dev>"`) |

#### `frontend/.env` (from [`frontend/.env.example`](frontend/.env.example))
| Variable | Required | Description |
|---|---|---|
| `REACT_APP_API_URL` | **Yes** | Backend API base URL (e.g. `http://localhost:5000/api`) |
| `REACT_APP_SOCKET_URL` | **Yes** | Socket.IO server URL (e.g. `http://localhost:5000`) |
| `REACT_APP_GOOGLE_CLIENT_ID` | Optional | Must match backend `GOOGLE_CLIENT_ID` |

### 3. Install Dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 4. Seed Demo Data (Recommended)
```bash
cd backend
npm run seed
```

### 5. Run the App

#### Option A — Local Development
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm start
```

#### Option B — Docker Compose
```bash
docker compose up --build
```

---

## 🔑 Google OAuth 2.0 Setup

1. Open [Google Cloud Console](https://console.cloud.google.com/) and create a project named **HackSquad**.
2. Go to **Google Auth Platform → Branding**: set App name (`HackSquad`), support email, and your live frontend domain under *Authorised domains*.
3. Go to **Audience**: select **External** (add test users or publish the app).
4. Go to **Clients → + Create client → Web application**:
   - Add `http://localhost:3000` and your deployed frontend URL (no trailing slash) under **Authorized JavaScript origins**.
5. Copy the **Client ID** into both `GOOGLE_CLIENT_ID` (backend) and `REACT_APP_GOOGLE_CLIENT_ID` (frontend), then restart/redeploy both services.

---

## 📡 API Reference

| Group | Endpoint | Method | Access | Description |
|---|---|---|---|---|
| **Stats** | `/api/stats` | `GET` | Public | Live platform counts for homepage |
| **Auth** | `/api/auth/register` | `POST` | Public | Register a new local account |
| | `/api/auth/login` | `POST` | Public | Sign in with email & password |
| | `/api/auth/google` | `POST` | Public | Verify Google ID token & sign in |
| | `/api/auth/forgot-password` | `POST` | Public | Generate & email password reset link |
| | `/api/auth/reset-password/:token` | `POST` | Public | Reset password with valid token |
| | `/api/auth/me` | `GET` | Auth | Get current user profile |
| | `/api/auth/profile` | `PUT` | Auth | Update profile, preferences & avatar |
| | `/api/auth` | `GET` | Public | Search & filter hackers |
| | `/api/auth/:id` | `GET` | Public | View public hacker profile |
| **Teams** | `/api/teams` | `GET` | Public | List & filter public teams |
| | `/api/teams/my-teams` | `GET` | Auth | Get teams the user leads or joined |
| | `/api/teams/:id` | `GET` | Public | Get team details |
| | `/api/teams` | `POST` | Auth | Create a new team |
| | `/api/teams/:id` | `PUT` | Leader | Update team details |
| | `/api/teams/:id` | `DELETE` | Leader | Delete a team |
| | `/api/teams/:id/apply` | `POST` | Auth | Apply to join a team |
| | `/api/teams/:id/applications/:appId` | `PUT` | Leader | Accept or reject an application |
| | `/api/teams/:teamId/members/:memberId` | `PUT` | Leader | Remove a team member |
| | `/api/teams/:id/leave` | `DELETE` | Member | Leave a team |
| **Messages** | `/api/messages/:teamId` | `GET` | Member | Fetch team chat history |
| **Notifications** | `/api/notifications` | `GET` | Auth | List user notifications (filterable) |
| | `/api/notifications/unread-count` | `GET` | Auth | Get unread badge count |
| | `/api/notifications/read-all` | `PUT` | Auth | Mark all notifications as read |
| | `/api/notifications/:id/read` | `PUT` | Auth | Mark one notification as read |
| | `/api/notifications/:id` | `DELETE` | Auth | Delete a notification |
| **Reviews** | `/api/reviews` | `POST` | Auth | Submit a teammate peer review |
| | `/api/reviews/user/:userId` | `GET` | Public | Get reviews for a hacker |
| | `/api/reviews/my` | `GET` | Auth | Get reviews submitted by current user |

---

## 🌐 Deployment

- **Backend (Render)**: Set `MONGODB_URI`, `JWT_SECRET`, `FRONTEND_URL`, `GOOGLE_CLIENT_ID`, and `SMTP_*` environment variables. Run `npm run seed` once against your production MongoDB URI if you want the demo data live.
- **Frontend (Vercel / Netlify)**: Set `REACT_APP_API_URL`, `REACT_APP_SOCKET_URL`, and `REACT_APP_GOOGLE_CLIENT_ID`, then redeploy (React embeds `REACT_APP_*` variables at build time).

> **Security note:** Always configure `SMTP_*` in production so password reset links are sent exclusively by email instead of running in local dev-fallback mode.

---

## 🔮 Future Scope

- 🎥 Built-in voice/video huddle rooms
- 🤖 AI-powered teammate & project matching
- 📅 Live hackathon calendar integrations (Devpost / MLH)
- 📎 File & image attachments in team chat

---

## 🤝 Contributing

Contributions are welcome!

```bash
1. Fork the repository
2. Create a feature branch   (git checkout -b feat/amazing-feature)
3. Commit your changes       (git commit -m "feat: add amazing feature")
4. Push to the branch        (git push origin feat/amazing-feature)
5. Open a Pull Request
```

---

## 👨‍💻 Author

**Lovleen Shukla**
- GitHub: [@Lovleen-Shukla](https://github.com/Lovleen-Shukla)

---

## ⭐ Support

If you find **HackSquad** useful, please consider giving the repository a **star** ⭐ — it really helps!

---

<div align="center">
  <sub>Showcasing full-stack MERN architecture, real-time Socket.IO systems, Google OAuth 2.0, secure password recovery, and modern responsive UI design.</sub>
</div>
