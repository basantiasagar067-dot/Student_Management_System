const form = document.getElementById('student-form');
const studentList = document.getElementById('student-list');

// Initial sample data
let students = [
  { id: 'ST101', name: 'Alice Smith', age: 21, course: 'Computer Science' },
  { id: 'ST102', name: 'Bob Johnson', age: 22, course: 'Data Science' }
];

// Renders student records to the DOM table
function renderStudents() {
  studentList.innerHTML = '';

  if (students.length === 0) {
    studentList.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-muted);">No records found</td></tr>`;
    return;
  }

  students.forEach((student, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td><button class="btn btn-danger" onclick="deleteStudent(${index})">Delete</button></td>
    `;
    studentList.appendChild(tr);
  });
}

// Add student on form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const newStudent = {
    id: document.getElementById('student-id').value,
    name: document.getElementById('student-name').value,
    age: document.getElementById('student-age').value,
    course: document.getElementById('student-course').value
  };

  students.push(newStudent);
  renderStudents();
  form.reset();
});

// Remove student from array
function deleteStudent(index) {
  students.splice(index, 1);
  renderStudents();
}

// Render records on first load
renderStudents();
