# 🔧 AutoServe Pro — Car Service Management Platform

A full-stack car service management platform built with **React.js**, **Redux Toolkit**, **Node.js**, **Express.js**, **MongoDB**, and **Socket.IO**.

![AutoServe Pro](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-6-47A248?style=for-the-badge&logo=mongodb)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4-black?style=for-the-badge&logo=socket.io)

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure login for Admin and Mechanic roles
- 📋 **Service Request Management** — Full CRUD with status tracking
- ⚡ **Real-time Dashboard** — Live updates via Socket.IO
- 👨‍🔧 **Mechanic Management** — Assign jobs, track availability
- 👥 **Customer Directory** — Service history and profiles
- 📊 **Reports & Analytics** — Revenue charts, performance metrics
- 🔔 **Real-time Notifications** — Instant alerts via Socket.IO
- 🌙 **Dark Theme UI** — Premium dark interface

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, Redux Toolkit, React Router v6 |
| Styling | CSS3 (custom dark theme, no UI library) |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Real-time | Socket.IO |
| Auth | JWT (JSON Web Tokens) + bcrypt |
| HTTP Client | Axios |

---

## 📁 Project Structure

```
autoserve-pro/
├── frontend/               # React.js application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page-level components
│   │   ├── store/          # Redux Toolkit store + slices
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Helper functions
│   │   └── styles/         # Global CSS
│   └── package.json
├── backend/                # Node.js + Express API
│   ├── routes/             # API route definitions
│   ├── controllers/        # Business logic
│   ├── models/             # Mongoose schemas
│   ├── middleware/         # Auth, error handling
│   ├── config/             # DB config
│   └── server.js           # Entry point
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/ADITYACHANDEL10/autoserve-pro.git
cd autoserve-pro
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside `/backend`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/autoserve
JWT_SECRET=your_super_secret_jwt_key_here
CLIENT_URL=http://localhost:3000
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm start
```

App runs at **http://localhost:3000**
API runs at **http://localhost:5000**

---

## 🔑 Demo Login

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@autoserve.com | admin123 |
| Mechanic | mechanic@autoserve.com | mech123 |

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/register` | Register user |
| GET | `/api/auth/me` | Get current user |

### Service Requests
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/requests` | Get all requests |
| POST | `/api/requests` | Create new request |
| PUT | `/api/requests/:id` | Update request |
| DELETE | `/api/requests/:id` | Delete request |
| PATCH | `/api/requests/:id/status` | Update status |

### Mechanics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/mechanics` | Get all mechanics |
| POST | `/api/mechanics` | Add mechanic |
| PUT | `/api/mechanics/:id` | Update mechanic |
| DELETE | `/api/mechanics/:id` | Remove mechanic |

### Customers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/customers` | Get all customers |
| POST | `/api/customers` | Add customer |
| PUT | `/api/customers/:id` | Update customer |

---

## ⚡ Socket.IO Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `request:new` | Server → Client | New service request created |
| `request:updated` | Server → Client | Request status changed |
| `mechanic:status` | Server → Client | Mechanic availability changed |
| `notification:new` | Server → Client | New system notification |

---

## 👨‍💻 Author

**Aditya Pratap Singh Chandel**
- GitHub: [@ADITYACHANDEL10](https://github.com/ADITYACHANDEL10)
- LinkedIn: [aditya-chandel10](https://linkedin.com/in/aditya-chandel10)
- Email: adityasinghc515@gmail.com

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
