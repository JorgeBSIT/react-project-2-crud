import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'


interface Student {
    id: number;
    name: string;
    course: string;
    email: string;
    phone: string;
}

function Read() {
    const { id } = useParams<{ id: string }>();
    const [student, setStudent] = useState<Student | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`http://localhost:8081/read/${id}`)
        .then((res) => setStudent(res.data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    if (!student) {
        return <div className="text-center mt-5">Student not found</div>;
    }

    return (
        <>
            <div className="container mt-5">
            <div className="card shadow-sm">
                <div className="card-body">
                <h3 className="mb-4">Student Details</h3>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Name</label>
                    <input
                        className="form-control"
                        value={student.name}
                        readOnly
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Course</label>
                    <input
                        className="form-control"
                        value={student.course}
                        readOnly
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                        className="form-control"
                        value={student.email}
                        readOnly
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Phone</label>
                    <input
                        className="form-control"
                        value={student.phone}
                        readOnly
                    />
                </div>

                <div className="d-flex justify-content-between mt-4">
                    <Link to="/" className="btn btn-outline-secondary">
                        Back
                    </Link>

                    <Link to={`/update/${student.id}`} className="btn btn-primary">
                        Update
                    </Link>
                </div>
                </div>
            </div>
            </div>
        </>
    )
}

export default Read