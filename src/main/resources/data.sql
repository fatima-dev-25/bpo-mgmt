-- Insert Admin User
INSERT INTO users (username, password, role) VALUES ('admin', 'admin123', 'ADMIN');

-- Insert Manager Users
INSERT INTO users (username, password, role) VALUES ('manager1', 'manager123', 'MANAGER');
INSERT INTO users (username, password, role) VALUES ('manager2', 'manager123', 'MANAGER');

-- Insert Employee Users
INSERT INTO users (username, password, role) VALUES ('emp1', 'emp123', 'EMPLOYEE');
INSERT INTO users (username, password, role) VALUES ('emp2', 'emp123', 'EMPLOYEE');
INSERT INTO users (username, password, role) VALUES ('emp3', 'emp123', 'EMPLOYEE');
INSERT INTO users (username, password, role) VALUES ('emp4', 'emp123', 'EMPLOYEE');
INSERT INTO users (username, password, role) VALUES ('emp5', 'emp123', 'EMPLOYEE');

-- Insert Employees
INSERT INTO employees (user_id, first_name, last_name, email, phone, department, designation, salary, join_date, status) 
VALUES (1, 'Admin', 'User', 'admin@bpo.com', '1234567890', 'Management', 'Administrator', 100000.00, '2023-01-01', 'ACTIVE');

INSERT INTO employees (user_id, first_name, last_name, email, phone, department, designation, salary, join_date, status) 
VALUES (2, 'John', 'Manager', 'john.manager@bpo.com', '1234567891', 'Operations', 'Manager', 75000.00, '2023-02-01', 'ACTIVE');

INSERT INTO employees (user_id, first_name, last_name, email, phone, department, designation, salary, join_date, status) 
VALUES (3, 'Sarah', 'Manager', 'sarah.manager@bpo.com', '1234567892', 'Customer Service', 'Manager', 75000.00, '2023-02-15', 'ACTIVE');

INSERT INTO employees (user_id, first_name, last_name, email, phone, department, designation, salary, join_date, status) 
VALUES (4, 'Mike', 'Smith', 'mike.smith@bpo.com', '1234567893', 'Customer Service', 'Agent', 45000.00, '2023-03-01', 'ACTIVE');

INSERT INTO employees (user_id, first_name, last_name, email, phone, department, designation, salary, join_date, status) 
VALUES (5, 'Emily', 'Johnson', 'emily.johnson@bpo.com', '1234567894', 'Technical Support', 'Agent', 45000.00, '2023-03-15', 'ACTIVE');

INSERT INTO employees (user_id, first_name, last_name, email, phone, department, designation, salary, join_date, status) 
VALUES (6, 'David', 'Brown', 'david.brown@bpo.com', '1234567895', 'Sales', 'Agent', 45000.00, '2023-04-01', 'ACTIVE');

INSERT INTO employees (user_id, first_name, last_name, email, phone, department, designation, salary, join_date, status) 
VALUES (7, 'Lisa', 'Davis', 'lisa.davis@bpo.com', '1234567896', 'Data Entry', 'Operator', 40000.00, '2023-04-15', 'ACTIVE');

INSERT INTO employees (user_id, first_name, last_name, email, phone, department, designation, salary, join_date, status) 
VALUES (8, 'Tom', 'Wilson', 'tom.wilson@bpo.com', '1234567897', 'Customer Service', 'Agent', 45000.00, '2023-05-01', 'ACTIVE');

-- Insert Clients
INSERT INTO clients (company_name, contact_person, email, phone, address, status) 
VALUES ('TechCorp Solutions', 'Robert Anderson', 'robert@techcorp.com', '9876543210', '123 Tech Street, Silicon Valley', 'ACTIVE');

INSERT INTO clients (company_name, contact_person, email, phone, address, status) 
VALUES ('RetailPlus Inc', 'Jennifer Martinez', 'jennifer@retailplus.com', '9876543211', '456 Retail Avenue, New York', 'ACTIVE');

