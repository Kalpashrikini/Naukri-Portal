package com.product.demo.repository;


import com.product.demo.entity.Application; 
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationRepository
        extends JpaRepository<Application, Long> {

    List<Application> findByUserId(Long userId);

    List<Application> findByJobId(Long jobId);
    
    void deleteByJobId(Long jobId);
    
    
}