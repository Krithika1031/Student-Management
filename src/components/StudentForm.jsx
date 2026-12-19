import { useState } from 'react';

function StudentForm({ onClose, onAddStudent }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        course: '',
        year: ''
    });

    const [errors, setErrors] = useState({});

    // Capture input values
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        // Clear the field's error when the user edits it
        setErrors({
            ...errors,
            [name]: ''
        });
    };

    // Validate form fields
    const validateForm = () => {
        const newErrors = {};

        if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must contain at least 2 characters.';
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(formData.email.trim())) {
            newErrors.email = 'Please enter a valid email address.';
        }

        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(formData.phone.trim())) {
            newErrors.phone = 'Phone number must contain exactly 10 digits.';
        }

        if (!formData.course) {
            newErrors.course = 'Please select a course.';
        }

        if (!formData.year) {
            newErrors.year = 'Please select your year of study.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

<<<<<<< HEAD
    // Register student through the backend API
    const handleSubmit = async (e) => {
        e.preventDefault();
=======
    // Register student
    // Register student through backend API
// REGISTER STUDENT
const handleSubmit = async (e) => {

    e.preventDefault();
>>>>>>> 69ec19b (Connect STUDIFY frontend to cloud backend)

    if (!validateForm()) {
        return;
    }

<<<<<<< HEAD
        const newStudent = {
            student_id: 'STU' + Date.now().toString().slice(-5),
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            course: formData.course,
            year: formData.year
        };

        try {
            await onAddStudent(newStudent);
            onClose();
        } catch (error) {
            // The parent displays the API error notification.
            // Keep the form open so the user can correct or retry.
            console.error('Student registration failed:', error);
        }
    };
=======
    const newStudent = {
        student_id: 'STU' + Date.now().toString().slice(-5),
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim()
    };

    try {

        await onAddStudent(newStudent);

        onClose();

    } catch (error) {

        console.error('Registration Error:', error);

    }

};
>>>>>>> 69ec19b (Connect STUDIFY frontend to cloud backend)

    return (
        <div className="form-container">
            <h2>Register New Student</h2>

            <p className="form-description">
                Enter the details below to register a student.
            </p>

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter student name"
                        value={formData.name}
                        onChange={handleChange}
                    />

                    {errors.name && (
                        <small className="error-message">
                            {errors.name}
                        </small>
                    )}
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    {errors.email && (
                        <small className="error-message">
                            {errors.email}
                        </small>
                    )}
                </div>

                <div className="form-group">
                    <label>Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Enter 10-digit phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        maxLength="10"
                    />

                    {errors.phone && (
                        <small className="error-message">
                            {errors.phone}
                        </small>
                    )}
                </div>

                <div className="form-group">
                    <label>Course</label>
                    <select
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                    >
                        <option value="">Select Course</option>
                        <option value="BCA">BCA</option>
                        <option value="BBA">BBA</option>
                        <option value="BCom">BCom</option>
                        <option value="MCA">MCA</option>
                    </select>

                    {errors.course && (
                        <small className="error-message">
                            {errors.course}
                        </small>
                    )}
                </div>

                <div className="form-group">
                    <label>Year of Study</label>
                    <select
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                    >
                        <option value="">Select Year</option>
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                    </select>

                    {errors.year && (
                        <small className="error-message">
                            {errors.year}
                        </small>
                    )}
                </div>

                <button type="submit" className="add-button">
                    Register Student
                </button>

                <button
                    type="button"
                    className="cancel-button"
                    onClick={onClose}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default StudentForm;
