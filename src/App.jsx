import { useState, useEffect } from 'react';

import StudentForm from './components/StudentForm';
import Students from './components/Students';
import Notification from './components/Notification';

import './App.css';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
    // FETCH STUDENTS FROM BACKEND
const fetchStudents = async () => {
    try {
        const response = await fetch(
            `${API_URL}/api/students`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to fetch students');
        }

        setStudents(data.students);

    } catch (error) {
        console.error('Error fetching students:', error);
    }
};
useEffect(() => {
    fetchStudents();
}, []);

    // STATES
    const [activePage, setActivePage] = useState('dashboard');
    const [showForm, setShowForm] = useState(false);
    const [students, setStudents] = useState([]);


    const [notification, setNotification] = useState(null);

const showNotification = (type, message) => {
    setNotification({ type, message });
};

const closeNotification = () => {
    setNotification(null);
};
    // ADD STUDENT THROUGH BACKEND API
const handleAddStudent = async (student) => {
    try {
        const response = await fetch(
            `${API_URL}/api/students`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(student)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            if (response.status === 409) {
                showNotification(
                    'warning',
                    'A student with this Student ID or email already exists.'
                );
            } else {
                showNotification(
                    'error',
                    data.message || 'Student registration failed.'
                );
            }

            throw new Error(data.message || 'Registration failed');
        }

        await fetchStudents();

        showNotification(
            'success',
            'The student has been registered successfully!'
        );

    } catch (error) {
        console.error('Registration Error:', error);
        throw error;
    }
};
   // DELETE STUDENT FROM DATABASE
