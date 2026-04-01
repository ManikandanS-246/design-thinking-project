# 🩸 Smart Blood Donation & Emergency Network (SBDEN)

A full-stack web application that connects blood donors with patients in emergency need. Only registered donors appear in the system — no fake or default data.

---

## 📸 Pages

| Page | Description |
|------|-------------|
| `index.html` | Grand home page with animations and stats |
| `register.html` | Donor registration form |
| `donate.html` | Shows all registered blood donors |
| `emergency.html` | Submit emergency blood request |
| `emergency-list.html` | View all emergency requests |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| HTML5 | Page structure |
| CSS3 | Dark theme, animations, responsive design |
| Vanilla JavaScript | Form handling, API calls, dynamic rendering |
| Google Fonts (Poppins) | Typography |
| Font Awesome 6 | Icons |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js | Server-side JavaScript runtime |
| Express.js | Web framework & API routes |
| CORS | Allow frontend to talk to backend |

### Database
| Technology | Purpose |
|-----------|---------|
| JSON File (`db.json`) | Stores all donors and emergency requests |
| Node.js `fs` module | Read and write to the JSON database |

---

## 📁 Project Structure

```
dt/
├── index.html            → Home page
├── register.html         → Donor registration
├── donate.html           → Donors list
├── emergency.html        → Emergency request form
├── emergency-list.html   → All emergency requests
├── style.css             → Global styles
├── app.js                → Frontend API logic
├── server.js             → Express backend server
├── database.js           → JSON database read/write
├── db.json               → Database file (auto created)
├── package.json          → Project dependencies
└── README.md             → Project documentation
```

---

## 🚀 How to Run

### Step 1 — Make sure Node.js is installed
Download from 👉 https://nodejs.org (LTS version)

Verify installation:
```bash
node --version
npm --version
```

### Step 2 — Install dependencies
Open PowerShell inside the project folder and run:
```bash
npm install
```

### Step 3 — Start the server
```bash
node server.js
```

You will see:
```
✅ SBDEN Backend Running!
🌐 Open → http://localhost:3001
```

### Step 4 — Open in browser
👉 **http://localhost:3001**

> ⚠️ Always open via `http://localhost:3001` — NOT by double-clicking the HTML file directly.

---

## 🔌 API Endpoints

### Donors

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/donors` | Get all donors |
| GET | `/api/donors?blood=O+` | Filter donors by blood group |
| POST | `/api/donors` | Register a new donor |



---

## ⚙️ How It Works

```
USER (Browser)
     ↓  fills form & clicks submit
FRONTEND (HTML + CSS + JS)
     ↓  fetch() sends HTTP request to localhost:3001
BACKEND (Node.js + Express)
     ↓  reads or writes data
DATABASE (db.json file)
     ↑  returns data
BACKEND
     ↑  sends JSON response
FRONTEND
     ↑  renders donor/emergency cards on screen
USER sees the result
```

---

## ✅ Key Features

- 🔒 Only registered donors appear — no fake/default names
- 🚨 Emergency request instantly finds matched donors by blood group + city
- 📍 City-based search (case-insensitive)
- 💾 Data persists in `db.json` — survives server restarts
- 🌙 Dark premium UI with animations
- 📱 Responsive design — works on all screen sizes
- ⚡ Zero external database — no MongoDB, no MySQL setup needed

---

## 👨‍💻 Developer

**Manikandan S**
Smart Blood Donation & Emergency Network — 2026
