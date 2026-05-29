# She Can Foundation — Full Stack Internship Task (v2)

A full stack contact form built with React, Tailwind CSS, Node.js, Express, and MongoDB Atlas.

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | React, Tailwind CSS, React Router |
| Backend  | Node.js, Express.js               |
| Database | MongoDB Atlas (Mongoose ODM)      |

## Features

- Contact form with Name, Email, Message fields
- Real-time client-side form validation
- Server-side validation
- Data saved to MongoDB Atlas
- "Form Submitted Successfully" confirmation screen
- Admin panel to view all submissions
- Fully responsive design

## Project Structure

```
shecan-v2/
├── frontend/          # React app
│   └── src/
│       ├── App.js
│       ├── components/Navbar.js
│       └── pages/
│           ├── ContactPage.js
│           └── AdminPage.js
└── backend/
    ├── server.js      # Express API + MongoDB
    ├── .env           # Environment variables
    └── package.json
```

## Running the Project

### 1. Backend
```bash
cd backend
npm install
node server.js
```
You should see:
```
✅ Connected to MongoDB Atlas
🚀 She Can Foundation API running on http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
npm start
```
Opens at `http://localhost:3000`

## API Endpoints

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| POST   | `/api/submit`      | Submit the contact form  |
| GET    | `/api/submissions` | View all submissions     |
