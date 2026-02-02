package com.deepfake.backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.deepfake.backend.model.Deepfake;
import com.deepfake.backend.service.DeepfakeService;

@RestController
@RequestMapping("/api/deepfake")
@CrossOrigin
public class DeepfakeController {

    @Autowired
    private DeepfakeService deepfakeService;

    // 🔍 Detect + Save
    @PostMapping("/detect")
    public ResponseEntity<?> detectDeepfake(
            @RequestParam("file") MultipartFile file,
            @RequestParam("userId") Long userId) {

        try {
            Map<String, Object> result = deepfakeService.detectAndSave(
                    userId,
                    file.getOriginalFilename(),
                    file.getBytes()
            );

            return ResponseEntity.ok(result);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Detection failed");
        }
    }

    // 📜 History Page API
    @GetMapping("/history/{userId}")
    public ResponseEntity<List<Deepfake>> getUserHistory(@PathVariable Long userId) {

        List<Deepfake> history = deepfakeService.getHistoryByUser(userId);
        return ResponseEntity.ok(history);
    }
}
