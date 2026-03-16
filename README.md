# ShortenIt 🚀

A high-performance, full-stack URL shortener built with **React (Vite)** and **Django REST Framework**. Transform long, unwieldy URLs into shareable links and track engagements with real-time analytics.

![Dashboard](./screenshots/dashboard.png)

## 📌 Live Demo
*Coming Soon (Deployment pending)*

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS (v4)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Framework**: Django + Django REST Framework (DRF)
- **Database**: PostgreSQL (Support ready via Docker)
- **Security**: Rate Limiting (DRF Throttling)

---

## ✨ Features

- **Instant Shortening**: Fast link generation with unique Base-62 mapping.
- **Premium UX**: Smooth animations, glassmorphism design, and mobile-first responsiveness.
- **Live Telemetry Dashboard**: Monitors click rates in real-time.
- **One-Click Copy**: Copy links generated directly with immediate validation.
- **Safe & Secure**: Rate-limited endpoints for anti-spam.

---

## 📂 Folder Structure

```text
Url_Shortner/
│
├── frontend/                # React application
│   ├── src/                 # Component files & API client
│   ├── public/              # Static assets
│   ├── package.json         # JS manifests
│   └── index.html
│
├── backend/                 # Django project
│   ├── core/                # Core settings & urls
│   ├── shortener/           # URL Shortener App logic
│   ├── manage.py
│   └── requirements.txt     # Python dependencies
│
├── screenshots/             # UI showcase documentation
├── docs/                    # Context files (PRD, plans)
├── .gitignore               # Multi-environment Ignore list
├── LICENSE                  # MIT License
└── docker-compose.yml       # Production/Local Docker composition
```

---

## ⚙️ Installation & Setup

### 1. Prerequisites
- **Python 3.10+**
- **Node.js 18+**
- **pip** & **npm**

### 2. Backend Setup
```bash
cd backend
# Create virtual environment (Optional but Recommended)
python -m venv venv
# Activate (Windows): .\venv\Scripts\activate
# Activate (Mac/Linux): source venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
*Backend runs at `http://127.0.0.1:8000/`*

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Frontend runs at `http://localhost:5173/` or `5174/`*

---

## 📡 API Endpoints

| Method | Endpoint | Description | Throttled |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/shorten/` | Create a shortened slug from origin URL | Yes (10/min) |
| **GET** | `/<short_code>/` | Auto-Resolves and triggers target Redirect | No |
| **GET** | `/api/stats/<short_code>/` | Returns metadata metric for exact codes | No |
| **GET** | `/api/recent/` | List 10 most recent links globally | No |

---

## 🤝 Authors
- **Ansil Muhammed** - Initial Work

---

## 📜 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