// DELETE STUDENT WITH CUSTOM CONFIRMATION
const handleDeleteStudent = (id) => {

    setNotification({
        type: 'warning',
        message: 'Are you sure you want to delete this student? This action cannot be undone.',
        isConfirmation: true,

        onConfirm: async () => {

            setNotification(null);

            try {

                const response = await fetch(
                    `${API_URL}/api/students/${id}`,
                    {
                        method: 'DELETE'
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Failed to delete student');
                }

                await fetchStudents();

                showNotification(
                    'success',
                    'Student record has been deleted successfully!'
                );

            } catch (error) {

                console.error('Delete Error:', error);

                showNotification('error', error.message);

            }

        }
    });

};
  // UPDATE STUDENT IN DATABASE
// UPDATE STUDENT IN DATABASE
const handleUpdateStudent = async (id, updatedData) => {
    try {
        const response = await fetch(
            `${API_URL}/api/students/${id}`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to update student');
        }

        await fetchStudents();

        return true;

    } catch (error) {
        console.error('Update Error:', error);
        throw error;
    }
};


    // DASHBOARD STATISTICS
    const totalStudents = students.length;

    const activeStudents = students.length;

    const totalCourses = new Set(
        students.map((student) => student.course).filter(Boolean)
    ).size;


    return (

        <div className="dashboard">

            {/* SIDEBAR */}

            <aside className="sidebar">

                <h2 className="logo">
                    STUDIFY<span>.</span>
                </h2>

                <p className="menu-heading">MENU</p>

                <nav>

                    {/* DASHBOARD BUTTON */}

                    <button
                        className={`nav-item ${
                            activePage === 'dashboard' ? 'active' : ''
                        }`}
                        onClick={() => setActivePage('dashboard')}
                    >
                        🏠 Dashboard
                    </button>


                    {/* STUDENTS BUTTON */}

                    <button
                        className={`nav-item ${
                            activePage === 'students' ? 'active' : ''
                        }`}
                        onClick={() => setActivePage('students')}
                    >
                        👨‍🎓 Students
                    </button>


                    {/* ADD STUDENT BUTTON */}

                    <button
                        className="nav-item"
                        onClick={() => setShowForm(true)}
                    >
                        ➕ Add Student
                    </button>


                    {/* SETTINGS */}

                    <button
                        className={`nav-item ${
                            activePage === 'settings' ? 'active' : ''
                        }`}
                        onClick={() => setActivePage('settings')}
                    >
                        ⚙️ Settings
                    </button>

                </nav>


                <div className="sidebar-bottom">

                    <p>Student Management</p>

                    <span>Version 1.0</span>

                </div>

            </aside>


            {/* MAIN CONTENT */}

            <main className="main-content">


                {/* STUDENTS PAGE */}

                {activePage === 'students' ? (

                    <Students
    students={students}
    onDelete={handleDeleteStudent}
    onUpdate={handleUpdateStudent}
    showNotification={showNotification}
/>


                ) : activePage === 'settings' ? (

                    <div className="dashboard-content">

                        <header className="topbar">

                            <div>
                                <p className="welcome-text">
                                    PREFERENCES
                                </p>

                                <h1>Settings</h1>
                            </div>

                        </header>

                        <section className="students-section">

                            <h2>Account Settings</h2>

                            <p>
                                STUDIFY Student Management System
                            </p>

                            <p>Version 1.0</p>

                        </section>

                    </div>


                ) : (

                    /* DASHBOARD PAGE */

                    <div className="dashboard-content">


                        {/* HEADER */}

                        <header className="topbar">

                            <div>

                                <p className="welcome-text">
                                    WELCOME BACK!
                                </p>

                                <h1>Dashboard</h1>

                            </div>


                            <div className="profile">

                                <div className="profile-avatar">
                                    K
                                </div>

                                <span>Admin</span>

                            </div>

                        </header>


                        {/* INTRODUCTION */}

                        <section className="dashboard-intro">

                            <div>

                                <h2>
                                    Student Overview 👋
                                </h2>

                                <p>
                                    Here's what's happening with your students today.
                                </p>

                            </div>


                            <button
                                className="add-button"
                                onClick={() => setShowForm(true)}
                            >
                                + Add Student
                            </button>

                        </section>


                        {/* STATISTICS */}

                        <section className="stats-container">


                            {/* TOTAL STUDENTS */}

                            <div className="stat-card">

                                <div className="stat-icon purple">
                                    👨‍🎓
                                </div>

                                <p>Total Students</p>

                                <h2>{totalStudents}</h2>

                                <span>Registered students</span>

                            </div>


                            {/* ACTIVE STUDENTS */}

                            <div className="stat-card">

                                <div className="stat-icon blue">
                                    📚
                                </div>

                                <p>Active Students</p>

                                <h2>{activeStudents}</h2>

                                <span>Currently enrolled</span>

                            </div>


                            {/* COURSES */}

                            <div className="stat-card">

                                <div className="stat-icon pink">
                                    🎓
                                </div>

                                <p>Courses</p>

                                <h2>{totalCourses}</h2>

                                <span>Registered courses</span>

                            </div>


                            {/* NEW REGISTRATIONS */}

                            <div className="stat-card">

                                <div className="stat-icon orange">
                                    ✨
                                </div>

                                <p>New Registrations</p>

                                <h2>{students.length}</h2>

                                <span>Recently added</span>

                            </div>

                        </section>


                        {/* RECENT STUDENTS */}

                        <section className="students-section">


                            <div className="section-header">

                                <div>

                                    <h2>
                                        Recent Registrations
                                    </h2>

                                    <p>
                                        Keep track of your latest students.
                                    </p>

                                </div>


                                <button
                                    className="view-button"
                                    onClick={() => setActivePage('students')}
                                >
                                    View All →
                                </button>

                            </div>


                            {students.length === 0 ? (

                                <div className="empty-state">

                                    <div className="empty-icon">
                                        🎓
                                    </div>

                                    <h3>No Students Yet</h3>

                                    <p>
                                        Start by adding your first student to the system.
                                    </p>

                                    <button
                                        className="add-button"
                                        onClick={() => setShowForm(true)}
                                    >
                                        + Register Student
                                    </button>

                                </div>

                            ) : (

                                <div className="recent-students">

                                    {students.slice(-5).reverse().map((student) => (

                                        <div
                                            className="student-row"
                                            key={student.id}
                                        >

                                            <div>

                                                <h3>{student.name}</h3>

                                                <p>{student.email}</p>

                                            </div>

                                            <span>
                                                {student.course}
                                            </span>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </section>

                    </div>

                )}

            </main>


            {/* STUDENT REGISTRATION MODAL */}

            {showForm && (

                <div className="modal-overlay">

                    <div className="modal-content">

                        <button
                            className="close-button"
                            onClick={() => setShowForm(false)}
                        >
                            ✕
                        </button>


                        <StudentForm
                            onClose={() => setShowForm(false)}
                            onAddStudent={handleAddStudent}
                        />

                    </div>

                </div>

            )}
  {notification && (
    <Notification
        type={notification.type}
        message={notification.message}
        onClose={closeNotification}
        onConfirm={notification.onConfirm}
        isConfirmation={notification.isConfirmation}
    />
)}

        </div>

    );

}

export default App;