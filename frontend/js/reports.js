if (!checkAuth()) {
    throw new Error('Not authenticated');
}

const userName = localStorage.getItem('userName');
const userRole = localStorage.getItem('role');

document.getElementById('userName').textContent = userName;
document.getElementById('userRole').textContent = userRole;
document.getElementById('userAvatar').textContent = userName.charAt(0).toUpperCase();

let reportData = [];

async function loadReports() {
    try {
        reportData = await ApiService.getReports();
        const tbody = document.getElementById('reportsTableBody');
        
        if (reportData.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No reports available</td></tr>';
            return;
        }
        
        tbody.innerHTML = reportData.map(report => `
            <tr>
                <td>${report.employeeName || 'N/A'}</td>
                <td>${report.totalTasks}</td>
                <td>${report.completedTasks}</td>
                <td>${report.pendingTasks}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="flex: 1; background: var(--bg-color); height: 8px; border-radius: 4px; overflow: hidden;">
                            <div style="width: ${report.completionRate}%; height: 100%; background: var(--success);"></div>
                        </div>
                        <span>${report.completionRate.toFixed(1)}%</span>
                    </div>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        showToast('Error loading reports', 'error');
    }
}

function exportReport() {
    if (reportData.length === 0) {
        showToast('No data to export', 'warning');
        return;
    }
    
    let csv = 'Employee Name,Total Tasks,Completed,Pending,Completion Rate\n';
    reportData.forEach(report => {
        csv += `${report.employeeName},${report.totalTasks},${report.completedTasks},${report.pendingTasks},${report.completionRate.toFixed(1)}%\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `performance-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showToast('Report exported successfully', 'success');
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

loadReports();
