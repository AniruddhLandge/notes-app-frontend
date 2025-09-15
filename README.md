# Multi-Tenant Notes App

A web application for managing notes in a **multi-tenant environment**. Admin users can invite other users, upgrade tenant plans, and manage notes with role-based access control.

---

## Features

- **Multi-Tenant Support:** Each tenant has isolated notes and users.
- **Role-Based Access:** Admin and member roles with different permissions.
- **Invite Users:** Admins can invite users to their tenant.
- **Notes Management:** Create, read, update, delete notes.
- **Plan Upgrade:** Free plan allows 3 notes; Pro plan allows unlimited notes.
- **Professional UI:** Modern interface with animations and styled components.
- **Authentication:** JWT-based login and protected routes.

---

## Tech Stack

- **Frontend:** React (CRA), Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT
- **Styling & Animations:** CSS3 (custom)

---

1. Install dependencies:
```bash
cd backend
npm install

2. Create .env file:

MONGO_URI=<Your MongoDB URI>
JWT_SECRET=<Your JWT Secret>
PORT=5000

3.Start server:

npm run dev

Frontend

Install dependencies:

cd frontend
npm install


Start React app:

npm start


React app runs on http://localhost:3000

Backend runs on http://localhost:5000

License

This project is for educational/assignment purposes.