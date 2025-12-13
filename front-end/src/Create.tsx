import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Create() {
    const navigate = useNavigate();

    const [formData, setFormData] = React.useState({
        name: '',
        course: '',
        email: '',
        phone: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:8081/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                navigate("/");
            } else {
                console.error("Failed to create student");
            }
        } catch (error) {
            console.error("Error creating student:", error);
        }
    };

    return (
        <>
            <div className="container mt-5">
                <div className="card shadow-sm">
                    <div className="card-body">
                    {/* Header */}
                    <h3 className="mb-4">Create a new student</h3>

                    {/* Form */}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                        <label className="form-label fw-semibold">Name</label>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            placeholder="Enter student name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        </div>

                        <div className="mb-3">
                        <label className="form-label fw-semibold">Course</label>
                        <input
                            type="text"
                            name="course"
                            className="form-control"
                            placeholder="Enter course"
                            value={formData.course}
                            onChange={handleChange}
                            required
                        />
                        </div>

                        <div className="mb-3">
                        <label className="form-label fw-semibold">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        </div>

                        <div className="mb-3">
                        <label className="form-label fw-semibold">Phone Number</label>
                        <input
                            type="text"
                            name="phone"
                            className="form-control"
                            placeholder="Enter phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                        </div>

                        {/* Buttons */}
                        <div className="d-flex justify-content-between mt-4">
                        <Link to="/" className="btn btn-outline-secondary">
                            Back
                        </Link>

                        <button type="submit" className="btn btn-primary">
                            Submit
                        </button>
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Create