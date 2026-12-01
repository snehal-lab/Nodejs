## Library Management API

A RESTful Library Management Backend built using **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

This project allows users to register, log in, manage books, borrow and return books, track available copies, and enforce a borrow limit.

---

## Features

- User Signup
- User Login
- Password Hashing using bcryptjs
- JWT Authentication
- Add Books
- View All Books
- Search Books
- Get Book by ID
- Update Book Details
- Delete Book
- Borrow Books
- Return Books
- Borrow Limit (Maximum 3 Books)
- Available Copies Management

---

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- bcryptjs
- jsonwebtoken
- Nodemon
- Postman

---

## Project Structure

```
library-management-api/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── bookController.js
│   └── borrowController.js
│
├── models/
│   ├── User.js
│   ├── Book.js
│   └── BorrowRecord.js
│
├── routes/
│   ├── authRoutes.js
│   ├── bookRoutes.js
│   └── borrowRoutes.js
│
├── .env
├── package.json
├── server.js
└── README.md
```

---

## Installation

Clone the repository.

```bash
git clone <repository-url>
```

Go inside the project.

```bash
cd library-management-api
```

Install dependencies.

```bash
npm install
```

---

##  Run the Project

Development Mode

```bash
npm run dev
```

Production Mode

```bash
node server.js
```

Server runs on

```
http://localhost:5000
```

---

## Environment Variables

Create a `.env` file.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/signup | Register User |
| POST | /api/auth/login | Login User |

---

### Books

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/books/add | Add Book |
| GET | /api/books | Get All Books |
| GET | /api/books/:id | Get Single Book |
| PUT | /api/books/update/:id | Update Book |
| DELETE | /api/books/delete/:id | Delete Book |

---

### Borrow

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/borrow/borrow | Borrow Book |
| POST | /api/borrow/return | Return Book |
| GET | /api/borrow/user?userId=id | User Borrow History |
| GET | /api/borrow/all | All Borrow Records |

---

## Borrow Rules

- Maximum **3 books** can be borrowed by one user.
- A user cannot borrow the same book twice without returning it.
- Borrowing is not allowed if no copies are available.
- Returning a book increases available copies automatically.

---

##  Authentication

Passwords are encrypted using **bcryptjs**.

JWT Tokens are generated during login.

Token Expiry:

```
30 Minutes
```

---

## 📬 Sample Request

### Signup

```json
{
  "username": "Snehal",
  "email": "snehal@gmail.com",
  "password": "123456",
  "role": "member"
}
```

---

### Login

```json
{
  "email": "snehal@gmail.com",
  "password": "123456"
}
```

---

### Add Book

```json
{
  "title": "Harry Potter",
  "author": "J.K. Rowling",
  "genre": "Fantasy",
  "totalCopies": 5
}
```

---

### Borrow Book

```json
{
  "userId": "USER_ID",
  "bookId": "BOOK_ID"
}
```

---

### Return Book

```json
{
  "userId": "USER_ID",
  "bookId": "BOOK_ID"
}
```

---

## 📊 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## 🧪 Testing

Use **Postman** to test all APIs.

Test the following:

- User Signup
- User Login
- Add Book
- Get Books
- Search Book
- Borrow Book
- Borrow Limit
- Return Book
- Update Book
- Delete Book

---

## 👨‍💻 Author

**Snehal Patil**

BCA Student

KLE's BCA College, Nipani

---

## 📄 License

This project is created for educational purposes.