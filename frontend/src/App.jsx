
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/student`,
});

const emptyForm = {
  name: "",
  age: "",
  rollNo: "",
  email: "",
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [searchId, setSearchId] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Get all students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/getAll");
      setStudents(response.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  // Create or update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      form.age === "" ||
      form.rollNo === ""
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (Number(form.age) <= 0 || Number(form.rollNo) <= 0) {
      setError("Age and roll number must be positive numbers.");
      return;
    }

    const studentData = {
      name: form.name.trim(),
      age: Number(form.age),
      rollNo: Number(form.rollNo),
      email: form.email.trim(),
    };

    try {
      setLoading(true);

      if (editingId !== null) {
        await API.put(`/update/${editingId}`, studentData);
        setMessage("Student updated successfully!");
      } else {
        await API.post("/create", studentData);
        setMessage("Student created successfully!");
      }

      resetForm();
      await fetchStudents();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Fill form for editing
  const handleEdit = (student) => {
    setEditingId(student.id);

    setForm({
      name: student.name || "",
      age: student.age ?? "",
      rollNo: student.rollNo ?? "",
      email: student.email || "",
    });

    setError("");
    setMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);
      setError("");
      setMessage("");

      await API.delete(`/delete/${id}`);

      setMessage("Student deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchStudents();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Search students by name
  const handleSearch = async (e) => {
    e.preventDefault();

    if (!search.trim()) {
      fetchStudents();
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await API.get("/get-by-name", {
        params: { name: search.trim() },
      });

      setStudents(response.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Find student by ID
  const handleFindById = async (e) => {
    e.preventDefault();

    if (!searchId.trim()) {
      setError("Enter a student ID.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await API.get(`/get/${searchId.trim()}`);

      setStudents([response.data]);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Display readable API errors
  const getErrorMessage = (err) => {
    const data = err.response?.data;

    if (typeof data === "string") return data;
    if (data?.message) return data.message;
    if (data?.error) return data.error;

    return err.response
      ? `Request failed (${err.response.status}).`
      : "Cannot connect to the backend. Check whether the server is running.";
  };

  return (
    <div className="app">
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: Arial, sans-serif;
          background: #f4f6f9;
          color: #222;
        }

        .app {
          min-height: 100vh;
          padding: 30px 6%;
        }

        .header {
          background: #202c45;
          color: white;
          padding: 25px;
          border-radius: 10px;
          margin-bottom: 25px;
        }

        .header h1 {
          font-size: 27px;
          margin-bottom: 8px;
        }

        .header p {
          color: #cbd5e1;
          font-size: 14px;
        }

        .stats {
          display: flex;
          gap: 15px;
          margin-bottom: 25px;
        }

        .stat-card {
          background: white;
          padding: 20px;
          border-radius: 8px;
          flex: 1;
          border: 1px solid #e5e7eb;
        }

        .stat-card h2 {
          color: #2563eb;
          font-size: 25px;
          margin-top: 8px;
        }

        .panel {
          background: white;
          padding: 22px;
          border-radius: 9px;
          margin-bottom: 25px;
          border: 1px solid #e5e7eb;
        }

        .panel h2 {
          font-size: 19px;
          margin-bottom: 18px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }

        .field label {
          display: block;
          font-size: 13px;
          font-weight: bold;
          margin-bottom: 7px;
        }

        input {
          width: 100%;
          padding: 11px;
          border: 1px solid #d1d5db;
          border-radius: 5px;
          outline: none;
          font-size: 14px;
        }

        input:focus {
          border-color: #2563eb;
        }

        .actions {
          display: flex;
          gap: 10px;
          margin-top: 18px;
          flex-wrap: wrap;
        }

        button {
          border: none;
          border-radius: 5px;
          padding: 10px 16px;
          cursor: pointer;
          font-size: 13px;
          font-weight: bold;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .primary {
          background: #2563eb;
          color: white;
        }

        .secondary {
          background: #e5e7eb;
          color: #333;
        }

        .edit {
          background: #fef3c7;
          color: #92400e;
        }

        .delete {
          background: #fee2e2;
          color: #b91c1c;
        }

        .search-row {
          display: flex;
          gap: 10px;
          margin-bottom: 15px;
        }

        .search-row input {
          flex: 1;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          min-width: 650px;
        }

        th, td {
          text-align: left;
          padding: 13px 12px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 13px;
        }

        th {
          background: #f8fafc;
          color: #475569;
        }

        .table-actions {
          display: flex;
          gap: 7px;
        }

        .message {
          padding: 12px;
          border-radius: 5px;
          margin-bottom: 15px;
          font-size: 14px;
        }

        .success-message {
          background: #dcfce7;
          color: #166534;
        }

        .error-message {
          background: #fee2e2;
          color: #991b1b;
        }

        .empty {
          text-align: center;
          padding: 30px;
          color: #777;
        }

        .footer {
          text-align: center;
          color: #888;
          font-size: 12px;
          padding: 15px;
        }

        @media (max-width: 650px) {
          .app {
            padding: 15px;
          }

          .form-grid {
            grid-template-columns: 1fr;
          }

          .stats {
            flex-direction: column;
          }

          .search-row {
            flex-direction: column;
          }
        }
      `}</style>

      <header className="header">
        <h1>Student CRUD</h1>
      </header>

      <section className="stats">
        <div className="stat-card">
          <p>Total Students</p>
          <h2>{students.length}</h2>
        </div>

        <div className="stat-card">
          <p>System Status</p>
          <h2 style={{ fontSize: 17, color: "#16a34a" }}>
            {loading ? "Loading..." : "Ready"}
          </h2>
        </div>
      </section>

      {message && (
        <div className="message success-message">{message}</div>
      )}

      {error && (
        <div className="message error-message">{error}</div>
      )}

      <section className="panel">
        <h2>{editingId !== null ? "Update Student" : "Add New Student"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Student Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter student name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Age</label>
              <input
                type="number"
                name="age"
                placeholder="Enter age"
                min="1"
                value={form.age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Roll Number</label>
              <input
                type="number"
                name="rollNo"
                placeholder="Enter roll number"
                min="1"
                value={form.rollNo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="actions">
            <button className="primary" type="submit" disabled={loading}>
              {editingId !== null ? "Update Student" : "Add Student"}
            </button>

            <button
              className="secondary"
              type="button"
              onClick={resetForm}
            >
              Clear Form
            </button>
          </div>
        </form>
      </section>

      <section className="panel">
        <h2>Find Students</h2>

        <form className="search-row" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by student name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="primary" type="submit" disabled={loading}>
            Search
          </button>

          <button
            className="secondary"
            type="button"
            onClick={() => {
              setSearch("");
              fetchStudents();
            }}
          >
            Show All
          </button>
        </form>

        
      </section>

      <section className="panel">
        <h2>Student Records</h2>

        {loading ? (
          <div className="empty">Loading student records...</div>
        ) : students.length === 0 ? (
          <div className="empty">No student records found.</div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Roll Number</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.age}</td>
                    <td>{student.rollNo}</td>
                    <td>{student.email}</td>

                    <td>
                      <div className="table-actions">
                        <button
                          className="edit"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete"
                          disabled={loading}
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
