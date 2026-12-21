# 🎓 Learning Management System (LMS)

A full-stack Learning Management System built using Django, Django REST Framework (DRF), React.js, and JWT Authentication.

The platform provides a centralized environment where students can explore courses, enroll in courses, track their learning progress, and receive certificates. Teachers can manage courses and lessons, while administrators can manage the entire platform.

---

## 📌 Project Overview

The Learning Management System is designed to simplify online education and course management.

The system supports three primary user roles:

- **Admin:** Manages users, courses, categories, enrollments, and payments.
- **Teacher:** Creates and manages his own courses and lessons.
- **Student:** Explores courses, enrolls, tracks progress, and receives certificates.

The application follows a decoupled frontend and backend architecture using RESTful APIs.

---

## ✨ Features

### 🔐 Authentication and Authorization

- User registration and login
- JWT-based authentication
- Access and refresh tokens
- Role-based access control
- Protected routes
- Forgot password and reset password
- User profile management

### 👨‍💼 Admin Features

- Admin dashboard
- User management
- Course management
- Category management
- Instructor assignment
- Enrollment management
- Payment management

### 👨‍🏫 Teacher Features

- Teacher dashboard
- Create, update, and manage courses
- Create and manage lessons
- View assigned courses
- Monitor course enrollments

### 👨‍🎓 Student Features

- Student dashboard
- Browse available courses
- View course details
- Course enrollment
- Access enrolled courses
- Track lesson completion
- Track course progress
- View payment history
- Download certificates

### 🌐 Public Features


- Public course catalog
- Course pagination
- Login and registration pages

---

## 🛠️ Tech Stack

### Backend

- Python
- Django
- Django REST Framework (DRF)
- Simple JWT
- RESTful API

### Frontend

- React.js
- JavaScript
- Vite
- HTML5
- CSS3
- Axios
- React Router

### Development Tools

- Git
- GitHub
- Postman / API Documentation
- Visual Studio Code

---

## 📂 Project Structure

```text
LMS-Project/
├── LMS/
│   ├── core/
│   ├── users/
│   └── ...
├── LMS-Frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── screenshots/
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/shahadat126/LMS-Project.git
```

```bash
cd LMS-Project
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd LMS
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment.

**Windows:**

```bash
venv\Scripts\activate
```

**Linux/macOS:**

```bash
source venv/bin/activate
```

Install the backend dependencies.

If a `requirements.txt` file is available:

```bash
pip install -r requirements.txt
```

Configure the database and environment settings according to your local environment.

Apply database migrations:

```bash
python manage.py migrate
```

Create a superuser:

```bash
python manage.py createsuperuser
```

Start the backend server:

```bash
python manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000/
```

API Base URL:

```text
http://127.0.0.1:8000/api/v1/
```

### 3. Frontend Setup

Open a new terminal from the project root directory.

```bash
cd LMS-Frontend
```

Install the dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Default frontend URL:

```text
http://localhost:5173/
```

---


---

## 🔑 User Roles

| Role | Responsibilities |
|------|------------------|
| Admin | Manage the entire platform |
| Teacher | Manage courses and lessons |
| Student | Enroll in courses and track progress |

---

## 🚀 Future Improvements

- Online payment gateway integration
- Course search and advanced filtering
- Email notifications
- Student discussion forums
- Advanced analytics
- Cloud deployment

---

## 👨‍💻 Developer

Developed by [Shahadat](https://github.com/shahadat126).

---

## ⭐ Support

If you find this project useful, please give it a star on GitHub.
