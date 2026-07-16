
package com.product.demo.service.impl;

import com.product.demo.entity.Application;
import com.product.demo.entity.Job;
import com.product.demo.entity.User;
import com.product.demo.enums.ApplicationStatus;
import com.product.demo.repository.ApplicationRepository;
import com.product.demo.repository.JobRepository;
import com.product.demo.repository.UserRepository;
import com.product.demo.service.ApplicationService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final JobRepository jobRepository;

    public ApplicationServiceImpl(
            ApplicationRepository applicationRepository,
            UserRepository userRepository,
            JobRepository jobRepository) {

        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
    }

    @Override
    public Application applyJob(Long userId, Long jobId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() ->
                        new RuntimeException("Job not found"));

        Application application = new Application();

        application.setUser(user);
        application.setJob(job);
        application.setStatus(ApplicationStatus.PENDING);
        application.setAppliedAt(LocalDateTime.now());

        return applicationRepository.save(application);
    }

    @Override
    public List<Application> myApplications(Long userId) {

        return applicationRepository.findByUserId(userId);
    }

    @Override
    public List<Application> applicants(Long jobId) {

        return applicationRepository.findByJobId(jobId);
    }

    @Override
    public Application accept(Long applicationId) {

        Application application =
                applicationRepository.findById(applicationId)
                        .orElseThrow(() ->
                                new RuntimeException("Application not found"));

        application.setStatus(ApplicationStatus.ACCEPTED);

        return applicationRepository.save(application);
    }

    @Override
    public Application reject(Long applicationId) {

        Application application =
                applicationRepository.findById(applicationId)
                        .orElseThrow(() ->
                                new RuntimeException("Application not found"));

        application.setStatus(ApplicationStatus.REJECTED);

        return applicationRepository.save(application);
    }
}

