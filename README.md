# Halleyx Dashboard Builder

A full-stack **Customer Orders Dashboard Builder** that lets you create, configure, and manage interactive dashboards with drag-and-drop widgets — powered by real-time customer order data.

---

## ✨ Features

- **Drag-and-Drop Dashboard Builder** — arrange widgets freely on a responsive grid layout
- **Rich Widget Library** — Bar, Line, Area, Pie, Scatter charts, KPI cards, and data Tables
- **Widget Configuration Panel** — customise data sources, labels, colors, and chart settings per widget
- **Customer Orders Module** — full CRUD management for customer orders
- **Live Data Integration** — widgets render real order data from MongoDB
- **RESTful API** — clean, documented endpoints for orders and dashboards

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, React Router 7 |
| **Charts** | Recharts 3 |
| **Layout** | React Grid Layout |
| **Backend** | FastAPI, Uvicorn |
| **Database** | MongoDB (via Motor async driver) |
| **Validation** | Pydantic v2 |

---

## 📁 Project Structure

```
Halleyx/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI application entry point
│   │   ├── database.py          # MongoDB connection & helpers
│   │   ├── models/              # Pydantic data models
│   │   │   ├── order.py
│   │   │   └── dashboard.py
│   │   ├── routers/             # API route handlers
│   │   │   ├── orders.py
│   │   │   └── dashboards.py
│   │   └── services/            # Business logic layer
│   ├── seed_data.py             # Database seeding script
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Root component & routing
│   │   ├── main.jsx             # Application entry point
│   │   ├── api/                 # Axios API client
│   │   ├── components/
│   │   │   ├── dashboard/       # Dashboard builder & viewer
│   │   │   ├── widgets/         # Widget renderers & config
│   │   │   ├── orders/          # Order management UI
│   │   │   ├── layout/          # App shell & navigation
│   │   │   └── common/          # Shared UI components
│   │   ├── pages/               # Page-level components
│   │   ├── hooks/               # Custom React hooks
│   │   └── styles/              # Global & shared styles
│   ├── package.json
│   └── vite.config.js
├── start.bat                    # One-click launcher (Windows)
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

- **Python** 3.9+
- **Node.js** 18+
- **MongoDB** — a running instance or [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/Halleyx.git
cd Halleyx
```

### 2. Configure environment variables

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your MongoDB credentials:

```env
MONGODB_USERNAME=your_mongodb_username
MONGODB_PASSWORD=your_mongodb_password
MONGODB_HOST=your_cluster.mongodb.net
DATABASE_NAME=halleyx_dashboard
```

### 3. Set up the backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows
# source .venv/bin/activate   # macOS / Linux
pip install -r requirements.txt
```

### 4. Seed the database (optional)

Populate the database with 10 sample customer orders:

```bash
python seed_data.py
```

### 5. Set up the frontend

```bash
cd ../frontend
npm install
```

### 6. Run the application

**Option A — One command (Windows):**

```bash
# From the project root
start.bat
```

**Option B — Manual:**

```bash
# Terminal 1 — Backend
cd backend
uvicorn app.main:app --reload

# Terminal 2 — Frontend
cd frontend
npm run dev
```

The app will be available at:

| Service | URL |
|---|---|
| Frontend | [http://localhost:5173](http://localhost:5173) |
| Backend API | [http://localhost:8000](http://localhost:8000) |
| API Docs (Swagger) | [http://localhost:8000/docs](http://localhost:8000/docs) |
| Health Check | [http://localhost:8000/health](http://localhost:8000/health) |

---

## 📡 API Endpoints

### Orders

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/orders` | List all orders (with search, filter, pagination) |
| `GET` | `/api/orders/{id}` | Get a single order |
| `POST` | `/api/orders` | Create a new order |
| `PUT` | `/api/orders/{id}` | Update an order |
| `DELETE` | `/api/orders/{id}` | Delete an order |

### Dashboards

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/dashboards` | List saved dashboards |
| `POST` | `/api/dashboards` | Save a dashboard configuration |

### Utility

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | API status |
| `GET` | `/health` | Health check |
| `GET` | `/db-status` | Database connection status |

---

## 🧩 Widget Types

| Widget | Description |
|---|---|
| 📊 **Bar Chart** | Compare values across categories |
| 📈 **Line Chart** | Visualise trends over time |
| 🏔️ **Area Chart** | Filled line chart for volume data |
| 🥧 **Pie Chart** | Show proportional breakdowns |
| 🔵 **Scatter Chart** | Plot data point distributions |
| 🎯 **KPI Card** | Highlight key single-value metrics |
| 📋 **Data Table** | Tabular view of order records |

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).


##RESULT Photo:
<img width="1892" height="939" alt="Image" src="https://github.com/user-attachments/assets/01dcda46-bb79-41ac-9f81-0d1c32c31ed0" />
<img width="1879" height="951" alt="Image" src="https://github.com/user-attachments/assets/9a234a60-8f0d-492d-85d9-dc91744a0a23" />
<img width="1883" height="969" alt="Image" src="https://github.com/user-attachments/assets/0b69ce9e-95af-4cb7-9488-d1be1673c239" />
<img width="1845" height="958" alt="Image" src="https://github.com/user-attachments/assets/10e24075-b011-4ba4-81ed-865cf033f06a" />
<img width="1789" height="960" alt="Image" src="https://github.com/user-attachments/assets/91612342-d6de-4f86-9a27-b52dc3a7f8bf" />


##Video Link:https://screenapp.io/app/v/KGIchxdeKy
