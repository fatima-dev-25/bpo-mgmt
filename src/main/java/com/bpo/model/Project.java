package com.bpo.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "projects")
@Data
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "client_id")
    private Long clientId;
    
    @Column(name = "project_name")
    private String projectName;
    
    @Column(name = "process_type")
    private String processType;
    
    @Column(name = "start_date")
    private LocalDate startDate;
    
    @Column(name = "end_date")
    private LocalDate endDate;
    
    @Enumerated(EnumType.STRING)
    private Status status = Status.ACTIVE;
    
    private String description;
    
    public enum Status {
        ACTIVE, COMPLETED, ON_HOLD
    }
}
