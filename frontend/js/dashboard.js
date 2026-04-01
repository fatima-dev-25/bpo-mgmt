if (!checkAuth()) {
    throw new Error('Not authenticated');
}

const userName = localStorage.getItem('userName');
const userRole = localStorage.getItem('role');
const userId = localStorage.getItem('userId');

document.getElementById('userName').textContent = userName;
document.getElementById('userRole').textContent = userRole;
document.getElementById('userAvatar').textContent = userName.charAt(0).toUpperCase();

async function loadDashboardStats() {
    try {
        const stats = await ApiService.getDashboardStats(userRole, userId);
        
        document.getElementById('totalEmployees').textContent = stats.totalEmployees || 0;
        document.getElementById('activeProjects').textContent = stats.activeProjects || 0;
        document.getElementById('totalClients').textContent = stats.totalClients || 0;
        document.getElementById('pendingTasks').textContent = stats.pendingTasks || 0;
        
        animateCounter('totalEmployees', stats.totalEmployees);
        animateCounter('activeProjects', stats.activeProjects);
        animateCounter('totalClients', stats.totalClients);
        animateCounter('pendingTasks', stats.pendingTasks);
    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

async function loadRecentTasks() {
    try {
        const tasks = await ApiService.getTasks();
        const recentTasks = tasks.slice(0, 10);
        const tbody = document.getElementById('recentTasksBody');
        
        if (recentTasks.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No tasks found</td></tr>';
            return;
        }
        
        const employees = await ApiService.getEmployees();
        const empMap = {};
        employees.forEach(emp => {
            empMap[emp.id] = `${emp.firstName} ${emp.lastName}`;
        });
        
        tbody.innerHTML = recentTasks.map(task => `
            <tr>
                <td>${task.title}</td>
                <td>${empMap[task.assignedTo] || 'N/A'}</td>
                <td><span class="badge badge-${getPriorityClass(task.priority)}">${task.priority}</span></td>
                <td><span class="badge badge-${getStatusClass(task.status)}">${task.status}</span></td>
                <td>${task.dueDate || 'N/A'}</td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading recent tasks:', error);
    }
}

function getPriorityClass(priority) {
    const map = { 'HIGH': 'danger', 'MEDIUM': 'warning', 'LOW': 'info' };
    return map[priority] || 'info';
}

function getStatusClass(status) {
    const map = { 
        'COMPLETED': 'success', 
        'IN_PROGRESS': 'warning', 
        'PENDING': 'info',
        'CANCELLED': 'danger'
    };
    return map[status] || 'info';
}

function animateCounter(elementId, target) {
    const element = document.getElementById(elementId);
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
}

loadDashboardStats();
loadRecentTasks();
