
package com.product.demo.service;

import com.product.demo.entity.Application;

import java.util.List;

public interface ApplicationService {

    Application applyJob(Long userId, Long jobId);

    List<Application> myApplications(Long userId);

    List<Application> applicants(Long jobId);

    Application accept(Long applicationId);

    Application reject(Long applicationId);
}

