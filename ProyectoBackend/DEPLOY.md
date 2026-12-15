# Guía de Despliegue — Dulces Tentaciones

## 1. Ejecución con Docker Compose

Desde la raíz del proyecto (`ProyectoBackend`):

```bash
docker compose up --build
```

- **Frontend:** http://localhost:8080
- **Backend API:** http://localhost:3001
- **Swagger:** http://localhost:3001/api
- **MySQL:** puerto `3307` en tu máquina (usuario `root`, contraseña `rootpassword`, BD `dulces_tentaciones`)

Para detener los contenedores:

```bash
docker compose down
```

---

## 2. Despliegue en Kubernetes (Docker Desktop o Minikube)

1. Construir las imágenes locales (usando la URL del backend expuesto en NodePort `30001`):

```bash
docker build -t dulces-backend:latest ./backend
docker build --build-arg VITE_API_URL=http://localhost:30001 -t dulces-frontend:latest ./frontend
```

*(Si usas Minikube, ejecuta primero `minikube docker-env | Invoke-Expression` en PowerShell para construir las imágenes dentro del demonio de Minikube).*

2. Aplicar los manifiestos:

```bash
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap-secret.yaml
kubectl apply -f k8s/mysql.yaml
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml
```

3. Verificar el estado de los pods y servicios:

```bash
kubectl get all -n dulces-tentaciones
```

- **Frontend:** http://localhost:30080
- **Backend / Swagger:** http://localhost:30001/api

Para eliminar el despliegue:

```bash
kubectl delete namespace dulces-tentaciones
```

---

## 3. Despliegue en Hosting Gratuito (Ej. Render + Vercel + Aiven/TiDB)

1. **Base de datos MySQL gratuita** (Aiven, TiDB Cloud o Clever Cloud): obtén `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`.
2. **Backend (Render / Railway):**
   - Root Directory: `backend`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run start:prod`
   - Variables de entorno: las indicadas en `backend/.env.example` (asegúrate de poner `CORS_ORIGIN` y `FRONTEND_URL` con la URL real de tu frontend).
3. **Frontend (Vercel / Netlify):**
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Variable de entorno: `VITE_API_URL=https://tu-backend.onrender.com`
