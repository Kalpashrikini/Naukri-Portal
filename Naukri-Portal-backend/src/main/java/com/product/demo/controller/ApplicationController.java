
package com.product.demo.controller;

import com.product.demo.entity.Application;
import com.product.demo.service.ApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    // Apply for Job
    @PostMapping("/apply")
    public Application applyJob(
            @RequestParam Long userId,
            @RequestParam Long jobId) {

        return applicationService.applyJob(userId, jobId);
    }

    // Get My Applications
    @GetMapping("/user/{userId}")
    public List<Application> getMyApplications(
            @PathVariable Long userId) {

        return applicationService.myApplications(userId);
    }

    // Get All Applicants for a Job
    @GetMapping("/job/{jobId}")
    public List<Application> getApplicants(
            @PathVariable Long jobId) {

        return applicationService.applicants(jobId);
    }

    // Accept Application
    @PutMapping("/accept/{applicationId}")
    public Application acceptApplication(
            @PathVariable Long applicationId) {

        return applicationService.accept(applicationId);
    }

    // Reject Application
    @PutMapping("/reject/{applicationId}")
    public Application rejectApplication(
            @PathVariable Long applicationId) {

        return applicationService.reject(applicationId);
    }
}

