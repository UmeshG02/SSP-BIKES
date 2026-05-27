# Velocity Bikes — Premium Sports Bike Discovery Platform

Velocity Bikes is a premium full-stack sports bike discovery platform inspired by Ducati, Kawasaki, and Yamaha aesthetics. It features a dark-matte user interface with neon red highlights, glassmorphic elements, a 3D showroom orbit simulation, and side-by-side spec-duels.

---

## ⚡ Quick Start (No Setup Required)

Velocity Bikes is configured with a **JSON-file fallback database** that works immediately without installing a MongoDB database server.

### 1. Launch the Backend Server
```bash
cd backend
npm install
npm run seed     # Seeds initial superbikes data & Admin account
npm start        # Starts server on http://localhost:5000
```

### 2. Launch the Frontend Dev Server
```bash
cd ../frontend
npm install
npm run dev      # Starts Vite on http://localhost:5173
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser!

---

## 🔐 Admin Authentication Panel
To enter the **Control Center (Admin Panel)** and create/edit/delete specifications or brands:
1. Click **Admin Access** in the top navigation bar or go directly to `/login`.
2. Login with the default seeded credentials:
   - **Email:** `admin@velocitybikes.com`
   - **Security Key:** `adminpassword123`
3. You can edit existing entries or add new models (your edits write directly to the local JSON files in `backend/data/`).

---

## 🚀 Scaling to MongoDB (Production)

To connect the application to a live MongoDB instance:
1. Open the environment configuration file: [backend/.env](file:///d:/Appertiences/SSP%20BIKES/backend/.env).
2. Set the `MONGODB_URI` variable to your connection string (e.g., `mongodb://localhost:27017/velocitybikes`).
3. Re-run `npm run seed` in the backend folder to populate your MongoDB collections with initial sports bikes.
4. The server automatically detects the URI and boots in `[mongodb]` mode.

---

## 🛠️ Project Structure
- `/backend` - Express API, data service handlers (with JSON fallback), routes, and JWT authorization middlewares.
- `/frontend` - Vite React App, custom Tailwind configs, Framer Motion animations, specification duel matrices, and the Interactive 360 viewer.
