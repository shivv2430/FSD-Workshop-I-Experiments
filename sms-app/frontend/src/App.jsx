import { useCallback, useEffect, useState } from "react";
import {
  addStudent,
  deleteStudent,
  getStudents,
  updateStudent
} from "./services/studentService";
import "./App.css";

const emptyForm = {
  rollNo: "",
  name: "",
  age: "",
  branch: ""
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);

  const showNotification = useCallback((text, type = "success") => {
    setNotification({ text, type });
  }, []);

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => {
      setNotification(null);
    }, 3500);
    return () => clearTimeout(timer);
  }, [notification]);

  const loadStudents = useCallback(async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      showNotification(error.message || "Failed to load students.", "error");
    }
  }, [showNotification]);

  useEffect(() => {
    let cancelled = false;

    async function fetchInitialStudents() {
      try {
        const data = await getStudents();
        if (!cancelled) {
          setStudents(data);
        }
      } catch (error) {
        if (!cancelled) {
          showNotification(error.message || "Failed to load students.", "error");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchInitialStudents();
    return () => {
      cancelled = true;
    };
  }, [showNotification]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const studentData = {
      rollNo: form.rollNo.trim(),
      name: form.name.trim(),
      age: Number(form.age),
      branch: form.branch.trim()
    };

    try {
      if (editingId) {
        await updateStudent(editingId, studentData);
        showNotification("Student updated successfully!", "success");
      } else {
        await addStudent(studentData);
        showNotification("Student added successfully!", "success");
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadStudents();
    } catch (error) {
      showNotification(
        error.message ||
          (editingId ? "Failed to update student." : "Failed to add student."),
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setForm({
      rollNo: String(student.rollNo),
      name: String(student.name),
      age: String(student.age),
      branch: String(student.branch)
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.name} (Roll No: ${student.rollNo})?`
    );
    if (!confirmed) return;

    try {
      await deleteStudent(student._id);
      if (editingId === student._id) {
        handleCancelEdit();
      }
      showNotification("Student deleted successfully!", "error");
      await loadStudents();
    } catch (error) {
      showNotification(error.message || "Failed to delete student.", "error");
    }
  };

  const filteredStudents = students.filter((student) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    return (
      String(student.name).toLowerCase().includes(query) ||
      String(student.rollNo).toLowerCase().includes(query)
    );
  });

  return (
    <div className="page">
      <main className="container">
        <header className="header">
          <h1>Student Management System</h1>
          <p>Easily add, view, update and manage student records.</p>
        </header>

        <div className="notification-slot" aria-live="polite">
          {notification && (
            <div className={`notification ${notification.type}`} role="status">
              {notification.text}
            </div>
          )}
        </div>

        <section className="form-section">
          <h2 className="form-title">
            {editingId ? "Edit Student" : "Add New Student"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="rollNo">Roll Number</label>
                <input
                  id="rollNo"
                  name="rollNo"
                  type="text"
                  placeholder="e.g. 101"
                  value={form.rollNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="age">Age</label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  min="1"
                  max="120"
                  placeholder="e.g. 20"
                  value={form.age}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="branch">Branch</label>
                <input
                  id="branch"
                  name="branch"
                  type="text"
                  placeholder="e.g. CSE"
                  value={form.branch}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-btn" disabled={submitting}>
                {submitting
                  ? "Saving..."
                  : editingId
                    ? "Update Student"
                    : "Add Student"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section>
          <div className="list-header">
            <h2>Student Records ({filteredStudents.length})</h2>
            <input
              type="search"
              className="search-input"
              aria-label="Search students by name or roll number"
              placeholder="Search by name or roll number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="empty-message">Loading students...</div>
          ) : filteredStudents.length === 0 ? (
            <div className="empty-message">No student found.</div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Roll Number</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Branch</th>
                    <th className="actions-header">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student._id}>
                      <td>{student.rollNo}</td>
                      <td>{student.name}</td>
                      <td>{student.age}</td>
                      <td>{student.branch}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            type="button"
                            className="edit-btn"
                            onClick={() => handleEdit(student)}
                            aria-label={`Edit ${student.name}`}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                              <path d="m15 5 4 4" />
                            </svg>
                            Edit
                          </button>

                          <button
                            type="button"
                            className="delete-btn"
                            onClick={() => handleDelete(student)}
                            aria-label={`Delete ${student.name}`}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M3 6h18" />
                              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            </svg>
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
      </main>
    </div>
  );
}

export default App;
