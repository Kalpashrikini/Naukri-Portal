package com.product.demo.service;

import com.product.demo.dto.ProfileDTO;
import com.product.demo.entity.Profile;
import org.springframework.web.multipart.MultipartFile;

public interface ProfileService {

    Profile createProfile(Long userId, ProfileDTO dto);

    Profile updateProfile(Long userId, ProfileDTO dto);

    Profile getProfile(Long userId);

    String uploadResume(Long userId, MultipartFile file);
}