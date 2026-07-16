package com.product.demo.dto;


import jakarta.validation.constraints.Email; 

public class ForgotPasswordDTO {

    @Email
    private String email;

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public ForgotPasswordDTO(@Email String email) {
		super();
		this.email = email;
	}
    
    
}