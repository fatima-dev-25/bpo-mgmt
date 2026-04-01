const API_BASE = 'http://localhost:8080/api';

const ApiService = {
    async request(endpoint, options = {}) {
        const url = `${API_BASE}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };
        
        const response = await fetch(url, config);
        
        if (!response.ok) {
            const error = await response.text();
            throw new Error(error || 'Request failed');
        }
        
        return response.json();
    },
    
    async login(username, password) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        });
    },
    
    async register(data) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    async getEmployees() {
        return this.request('/employees');
    },
    
    async getEmployeeById(id) {
        return this.request(`/employees/${id}`);
    },
    
    async addEmployee(data) {
        return this.request('/employees', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    async updateEmployee(id, data) {
        return this.request(`/employees/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },
    
    async deleteEmployee(id) {
        return this.request(`/employees/${id}`, {
            method: 'DELETE'
        });
    },
    
    async getClients() {
        return this.request('/clients');
    },

    async addClient(data) {
        return this.request('/clients', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    async updateClient(id, data) {
        return this.request(`/clients/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },
    
    async deleteClient(id) {
        return this.request(`/clients/${id}`, {
            method: 'DELETE'
        });
    },
    
    async getProjects() {
        return this.request('/projects');
    },
    
    async getProjectsByClient(clientId) {
        return this.request(`/projects/client/${clientId}`);
    },
    
    async addProject(data) {
        return this.request('/projects', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    async updateProject(id, data) {
        return this.request(`/projects/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },
    
    async getTasks() {
        return this.request('/tasks');
    },
    
    async getTasksByEmployee(employeeId) {
        return this.request(`/tasks/employee/${employeeId}`);
    },
    
    async addTask(data) {
        return this.request('/tasks', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    async updateTask(id, data) {
        return this.request(`/tasks/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },
    
    async updateTaskStatus(id, status) {
        return this.request(`/tasks/${id}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status })
        });
    },
    
    async getDashboardStats(role, userId) {
        const endpoint = role === 'ADMIN' ? '/dashboard/admin' : 
                        role === 'MANAGER' ? `/dashboard/manager/${userId}` :
                        `/dashboard/employee/${userId}`;
        return this.request(endpoint);
    },
    
    async checkIn(employeeId) {
        return this.request('/attendance/login', {
            method: 'POST',
            body: JSON.stringify({ employeeId })
        });
    },
    
    async checkOut(employeeId) {
        return this.request(`/attendance/logout/${employeeId}`, {
            method: 'PUT'
        });
    },
    
    async getEmployeeAttendance(employeeId) {
        return this.request(`/attendance/employee/${employeeId}`);
    },
    
    async getTodayAttendance() {
        return this.request('/attendance/today');
    },
    
    async getReports(startDate, endDate) {
        let endpoint = '/reports/performance';
        if (startDate && endDate) {
            endpoint += `?startDate=${startDate}&endDate=${endDate}`;
        }
        return this.request(endpoint);
    }
};
