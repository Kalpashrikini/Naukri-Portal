package com.product.demo.service.impl;

import com.product.demo.dto.ProfileDTO;
import com.product.demo.entity.Profile;
import com.product.demo.entity.User;
import com.product.demo.repository.ProfileRepository;
import com.product.demo.repository.UserRepository;
import com.product.demo.service.FileStorageService;
import com.product.demo.service.ProfileService;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ProfileServiceImpl implements ProfileService {

    private final ProfileRepository profileRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    public ProfileServiceImpl(ProfileRepository profileRepository,
                              UserRepository userRepository,
                              FileStorageService fileStorageService) {

        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
        this.fileStorageService = fileStorageService;
    }

    @Override
    public Profile createProfile(Long userId, ProfileDTO dto) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (profileRepository.findByUserId(userId).isPresent()) {
            throw new RuntimeException("Profile already exists");
        }

        Profile profile = new Profile();

        profile.setPhone(dto.getPhone());
        profile.setAddress(dto.getAddress());
        profile.setCity(dto.getCity());
        profile.setState(dto.getState());
        profile.setCountry(dto.getCountry());
        profile.setSkills(dto.getSkills());
        profile.setExperience(dto.getExperience());
        profile.setEducation(dto.getEducation());
        profile.setUser(user);

        return profileRepository.save(profile);
    }

    @Override
    public Profile updateProfile(Long userId, ProfileDTO dto) {

        Profile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        profile.setPhone(dto.getPhone());
        profile.setAddress(dto.getAddress());
        profile.setCity(dto.getCity());
        profile.setState(dto.getState());
        profile.setCountry(dto.getCountry());
        profile.setSkills(dto.getSkills());
        profile.setExperience(dto.getExperience());
        profile.setEducation(dto.getEducation());

        return profileRepository.save(profile);
    }

//    @Override
//    public Profile getProfile(Long userId) {
//
//        return profileRepository.findByUserId(userId)
//                .orElseThrow(() -> new RuntimeException("Profile not found"));
//    }
    
    @Override
    public Profile getProfile(Long userId) {

        return profileRepository.findByUserId(userId)
                .orElseGet(() -> {

                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new RuntimeException("User not found"));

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

                    return profileRepository.save(profile);
                });
    }

    @Override
    public String uploadResume(Long userId, MultipartFile file) {

        Profile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        String filename = fileStorageService.uploadResume(file);

        profile.setResumeUrl(filename);

        profileRepository.save(profile);

        return "Resume uploaded successfully";
    }
}