if (!checkAuth()) {
    throw new Error('Not authenticated');
}

const userName = localStorage.getItem('userName');
const userRole = localStorage.getItem('role');

document.getElementById('userName').textContent = userName;
document.getElementById('userRole').textContent = userRole;
document.getElementById('userAvatar').textContent = userName.charAt(0).toUpperCase();

async function loadClients() {
    try {
        const clients = await ApiService.getClients();
        const tbody = document.getElementById('clientsTableBody');
        
        if (clients.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No clients found</td></tr>';
            return;
        }
        
        tbody.innerHTML = clients.map(client => `
            <tr>
                <td>${client.companyName}</td>
                <td>${client.contactPerson}</td>
                <td>${client.email}</td>
                <td>${client.phone}</td>
                <td><span class="badge badge-${client.status === 'ACTIVE' ? 'success' : 'danger'}">${client.status}</span></td>
                <td>
                    <button class="btn btn-primary" onclick="editClient(${client.id})" style="padding: 6px 12px; font-size: 12px;">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger" onclick="deleteClient(${client.id})" style="padding: 6px 12px; font-size: 12px;">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        showToast('Error loading clients', 'error');
    }
}

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Add Client';
    document.getElementById('clientForm').reset();
    document.getElementById('clientId').value = '';
    document.getElementById('clientModal').classList.add('active');
}

async function editClient(id) {
    try {
        const response = await fetch(`http://localhost:8080/api/clients/${id}`);
        const client = await response.json();
        
        document.getElementById('modalTitle').textContent = 'Edit Client';
        document.getElementById('clientId').value = client.id;
        document.getElementById('companyName').value = client.companyName;
        document.getElementById('contactPerson').value = client.contactPerson;
        document.getElementById('email').value = client.email;
        document.getElementById('phone').value = client.phone;
        document.getElementById('address').value = client.address;
        document.getElementById('status').value = client.status;
        document.getElementById('clientModal').classList.add('active');
    } catch (error) {
        showToast('Error loading client', 'error');
    }
}

async function saveClient() {
    const id = document.getElementById('clientId').value;
    const data = {
        companyName: document.getElementById('companyName').value,
        contactPerson: document.getElementById('contactPerson').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        status: document.getElementById('status').value
    };
    
    try {
        if (id) {
            await ApiService.updateClient(id, data);
            showToast('Client updated successfully', 'success');
        } else {
            await ApiService.addClient(data);
            showToast('Client added successfully', 'success');
        }
        closeModal();
        loadClients();
    } catch (error) {
        showToast('Error saving client', 'error');
    }
}

async function deleteClient(id) {
    if (!confirm('Are you sure you want to delete this client?')) return;
    
    try {
        await ApiService.deleteClient(id);
        showToast('Client deleted successfully', 'success');
        loadClients();
    } catch (error) {
        showToast('Error deleting client', 'error');
    }
}

function closeModal() {
    document.getElementById('clientModal').classList.remove('active');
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

loadClients();
