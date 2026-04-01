if (!checkAuth()) {
    throw new Error('Not authenticated');
}

const userName = localStorage.getItem('userName');
const userRole = localStorage.getItem('role');
const userId = localStorage.getItem('userId');

document.getElementById('userName').textContent = userName;
document.getElementById('userRole').textContent = userRole;
document.getElementById('userAvatar').textContent = userName.charAt(0).toUpperCase();

let allTasks = [];
let employees = [];
let projects = [];

async function loadTasks() {
    try {
        allTasks = await ApiService.getTasks();
        employees = await ApiService.getEmployees();
        projects = await ApiService.getProjects();
        renderTasks(allTasks);
    } catch (error) {
        showToast('Error loading tasks', 'error');
    }
}

function renderTasks(tasks) {
    const tbody = document.getElementById('tasksTableBody');
    
    if (tasks.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No tasks found</td></tr>';
        return;
    }
    
    const empMap = {};
    employees.forEach(emp => {
        empMap[emp.id] = `${emp.firstName} ${emp.lastName}`;
    });
    
    tbody.innerHTML = tasks.map(task => `
        <tr>
            <td>${task.title}</td>
            <td>${empMap[task.assignedTo] || 'N/A'}</td>
            <td><span class="badge badge-info">${task.taskType}</span></td>
            <td><span class="badge badge-${getPriorityClass(task.priority)}">${task.priority}</span></td>
            <td>
                <select onchange="updateStatus(${task.id}, this.value)" style="padding: 4px 8px; border: 1px solid var(--border); border-radius: 4px;">
                    <option value="PENDING" ${task.status === 'PENDING' ? 'selected' : ''}>Pending</option>
                    <option value="IN_PROGRESS" ${task.status === 'IN_PROGRESS' ? 'selected' : ''}>In Progress</option>
                    <option value="COMPLETED" ${task.status === 'COMPLETED' ? 'selected' : ''}>Completed</option>
                    <option value="CANCELLED" ${task.status === 'CANCELLED' ? 'selected' : ''}>Cancelled</option>
                </select>
            </td>
            <td>${task.dueDate || 'N/A'}</td>
            <td>
                <button class="btn btn-primary" onclick="editTask(${task.id})" style="padding: 6px 12px; font-size: 12px;">
                    <i class="fas fa-edit"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

document.getElementById('statusFilter').addEventListener('change', (e) => {
    const status = e.target.value;
    const filtered = status ? allTasks.filter(t => t.status === status) : allTasks;
    renderTasks(filtered);
});

function getPriorityClass(priority) {
    const map = { 'HIGH': 'danger', 'MEDIUM': 'warning', 'LOW': 'info' };
    return map[priority] || 'info';
}

async function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Add Task';
    document.getElementById('taskForm').reset();
    document.getElementById('taskId').value = '';
    
    const projectSelect = document.getElementById('projectId');
    projectSelect.innerHTML = projects.map(p => 
        `<option value="${p.id}">${p.projectName}</option>`
    ).join('');
    
    const empSelect = document.getElementById('assignedTo');
    empSelect.innerHTML = employees.map(e => 
        `<option value="${e.id}">${e.firstName} ${e.lastName}</option>`
    ).join('');
    
    document.getElementById('taskModal').classList.add('active');
}

async function editTask(id) {
    try {
        const response = await fetch(`http://localhost:8080/api/tasks/${id}`);
        const task = await response.json();
        
        document.getElementById('modalTitle').textContent = 'Edit Task';
        document.getElementById('taskId').value = task.id;
        document.getElementById('title').value = task.title;
        document.getElementById('description').value = task.description;
        document.getElementById('taskType').value = task.taskType;
        document.getElementById('priority').value = task.priority;
        document.getElementById('dueDate').value = task.dueDate;
        
        const projectSelect = document.getElementById('projectId');
        projectSelect.innerHTML = projects.map(p => 
            `<option value="${p.id}" ${p.id === task.projectId ? 'selected' : ''}>${p.projectName}</option>`
        ).join('');
        
        const empSelect = document.getElementById('assignedTo');
        empSelect.innerHTML = employees.map(e => 
            `<option value="${e.id}" ${e.id === task.assignedTo ? 'selected' : ''}>${e.firstName} ${e.lastName}</option>`
        ).join('');
        
        document.getElementById('taskModal').classList.add('active');
    } catch (error) {
        showToast('Error loading task', 'error');
    }
}

async function saveTask() {
    const id = document.getElementById('taskId').value;
    const data = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        projectId: parseInt(document.getElementById('projectId').value),
        assignedTo: parseInt(document.getElementById('assignedTo').value),
        assignedBy: parseInt(userId),
        taskType: document.getElementById('taskType').value,
        priority: document.getElementById('priority').value,
        dueDate: document.getElementById('dueDate').value,
        status: 'PENDING'
    };
    
    try {
        if (id) {
            await ApiService.updateTask(id, data);
            showToast('Task updated successfully', 'success');
        } else {
            await ApiService.addTask(data);
            showToast('Task added successfully', 'success');
        }
        closeModal();
        loadTasks();
    } catch (error) {
        showToast('Error saving task', 'error');
    }
}

async function updateStatus(id, status) {
    try {
        await ApiService.updateTaskStatus(id, status);
        showToast('Task status updated', 'success');
        loadTasks();
    } catch (error) {
        showToast('Error updating status', 'error');
    }
}

function closeModal() {
    document.getElementById('taskModal').classList.remove('active');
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

loadTasks();
