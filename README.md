# Authentication Backend API

A secure authentication backend built using **Node.js**, **Express.js**, **MongoDB Atlas**, **JWT**, and **bcryptjs**.

## Features

- User Registration
- User Login
- JWT Authentication
- Protected Profile API
- Password Hashing using bcrypt
- MongoDB Atlas Integration
- MVC Architecture
- Input Validation
- Error Handling

---

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs
- Validator
- CORS
- dotenv

---

## Project Structure

```
src
│
├── config
├── controllers
├── middleware
├── models
├── routes
├── utils
├── app.js
└── server.js
```

---

## Environment Variables

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

FRONTEND_URL=http://localhost:5173
```

---

## Installation

```bash
git clone <backend-repository-url>

cd backend

npm install

npm run dev
```

---

## API Endpoints

### Register

POST

```
/api/auth/register
```

### Login

POST

```
/api/auth/login
```

### User Profile

GET

```
/api/user/profile
```

Authorization Header

```
Bearer <token>
```

---

## Password & Token Security

- Passwords are never stored in plain text.
- Passwords are hashed using bcrypt before saving to MongoDB.
- JWT tokens are generated after successful login.
- Protected APIs verify JWT before allowing access.
- User passwords are excluded from API responses.