package com.product.demo.service;


import com.product.demo.dto.*;

public interface AuthService {

    String register(RegisterRequest request);

    AuthResponse login(LoginRequest request);

    String verifyEmail(String token);

    String forgotPassword(String email);

    String resetPassword(String token, String password);
    
    String deleteUser(Long userId);
}