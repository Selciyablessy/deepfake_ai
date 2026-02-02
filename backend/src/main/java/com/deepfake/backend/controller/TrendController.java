package com.deepfake.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

@RestController
public class TrendController {

    private final String PYTHON_API_URL = "http://localhost:3000/predict";

    @GetMapping("/api/trends")
    public String getTrends() {
        RestTemplate restTemplate = new RestTemplate();
        String response = restTemplate.getForObject(PYTHON_API_URL, String.class);
        return response;
    }
}
