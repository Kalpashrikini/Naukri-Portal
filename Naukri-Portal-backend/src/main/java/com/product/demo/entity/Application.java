package com.product.demo.entity;

import com.product.demo.enums.ApplicationStatus;  
import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;


import java.time.LocalDateTime;

@Entity
@Table(name = "applications")

public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private ApplicationStatus status;

    private LocalDateTime appliedAt = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "job_id")
    @JsonIgnoreProperties({"admin"})
    private Job job;
    
    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonIgnoreProperties({
            "password",
            "enabled",
            "createdAt"
    })
    private User user;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public ApplicationStatus getStatus() {
		return status;
	}

	public void setStatus(ApplicationStatus status) {
		this.status = status;
	}

	public LocalDateTime getAppliedAt() {
		return appliedAt;
	}

	public void setAppliedAt(LocalDateTime appliedAt) {
		this.appliedAt = appliedAt;
	}

	public Job getJob() {
		return job;
	}

	public void setJob(Job job) {
		this.job = job;
	}

	public User getUser() {
		return user;
	}

	public void setUser(User user) {
		this.user = user;
	}

	public Application(Long id, ApplicationStatus status, LocalDateTime appliedAt, Job job, User user) {
		super();
		this.id = id;
		this.status = status;
		this.appliedAt = appliedAt;
		this.job = job;
		this.user = user;
	}

	public Application() {
		super();
		// TODO Auto-generated constructor stub
	}
	
	
    
    
}