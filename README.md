# BPO Management System

A complete full-stack Business Process Outsourcing (BPO) Management System built with Spring Boot backend and vanilla JavaScript frontend.

## Tech Stack

- **Backend**: Spring Boot 3.2.0 (Java 17)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Database**: MySQL 8.0
- **Build Tool**: Maven

## Features

### Admin Features
- Dashboard with statistics (employees, projects, clients, tasks)
- Employee Management (CRUD operations)
- Client Management (CRUD operations)
- Project Management (CRUD operations)
- Task Management (assign, track, update status)
- Attendance Monitoring
- Performance Reports with CSV export

### Manager Features
- Team Dashboard
- Task Assignment
- Team Attendance Tracking
- Performance Reports

### Employee Features
- Personal Dashboard
- My Tasks View
- Check-in/Check-out Attendance
- Task Status Updates
- Performance Metrics

## Database Setup

1. Install MySQL 8.0 or higher
2. Create the database:

```sql
CREATE DATABASE bpo_management;
```

3. Run the schema creation script (the application will auto-create tables on first run)

4. Update database credentials in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bpo_management
spring.datasource.username=root
spring.datasource.password=root
```

## Backend Setup

1. Navigate to the project root directory
2. Build the project:

```bash
mvn clean install
```

3. Run the application:

```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

## Frontend Setup

1. Navigate to the `frontend` directory
2. Open `index.html` in a web browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000
```

3. Access the application at `http://localhost:8000`

## Default Login Credentials

### Admin
- Username: `admin`
- Password: `admin123`

### Manager
- Username: `manager1`
- Password: `manager123`

### Employee
- Username: `emp1`
- Password: `emp123`

## Project Structure

```
bpo-management-system/
├── src/main/java/com/bpo/
│   ├── BpoManagementApplication.java
│   ├── config/
│   │   └── CorsConfig.java
│   ├── controller/
│   │   ├── AuthController.java
│   │   ├── DashboardController.java
│   │   ├── EmployeeController.java
│   │   ├── ClientController.java
│   │   ├── ProjectController.java
│   │   ├── TaskController.java
│   │   ├── AttendanceController.java
│   │   └── ReportController.java
│   ├── model/
│   │   ├── User.java
│   │   ├── Employee.java
│   │   ├── Client.java
│   │   ├── Project.java
│   │   ├── Task.java
│   │   ├── Attendance.java
│   │   └── Report.java
│   ├── repository/
│   │   ├── UserRepository.java
│   │   ├── EmployeeRepository.java
│   │   ├── ClientRepository.java
│   │   ├── ProjectRepository.java
│   │   ├── TaskRepository.java
│   │   └── AttendanceRepository.java
│   ├── service/
│   │   ├── AuthService.java
│   │   ├── EmployeeService.java
│   │   ├── ClientService.java
│   │   ├── ProjectService.java
│   │   ├── TaskService.java
│   │   ├── AttendanceService.java
│   │   └── ReportService.java
│   └── dto/
│       ├── LoginRequest.java
│       ├── LoginResponse.java
│       └── DashboardStats.java
├── src/main/resources/
│   ├── application.properties
│   └── data.sql
├── frontend/
│   ├── index.html
│   ├── dashboard-admin.html
│   ├── dashboard-manager.html
│   ├── dashboard-employee.html
│   ├── employees.html
│   ├── clients.html
│   ├── projects.html
│   ├── tasks.html
│   ├── attendance.html
│   ├── reports.html
│   ├── css/
│   │   ├── main.css
│   │   ├── dashboard.css
│   │   └── components.css
│   └── js/
│       ├── api.js
│       ├── auth.js
│       ├── dashboard.js
│       ├── employees.js
│       ├── clients.js
│       ├── tasks.js
│       ├── attendance.js
│       └── reports.js
└── pom.xml
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Dashboard
- `GET /api/dashboard/admin` - Admin dashboard stats
- `GET /api/dashboard/manager/{managerId}` - Manager dashboard stats
- `GET /api/dashboard/employee/{employeeId}` - Employee dashboard stats

### Employees
- `GET /api/employees` - Get all employees
- `GET /api/employees/{id}` - Get employee by ID
- `POST /api/employees` - Create employee
- `PUT /api/employees/{id}` - Update employee
- `DELETE /api/employees/{id}` - Delete employee

### Clients
- `GET /api/clients` - Get all clients
- `POST /api/clients` - Create client
- `PUT /api/clients/{id}` - Update client
- `DELETE /api/clients/{id}` - Delete client

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/client/{clientId}` - Get projects by client
- `POST /api/projects` - Create project
- `PUT /api/projects/{id}` - Update project

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/employee/{employeeId}` - Get tasks by employee
- `POST /api/tasks` - Create task
- `PUT /api/tasks/{id}` - Update task
- `PUT /api/tasks/{id}/status` - Update task status

### Attendance
- `POST /api/attendance/login` - Check in
- `PUT /api/attendance/logout/{employeeId}` - Check out
- `GET /api/attendance/employee/{employeeId}` - Get employee attendance
- `GET /api/attendance/today` - Get today's attendance

### Reports
- `GET /api/reports/performance` - Get performance reports
- `GET /api/reports/daily` - Get daily reports
- `GET /api/reports/client/{clientId}` - Get client reports

## Features Highlights

1. **Role-Based Access Control**: Different dashboards and features for Admin, Manager, and Employee roles
2. **Real-time Task Management**: Create, assign, and track tasks with status updates
3. **Attendance System**: Check-in/check-out functionality with time tracking
4. **Performance Analytics**: Employee performance reports with completion rates
5. **Responsive Design**: Works on desktop, tablet, and mobile devices
6. **Professional UI**: Clean, modern interface with intuitive navigation
7. **Data Export**: CSV export functionality for reports
8. **Search & Filter**: Advanced filtering options for data tables

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is for educational and demonstration purposes.
