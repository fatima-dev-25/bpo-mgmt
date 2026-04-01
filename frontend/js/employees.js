if (!checkAuth()) {
    throw new Error('Not authenticated');
}

const userName = localStorage.getItem('userName');
const userRole = localStorage.getItem('role');

document.getElementById('userName').textContent = userName;
document.getElementById('userRole').textContent = userRole;
document.getElementById('userAvatar').textContent = userName.charAt(0).toUpperCase();

let allEmployees = [];

async function loadEmployees() {
    try {
        allEmployees = await ApiService.getEmployees();
        renderEmployees(allEmployees);
    } catch (error) {
        showToast('Error loading employees', 'error');
    }
}

function renderEmployees(employees) {
    const tbody = document.getElementById('employeesTableBody');
    
    if (employees.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No employees found</td></tr>';
        return;
    }
    
    tbody.innerHTML = employees.map(emp => `
        <tr>
            <td>${emp.firstName} ${emp.lastName}</td>
            <td>${emp.email}</td>
            <td>${emp.department}</td>
            <td>${emp.designation}</td>
            <td><span class="badge badge-${emp.status === 'ACTIVE' ? 'success' : 'danger'}">${emp.status}</span></td>
            <td>
                <button class="btn btn-primary" onclick="editEmployee(${emp.id})" style="padding: 6px 12px; font-size: 12px;">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger" onclick="deleteEmployee(${emp.id})" style="padding: 6px 12px; font-size: 12px;">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

document.getElementById('searchInput').addEventListener('input', (e) => {
    const search = e.target.value.toLowerCase();
    const filtered = allEmployees.filter(emp => 
        emp.firstName.toLowerCase().includes(search) ||
        emp.lastName.toLowerCase().includes(search) ||
        emp.email.toLowerCase().includes(search) ||
        emp.department.toLowerCase().includes(search)
    );
    renderEmployees(filtered);
});

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Add Employee';
    document.getElementById('employeeForm').reset();
    document.getElementById('employeeId').value = '';
    document.getElementById('employeeModal').classList.add('active');
}

async function editEmployee(id) {
    try {
        const emp = await ApiService.getEmployeeById(id);
        document.getElementById('modalTitle').textContent = 'Edit Employee';
        document.getElementById('employeeId').value = emp.id;
        document.getElementById('firstName').value = emp.firstName;
        document.getElementById('lastName').value = emp.lastName;
        document.getElementById('email').value = emp.email;
        document.getElementById('phone').value = emp.phone;
        document.getElementById('department').value = emp.department;
        document.getElementById('designation').value = emp.designation;
        document.getElementById('salary').value = emp.salary;
        document.getElementById('joinDate').value = emp.joinDate;
        document.getElementById('status').value = emp.status;
        document.getElementById('employeeModal').classList.add('active');
    } catch (error) {
        showToast('Error loading employee', 'error');
    }
}

async function saveEmployee() {
    const id = document.getElementById('employeeId').value;
    const data = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        department: document.getElementById('department').value,
        designation: document.getElementById('designation').value,
        salary: parseFloat(document.getElementById('salary').value),
        joinDate: document.getElementById('joinDate').value,
        status: document.getElementById('status').value
    };
    
    try {
        if (id) {
            await ApiService.updateEmployee(id, data);
            showToast('Employee updated successfully', 'success');
        } else {
            await ApiService.addEmployee(data);
            showToast('Employee added successfully', 'success');
        }
        closeModal();
        loadEmployees();
    } catch (error) {
        showToast('Error saving employee', 'error');
    }
}

async function deleteEmployee(id) {
    if (!confirm('Are you sure you want to delete this employee?')) return;
    
    try {
        await ApiService.deleteEmployee(id);
        showToast('Employee deleted successfully', 'success');
        loadEmployees();
    } catch (error) {
        showToast('Error deleting employee', 'error');
    }
}

function closeModal() {
    document.getElementById('employeeModal').classList.remove('active');
}

function showToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

loadEmployees();
