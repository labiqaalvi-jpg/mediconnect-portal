# 🏥 MediConnect — Doctor & Clinic Appointment Booking Portal

**AUREX Month 3 Full-Stack Web Development Internship Project**

MediConnect is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed to streamline clinic and doctor appointment scheduling. Patients can browse verified specialists, book appointments online, and track their booking status in real time.

---

## 🚀 Live Deployment Links

* **Frontend Application (Vercel):** `https://frontend-blue-seven-27.vercel.app`
* **Backend API (Vercel):** `https://backend-neon-alpha-91.vercel.app`
* **API Health Check:** `https://vercel.app/api/appointments`

*(Note: Replace the placeholder URLs above with your live Vercel links after deployment.)*

---

## ✨ Key Features

* **User Authentication & Security:** Secure registration and login powered by **JWT (JSON Web Tokens)** and **bcryptjs** password hashing.
* **Specialist Doctors Directory:** Browse available specialists with clinic details, consultation fees, and visiting hours.
* **Online Appointment Booking:** Protected booking form allowing authenticated users to select a doctor, date, time slot, and describe symptoms.
* **Appointment Management Dashboard:** View scheduled appointments, confirm pending bookings, or cancel existing visits.
* **Responsive UI:** Clean, modern healthcare interface built with React.js and custom CSS.

---

## 🛠️ Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React.js (Vite), React Router DOM, Axios, CSS3 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **Authentication** | JSON Web Tokens (JWT), bcryptjs |
| **Deployment** | GitHub, Vercel |

---

## 📁 Project Folder Structure

```text
mediconnect-portal/
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Appointment.js
│   │   └── User.js
│   ├── routes/
│   │   ├── appointmentRoutes.js
│   │   └── authRoutes.js
│   ├── .gitignore
│   ├── package.json
│   ├── server.js
│   └── vercel.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── BookAppointment.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── MyAppointments.jsx
│   │   │   └── Register.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
└── README.md
```

---

## 🔌 REST API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new patient or admin account |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT token |

### Appointment Routes (`/api/appointments`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/appointments` | Public | Retrieve all scheduled appointments |
| `POST` | `/api/appointments` | Protected | Book a new clinic appointment |
| `PUT` | `/api/appointments/:id` | Protected | Update appointment status (`Confirmed`) |
| `DELETE` | `/api/appointments/:id` | Protected | Cancel and delete an appointment |

---

## ⚙️ Environment Variables

Create a `.env` file inside the `/backend` directory (and configure these in Vercel Environment Variables):

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/mediconnect?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
```

---

## 💻 Local Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd mediconnect-portal
   ```

2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   npm start
   ```

3. **Setup Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## 📄 License
Developed as part of the **AUREX Full-Stack Development Internship (Month 3)**.
