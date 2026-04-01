package com.bpo.service;

import com.bpo.dto.LoginRequest;
import com.bpo.dto.LoginResponse;
import com.bpo.dto.RegisterRequest;
import com.bpo.model.Employee;
import com.bpo.model.User;
import com.bpo.repository.EmployeeRepository;
import com.bpo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private EmployeeRepository employeeRepository;
    
    public LoginResponse login(LoginRequest request) {
        Optional<User> userOpt = userRepository.findByUsernameAndPassword(
            request.getUsername(), 
            request.getPassword()
        );
        
        if (userOpt.isEmpty()) {
            throw new RuntimeException("Invalid credentials");
        }
        
        User user = userOpt.get();
        String name = user.getUsername();
        
        Optional<Employee> empOpt = employeeRepository.findByUserId(user.getId());
        if (empOpt.isPresent()) {
            Employee emp = empOpt.get();
            name = emp.getFirstName() + " " + emp.getLastName();
        }
        
        String token = UUID.randomUUID().toString();
        
        return new LoginResponse(token, user.getRole().name(), user.getId(), name);
    }
    
    public LoginResponse register(RegisterRequest request) {
        // Check if username already exists
        Optional<User> existingUser = userRepository.findByUsername(request.getUsername());
        if (existingUser.isPresent()) {
            throw new RuntimeException("Username already exists");
        }
        
        // Check if email already exists
        Optional<Employee> existingEmail = employeeRepository.findAll().stream()
            .filter(e -> e.getEmail().equals(request.getEmail()))
            .findFirst();
        if (existingEmail.isPresent()) {
            throw new RuntimeException("Email already exists");
        }
        
        // Create user
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword());
        
        // Set role, default to EMPLOYEE if not specified
        try {
            user.setRole(User.Role.valueOf(request.getRole().toUpperCase()));
        } catch (Exception e) {
            user.setRole(User.Role.EMPLOYEE);
        }
        
        user = userRepository.save(user);
        
        // Create employee record
        Employee employee = new Employee();
        employee.setUserId(user.getId());
        employee.setFirstName(request.getFirstName());
        employee.setLastName(request.getLastName());
        employee.setEmail(request.getEmail());
        employee.setPhone(request.getPhone());
        employee.setDepartment(request.getDepartment() != null ? request.getDepartment() : "General");
        employee.setDesignation(request.getDesignation() != null ? request.getDesignation() : "Employee");
        employee.setSalary(BigDecimal.ZERO);
        employee.setJoinDate(LocalDate.now());
        employee.setStatus(Employee.Status.ACTIVE);
        
        employeeRepository.save(employee);
        
        // Auto-login after registration
        String token = UUID.randomUUID().toString();
        String name = employee.getFirstName() + " " + employee.getLastName();
        
        return new LoginResponse(token, user.getRole().name(), user.getId(), name);
    }
}
