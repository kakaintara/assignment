// Get references to DOM elements
const studentsDiv = document.getElementById("students");
const studentIdInput = document.getElementById("studentId");
const studentNameInput = document.getElementById("studentName");
const departmentInput = document.getElementById("department");
const saveBtn = document.getElementById("saveBtn");

// Sample data (replace this with your API fetch if needed)
let students = [
  { id: 1, name: "Leanne Graham", department: "Romaguera-Crona", email: "Sincere@april.biz", phone: "1-770-736-8031 x56442" },
  { id: 2, name: "Ervin Howell", department: "Deckow-Crist", email: "Shanna@melissa.tv", phone: "010-692-6593 x09125" },
  { id: 3, name: "Clementine Bauch", department: "Romaguera-Jacobson", email: "Nathan@yesenia.net", phone: "1-463-123-4447" }
];

// Function to render the student list
function renderStudents() {
  studentsDiv.innerHTML = ""; // Clear previous content

  students.forEach(student => {
    const studentCard = document.createElement("div");
    studentCard.classList.add("student-card");
    studentCard.innerHTML = `
      <h3>${student.name}</h3>
      <p>Department: ${student.department}</p>
      <p>Email: ${student.email}</p>
      <p>Phone: ${student.phone}</p>
      <button class="editBtn">Edit</button>
      <button class="deleteBtn">Delete</button>
      <hr>
    `;
    studentsDiv.appendChild(studentCard);

    // Edit button functionality
    studentCard.querySelector(".editBtn").addEventListener("click", () => {
      studentIdInput.value = student.id;
      studentNameInput.value = student.name;
      departmentInput.value = student.department;
    });

    // Delete button functionality
    studentCard.querySelector(".deleteBtn").addEventListener("click", () => {
      students = students.filter(s => s.id !== student.id);
      renderStudents();
    });
  });
}

// Save button functionality
saveBtn.addEventListener("click", () => {
  const id = parseInt(studentIdInput.value);
  const name = studentNameInput.value.trim();
  const department = departmentInput.value.trim();

  if (!name || !department) {
    alert("Please enter Name and Department");
    return;
  }

  if (id) {
    // Update existing student
    const student = students.find(s => s.id === id);
    student.name = name;
    student.department = department;
  } else {
    // Create new student
    const newStudent = {
      id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
      name,
      department,
      email: "new@student.com", // optional default
      phone: "000-000-0000" // optional default
    };
    students.push(newStudent);
  }

  // Clear form
  studentIdInput.value = "";
  studentNameInput.value = "";
  departmentInput.value = "";

  renderStudents();
});

// Initial render
renderStudents();
