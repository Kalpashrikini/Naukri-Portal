package com.product.demo.service;


public interface EmailService {

    void sendEmail(String to,
                   String subject,
                   String body);
}