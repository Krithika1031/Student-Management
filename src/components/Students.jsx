import { useState } from 'react';

function Students({ students, onDelete, onUpdate, showNotification }) {
<<<<<<< HEAD
=======

>>>>>>> 69ec19b (Connect STUDIFY frontend to cloud backend)
    const [search, setSearch] = useState('');
    const [editingStudent, setEditingStudent] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        course: '',
        year: ''
    });

    const filteredStudents = students.filter((student) =>
        (student.name || '').toLowerCase().includes(search.toLowerCase()) ||
        (student.email || '').toLowerCase().includes(search.toLowerCase())
    );

    // OPEN EDIT FORM
    const handleEdit = (student) => {
        setEditingStudent(student);
        setFormData({
            name: student.name || '',
            email: student.email || '',
            phone: student.phone || '',
            course: student.course || '',
            year: student.year || student.yearOfStudy || ''
        });
    };

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

<<<<<<< HEAD
    // SAVE UPDATED DETAILS THROUGH THE BACKEND API
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            await onUpdate(editingStudent.id, formData);
            setEditingStudent(null);
=======
    // SAVE UPDATED DETAILS
const handleUpdate = async (e) => {
    e.preventDefault();

    try {
        await onUpdate(editingStudent.id, formData);
>>>>>>> 69ec19b (Connect STUDIFY frontend to cloud backend)

            if (showNotification) {
                showNotification(
                    'success',
                    'Student details have been updated successfully!'
                );
            }
        } catch (error) {
            console.error('Update Error:', error);

<<<<<<< HEAD
            if (showNotification) {
                showNotification('error', error.message || 'Failed to update student.');
            }
        }
    };
=======
        showNotification(
            'success',
            'Student details have been updated successfully!'
        );

    } catch (error) {
        showNotification('error', error.message);
    }
};
>>>>>>> 69ec19b (Connect STUDIFY frontend to cloud backend)

    return (
        <div className="students-page">
            <div className="page-heading">
                <div>
                    <p className="welcome-text">STUDENT DIRECTORY</p>
                    <h1>Students</h1>
                    <p>Manage and keep track of all registered students.</p>
                </div>

                <div className="student-count">
                    {students.length} Students
                </div>
            </div>

            {/* SEARCH */}
            <div className="search-container">
                <input
                    type="text"
                    placeholder="🔍 Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* STUDENT TABLE */}
            <div className="student-table-container">
                <table className="student-table">
                    <thead>
                        <tr>
                            <th>Student Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Course</th>
                            <th>Year</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => (
                                <tr key={student.id}>
                                    <td>{student.name}</td>
                                    <td>{student.email}</td>
                                    <td>{student.phone || '—'}</td>
                                    <td>
                                        <span className="course-badge">
                                            {student.course}
                                        </span>
                                    </td>
                                    <td>
                                        {student.year || student.yearOfStudy || '—'}
                                    </td>
                                    <td>
                                        <button
                                            className="edit-button"
                                            onClick={() => handleEdit(student)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() => onDelete(student.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="no-results">
                                    {search
                                        ? 'No matching students found.'
                                        : 'No students registered yet.'}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* EDIT STUDENT MODAL */}
            {editingStudent && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button
                            className="close-button"
                            onClick={() => setEditingStudent(null)}
                        >
                            ✕
                        </button>

                        <div className="form-container">
                            <h2>Edit Student Details</h2>

                            <p className="form-description">
                                Update the student's information below.
                            </p>

                            <form onSubmit={handleUpdate}>
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Course</label>
                                    <select
                                        name="course"
                                        value={formData.course}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Course</option>
                                        <option>BCA</option>
                                        <option>BBA</option>
                                        <option>BCom</option>
                                        <option>MCA</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Year of Study</label>
                                    <select
                                        name="year"
                                        value={formData.year}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Year</option>
                                        <option>1st Year</option>
                                        <option>2nd Year</option>
                                        <option>3rd Year</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    className="add-button"
                                >
                                    Save Changes
                                </button>

                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={() => setEditingStudent(null)}
                                >
                                    Cancel
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Students;
