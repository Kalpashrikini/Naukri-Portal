package com.product.demo.controller;

import com.product.demo.dto.AuthResponse;
import com.product.demo.dto.ForgotPasswordDTO;
import com.product.demo.dto.LoginRequest;
import com.product.demo.dto.RegisterRequest;
import com.product.demo.dto.ResetPasswordDTO;
import com.product.demo.service.AuthService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/verify")
    public String verifyEmail(@RequestParam String token) {
        return authService.verifyEmail(token);
    }

    @PostMapping("/forgot-password")
    public String forgotPassword(@RequestBody ForgotPasswordDTO dto) {
        return authService.forgotPassword(dto.getEmail());
    }

    @PostMapping("/reset-password")
    public String resetPassword(@RequestBody ResetPasswordDTO dto) {
        return authService.resetPassword(
                dto.getToken(),
                dto.getPassword()
        );
    }
    
 // Delete User
    @DeleteMapping("/delete/{userId}")
    public String deleteUser(@PathVariable Long userId) {
        return authService.deleteUser(userId);
    }
}