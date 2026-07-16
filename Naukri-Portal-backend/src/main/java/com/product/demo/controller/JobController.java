package com.product.demo.controller;

import com.product.demo.dto.JobDTO;
import com.product.demo.entity.Job;
import com.product.demo.service.JobService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "*")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    // Create Job
    @PostMapping("/{adminId}")
    public Job createJob(
            @PathVariable Long adminId,
            @RequestBody JobDTO dto) {

        return jobService.createJob(adminId, dto);
    }

    // Update Job
    @PutMapping("/{jobId}")
    public Job updateJob(
            @PathVariable Long jobId,
            @RequestBody JobDTO dto) {

        return jobService.updateJob(jobId, dto);
    }

    // Delete Job
    @DeleteMapping("/{jobId}")
    public String deleteJob(
            @PathVariable Long jobId) {

        jobService.deleteJob(jobId);

        return "Job deleted successfully";
    }

    // Get All Jobs
    @GetMapping
    public List<Job> getAllJobs() {

        return jobService.getAllJobs();
    }

    // Get Job By Id
    @GetMapping("/{jobId}")
    public Job getJobById(
            @PathVariable Long jobId) {

        return jobService.getJobById(jobId);
    }

    // Search By Title
    @GetMapping("/search/title")
    public List<Job> searchByTitle(
            @RequestParam String title) {

        return jobService.searchByTitle(title);
    }

    // Search By Location
    @GetMapping("/search/location")
    public List<Job> searchByLocation(
            @RequestParam String location) {

        return jobService.searchByLocation(location);
    }

    // Search By Company
    @GetMapping("/search/company")
    public List<Job> searchByCompany(
            @RequestParam String company) {

        return jobService.searchByCompany(company);
    }
    
    
}