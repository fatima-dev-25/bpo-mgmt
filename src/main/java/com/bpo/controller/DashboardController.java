package com.bpo.controller;

import com.bpo.dto.DashboardStats;
import com.bpo.model.Employee;
import com.bpo.model.Project;
import com.bpo.model.Task;
import com.bpo.service.ClientService;
import com.bpo.service.EmployeeService;
import com.bpo.service.TaskService;
import com.bpo.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {
    @Autowired
    private EmployeeService employeeService;
    
    @Autowired
    private ProjectRepository projectRepository;
    
    @Autowired
    private ClientService clientService;
    
    @Autowired
    private TaskService taskService;
    
    @GetMapping("/admin")
    public ResponseEntity<DashboardStats> getAdminDashboard() {
        DashboardStats stats = new DashboardStats(
            employeeService.countActiveEmployees(),
            projectRepository.countByStatus(Project.Status.ACTIVE),
            clientService.countActiveClients(),
            taskService.countPendingTasks()
        );
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/manager/{managerId}")
    public ResponseEntity<DashboardStats> getManagerDashboard(@PathVariable Long managerId) {
        return ResponseEntity.ok(new DashboardStats(0L, 0L, 0L, 0L));
    }
    
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<DashboardStats> getEmployeeDashboard(@PathVariable Long employeeId) {
        return ResponseEntity.ok(new DashboardStats(0L, 0L, 0L, 0L));
    }
}
