# 🎓 STUDIFY – Student Registration & Management App

STUDIFY is a responsive full-stack student management application designed to simplify student registration and record management. It provides an organized interface to register, view, search, edit, and delete student records.

## ✨ Features

- **Student Registration:** Register students with name, email, phone number, course, and academic year.
- **Dashboard:** View student statistics and recent registrations.
- **Student Management:** View all registered students in a structured table.
- **Search:** Search students by name or email.
- **Edit Records:** Update existing student information.
- **Delete Records:** Remove student records with custom confirmation.
- **Form Validation:** Validate user inputs with custom error messages.
- **Custom Notifications:** Display success, error, and warning messages.
- **Cloud Database:** Store student records using TiDB Cloud.
- **Responsive Design:** Interface adapts to desktop, tablet, and mobile screens.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- REST API
- MySQL2

### Database & Deployment
- TiDB Cloud
- Render
- Vercel

## 🚀 Getting Started

### Prerequisites
- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Krithika1031/Student-Management.git
```

2. Navigate to the project directory:

```bash
cd Student-Management
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root:

```env
VITE_API_URL=https://student-management-rest-api-efy9.onrender.com
```

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL displayed in your terminal.

## 🔗 Backend API

STUDIFY uses a separate Node.js and Express.js backend connected to TiDB Cloud.

**Backend Repository:**

https://github.com/Krithika1031/Student-Management-REST-API

**API Base URL:**

https://student-management-rest-api-efy9.onrender.com

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student |
| POST | `/api/students` | Register a student |
| PUT | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete a student |

## 📌 Project Purpose

This project was developed as part of the Codomax Digital Solutions internship to gain practical experience in full-stack development, React component-based architecture, REST API integration, database management, and cloud deployment.

## 👩‍💻 Developer

**Krithika K Bhat**

GitHub: https://github.com/Krithika1031