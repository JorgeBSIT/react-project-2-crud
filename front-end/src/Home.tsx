import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
    axios
      .get<Student[]>("http://localhost:8081/")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const row = button.closest("tr");
    const id = row?.firstElementChild?.textContent;

    if (id) {
      axios.delete(`http://localhost:8081/delete/${id}`)
        .then(() => {
          // Remove the deleted row from the UI
          setData(data.filter(student => student.id !== Number(id)));
        })
        .catch((err) => console.error(err));
    }
  };

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-sm">
        <div className="card-body">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="mb-0">Student list</h3>
            <Link to="/create" className="btn btn-primary btn-sm">
              Add +
            </Link>
          </div>

          {/* Content */}
          {data.length === 0 ? (
            <p className="text-muted">No data.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Course</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th style={{ width: 180 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.course}</td>
                      <td>{student.email}</td>
                      <td>{student.phone}</td>
                      <td>
                        <Link
                          to={`/read/${student.id}`}
                          className="btn btn-outline-info btn-sm me-1"
                          title="Read"
                        >
                          Read
                        </Link>
                        <Link
                          to={`/update/${student.id}`}
                          className="btn btn-outline-secondary btn-sm me-1"
                          title="Edit"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={handleDelete}
                          className="btn btn-outline-danger btn-sm"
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
      </div>
    </div>
  );
}

export default Home;