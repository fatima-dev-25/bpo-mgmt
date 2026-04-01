package com.bpo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DashboardStats {
    private Long totalEmployees;
    private Long activeProjects;
    private Long totalClients;
    private Long pendingTasks;
}