INSERT INTO clients (company_name, contact_person, email, phone, address, status) 
VALUES ('BankSecure Financial', 'Michael Thompson', 'michael@banksecure.com', '9876543212', '789 Finance Boulevard, Chicago', 'ACTIVE');

-- Insert Projects
INSERT INTO projects (client_id, project_name, process_type, start_date, end_date, status, description) 
VALUES (1, 'Customer Support', 'Inbound Support', '2023-06-01', '2024-06-01', 'ACTIVE', 'Technical customer support for TechCorp products');

INSERT INTO projects (client_id, project_name, process_type, start_date, end_date, status, description) 
VALUES (1, 'Technical Helpdesk', 'Technical Support', '2023-07-01', '2024-07-01', 'ACTIVE', 'Level 2 technical support');

INSERT INTO projects (client_id, project_name, process_type, start_date, end_date, status, description) 
VALUES (2, 'Sales Calls', 'Outbound Sales', '2023-08-01', '2024-08-01', 'ACTIVE', 'Outbound sales campaign for RetailPlus');

INSERT INTO projects (client_id, project_name, process_type, start_date, end_date, status, description) 
VALUES (3, 'Data Processing', 'Data Entry', '2023-09-01', '2024-09-01', 'ACTIVE', 'Financial data processing and entry');

-- Insert Sample Tasks
INSERT INTO tasks (project_id, assigned_to, assigned_by, title, description, task_type, priority, status, due_date) 
VALUES (1, 4, 1, 'Handle customer inquiries', 'Respond to customer support tickets', 'TICKET', 'HIGH', 'IN_PROGRESS', '2024-04-05');

INSERT INTO tasks (project_id, assigned_to, assigned_by, title, description, task_type, priority, status, due_date) 
VALUES (1, 5, 1, 'Technical troubleshooting', 'Resolve technical issues for customers', 'CALL', 'HIGH', 'PENDING', '2024-04-06');

INSERT INTO tasks (project_id, assigned_to, assigned_by, title, description, task_type, priority, status, due_date) 
VALUES (2, 5, 2, 'System maintenance support', 'Provide level 2 technical support', 'TICKET', 'MEDIUM', 'IN_PROGRESS', '2024-04-07');

INSERT INTO tasks (project_id, assigned_to, assigned_by, title, description, task_type, priority, status, due_date) 
VALUES (3, 6, 2, 'Cold calling campaign', 'Make 50 outbound sales calls', 'CALL', 'MEDIUM', 'COMPLETED', '2024-04-01');

INSERT INTO tasks (project_id, assigned_to, assigned_by, title, description, task_type, priority, status, due_date) 
VALUES (3, 6, 2, 'Follow-up calls', 'Follow up with interested leads', 'CALL', 'HIGH', 'IN_PROGRESS', '2024-04-08');

INSERT INTO tasks (project_id, assigned_to, assigned_by, title, description, task_type, priority, status, due_date) 
VALUES (4, 7, 1, 'Process financial records', 'Enter financial data into system', 'DATA_ENTRY', 'MEDIUM', 'IN_PROGRESS', '2024-04-10');

INSERT INTO tasks (project_id, assigned_to, assigned_by, title, description, task_type, priority, status, due_date) 
VALUES (1, 8, 2, 'Email support', 'Respond to customer emails', 'EMAIL', 'LOW', 'PENDING', '2024-04-12');

INSERT INTO tasks (project_id, assigned_to, assigned_by, title, description, task_type, priority, status, due_date) 
VALUES (2, 5, 1, 'Software installation support', 'Help customers install software', 'CALL', 'HIGH', 'COMPLETED', '2024-03-28');

INSERT INTO tasks (project_id, assigned_to, assigned_by, title, description, task_type, priority, status, due_date) 
VALUES (3, 6, 2, 'Product demonstration', 'Demo products to potential clients', 'CALL', 'MEDIUM', 'PENDING', '2024-04-15');

INSERT INTO tasks (project_id, assigned_to, assigned_by, title, description, task_type, priority, status, due_date) 
VALUES (4, 7, 1, 'Data verification', 'Verify accuracy of entered data', 'DATA_ENTRY', 'LOW', 'PENDING', '2024-04-20');
