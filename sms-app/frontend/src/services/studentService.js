const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001";

async function handleResponse(response, fallbackMessage) {
  if (!response.ok) {
    let errorMessage = fallbackMessage;
    try {
      const errorData = await response.json();
      if (errorData?.message) {
        errorMessage = errorData.message;
      }
    } catch {
      // Ignore JSON parse errors on non-JSON error responses
    }
    throw new Error(errorMessage);
  }
  return response.json();
}

// GET: Fetch all students
export const getStudents = async () => {
  const response = await fetch(`${API_URL}/api/students`);
  return handleResponse(response, "Failed to fetch students");
};

// POST: Add student
export const addStudent = async (student) => {
  const response = await fetch(`${API_URL}/api/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  return handleResponse(response, "Failed to add student");
};

// PUT: Update student
export const updateStudent = async (id, student) => {
  const response = await fetch(`${API_URL}/api/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  return handleResponse(response, "Failed to update student");
};

// DELETE: Delete student
export const deleteStudent = async (id) => {
  const response = await fetch(`${API_URL}/api/students/${id}`, {
    method: "DELETE"
  });
  return handleResponse(response, "Failed to delete student");
};
