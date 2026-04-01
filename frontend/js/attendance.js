if (!checkAuth()) {
    throw new Error('Not authenticated');
}

const userName = localStorage.getItem('userName');
const userRole = localStorage.getItem('role');

document.getElementById('userName').textContent = userName;
document.getElementById('userRole').textContent = userRole;
document.getElementById('userAvatar').textContent = userName.charAt(0).toUpperCase();

async function loadTodayAttendance() {
    try {
        const attendance = await ApiService.getTodayAttendance();
        const employees = await ApiService.getEmployees();
        
        const empMap = {};
        employees.forEach(emp => {
            empMap[emp.id] = `${emp.firstName} ${emp.lastName}`;
        });
        
        const tbody = document.getElementById('attendanceTableBody');
        
        if (attendance.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No attendance records for today</td></tr>';
            return;
        }
        
        tbody.innerHTML = attendance.map(att => `
            <tr>
                <td>${empMap[att.employeeId] || 'N/A'}</td>
                <td>${att.loginTime ? new Date(att.loginTime).toLocaleTimeString() : 'N/A'}</td>
                <td>${att.logoutTime ? new Date(att.logoutTime).toLocaleTimeString() : 'Not logged out'}</td>
                <td><span class="badge badge-${att.status === 'PRESENT' ? 'success' : 'danger'}">${att.status}</span></td>
            </tr>
        `).join('');
    } catch (error) {
        showToast('Error loading attendance', 'error');
    }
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

loadTodayAttendance();
