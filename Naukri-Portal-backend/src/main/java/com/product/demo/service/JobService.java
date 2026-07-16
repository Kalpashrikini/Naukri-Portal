package com.product.demo.service;

import com.product.demo.dto.JobDTO; 
import com.product.demo.entity.Job;

import java.util.List;

public interface JobService {

    Job createJob(Long adminId, JobDTO dto);

    Job updateJob(Long jobId, JobDTO dto);

    void deleteJob(Long jobId);

    List<Job> getAllJobs();

    Job getJobById(Long jobId);

    List<Job> searchByTitle(String title);

    List<Job> searchByLocation(String location);

    List<Job> searchByCompany(String companyName);
}