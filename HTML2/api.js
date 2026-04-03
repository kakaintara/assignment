const BASE_URL = "https://jsonplaceholder.typicode.com/users";

export const api = {

  // GET all students
  async getStudents() {
    const response = await fetch(`${BASE_URL}/users`);

    if (!response.ok) {
      throw new Error("Failed to fetch students");
    }

    return await response.json();
  },

  // CREATE student
  async createStudent(student) {
    const response = await fetch(`${BASE_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(student)
    });

    if (!response.ok) {
      throw new Error("Failed to create student");
    }

    return await response.json();
  },

  // UPDATE student
  async updateStudent(id, student) {
    const response = await fetch(`${BASE_URL}/users/${id}`, {
      method: "PUT",   // PUT replaces entire object
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(student)
    });

    if (!response.ok) {
      throw new Error("Failed to update student");
    }

    return await response.json();
  },

  // DELETE student
  async deleteStudent(id) {
    const response = await fetch(`${BASE_URL}/users/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Failed to delete student");
    }

    return true;
  }

};
