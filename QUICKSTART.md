# Quick Start Guide - BPO Management System

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Java Development Kit (JDK) 17 or higher**
   - Download from: https://www.oracle.com/java/technologies/downloads/
   - Verify installation: `java -version`

2. **Maven 3.6 or higher**
   - Download from: https://maven.apache.org/download.cgi
   - Verify installation: `mvn -version`

3. **MySQL 8.0 or higher**
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Verify installation: `mysql --version`

4. **Web Browser** (Chrome, Firefox, Safari, or Edge)

## Step-by-Step Setup

### 1. Database Setup (5 minutes)

Open MySQL command line or MySQL Workbench and run:

```sql
CREATE DATABASE bpo_management;
```

Alternatively, run the provided schema file:

```bash
mysql -u root -p < database-schema.sql
```

### 2. Configure Database Connection (2 minutes)

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bpo_management
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

Replace `YOUR_MYSQL_USERNAME` and `YOUR_MYSQL_PASSWORD` with your MySQL credentials.

### 3. Start the Backend (3 minutes)

Open a terminal in the project root directory and run:

```bash
# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

Wait for the message: `Started BpoManagementApplication in X seconds`

The backend will be available at: `http://localhost:8080`

### 4. Load Sample Data (1 minute)

The application will automatically create tables on first run. To load sample data, you can either:

**Option A**: Use the data.sql file (automatic on startup if configured)

**Option B**: Manually insert data using MySQL:

```bash
mysql -u root -p bpo_management < src/main/resources/data.sql
```

### 5. Start the Frontend (2 minutes)

**Option A - Simple (Double-click)**:
- Navigate to the `frontend` folder
- Double-click `index.html`

**Option B - Using Python**:
```bash
cd frontend
python -m http.server 8000
```
Then open: `http://localhost:8000`

**Option C - Using Node.js**:
```bash
cd frontend
npx http-server -p 8000
```
Then open: `http://localhost:8000`

### 6. Login and Explore (2 minutes)

Use these credentials to test different roles:

**Admin Access**:
- Username: `admin`
- Password: `admin123`
- Features: Full system access, manage employees, clients, projects, tasks

**Manager Access**:
- Username: `manager1`
- Password: `manager123`
- Features: Team management, task assignment, reports

**Employee Access**:
- Username: `emp1`
- Password: `emp123`
- Features: View tasks, check-in/out, personal dashboard

## Troubleshooting

### Backend Issues

**Problem**: Port 8080 already in use
```bash
# Solution: Change port in application.properties
server.port=8081
```

**Problem**: Database connection failed
- Verify MySQL is running: `sudo service mysql status` (Linux) or check Services (Windows)
- Check credentials in application.properties
- Ensure database exists: `SHOW DATABASES;` in MySQL

**Problem**: Maven build fails
```bash
# Clear Maven cache and rebuild
mvn clean
mvn install -U
```

### Frontend Issues

**Problem**: CORS errors in browser console
- Ensure backend is running on port 8080
- Check CorsConfig.java is properly configured
- Clear browser cache

**Problem**: API calls fail
- Verify backend is running: Open `http://localhost:8080/api/employees` in browser
- Check browser console for error messages
- Ensure API_BASE in `frontend/js/api.js` matches backend URL

**Problem**: Login doesn't work
- Verify sample data is loaded in database
- Check browser console for errors
- Try clearing localStorage: `localStorage.clear()` in browser console

## Testing the Application

### 1. Test Admin Features
- Login as admin
- Add a new employee
- Create a client
- Create a project
- Assign a task
- View reports

### 2. Test Manager Features
- Login as manager1
- View team dashboard
- Assign tasks to employees
- Check attendance

### 3. Test Employee Features
- Login as emp1
- Check in for attendance
- View assigned tasks
- Update task status
- Check out

## Next Steps

1. **Customize**: Modify the code to fit your specific BPO requirements
2. **Secure**: Implement proper authentication (JWT, OAuth2)
3. **Deploy**: Deploy to production server (AWS, Azure, Heroku)
4. **Enhance**: Add more features like notifications, file uploads, chat

## Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review the code comments
3. Check browser console and backend logs for errors

## Production Deployment Checklist

Before deploying to production:

- [ ] Change all default passwords
- [ ] Implement proper authentication (JWT/OAuth2)
- [ ] Enable HTTPS
- [ ] Configure proper CORS settings
- [ ] Set up database backups
- [ ] Configure logging
- [ ] Set up monitoring
- [ ] Optimize database indexes
- [ ] Minify frontend assets
- [ ] Set up CDN for static files
- [ ] Configure environment-specific properties
- [ ] Implement rate limiting
- [ ] Add input validation and sanitization
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Configure firewall rules
- [ ] Set up SSL certificates

## Development Tips

1. **Hot Reload**: Use Spring Boot DevTools for automatic restart
2. **Database GUI**: Use MySQL Workbench or DBeaver for easier database management
3. **API Testing**: Use Postman or Insomnia to test API endpoints
4. **Browser DevTools**: Use Chrome DevTools for frontend debugging
5. **Logging**: Check `logs/` folder for application logs

Enjoy building with BPO Management System! 🚀
