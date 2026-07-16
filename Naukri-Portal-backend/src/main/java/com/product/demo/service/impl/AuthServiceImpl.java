package com.product.demo.service.impl;

import com.product.demo.config.JwtService;
import com.product.demo.dto.AuthResponse;
import com.product.demo.dto.LoginRequest;
import com.product.demo.dto.RegisterRequest;
import com.product.demo.entity.EmailVerificationToken;
import com.product.demo.entity.PasswordResetToken;
import com.product.demo.entity.User;
import com.product.demo.repository.EmailVerificationTokenRepository;
import com.product.demo.repository.PasswordResetTokenRepository;
import com.product.demo.repository.UserRepository;
import com.product.demo.service.AuthService;
import com.product.demo.service.EmailService;
import com.product.demo.entity.Profile;
import com.product.demo.repository.ProfileRepository;
import org.springframework.transaction.annotation.Transactional;

import com.product.demo.repository.ApplicationRepository;


import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final EmailService emailService;
    private final EmailVerificationTokenRepository emailTokenRepository;
    private final PasswordResetTokenRepository passwordTokenRepository;
    private final ProfileRepository profileRepository;
    private final ApplicationRepository applicationRepository;
   
    
    public AuthServiceImpl(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService,
            EmailService emailService,
            EmailVerificationTokenRepository emailTokenRepository,
            PasswordResetTokenRepository passwordTokenRepository,
            ProfileRepository profileRepository,
            ApplicationRepository applicationRepository) {
            
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.emailService = emailService;
        this.emailTokenRepository = emailTokenRepository;
        this.passwordTokenRepository = passwordTokenRepository;
        this.profileRepository = profileRepository;
        this.applicationRepository = applicationRepository;
        
    }

    @Override
    public String register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());
        user.setEnabled(false);

        userRepository.save(user);
        Profile profile = new Profile();

        profile.setUser(user);
        profile.setPhone("");
        profile.setAddress("");
        profile.setCity("");
        profile.setState("");
        profile.setCountry("");
        profile.setEducation("");
        profile.setSkills("");
        profile.setExperience(0);

        profileRepository.save(profile);

        String token = UUID.randomUUID().toString();

        EmailVerificationToken verificationToken = new EmailVerificationToken();
        verificationToken.setToken(token);
        verificationToken.setUser(user);
        verificationToken.setExpiryDate(LocalDateTime.now().plusDays(1));

        emailTokenRepository.save(verificationToken);

        String verifyLink = "http://localhost:8080/api/auth/verify?token=" + token;

        emailService.sendEmail(
                user.getEmail(),
                "Verify Email",
                "Click the link below to verify your email:\n" + verifyLink
        );

        return "Registration successful. Please check your email to verify your account.";
    }

    @Override
    public AuthResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

//        if (!user.getEnabled()) {
//            throw new RuntimeException("Please verify your email before logging in.");
//        }

        String token = jwtService.generateToken(user.getEmail());

        return new AuthResponse(
                user.getId(),
                token,
                user.getEmail(),
                user.getRole().name()
        );
    }

    @Override
    public String verifyEmail(String token) {

        EmailVerificationToken verificationToken = emailTokenRepository
                .findByToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid verification token"));

        if (verificationToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Verification token has expired");
        }

        User user = verificationToken.getUser();
        user.setEnabled(true);
        userRepository.save(user);

        emailTokenRepository.delete(verificationToken);

        return "Email verified successfully.";
    }

    @Override
    public String forgotPassword(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = UUID.randomUUID().toString();

        PasswordResetToken resetToken = new PasswordResetToken();
        resetToken.setToken(token);
        resetToken.setUser(user);
        resetToken.setExpiryDate(LocalDateTime.now().plusHours(1));

        passwordTokenRepository.save(resetToken);

        String resetLink = "http://localhost:8080/api/auth/reset-password?token=" + token;

        emailService.sendEmail(
                user.getEmail(),
                "Reset Password",
                "Click the link below to reset your password:\n" + resetLink
        );

        return "Password reset email sent successfully.";
    }

    @Override
    public String resetPassword(String token, String password) {

        PasswordResetToken resetToken = passwordTokenRepository
                .findByToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid reset token"));

        if (resetToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Reset token has expired");
        }

        User user = resetToken.getUser();
        user.setPassword(passwordEncoder.encode(password));

        userRepository.save(user);

        passwordTokenRepository.delete(resetToken);

        return "Password updated successfully.";
    }
    
    @Transactional
    @Override
    public String deleteUser(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        applicationRepository.deleteAll(
                applicationRepository.findByUserId(userId)
        );

        profileRepository.findByUserId(userId)
                .ifPresent(profileRepository::delete);

        emailTokenRepository.deleteByUserId(userId);

        passwordTokenRepository.deleteByUserId(userId);

        userRepository.delete(user);

        return "User deleted successfully";
    }
}