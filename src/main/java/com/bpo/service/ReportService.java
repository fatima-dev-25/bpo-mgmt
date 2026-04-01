package com.bpo.service;

import com.bpo.model.Report;
import com.bpo.model.Task;
import com.bpo.repository.EmployeeRepository;
import com.bpo.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ReportService {
    @Autowired
    private TaskRepository taskRepository;
    
    @Autowired
    private EmployeeRepository employeeRepository;
    
    public List<Report> getPerformanceReport() {
        List<Task> allTasks = taskRepository.findAll();
        Map<Long, List<Task>> tasksByEmployee = allTasks.stream()
            .collect(Collectors.groupingBy(Task::getAssignedTo));
        
        List<Report> reports = new ArrayList<>();
        
        tasksByEmployee.forEach((empId, tasks) -> {
            Report report = new Report();
            report.setEmployeeId(empId);
            
            employeeRepository.findById(empId).ifPresent(emp -> {
                report.setEmployeeName(emp.getFirstName() + " " + emp.getLastName());
            });
            
            long total = tasks.size();
            long completed = tasks.stream()
                .filter(t -> t.getStatus() == Task.Status.COMPLETED)
                .count();
            long pending = tasks.stream()
                .filter(t -> t.getStatus() == Task.Status.PENDING)
                .count();
            
            report.setTotalTasks(total);
            report.setCompletedTasks(completed);
            report.setPendingTasks(pending);
            report.setCompletionRate(total > 0 ? (completed * 100.0 / total) : 0.0);
            
            reports.add(report);
        });
        
        return reports;
    }
}
