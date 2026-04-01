package com.bpo.model;

import lombok.Data;

@Data
public class Report {
    private Long employeeId;
    private String employeeName;
    private Long totalTasks;
    private Long completedTasks;
    private Long pendingTasks;
    private Double completionRate;
}
