import axios from 'axios';
import React, { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

interface Student {
    id: number;
    name: string;
    course: string;
    email: string;
    phone: string;
}

function Update() {
    const { id } = useParams<{ id: string }>(); 
    const navigate = useNavigate();

    const [formData, setFormData] = React.useState<Student>({
        id: Number(id),
        name: '',
        course: '',
        email: '',
        phone: ''
    });

    const [loading, setLoading] = React.useState(true);

    useEffect(() => {
        axios.get(`http://localhost:8081/read/${id}`)
        .then((res) => setFormData(res.data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        axios.put(`http://localhost:8081/update/${id}`, formData)
        .then(() => navigate('/'))
        .catch(err => console.error(err));
    };

    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    return (
        <>
            <div className="container mt-5">
            <div className="card shadow-sm">
                <div className="card-body">
                <h3 className="mb-4">Update Student</h3>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                    <label className="form-label fw-semibold">Name</label>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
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
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                    </div>

                    <div className="d-flex justify-content-between mt-4">
                    <Link to="/" className="btn btn-outline-secondary">
                        Back
                    </Link>

                    <button type="submit" className="btn btn-primary">
                        Update
                    </button>
                    </div>
                </form>
                </div>
            </div>
            </div>
        </>
    )
}

export default Update