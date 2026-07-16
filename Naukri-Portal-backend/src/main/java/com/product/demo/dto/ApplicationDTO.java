package com.product.demo.dto;


public class ApplicationDTO {

    private Long jobId;

    private Long userId;

	public Long getJobId() {
		return jobId;
	}

	public void setJobId(Long jobId) {
		this.jobId = jobId;
	}

	public Long getUserId() {
		return userId;
	}

	public void setUserId(Long userId) {
		this.userId = userId;
	}

	public ApplicationDTO(Long jobId, Long userId) {
		super();
		this.jobId = jobId;
		this.userId = userId;
	}
	
	
    
    
}