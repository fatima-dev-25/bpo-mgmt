package com.bpo.service;

import com.bpo.model.Attendance;
import com.bpo.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class AttendanceService {
    @Autowired
    private AttendanceRepository attendanceRepository;
    
    public Attendance checkIn(Long employeeId) {
        LocalDate today = LocalDate.now();
        Optional<Attendance> existing = attendanceRepository.findByEmployeeIdAndDate(employeeId, today);
        
        if (existing.isPresent()) {
            throw new RuntimeException("Already checked in today");
        }
        
        Attendance attendance = new Attendance();
        attendance.setEmployeeId(employeeId);
        attendance.setLoginTime(LocalDateTime.now());
        attendance.setDate(today);
        attendance.setStatus(Attendance.Status.PRESENT);
        
        return attendanceRepository.save(attendance);
    }
    
    public Attendance checkOut(Long employeeId) {
        LocalDate today = LocalDate.now();
        Attendance attendance = attendanceRepository.findByEmployeeIdAndDate(employeeId, today)
            .orElseThrow(() -> new RuntimeException("No check-in found for today"));
        
        attendance.setLogoutTime(LocalDateTime.now());
        return attendanceRepository.save(attendance);
    }
    
    public List<Attendance> getEmployeeAttendance(Long employeeId) {
        return attendanceRepository.findByEmployeeId(employeeId);
    }
    
    public List<Attendance> getTodayAttendance() {
        return attendanceRepository.findByDate(LocalDate.now());
    }
}
