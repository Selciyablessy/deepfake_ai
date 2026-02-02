package com.deepfake.backend.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import com.deepfake.backend.model.Deepfake;
import com.deepfake.backend.repository.DeepfakeRepository;

@Service
public class DeepfakeService {

    @Autowired
    private DeepfakeRepository deepfakeRepository;

    // 🔍 Detect using Python + Save to DB
    public Map<String, Object> detectAndSave(Long userId, String fileName, byte[] fileBytes) {

        try {
            String pythonUrl = "http://localhost:5000/predict";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.MULTIPART_FORM_DATA);

            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
            body.add("file", new ByteArrayResource(fileBytes) {
                @Override
                public String getFilename() {
                    return fileName;
                }
            });

            HttpEntity<MultiValueMap<String, Object>> requestEntity =
                    new HttpEntity<>(body, headers);

            RestTemplate restTemplate = new RestTemplate();

            ResponseEntity<Map> response =
                    restTemplate.postForEntity(pythonUrl, requestEntity, Map.class);

            Map<String, Object> result = response.getBody();

            // Extract response values
            String status = (String) result.get("status");
            Double confidence = Double.parseDouble(result.get("confidence").toString());
            String trustLevel = (String) result.get("trustLevel");
            String reason = (String) result.get("reason");

            // Save to DB
            Deepfake deepfake = new Deepfake(
                    userId,
                    fileName,
                    status,
                    confidence,
                    trustLevel,
                    reason
            );

            deepfakeRepository.save(deepfake);

            return result;

        } catch (Exception e) {
            throw new RuntimeException("Deepfake detection failed", e);
        }
    }

    // 📜 Get History for User
    public List<Deepfake> getHistoryByUser(Long userId) {
        return deepfakeRepository.findByUserId(userId);
    }
}
