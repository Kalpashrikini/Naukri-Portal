package com.product.demo.controller;

import com.product.demo.dto.ProfileDTO;
import com.product.demo.entity.Profile;
import com.product.demo.service.ProfileService;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    // Create Profile
    @PostMapping("/{userId}")
    public Profile createProfile(
            @PathVariable Long userId,
            @RequestBody ProfileDTO dto) {

        return profileService.createProfile(userId, dto);
    }

    // Update Profile
    @PutMapping("/{userId}")
    public Profile updateProfile(
            @PathVariable Long userId,
            @RequestBody ProfileDTO dto) {

        return profileService.updateProfile(userId, dto);
    }

    // Get Profile
    @GetMapping("/{userId}")
    public Profile getProfile(
            @PathVariable Long userId) {

        return profileService.getProfile(userId);
    }

    // Upload Resume
//    @PostMapping("/upload-resume/{userId}")
//    public String uploadResume(
//            @PathVariable Long userId,
//            @RequestParam("file") MultipartFile file) {
//
//        return profileService.uploadResume(userId, file);
//    }
    @PostMapping(
            value = "/upload-resume/{userId}",
            consumes = "multipart/form-data"
    )
    public String uploadResume(
            @PathVariable Long userId,
            @RequestPart("file") MultipartFile file) {

        return profileService.uploadResume(userId, file);
    }

}