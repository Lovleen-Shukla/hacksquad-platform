# 🚀 HackTeam – Full Stack Hackathon Collaboration Platform

<p align="center">
  <b>Find teammates • Build together • Ship faster</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/MERN-Stack-3C873A?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Socket.IO-Realtime-black?style=for-the-badge&logo=socket.io" />
  <img src="https://img.shields.io/badge/Auth-JWT-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Styling-TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
</p>

---

## 🧠 Overview

HackTeam is a **real-time hackathon collaboration platform** that helps developers connect, form teams, message instantly, and coordinate hacks. 

During our recent updates, the entire platform underwent a massive visual and functional overhaul:
* **🌌 Premium Dark Glassmorphic Design:** The UI is redesigned with a `#080b11` deep space background, blurred ambient neon glowing blobs (violet and blue), glassy translucent card containers, and glowing hover states.
* **💬 Real-Time WebSockets Chat:** Fully integrated Socket.IO messaging for team channels, keeping member communication instant.
* **🔔 Live Page-Wide Toast Notifications:** Integrated React Hot Toast alerts linked directly to active Socket.IO connection rooms (e.g. `room_user_${userId}`), showing live prompts when applications are submitted, approved, or rejected.
* **🔒 Database Capacity Protection:** Built backend validations checking team size limits, rejecting capacity reductions below active member count.
* **⭐ Developer Peer Review Indexing:** Rate teammate skills, communication, and commitment after hackathons to establish verifiable trust scores.

---

## ✨ Key Features & Upgrades

### 🎨 Visual & UI Overhaul (Neon Glassmorphic)
- **Glass Card Containers:** Translucent slate panels (`backdrop-blur-md border-white/5`) across all major views.
- **Glowing Elements & Gradients:** Gradient heading titles and glowing button active states.
- **Custom Form Selects:** Standard options styled with a dark system display background.

### 💬 Real-Time Socket Communication
- **Team Room Chat:** Live messaging in details views.
- **Automatic User Socket Rooms:** Connects user IDs automatically on mount/login.

### 🛡️ Core Backend Logic & Validations
- **Team Size Safeguard:** Prevents leaders from shrinking maximum capacity below current member size.
- **Route Shadowing Resolution:** Reordered notification routes to prevent database ID CastError conflicts when marking all notifications as read.
- **JWT-Secure Routes:** Protected endpoints for profiles, teams, reviews, and notifications.

### ⭐ Peer Reviews
- Teammate reviews with customized averages.

---

## 🏗️ Tech Stack

| Layer | Technology |
|------|-----------|
| Frontend | React.js, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Realtime | Socket.IO |
| Auth | JWT |
| DevOps | Docker |

---

## 📁 Project Structure

```
hackteam-platform/

backend/
  config/
  controllers/
  middleware/
  models/
  routes/
  uploads/
  server.js

frontend/
  public/
  src/
    components/
    pages/
    context/
    services/

docker-compose.yml
```

---

## ⚙️ Setup Guide

### 1️⃣ Clone Repo
```bash
git clone https://github.com/Lovleen-Shukla/hackteam-platform.git
cd hackteam-platform
```

---

### 2️⃣ Environment Variables

#### backend/.env
```
MONGO_URI=mongodb://localhost:27017/hackTeam
JWT_SECRET=your_secret_key
PORT=5000
```

#### frontend/.env
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

---

### 3️⃣ Install Dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

---

### 4️⃣ Run App

#### 🚀 Docker (Recommended)
```bash
docker compose up --build
```

#### 💻 Local
```bash
# backend
cd backend
npm run dev

# frontend
cd frontend
npm start
```

---

## 🚀 How It Works

1. Register/Login  
2. Create or join a team  
3. Chat in real-time  
4. Collaborate & review teammates  

---

## 📌 Key Files

| File | Purpose |
|------|--------|
| server.js | Backend entry |
| db.js | DB connection |
| auth.js | JWT middleware |
| api.js | API handler |
| socket.js | Realtime logic |
| App.js | Frontend root |

---

## 🧪 Testing

```bash
npm test
```

---

## 🔮 Future Scope

- 🎥 Video / Voice chat  
- 🤖 AI teammate matching  
- 📅 Hackathon integrations  
- 📱 Mobile optimization  

---

## 📸 Demo / Screenshots

> Add screenshots or a demo link here for maximum impact

---

## 🤝 Contributing

PRs are welcome!

```bash
1. Fork repo
2. Create branch
3. Commit changes
4. Open PR
```

---

## 👨‍💻 Author

**Lovleen Shukla**  
🔗 GitHub: https://github.com/Lovleen-Shukla  

---

## ⭐ Support

If you like this project, give it a ⭐ and share it!

---

## 💡 Tip for Recruiters

This project demonstrates:
- Full-stack MERN development
- Real-time systems using WebSockets
- Scalable API design
- Authentication & security practices
