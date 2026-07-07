





const API = "http://localhost:3001/students";

// GET
export async function getStudents() {
  const res = await fetch(API);
  return res.json();
}

// POST
export async function addStudent(student) {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  return res.json();
}

// PUT
export async function updateStudent(id, student) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  return res.json();
}

// DELETE
export async function deleteStudent(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE",
  });
}