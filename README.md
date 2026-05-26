# 🚀 Sortfolio — Personal Portfolio Website

A full-stack personal portfolio website built with **React + Vite** (frontend) and **Node.js + Express + MongoDB** (backend), deployed on **Vercel** and **Render**.

---

## 🌐 Live Demo

🔗 [https://portfolio-rnmy.vercel.app](https://portfolio-rnmy.vercel.app)

---

## ✨ Features

- 🎨 Modern & responsive UI with Tailwind CSS
- 💬 Contact form with real-time validation
- ✅ Success popup after form submission
- 💾 Form data saved to MongoDB Atlas
- 🌊 Splash cursor animation (OGL)
- ⚡ Fast loading with Vite

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React + Vite | UI Framework |
| Tailwind CSS | Styling |
| Axios | API calls |
| OGL | Splash Cursor Animation |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express.js | Server Framework |
| MongoDB Atlas | Database |
| Mongoose | ODM |
| CORS | Cross-origin requests |

---

## 📁 Folder Structure

```
studentid/
├── portfolio/          # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   ├── components/
│   │   │   ├── ContactModal.jsx
│   │   │   └── SplashCursor.jsx
│   │   └── App.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── backend/            # Backend (Node.js + Express)
    ├── models/
    │   └── portfolio.js
    ├── routes/
    │   └── contact.js
    ├── .env
    ├── server.js
    └── package.json
```

---

## ⚙️ Local Setup

### Prerequisites
- Node.js installed
- MongoDB Atlas account
- Git installed

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/himesh-07/Portfolio.git
cd Portfolio
```

---

### 2️⃣ Setup Backend

```bash
cd backend
npm install
```

Create `.env` file in `backend` folder:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Run the backend:
```bash
node server.js
```

You should see:
```
✅ MongoDB Connected!
🚀 Server running on port 5000
```

---

### 3️⃣ Setup Frontend

```bash
cd portfolio
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## 🌍 Deployment

### Backend — Render
| Setting | Value |
|---------|-------|
| Root Directory | `backend` |
| Build Command | `npm install` |
| Start Command | `node server.js` |
| Environment Variables | `MONGO_URI`, `PORT` |

### Frontend — Vercel
| Setting | Value |
|---------|-------|
| Framework | Vite |
| Root Directory | `portfolio` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

---

## 📬 Contact Form API

**Endpoint:** `POST /api/Sortfolio`

**Request Body:**
```json
{
  "name": "Your Name",
  "email": "your@email.com",
  "message": "Your message"
}
```

**Success Response:**
```json
{
  "message": "Saved successfully!"
}
```

---

## 📸 Screenshots

> Add your portfolio screenshots here

---

## 👨‍💻 Author

**Himesh Thakur**
- GitHub: [@himesh-07](https://github.com/himesh-07)
- Email: thakurhimesh546@gmail.com

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

⭐ If you like this project, give it a star on GitHub!
