# 🌾 AgroSathi (National Agriculture Intelligence Platform)

AgroSathi is structured into two dedicated directories: `frontend` and `backend`.

```
AgroSathi/
├── frontend/    # Next.js 15, React 19, Tailwind CSS v4, Leaflet GIS, Voice Assistant
└── backend/     # FastAPI Python AI Microservice, Scikit-Learn ML Models, Datasets
```

---

## 🚀 Running the Project

### 1. Frontend (Next.js + React)
```bash
cd frontend
npm install
npm run dev
```
* The web application will be accessible at: **`http://localhost:3000`**

### 2. Backend (FastAPI AI / ML Microservice)
```bash
cd backend
pip install -r requirements.txt
python run_server.py
```
* The FastAPI AI server will run on: **`http://127.0.0.1:8000`**
* Interactive API Documentation (Swagger UI): **`http://127.0.0.1:8000/docs`**

---

## 🧪 Testing

* **Backend Tests**:
  ```bash
  cd backend
  python test_api.py
  ```
* **Frontend Build**:
  ```bash
  cd frontend
  npm run build
  ```
