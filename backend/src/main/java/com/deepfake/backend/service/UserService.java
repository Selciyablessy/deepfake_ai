package com.deepfake.backend.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.deepfake.backend.model.User;
import com.deepfake.backend.repository.UserRepository;
import com.deepfake.backend.security.JwtUtil;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       JwtUtil jwtUtil,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
    }

// ===================== SIGNUP =====================
public String signup(String name, String email, String password) {

    if (userRepository.findByEmail(email).isPresent()) {
        throw new RuntimeException("Email already registered!");
    }

    User user = new User();
    user.setName(name);
    user.setEmail(email);
    user.setPassword(passwordEncoder.encode(password));

    userRepository.save(user);
    return "User registered successfully!";
}

    // ===================== LOGIN =====================
    public String login(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        return jwtUtil.generateToken(user.getEmail());
    }

    // ===================== GET USER FROM TOKEN =====================
    public User getUserFromToken(String token) {
        String email = jwtUtil.extractUsername(token.substring(7));
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // ===================== GET USER BY EMAIL =====================
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // ===================== UPDATE USER =====================

// ===================== UPDATE USER BY ID =====================
// ===================== UPDATE USER BY ID (WITH EMAIL) =====================
public User updateUserById(Long id, User updatedUser) {

    User existingUser = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));

    // ✅ Update name
    if (updatedUser.getName() != null) {
        existingUser.setName(updatedUser.getName());
    }

    // ✅ Update email (only if not already used)
    if (updatedUser.getEmail() != null && !updatedUser.getEmail().isEmpty()) {

        userRepository.findByEmail(updatedUser.getEmail())
            .ifPresent(user -> {
                if (!user.getId().equals(id)) {
                    throw new RuntimeException("Email already in use");
                }
            });

        existingUser.setEmail(updatedUser.getEmail());
    }

    // ✅ Update password (only if provided)
    if (updatedUser.getPassword() != null && !updatedUser.getPassword().isEmpty()) {
        existingUser.setPassword(passwordEncoder.encode(updatedUser.getPassword()));
    }

    return userRepository.save(existingUser);
}

    // ===================== DELETE USER =====================
    public void deleteUser(String token) {
        String email = jwtUtil.extractUsername(token.substring(7));
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        userRepository.delete(user);
    }

    // ===================== GET ALL USERS =====================
public List<User> getAllUsers() {
    return userRepository.findAll();
}

}
