package com.bpo.controller;

import com.bpo.model.Report;
import com.bpo.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class ReportController {
    @Autowired
    private ReportService reportService;
    
    @GetMapping("/performance")
    public ResponseEntity<List<Report>> getPerformanceReport(
        @RequestParam(required = false) String startDate,
        @RequestParam(required = false) String endDate
    ) {
        return ResponseEntity.ok(reportService.getPerformanceReport());
    }
    
    @GetMapping("/daily")
    public ResponseEntity<List<Report>> getDailyReport() {
        return ResponseEntity.ok(reportService.getPerformanceReport());
    }
    
    @GetMapping("/client/{clientId}")
    public ResponseEntity<List<Report>> getClientReport(@PathVariable Long clientId) {
        return ResponseEntity.ok(reportService.getPerformanceReport());
    }
}
