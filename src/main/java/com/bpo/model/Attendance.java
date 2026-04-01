package com.bpo.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "attendance")
@Data
public class Attendance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "employee_id")
    private Long employeeId;
    
    @Column(name = "login_time")
    private LocalDateTime loginTime;
    
    @Column(name = "logout_time")
    private LocalDateTime logoutTime;
    
    private LocalDate date;
    
    @Enumerated(EnumType.STRING)
    private Status status = Status.PRESENT;
    
    public enum Status {
        PRESENT, ABSENT, HALF_DAY, LEAVE
    }
}
