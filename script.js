const API_URL = "http://localhost:5000/api/employees";

const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const searchInput = document.getElementById("searchInput");

const employeeId = document.getElementById("employeeId");
const nameInput = document.getElementById("name");
const departmentInput = document.getElementById("department");
const roleInput = document.getElementById("role");
const salaryInput = document.getElementById("salary");
const joinDateInput = document.getElementById("joinDate");

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");

let employees = [];

// Get employees
async function getEmployees() {
  const res = await fetch(API_URL);
  employees = await res.json();
  displayEmployees(employees);
}

// Display employees
function displayEmployees(data) {
  employeeTable.innerHTML = "";

  data.forEach((emp) => {
    employeeTable.innerHTML += `
      <tr>
        <td>${emp.name}</td>
        <td>${emp.department}</td>
        <td>${emp.role}</td>
        <td>₹${emp.salary}</td>
        <td>${emp.joinDate}</td>
        <td>
          <button class="edit-btn" onclick="editEmployee('${emp._id}')">Edit</button>
          <button class="delete-btn" onclick="deleteEmployee('${emp._id}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

// Add or Update employee
employeeForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const employeeData = {
    name: nameInput.value,
    department: departmentInput.value,
    role: roleInput.value,
    salary: salaryInput.value,
    joinDate: joinDateInput.value
  };

  if (
    !employeeData.name ||
    !employeeData.department ||
    !employeeData.role ||
    !employeeData.salary ||
    !employeeData.joinDate
  ) {
    alert("Please fill all fields");
    return;
  }

  if (employeeId.value) {
    await fetch(`${API_URL}/${employeeId.value}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(employeeData)
    });

    alert("Employee updated successfully");
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(employeeData)
    });

    alert("Employee added successfully");
  }

  employeeForm.reset();
  employeeId.value = "";
  formTitle.innerText = "Add Employee";
  submitBtn.innerText = "Add Employee";

  getEmployees();
});

// Edit employee
function editEmployee(id) {
  const emp = employees.find((item) => item._id === id);

  employeeId.value = emp._id;
  nameInput.value = emp.name;
  departmentInput.value = emp.department;
  roleInput.value = emp.role;
  salaryInput.value = emp.salary;
  joinDateInput.value = emp.joinDate;

  formTitle.innerText = "Edit Employee";
  submitBtn.innerText = "Update Employee";
}

// Delete employee
async function deleteEmployee(id) {
  const confirmDelete = confirm("Are you sure you want to delete this employee?");

  if (confirmDelete) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    alert("Employee deleted successfully");
    getEmployees();
  }
}

// Search employee
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filteredEmployees = employees.filter((emp) => {
    return (
      emp.name.toLowerCase().includes(value) ||
      emp.department.toLowerCase().includes(value) ||
      emp.role.toLowerCase().includes(value)
    );
  });

  displayEmployees(filteredEmployees);
});

getEmployees();