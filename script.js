let students = [];
let editIndex = -1;

function addStudent() {
  const name = document.getElementById('studentName').value.trim();
  const id = document.getElementById('studentId').value.trim();
  const status = document.getElementById('status').value;

  if (name === '' || id === '') {
    alert('Please enter both Student Name and Student ID');
    return;
  }

  if (editIndex === -1) {
    students.push({ name, id, status });
  } else {
    students[editIndex] = { name, id, status };
    editIndex = -1;
    document.querySelector('.form-box button').textContent = 'Add Student';
  }

  document.getElementById('studentName').value = '';
  document.getElementById('studentId').value = '';
  document.getElementById('status').value = 'Present';

  renderTable(students);
}

function renderTable(data) {
  const tbody = document.getElementById('tableBody');
  tbody.innerHTML = '';

  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No records found</td></tr>';
    return;
  }

  data.forEach((student, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.id}</td>
        <td class="${student.status.toLowerCase()}">${student.status}</td>
        <td>
          <button class="btn-edit" onclick="editStudent(${index})">Edit</button>
          <button class="btn-delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>`;
  });
}

function editStudent(index) {
  const student = students[index];
  document.getElementById('studentName').value = student.name;
  document.getElementById('studentId').value = student.id;
  document.getElementById('status').value = student.status;
  document.querySelector('.form-box button').textContent = 'Update Student';
  editIndex = index;
}

function deleteStudent(index) {
  if (confirm('Are you sure you want to delete this record?')) {
    students.splice(index, 1);
    renderTable(students);
  }
}

function searchStudent() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(query) ||
    s.id.toLowerCase().includes(query)
  );
  renderTable(filtered);
}
