package com.product.demo.dto;

public class JobDTO {

    private String title;

    private String companyName;

    private String location;

    private String salary;

    private String description;

    private String requirements;

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getCompanyName() {
		return companyName;
	}

	public void setCompanyName(String companyName) {
		this.companyName = companyName;
	}

	public String getLocation() {
		return location;
	}

	public void setLocation(String location) {
		this.location = location;
	}

	public String getSalary() {
		return salary;
	}

	public void setSalary(String salary) {
		this.salary = salary;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getRequirements() {
		return requirements;
	}

	public void setRequirements(String requirements) {
		this.requirements = requirements;
	}

	public JobDTO(String title, String companyName, String location, String salary, String description,
			String requirements) {
		super();
		this.title = title;
		this.companyName = companyName;
		this.location = location;
		this.salary = salary;
		this.description = description;
		this.requirements = requirements;
	}
    
    
}