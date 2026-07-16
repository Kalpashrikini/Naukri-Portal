package com.product.demo.service.impl;

import com.product.demo.service.FileStorageService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.UUID;

@Service
public class FileStorageServiceImpl implements FileStorageService {

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Override
    public String uploadResume(MultipartFile file) {

        try {

            File folder = new File(uploadDir);

            if (!folder.exists()) {
                folder.mkdirs();
            }

            String filename =
                    UUID.randomUUID() + "_" + file.getOriginalFilename();

            File destination =
                    new File(uploadDir + File.separator + filename);

            file.transferTo(destination);

            return filename;

        } catch (IOException e) {
            throw new RuntimeException("Resume upload failed");
        }

    }
}