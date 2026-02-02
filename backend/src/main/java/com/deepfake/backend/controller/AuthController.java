package com.deepfake.backend.controller;


import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.deepfake.backend.service.UserService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000") // React frontend
public class AuthController {

    @Autowired
    private UserService userService;

    // ===================== SIGNUP =====================
    @PostMapping("/signup")
public ResponseEntity<?> signup(@RequestBody Map<String, String> request) {

    String name = request.get("name");
    String email = request.get("email");
    String password = request.get("password");

    try {
        String response = userService.signup(name, email, password);
        return ResponseEntity.ok(Map.of("message", response));

    } catch (RuntimeException e) {
        // ❌ Send BAD REQUEST if email already exists
        return ResponseEntity
                .badRequest()
                .body(e.getMessage());
    }
}


    // ===================== LOGIN =====================
    @PostMapping("/login")
public ResponseEntity<?> login(@RequestBody Map<String, String> request) {

    String email = request.get("email");
    String password = request.get("password");

    try {
        String token = userService.login(email, password);
        return ResponseEntity.ok(Map.of("token", token));

    } catch (RuntimeException e) {
        return ResponseEntity
                .badRequest()
                .body(e.getMessage());   // 👈 Send readable error to frontend
    }
}

}
