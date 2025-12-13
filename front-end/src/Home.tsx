import axios from 'axios';
import React, { useEffect, useState } from 'react'

const containerStyle: React.CSSProperties = {
    maxWidth: 900,
    margin: "40px auto",
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 8,
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
};

const headerStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
};

const tableWrapperStyle: React.CSSProperties = {
    overflowX: "auto",
};

const tableStyle: React.CSSProperties = {
    borderCollapse: "collapse",
    width: "100%",
    minWidth: 600,
    fontSize: 14,
};

const thTdStyle: React.CSSProperties = {
    borderBottom: "1px solid #dee2e6",
    padding: "10px 12px",
    textAlign: "left" as const,
};

const thStyle: React.CSSProperties = {
    ...thTdStyle,
    fontWeight: 600,
    color: "#212529",
    backgroundColor: "#f8f9fa",
};

interface Student {
    id: number;
    name: string;
    course: string;
    email: string;
    phone: string;
}

function Home() {
    const [data, setData] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get<Student[]>("http://localhost:8081/")
        .then((res) => setData(res.data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    return (
        <>
            <div style={containerStyle}>
            <div style={headerStyle}>
                <h3>Student list</h3>

                <button className="btn btn-primary btn-sm">
                    Add+
                </button>

            </div>

            {data.length === 0 ? (
                <p>No data.</p>
            ) : (
                <div style={tableWrapperStyle}>
                    <table style={tableStyle} className="table-minimal">
                    <thead>
                        <tr>
                            <th style={thStyle}>Id</th>
                            <th style={thStyle}>Name</th>
                            <th style={thStyle}>Course</th>
                            <th style={thStyle}>Email</th>
                            <th style={thStyle}>Phone</th>
                            <th style={thStyle}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((student) => (
                        <tr key={student.id}>
                            <td style={thTdStyle}>{student.id}</td>
                            <td style={thTdStyle}>{student.name}</td>
                            <td style={thTdStyle}>{student.course}</td>
                            <td style={thTdStyle}>{student.email}</td>
                            <td style={thTdStyle}>{student.phone}</td>
                            <td style={thTdStyle}>
                                <button
                                    className="btn btn-sm btn-outline-info me-2"
                                    title="Read"
                                >
                                    Read
                                </button>
                                <button
                                    className="btn btn-sm btn-outline-secondary me-2"
                                    title="Edit"
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    title="Delete"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                        ))}
                    </tbody>
                    </table>
                </div>
            )}
            </div>
        </>
    );
}

export default Home